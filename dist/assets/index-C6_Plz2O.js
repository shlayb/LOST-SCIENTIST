function Zd(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="169",Qd=0,ml=1,tf=2,iu=1,su=2,Vn=3,Yn=0,Je=1,Me=2,jn=0,ki=1,Jn=2,gl=3,vl=4,ef=5,Ei=100,nf=101,sf=102,rf=103,af=104,of=200,cf=201,lf=202,hf=203,ko=204,Io=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,vf=212,xf=213,_f=214,Lo=0,Do=1,Uo=2,fs=3,No=4,Oo=5,Bo=6,Fo=7,ru=0,yf=1,bf=2,Kn=0,Mf=1,Sf=2,Tf=3,Ef=4,wf=5,Cf=6,Af=7,au=300,ps=301,ms=302,zo=303,Go=304,va=306,ea=1e3,Ai=1001,Ho=1002,an=1003,Pf=1004,rr=1005,Cn=1006,Da=1007,Pi=1008,Zn=1009,ou=1010,cu=1011,qs=1012,Dc=1013,Li=1014,In=1015,Ln=1016,Uc=1017,Nc=1018,gs=1020,lu=35902,hu=1021,uu=1022,Pn=1023,du=1024,fu=1025,ls=1026,vs=1027,Oc=1028,Bc=1029,pu=1030,Fc=1031,zc=1033,zr=33776,Gr=33777,Hr=33778,Vr=33779,Vo=35840,Wo=35841,$o=35842,Xo=35843,jo=36196,Ko=37492,qo=37496,Yo=37808,Jo=37809,Zo=37810,Qo=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,cc=37820,lc=37821,Wr=36492,hc=36494,uc=36495,mu=36283,dc=36284,fc=36285,pc=36286,Rf=3200,kf=3201,gu=0,If=1,$n="",Ge="srgb",Qn="srgb-linear",Gc="display-p3",xa="display-p3-linear",na="linear",ge="srgb",ia="rec709",sa="p3",Gi=7680,xl=519,Lf=512,Df=513,Uf=514,vu=515,Nf=516,Of=517,Bf=518,Ff=519,mc=35044,_l="300 es",Xn=2e3,ra=2001;class Ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yl=1234567;const $s=Math.PI/180,xs=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function Hc(i,t){return(i%t+t)%t}function zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gf(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Hf(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function Vf(i,t=1){return t-Math.abs(Hc(i,t*2)-t)}function Wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jf(i,t){return i+Math.random()*(t-i)}function Kf(i){return i*(.5-Math.random())}function qf(i){i!==void 0&&(yl=i);let t=yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yf(i){return i*$s}function Jf(i){return i*xs}function Zf(i){return(i&i-1)===0&&i!==0}function Qf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ep(i,t,e,n,s){const r=Math.cos,a=Math.sin,c=r(e/2),o=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(c*u,o*h,o*d,c*l);break;case"YZY":i.set(o*d,c*u,o*h,c*l);break;case"ZXZ":i.set(o*h,o*d,c*u,c*l);break;case"XZX":i.set(c*u,o*p,o*f,c*l);break;case"YXY":i.set(o*f,c*u,o*p,c*l);break;case"ZYZ":i.set(o*p,o*f,c*u,c*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rn={DEG2RAD:$s,RAD2DEG:xs,generateUUID:qn,clamp:De,euclideanModulo:Hc,mapLinear:zf,inverseLerp:Gf,lerp:Xs,damp:Hf,pingpong:Vf,smoothstep:Wf,smootherstep:$f,randInt:Xf,randFloat:jf,randFloatSpread:Kf,seededRandom:qf,degToRad:Yf,radToDeg:Jf,isPowerOfTwo:Zf,ceilPowerOfTwo:Qf,floorPowerOfTwo:tp,setQuaternionFromProperEuler:ep,normalize:oe,denormalize:An};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,s,r,a,c,o,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,o,l)}set(t,e,n,s,r,a,c,o,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=c,u[3]=e,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],b=s[4],_=s[7],T=s[2],S=s[5],E=s[8];return r[0]=a*v+c*x+o*T,r[3]=a*g+c*b+o*S,r[6]=a*m+c*_+o*E,r[1]=l*v+u*x+h*T,r[4]=l*g+u*b+h*S,r[7]=l*m+u*_+h*E,r[2]=d*v+f*x+p*T,r[5]=d*g+f*b+p*S,r[8]=d*m+f*_+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],u=t[8];return e*a*u-e*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],u=t[8],h=u*a-c*l,d=c*o-u*r,f=l*r-a*o,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(c*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*o)*v,t[5]=(s*r-c*e)*v,t[6]=f*v,t[7]=(n*o-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,c){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+t,-s*l,s*o,-s*(-l*a+o*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new Vt;function xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){const i=aa("canvas");return i.style.display="block",i}const bl={};function $r(i){i in bl||(bl[i]=!0,console.warn(i))}function ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ml=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sl=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),As={[Qn]:{transfer:na,primaries:ia,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Ge]:{transfer:ge,primaries:ia,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[xa]:{transfer:na,primaries:sa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Sl),fromReference:i=>i.applyMatrix3(Ml)},[Gc]:{transfer:ge,primaries:sa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Sl),fromReference:i=>i.applyMatrix3(Ml).convertLinearToSRGB()}},ap=new Set([Qn,xa]),re={enabled:!0,_workingColorSpace:Qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ap.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=As[t].toReference,s=As[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return As[i].primaries},getTransfer:function(i){return i===$n?na:As[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(As[t].luminanceCoefficients)}};function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class op{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=aa("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=aa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cp=0;class _u{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Oa(s[a].image)):r.push(Oa(s[a]))}else r=Oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?op.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lp=0;class Ve extends Ms{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ai,s=Ai,r=Cn,a=Pi,c=Pn,o=Zn,l=Ve.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=qn(),this.name="",this.source=new _u(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=au;Ve.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const o=t.elements,l=o[0],u=o[4],h=o[8],d=o[1],f=o[5],p=o[9],v=o[2],g=o[6],m=o[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,_=(f+1)/2,T=(m+1)/2,S=(u+d)/4,E=(h+v)/4,A=(p+g)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=E/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=A/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hp extends Ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let c=0;c<a;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _u(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yu extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class up extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(c===0){t[e+0]=o,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(c===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(h!==v||o!==d||l!==f||u!==p){let g=1-c;const m=o*d+l*f+u*p+h*v,x=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const T=Math.sqrt(b),S=Math.atan2(T,m*x);g=Math.sin(g*S)/T,c=Math.sin(c*S)/T}const _=c*x;if(o=o*g+d*_,l=l*g+f*_,u=u*g+p*_,h=h*g+v*_,g===1-c){const T=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=T,l*=T,u*=T,h*=T}}t[e]=o,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=c*p+u*h+o*f-l*d,t[e+1]=o*p+u*d+l*h-c*f,t[e+2]=l*p+u*f+c*d-o*h,t[e+3]=u*p-c*h-o*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),h=c(r/2),d=o(n/2),f=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],c=e[5],o=e[9],l=e[2],u=e[6],h=e[10],d=n+c+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-o)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>c&&n>h){const f=2*Math.sqrt(1+n-c-h);this._w=(u-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(c>h){const f=2*Math.sqrt(1+c-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+u)/f}else{const f=2*Math.sqrt(1+h-n-c);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,c=e._x,o=e._y,l=e._z,u=e._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let c=a*t._w+n*t._x+s*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const o=1-c*c;if(o<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),u=Math.atan2(l,c),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,c=t.z,o=t.w,l=2*(a*s-c*n),u=2*(c*e-r*s),h=2*(r*n-a*e);return this.x=e+o*l+a*h-c*u,this.y=n+o*u+c*l-r*h,this.z=s+o*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,c=e.y,o=e.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new P,Tl=new Dn;class hi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),or.subVectors(this.max,Ps),Vi.subVectors(t.a,Ps),Wi.subVectors(t.b,Ps),$i.subVectors(t.c,Ps),ei.subVectors(Wi,Vi),ni.subVectors($i,Wi),mi.subVectors(Vi,$i);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-mi.z,mi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,mi.z,0,-mi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-mi.y,mi.x,0];return!Fa(e,Vi,Wi,$i,or)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,Vi,Wi,$i,or))?!1:(cr.crossVectors(ei,ni),e=[cr.x,cr.y,cr.z],Fa(e,Vi,Wi,$i,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new P,new P,new P,new P,new P,new P,new P,new P],Tn=new P,ar=new hi,Vi=new P,Wi=new P,$i=new P,ei=new P,ni=new P,mi=new P,Ps=new P,or=new P,cr=new P,gi=new P;function Fa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);const c=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),o=t.dot(gi),l=e.dot(gi),u=n.dot(gi);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}const dp=new hi,Rs=new P,za=new P;class Ni{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);const e=Rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(za)),this.expandByPoint(Rs.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new P,Ga=new P,lr=new P,ii=new P,Ha=new P,hr=new P,Va=new P;class Vc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ga.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Ga);const r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),c=ii.dot(this.direction),o=-ii.dot(lr),l=ii.lengthSq(),u=Math.abs(1-a*a);let h,d,f,p;if(u>0)if(h=a*o-c,d=a*c-o,p=r*u,h>=0)if(d>=-p)if(d<=p){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*c)+d*(a*h+d+2*o)+l}else d=r,h=Math.max(0,-(a*d+c)),f=-h*h+d*(d+2*o)+l;else d=-r,h=Math.max(0,-(a*d+c)),f=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-a*r+c)),d=h>0?-r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+l):(h=Math.max(0,-(a*r+c)),d=h>0?r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+c)),f=-h*h+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ga).addScaledVector(lr,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,c,o;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(c=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h):(c=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Ha.subVectors(e,t),hr.subVectors(n,t),Va.crossVectors(Ha,hr);let a=this.direction.dot(Va),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;ii.subVectors(this.origin,t);const o=c*this.direction.dot(hr.crossVectors(ii,hr));if(o<0)return null;const l=c*this.direction.dot(Ha.cross(ii));if(l<0||o+l>a)return null;const u=-c*ii.dot(Va);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,n,s,r,a,c,o,l,u,h,d,f,p,v,g){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,o,l,u,h,d,f,p,v,g)}set(t,e,n,s,r,a,c,o,l,u,h,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=c,m[13]=o,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),a=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,p=c*u,v=c*h;e[0]=o*u,e[4]=-o*h,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-c*o,e[2]=v-d*l,e[6]=p+f*l,e[10]=a*o}else if(t.order==="YXZ"){const d=o*u,f=o*h,p=l*u,v=l*h;e[0]=d+v*c,e[4]=p*c-f,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-c,e[2]=f*c-p,e[6]=v+d*c,e[10]=a*o}else if(t.order==="ZXY"){const d=o*u,f=o*h,p=l*u,v=l*h;e[0]=d-v*c,e[4]=-a*h,e[8]=p+f*c,e[1]=f+p*c,e[5]=a*u,e[9]=v-d*c,e[2]=-a*l,e[6]=c,e[10]=a*o}else if(t.order==="ZYX"){const d=a*u,f=a*h,p=c*u,v=c*h;e[0]=o*u,e[4]=p*l-f,e[8]=d*l+v,e[1]=o*h,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=c*o,e[10]=a*o}else if(t.order==="YZX"){const d=a*o,f=a*l,p=c*o,v=c*l;e[0]=o*u,e[4]=v-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-c*u,e[2]=-l*u,e[6]=f*h+p,e[10]=d-v*h}else if(t.order==="XZY"){const d=a*o,f=a*l,p=c*o,v=c*l;e[0]=o*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=c*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,n){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),si.crossVectors(n,hn),si.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),si.crossVectors(n,hn)),si.normalize(),ur.crossVectors(hn,si),s[0]=si.x,s[4]=ur.x,s[8]=hn.x,s[1]=si.y,s[5]=ur.y,s[9]=hn.y,s[2]=si.z,s[6]=ur.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],b=n[7],_=n[11],T=n[15],S=s[0],E=s[4],A=s[8],R=s[12],y=s[1],M=s[5],L=s[9],k=s[13],D=s[2],B=s[6],F=s[10],j=s[14],U=s[3],J=s[7],nt=s[11],st=s[15];return r[0]=a*S+c*y+o*D+l*U,r[4]=a*E+c*M+o*B+l*J,r[8]=a*A+c*L+o*F+l*nt,r[12]=a*R+c*k+o*j+l*st,r[1]=u*S+h*y+d*D+f*U,r[5]=u*E+h*M+d*B+f*J,r[9]=u*A+h*L+d*F+f*nt,r[13]=u*R+h*k+d*j+f*st,r[2]=p*S+v*y+g*D+m*U,r[6]=p*E+v*M+g*B+m*J,r[10]=p*A+v*L+g*F+m*nt,r[14]=p*R+v*k+g*j+m*st,r[3]=x*S+b*y+_*D+T*U,r[7]=x*E+b*M+_*B+T*J,r[11]=x*A+b*L+_*F+T*nt,r[15]=x*R+b*k+_*j+T*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],c=t[5],o=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*o*h-s*l*h-r*c*d+n*l*d+s*c*f-n*o*f)+v*(+e*o*f-e*l*d+r*a*d-s*a*f+s*l*u-r*o*u)+g*(+e*l*h-e*c*f-r*a*h+n*a*f+r*c*u-n*l*u)+m*(-s*c*u-e*o*h+e*c*d+s*a*h-n*a*d+n*o*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=h*g*l-v*d*l+v*o*f-c*g*f-h*o*m+c*d*m,b=p*d*l-u*g*l-p*o*f+a*g*f+u*o*m-a*d*m,_=u*v*l-p*h*l+p*c*f-a*v*f-u*c*m+a*h*m,T=p*h*o-u*v*o-p*c*d+a*v*d+u*c*g-a*h*g,S=e*x+n*b+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=x*E,t[1]=(v*d*r-h*g*r-v*s*f+n*g*f+h*s*m-n*d*m)*E,t[2]=(c*g*r-v*o*r+v*s*l-n*g*l-c*s*m+n*o*m)*E,t[3]=(h*o*r-c*d*r-h*s*l+n*d*l+c*s*f-n*o*f)*E,t[4]=b*E,t[5]=(u*g*r-p*d*r+p*s*f-e*g*f-u*s*m+e*d*m)*E,t[6]=(p*o*r-a*g*r-p*s*l+e*g*l+a*s*m-e*o*m)*E,t[7]=(a*d*r-u*o*r+u*s*l-e*d*l-a*s*f+e*o*f)*E,t[8]=_*E,t[9]=(p*h*r-u*v*r-p*n*f+e*v*f+u*n*m-e*h*m)*E,t[10]=(a*v*r-p*c*r+p*n*l-e*v*l-a*n*m+e*c*m)*E,t[11]=(u*c*r-a*h*r-u*n*l+e*h*l+a*n*f-e*c*f)*E,t[12]=T*E,t[13]=(u*v*s-p*h*s+p*n*d-e*v*d-u*n*g+e*h*g)*E,t[14]=(p*c*s-a*v*s-p*n*o+e*v*o+a*n*g-e*c*g)*E,t[15]=(a*h*s-u*c*s+u*n*o-e*h*o-a*n*d+e*c*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,c=t.y,o=t.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,c=e._z,o=e._w,l=r+r,u=a+a,h=c+c,d=r*l,f=r*u,p=r*h,v=a*u,g=a*h,m=c*h,x=o*l,b=o*u,_=o*h,T=n.x,S=n.y,E=n.z;return s[0]=(1-(v+m))*T,s[1]=(f+_)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(p+b)*E,s[9]=(g-x)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Xi.set(s[0],s[1],s[2]).length();const a=Xi.set(s[4],s[5],s[6]).length(),c=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const l=1/r,u=1/a,h=1/c;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,e.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,a,c=Xn){const o=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,p;if(c===Xn)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(c===ra)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,c=Xn){const o=this.elements,l=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*l,f=(n+s)*u;let p,v;if(c===Xn)p=(a+r)*h,v=-2*h;else if(c===ra)p=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*u,o[9]=0,o[13]=-f,o[2]=0,o[6]=0,o[10]=v,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new P,En=new Yt,fp=new P(0,0,0),pp=new P(1,1,1),si=new P,ur=new P,hn=new P,El=new Yt,wl=new Dn;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mp=0;const Cl=new P,ji=new Dn,Fn=new Yt,dr=new P,ks=new P,gp=new P,vp=new Dn,Al=new P(1,0,0),Pl=new P(0,1,0),Rl=new P(0,0,1),kl={type:"added"},xp={type:"removed"},Ki={type:"childadded",child:null},Wa={type:"childremoved",child:null};class _e extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new P,e=new bn,n=new Dn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Vt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ks,dr,this.up):Fn.lookAt(dr,ks,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Fn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){const h=o[l];r(t.shapes,h)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(t.materials,this.material[o]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const o=this.animations[c];s.animations.push(r(t.animations,o))}}if(e){const c=a(t.geometries),o=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(c){const o=[];for(const l in c){const u=c[l];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new P(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new P,zn=new P,$a=new P,Gn=new P,qi=new P,Yi=new P,Il=new P,Xa=new P,ja=new P,Ka=new P,qa=new le,Ya=new le,Ja=new le;class _n{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),zn.subVectors(n,e),$a.subVectors(t,e);const a=wn.dot(wn),c=wn.dot(zn),o=wn.dot($a),l=zn.dot(zn),u=zn.dot($a),h=a*l-c*c;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*o-c*u)*d,p=(a*u-c*o)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,c,o){return this.getBarycoord(t,e,n,s,Gn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Gn.x),o.addScaledVector(a,Gn.y),o.addScaledVector(c,Gn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return qa.setScalar(0),Ya.setScalar(0),Ja.setScalar(0),qa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qa,r.x),a.addScaledVector(Ya,r.y),a.addScaledVector(Ja,r.z),a}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),zn.subVectors(t,e),wn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),wn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,c;qi.subVectors(s,n),Yi.subVectors(r,n),Xa.subVectors(t,n);const o=qi.dot(Xa),l=Yi.dot(Xa);if(o<=0&&l<=0)return e.copy(n);ja.subVectors(t,s);const u=qi.dot(ja),h=Yi.dot(ja);if(u>=0&&h<=u)return e.copy(s);const d=o*h-u*l;if(d<=0&&o>=0&&u<=0)return a=o/(o-u),e.copy(n).addScaledVector(qi,a);Ka.subVectors(t,r);const f=qi.dot(Ka),p=Yi.dot(Ka);if(p>=0&&f<=p)return e.copy(r);const v=f*l-o*p;if(v<=0&&l>=0&&p<=0)return c=l/(l-p),e.copy(n).addScaledVector(Yi,c);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Il.subVectors(r,s),c=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Il,c);const m=1/(g+v+d);return a=v*m,c=d*m,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Hc(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return re.fromWorkingColorSpace(ze.copy(this),t),Math.round(De(ze.r*255,0,255))*65536+Math.round(De(ze.g*255,0,255))*256+Math.round(De(ze.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),c=Math.min(n,s,r);let o,l;const u=(c+a)/2;if(c===a)o=0,l=0;else{const h=a-c;switch(l=u<=.5?h/(a+c):h/(2-a-c),a){case n:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-n)/h+2;break;case r:o=(n-s)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ge){re.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(fr);const n=Xs(ri.h,fr.h,e),s=Xs(ri.s,fr.s,e),r=Xs(ri.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Mt;Mt.NAMES=Mu;let _p=0;class ui extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=ki,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Io,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const c in r){const o=r[c];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _a extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new P,pr=new rt;class We{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}}class Su extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tu extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yp=0;const gn=new Yt,Qa=new _e,Ji=new P,un=new hi,Is=new hi,ke=new P;class xe extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xu(t)?Tu:Su)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Wt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const c=e[r];Is.setFromBufferAttribute(c),this.morphTargetsRelative?(ke.addVectors(un.min,Is.min),un.expandByPoint(ke),ke.addVectors(un.max,Is.max),un.expandByPoint(ke)):(un.expandByPoint(Is.min),un.expandByPoint(Is.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const c=e[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)ke.fromBufferAttribute(c,l),o&&(Ji.fromBufferAttribute(t,l),ke.add(Ji)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),c=[],o=[];for(let A=0;A<n.count;A++)c[A]=new P,o[A]=new P;const l=new P,u=new P,h=new P,d=new rt,f=new rt,p=new rt,v=new P,g=new P;function m(A,R,y){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),u.sub(l),h.sub(l),f.sub(d),p.sub(d);const M=1/(f.x*p.y-p.x*f.y);isFinite(M)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(M),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(M),c[A].add(v),c[R].add(v),c[y].add(v),o[A].add(g),o[R].add(g),o[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,R=x.length;A<R;++A){const y=x[A],M=y.start,L=y.count;for(let k=M,D=M+L;k<D;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const b=new P,_=new P,T=new P,S=new P;function E(A){T.fromBufferAttribute(s,A),S.copy(T);const R=c[A];b.copy(R),b.sub(T.multiplyScalar(T.dot(R))).normalize(),_.crossVectors(S,R);const M=_.dot(o[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,M)}for(let A=0,R=x.length;A<R;++A){const y=x[A],M=y.start,L=y.count;for(let k=M,D=M+L;k<D;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,c=new P,o=new P,l=new P,u=new P,h=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),c.fromBufferAttribute(n,p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.add(u),o.add(u),l.add(u),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(c,o){const l=c.array,u=c.itemSize,h=c.normalized,d=new l.constructor(o.length*u);let f=0,p=0;for(let v=0,g=o.length;v<g;v++){c.isInterleavedBufferAttribute?f=o[v]*c.data.stride+c.offset:f=o[v]*u;for(let m=0;m<u;m++)d[p++]=l[f++]}return new We(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,s=this.attributes;for(const c in s){const o=s[c],l=t(o,n);e.setAttribute(c,l)}const r=this.morphAttributes;for(const c in r){const o=[],l=r[c];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);o.push(f)}e.morphAttributes[c]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,o=a.length;c<o;c++){const l=a[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const o in n){const l=n[o];t.data.attributes[o]=l.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[o]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new Yt,vi=new Vc,mr=new Ni,Dl=new P,gr=new P,vr=new P,xr=new P,to=new P,_r=new P,Ul=new P,yr=new P;class Pt extends _e{constructor(t=new xe,e=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const c=this.morphTargetInfluences;if(r&&c){_r.set(0,0,0);for(let o=0,l=r.length;o<l;o++){const u=c[o],h=r[o];u!==0&&(to.fromBufferAttribute(h,t),a?_r.addScaledVector(to,u):_r.addScaledVector(to.sub(e),u))}e.add(_r)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(mr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(mr,Dl)===null||vi.origin.distanceToSquared(Dl)>(t.far-t.near)**2))&&(Ll.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,T=b;_<T;_+=3){const S=c.getX(_),E=c.getX(_+1),A=c.getX(_+2);s=br(this,m,t,n,l,u,h,S,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=c.getX(g),b=c.getX(g+1),_=c.getX(g+2);s=br(this,a,t,n,l,u,h,x,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,T=b;_<T;_+=3){const S=_,E=_+1,A=_+2;s=br(this,m,t,n,l,u,h,S,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,b=g+1,_=g+2;s=br(this,a,t,n,l,u,h,x,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function bp(i,t,e,n,s,r,a,c){let o;if(t.side===Je?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,t.side===Yn,c),o===null)return null;yr.copy(c),yr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(yr);return l<e.near||l>e.far?null:{distance:l,point:yr.clone(),object:i}}function br(i,t,e,n,s,r,a,c,o,l){i.getVertexPosition(c,gr),i.getVertexPosition(o,vr),i.getVertexPosition(l,xr);const u=bp(i,t,e,n,gr,vr,xr,Ul);if(u){const h=new P;_n.getBarycoord(Ul,gr,vr,xr,h),s&&(u.uv=_n.getInterpolatedAttribute(s,c,o,l,h,new rt)),r&&(u.uv1=_n.getInterpolatedAttribute(r,c,o,l,h,new rt)),a&&(u.normal=_n.getInterpolatedAttribute(a,c,o,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:c,b:o,c:l,normal:new P,materialIndex:0};_n.getNormal(gr,vr,xr,d.normal),u.face=d,u.barycoord=h}return u}class tn extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],l=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function p(v,g,m,x,b,_,T,S,E,A,R){const y=_/E,M=T/A,L=_/2,k=T/2,D=S/2,B=E+1,F=A+1;let j=0,U=0;const J=new P;for(let nt=0;nt<F;nt++){const st=nt*M-k;for(let Rt=0;Rt<B;Rt++){const At=Rt*y-L;J[v]=At*x,J[g]=st*b,J[m]=D,l.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=S>0?1:-1,u.push(J.x,J.y,J.z),h.push(Rt/E),h.push(1-nt/A),j+=1}}for(let nt=0;nt<A;nt++)for(let st=0;st<E;st++){const Rt=d+st+B*nt,At=d+st+B*(nt+1),N=d+(st+1)+B*(nt+1),W=d+(st+1)+B*nt;o.push(Rt,At,W),o.push(At,N,W),U+=6}c.addGroup(f,U,R),f+=U,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=_s(i[e]);for(const s in n)t[s]=n[s]}return t}function Mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const oa={clone:_s,merge:qe};var Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wu extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new P,Nl=new rt,Ol=new rt;class Ye extends wu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Nl,Ol),e.subVectors(Ol,Nl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}const c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Qi=1;class Ep extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(Zi,Qi,t,e);s.layers=this.layers,this.add(s);const r=new Ye(Zi,Qi,t,e);r.layers=this.layers,this.add(r);const a=new Ye(Zi,Qi,t,e);a.layers=this.layers,this.add(a);const c=new Ye(Zi,Qi,t,e);c.layers=this.layers,this.add(c);const o=new Ye(Zi,Qi,t,e);o.layers=this.layers,this.add(o);const l=new Ye(Zi,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,c,o]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,c,o,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,c),t.setRenderTarget(n,3,s),t.render(e,o),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Cu extends Ve{constructor(t,e,n,s,r,a,c,o,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wp extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:jn});r.uniforms.tEquirect.value=e;const a=new Pt(s,r),c=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Cn),new Ep(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const eo=new P,Cp=new P,Ap=new Vt;class Si{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=eo.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Ni,Mr=new P;class Wc{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,r=s[0],a=s[1],c=s[2],o=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],p=s[9],v=s[10],g=s[11],m=s[12],x=s[13],b=s[14],_=s[15];if(n[0].setComponents(o-r,d-l,g-f,_-m).normalize(),n[1].setComponents(o+r,d+l,g+f,_+m).normalize(),n[2].setComponents(o+a,d+u,g+p,_+x).normalize(),n[3].setComponents(o-a,d-u,g-p,_-x).normalize(),n[4].setComponents(o-c,d-h,g-v,_-b).normalize(),e===Xn)n[5].setComponents(o+c,d+h,g+v,_+b).normalize();else if(e===ra)n[5].setComponents(c,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Au(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pp(i){const t=new WeakMap;function e(c,o){const l=c.array,u=c.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,l,u),c.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,o,l){const u=o.array,h=o.updateRanges;if(i.bindBuffer(l,c),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const o=t.get(c);o&&(i.deleteBuffer(o.buffer),t.delete(c))}function a(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const l=t.get(c);if(l===void 0)t.set(c,e(c,o));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,o),l.version=c.version}}return{get:s,remove:r,update:a}}class on extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,h=t/c,d=e/o,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const x=m*d-a;for(let b=0;b<l;b++){const _=b*h-r;p.push(_,-x,0),v.push(0,0,1),g.push(b/c),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let x=0;x<c;x++){const b=x+l*m,_=x+l*(m+1),T=x+1+l*(m+1),S=x+1+l*m;f.push(b,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}var Rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`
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
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,P0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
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
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,bm=`#if defined( TONE_MAPPING )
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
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
}`,Gm=`uniform float scale;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Rp,alphahash_pars_fragment:kp,alphamap_fragment:Ip,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Up,aomap_fragment:Np,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:Fp,begin_vertex:zp,beginnormal_vertex:Gp,bsdfs:Hp,iridescence_fragment:Vp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Kp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Jp,color_vertex:Zp,common:Qp,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:c0,envmap_common_pars_fragment:l0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:x0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:y0,lights_pars_begin:b0,lights_toon_fragment:S0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:w0,lights_physical_fragment:C0,lights_physical_pars_fragment:A0,lights_fragment_begin:P0,lights_fragment_maps:R0,lights_fragment_end:k0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:U0,map_fragment:N0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:F0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:G0,morphinstance_vertex:H0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:$0,morphtarget_vertex:X0,normal_fragment_begin:j0,normal_fragment_maps:K0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:J0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:cm,roughnessmap_fragment:lm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:vm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:ym,tonemapping_fragment:bm,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:wm,uv_vertex:Cm,worldpos_vertex:Am,background_vert:Pm,background_frag:Rm,backgroundCube_vert:km,backgroundCube_frag:Im,cube_vert:Lm,cube_frag:Dm,depth_vert:Um,depth_frag:Nm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:Fm,equirect_frag:zm,linedashed_vert:Gm,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Wm,meshlambert_vert:$m,meshlambert_frag:Xm,meshmatcap_vert:jm,meshmatcap_frag:Km,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Jm,meshphong_frag:Zm,meshphysical_vert:Qm,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:cg},lt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},kn={basic:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:qe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:qe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:qe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:qe([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:qe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:qe([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:qe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:qe([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:qe([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:qe([lt.lights,lt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};kn.physical={uniforms:qe([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Sr={r:0,b:0,g:0},_i=new bn,lg=new Yt;function hg(i,t,e,n,s,r,a){const c=new Mt(0);let o=r===!0?0:1,l,u,h=null,d=0,f=null;function p(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function v(x){let b=!1;const _=p(x);_===null?m(c,o):_&&_.isColor&&(m(_,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,b){const _=p(b);_&&(_.isCubeTexture||_.mapping===va)?(u===void 0&&(u=new Pt(new tn(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:_s(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_i.copy(b.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(_i)),u.material.toneMapped=re.getTransfer(_.colorSpace)!==ge,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pt(new on(2,2),new ye({name:"BackgroundMaterial",uniforms:_s(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=re.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Sr,Eu(i)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,b,a)}return{getClearColor:function(){return c},setClearColor:function(x,b=1){c.set(x),o=b,m(c,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(c,o)},render:v,addToRenderList:g}}function ug(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function c(y,M,L,k,D){let B=!1;const F=h(k,L,M);r!==F&&(r=F,l(r.object)),B=f(y,k,L,D),B&&p(y,k,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(y,M,L,k),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function o(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,M,L){const k=L.wireframe===!0;let D=n[y.id];D===void 0&&(D={},n[y.id]=D);let B=D[M.id];B===void 0&&(B={},D[M.id]=B);let F=B[k];return F===void 0&&(F=d(o()),B[k]=F),F}function d(y){const M=[],L=[],k=[];for(let D=0;D<e;D++)M[D]=0,L[D]=0,k[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:L,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,M,L,k){const D=r.attributes,B=M.attributes;let F=0;const j=L.getAttributes();for(const U in j)if(j[U].location>=0){const nt=D[U];let st=B[U];if(st===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function p(y,M,L,k){const D={},B=M.attributes;let F=0;const j=L.getAttributes();for(const U in j)if(j[U].location>=0){let nt=B[U];nt===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),D[U]=st,F++}r.attributes=D,r.attributesNum=F,r.index=k}function v(){const y=r.newAttributes;for(let M=0,L=y.length;M<L;M++)y[M]=0}function g(y){m(y,0)}function m(y,M){const L=r.newAttributes,k=r.enabledAttributes,D=r.attributeDivisors;L[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),D[y]!==M&&(i.vertexAttribDivisor(y,M),D[y]=M)}function x(){const y=r.newAttributes,M=r.enabledAttributes;for(let L=0,k=M.length;L<k;L++)M[L]!==y[L]&&(i.disableVertexAttribArray(L),M[L]=0)}function b(y,M,L,k,D,B,F){F===!0?i.vertexAttribIPointer(y,M,L,D,B):i.vertexAttribPointer(y,M,L,k,D,B)}function _(y,M,L,k){v();const D=k.attributes,B=L.getAttributes(),F=M.defaultAttributeValues;for(const j in B){const U=B[j];if(U.location>=0){let J=D[j];if(J===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const nt=J.normalized,st=J.itemSize,Rt=t.get(J);if(Rt===void 0)continue;const At=Rt.buffer,N=Rt.type,W=Rt.bytesPerElement,Y=N===i.INT||N===i.UNSIGNED_INT||J.gpuType===Dc;if(J.isInterleavedBufferAttribute){const tt=J.data,yt=tt.stride,ht=J.offset;if(tt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<U.locationSize;Ft++)m(U.location+Ft,tt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ft=0;Ft<U.locationSize;Ft++)g(U.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Ft=0;Ft<U.locationSize;Ft++)b(U.location+Ft,st/U.locationSize,N,nt,yt*W,(ht+st/U.locationSize*Ft)*W,Y)}else{if(J.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt,J.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let tt=0;tt<U.locationSize;tt++)g(U.location+tt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let tt=0;tt<U.locationSize;tt++)b(U.location+tt,st/U.locationSize,N,nt,st*W,st/U.locationSize*tt*W,Y)}}else if(F!==void 0){const nt=F[j];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(U.location,nt);break;case 3:i.vertexAttrib3fv(U.location,nt);break;case 4:i.vertexAttrib4fv(U.location,nt);break;default:i.vertexAttrib1fv(U.location,nt)}}}}x()}function T(){A();for(const y in n){const M=n[y];for(const L in M){const k=M[L];for(const D in k)u(k[D].object),delete k[D];delete M[L]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const M=n[y.id];for(const L in M){const k=M[L];for(const D in k)u(k[D].object),delete k[D];delete M[L]}delete n[y.id]}function E(y){for(const M in n){const L=n[M];if(L[y.id]===void 0)continue;const k=L[y.id];for(const D in k)u(k[D].object),delete k[D];delete L[y.id]}}function A(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:A,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function dg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function c(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function o(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)a(l[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v];for(let v=0;v<d.length;v++)e.update(p,n,d[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=o}function fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const A=E===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!A)}function o(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=o(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function pg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Si,c=new Vt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,b=x*4;let _=m.clippingState||null;o.value=_,_=u(p,d,b,f);for(let T=0;T!==b;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=o.value,p!==!0||g===null){const m=f+v*4,x=d.matrixWorldInverse;c.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=f;b!==v;++b,_+=4)a.copy(h[b]).applyMatrix4(x,c),a.normal.toArray(g,_),g[_+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function mg(i){let t=new WeakMap;function e(a,c){return c===zo?a.mapping=ps:c===Go&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){const c=a.mapping;if(c===zo||c===Go)if(t.has(a)){const o=t.get(a).texture;return e(o,a.mapping)}else{const o=a.image;if(o&&o.height>0){const l=new wp(o.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const c=a.target;c.removeEventListener("dispose",s);const o=t.get(c);o!==void 0&&(t.delete(c),o.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ya extends wu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,c=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,Bl=[.125,.215,.35,.446,.526,.582],wi=20,no=new ya,Fl=new Mt;let io=null,so=0,ro=0,ao=!1;const Ti=(1+Math.sqrt(5))/2,ts=1/Ti,zl=[new P(-Ti,ts,0),new P(Ti,ts,0),new P(-ts,0,Ti),new P(ts,0,Ti),new P(0,Ti,-ts),new P(0,Ti,ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){io=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(io,so,ro),this._renderer.xr.enabled=ao,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),io=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ln,format:Pn,colorSpace:Qn,depthBuffer:!1},s=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=vg(r,t,e)}return s}_compileMaterial(t){const e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,no)}_sceneToCubeUV(t,e,n,s){const c=new Ye(90,1,e,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Fl),u.toneMapping=Kn,u.autoClear=!1;const f=new _a({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),p=new Pt(new tn,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Fl),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(c.up.set(0,o[m],0),c.lookAt(l[m],0,0)):x===1?(c.up.set(0,0,o[m]),c.lookAt(0,l[m],0)):(c.up.set(0,o[m],0),c.lookAt(0,0,l[m]));const b=this._cubeSize;Tr(s,x*b,m>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=t;const o=this._cubeSize;Tr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(a,no)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=zl[(s-r-1)%zl.length];this._blur(t,r-1,r,a,c)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,c){const o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Pt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wi-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):wi;g>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wi}`);const m=[];let x=0;for(let E=0;E<wi;++E){const A=E/v,R=Math.exp(-A*A/2);m.push(R),E===0?x+=R:E<g&&(x+=2*R)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);const{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;const _=this._sizeLods[s],T=3*_*(s>b-cs?s-b+cs:0),S=4*(this._cubeSize-_);Tr(e,T,S,3*_,2*_),o.setRenderTarget(e),o.render(h,no)}}function gg(i){const t=[],e=[],n=[];let s=i;const r=i-cs+1+Bl.length;for(let a=0;a<r;a++){const c=Math.pow(2,s);e.push(c);let o=1/c;a>i-cs?o=Bl[a-i+cs-1]:a===0&&(o=0),n.push(o);const l=1/(c-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*f),b=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,A=S>2?0:-1,R=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(R,v*p*S),b.set(d,g*p*S);const y=[S,S,S,S,S,S];_.set(y,m*p*S)}const T=new xe;T.setAttribute("position",new We(x,v)),T.setAttribute("uv",new We(b,g)),T.setAttribute("faceIndex",new We(_,m)),t.push(T),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(i,t,e){const n=new dn(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vg(i,t,e){const n=new Float32Array(wi),s=new P(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$c(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Hl(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Vl(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function $c(){return`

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
	`}function xg(i){let t=new WeakMap,e=null;function n(c){if(c&&c.isTexture){const o=c.mapping,l=o===zo||o===Go,u=o===ps||o===ms;if(l||u){let h=t.get(c);const d=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return e===null&&(e=new gc(i)),h=l?e.fromEquirectangular(c,h):e.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),h.texture;if(h!==void 0)return h.texture;{const f=c.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new gc(i)),h=l?e.fromEquirectangular(c):e.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),c.addEventListener("dispose",r),h.texture):null}}}return c}function s(c){let o=0;const l=6;for(let u=0;u<l;u++)c[u]!==void 0&&o++;return o===l}function r(c){const o=c.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function _g(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);for(const p in d.morphAttributes){const v=d.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function o(h){const d=h.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const p in f){const v=f[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let b=0,_=x.length;b<_;b+=3){const T=x[b+0],S=x[b+1],E=x[b+2];d.push(T,S,S,E,E,T)}}else if(p!==void 0){const x=p.array;v=p.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const T=b+0,S=b+1,E=b+2;d.push(T,S,S,E,E,T)}}else return;const g=new(xu(d)?Tu:Su)(d,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:c,update:o,getWireframeAttribute:u}}function bg(i,t,e){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/a,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,t,e){const n=new WeakMap,s=new le;function r(a,c,o){const l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(c);if(d===void 0||d.count!==h){let y=function(){A.dispose(),n.delete(c),c.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const p=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let T=c.attributes.position.count*_,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*S*4*h),A=new yu(E,T,S,h);A.type=In,A.needsUpdate=!0;const R=_*4;for(let M=0;M<h;M++){const L=m[M],k=x[M],D=b[M],B=T*S*4*M;for(let F=0;F<L.count;F++){const j=F*R;p===!0&&(s.fromBufferAttribute(L,F),E[B+j+0]=s.x,E[B+j+1]=s.y,E[B+j+2]=s.z,E[B+j+3]=0),v===!0&&(s.fromBufferAttribute(k,F),E[B+j+4]=s.x,E[B+j+5]=s.y,E[B+j+6]=s.z,E[B+j+7]=0),g===!0&&(s.fromBufferAttribute(D,F),E[B+j+8]=s.x,E[B+j+9]=s.y,E[B+j+10]=s.z,E[B+j+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new rt(T,S)},n.set(c,d),c.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=c.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",v),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tg(i,t,e,n){let s=new WeakMap;function r(o){const l=n.render.frame,u=o.geometry,h=t.get(o,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),s.get(o)!==l&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){const d=o.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function c(o){const l=o.target;l.removeEventListener("dispose",c),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Pu extends Ve{constructor(t,e,n,s,r,a,c,o,l,u=ls){if(u!==ls&&u!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ls&&(n=Li),n===void 0&&u===vs&&(n=gs),super(null,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:an,this.minFilter=o!==void 0?o:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ru=new Ve,Wl=new Pu(1,1),ku=new yu,Iu=new up,Lu=new Cu,$l=[],Xl=[],jl=new Float32Array(16),Kl=new Float32Array(9),ql=new Float32Array(4);function Ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=$l[s];if(r===void 0&&(r=new Float32Array(s),$l[s]=r),t!==0){n.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,i[a].toArray(r,c)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ba(i,t){let e=Xl[t];e===void 0&&(e=new Int32Array(t),Xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;ql.set(n),i.uniformMatrix2fv(this.addr,!1,ql),Re(e,n)}}function Rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;Kl.set(n),i.uniformMatrix3fv(this.addr,!1,Kl),Re(e,n)}}function kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;jl.set(n),i.uniformMatrix4fv(this.addr,!1,jl),Re(e,n)}}function Ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wl.compareFunction=vu,r=Wl):r=Ru,e.setTexture2D(t||r,s)}function Gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Iu,s)}function Hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lu,s)}function Vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ku,s)}function Wg(i){switch(i){case 5126:return Eg;case 35664:return wg;case 35665:return Cg;case 35666:return Ag;case 35674:return Pg;case 35675:return Rg;case 35676:return kg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Og;case 36295:return Bg;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}function $g(i,t){i.uniform1fv(this.addr,t)}function Xg(i,t){const e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function jg(i,t){const e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){const e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){const e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yg(i,t){const e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jg(i,t){const e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function Qg(i,t){i.uniform2iv(this.addr,t)}function t1(i,t){i.uniform3iv(this.addr,t)}function e1(i,t){i.uniform4iv(this.addr,t)}function n1(i,t){i.uniform1uiv(this.addr,t)}function i1(i,t){i.uniform2uiv(this.addr,t)}function s1(i,t){i.uniform3uiv(this.addr,t)}function r1(i,t){i.uniform4uiv(this.addr,t)}function a1(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ru,r[a])}function o1(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Iu,r[a])}function c1(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Lu,r[a])}function l1(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ku,r[a])}function h1(i){switch(i){case 5126:return $g;case 35664:return Xg;case 35665:return jg;case 35666:return Kg;case 35674:return qg;case 35675:return Yg;case 35676:return Jg;case 5124:case 35670:return Zg;case 35667:case 35671:return Qg;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}class u1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}}class d1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h1(e.type)}}class f1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const c=s[r];c.setValue(t,e[c.id],n)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function Yl(i,t){i.seq.push(t),i.map[t.id]=t}function p1(i,t,e){const n=i.name,s=n.length;for(oo.lastIndex=0;;){const r=oo.exec(n),a=oo.lastIndex;let c=r[1];const o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Yl(e,l===void 0?new u1(c,i,t):new d1(c,i,t));break}else{let h=e.map[c];h===void 0&&(h=new f1(c),Yl(e,h)),e=h}}}class Xr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);p1(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const c=e[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(t,o.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Jl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const m1=37297;let g1=0;function v1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const c=a+1;n.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return n.join(`
`)}function x1(i){const t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(i);let n;switch(t===e?n="":t===sa&&e===ia?n="LinearDisplayP3ToLinearSRGB":t===ia&&e===sa&&(n="LinearSRGBToLinearDisplayP3"),i){case Qn:case xa:return[n,"LinearTransferOETF"];case Ge:case Gc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Zl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v1(i.getShaderSource(t),a)}else return s}function _1(i,t){const e=x1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function y1(i,t){let e;switch(t){case Mf:e="Linear";break;case Sf:e="Reinhard";break;case Tf:e="Cineon";break;case Ef:e="ACESFilmic";break;case Cf:e="AgX";break;case Af:e="Neutral";break;case wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new P;function b1(){re.getLuminanceCoefficients(Er);const i=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function S1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:c}}return e}function Vs(i){return i!==""}function Ql(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(E1,C1)}const w1=new Map;function C1(i,t){let e=Ht[t];if(e===void 0){const n=w1.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}const A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(A1,P1)}function P1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function k1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function L1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ru:t="ENVMAP_BLENDING_MULTIPLY";break;case yf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function D1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function U1(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,c=e.fragmentShader;const o=R1(e),l=k1(e),u=I1(e),h=L1(e),d=D1(e),f=M1(e),p=S1(r),v=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Vs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Vs).join(`
`),m.length>0&&(m+=`
`)):(g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Kn?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,_1("linearToOutputTexel",e.outputColorSpace),b1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),a=vc(a),a=Ql(a,e),a=th(a,e),c=vc(c),c=Ql(c,e),c=th(c,e),a=eh(a),c=eh(c),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=x+g+a,_=x+m+c,T=Jl(s,s.VERTEX_SHADER,b),S=Jl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(M){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(T).trim(),D=s.getShaderInfoLog(S).trim();let B=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,S);else{const j=Zl(s,T,"vertex"),U=Zl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+L+`
`+j+`
`+U)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||D==="")&&(F=!1);F&&(M.diagnostics={runnable:B,programLog:L,vertexShader:{log:k,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(T),s.deleteShader(S),A=new Xr(s,v),R=T1(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,m1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}let N1=0;class O1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new B1(t),e.set(t,n)),n}}class B1{constructor(t){this.id=N1++,this.code=t,this.usedTimes=0}}function F1(i,t,e,n,s,r,a){const c=new bu,o=new O1,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,k,D){const B=k.fog,F=D.geometry,j=y.isMeshStandardMaterial?k.environment:null,U=(y.isMeshStandardMaterial?e:t).get(y.envMap||j),J=U&&U.mapping===va?U.image.height:null,nt=v[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Rt=st!==void 0?st.length:0;let At=0;F.morphAttributes.position!==void 0&&(At=1),F.morphAttributes.normal!==void 0&&(At=2),F.morphAttributes.color!==void 0&&(At=3);let N,W,Y,tt;if(nt){const sn=kn[nt];N=sn.vertexShader,W=sn.fragmentShader}else N=y.vertexShader,W=y.fragmentShader,o.update(y),Y=o.getVertexShaderID(y),tt=o.getFragmentShaderID(y);const yt=i.getRenderTarget(),ht=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,$t=!!y.map,Gt=!!y.matcap,O=!!U,Xe=!!y.aoMap,Kt=!!y.lightMap,Qt=!!y.bumpMap,Ut=!!y.normalMap,pe=!!y.displacementMap,Bt=!!y.emissiveMap,I=!!y.metalnessMap,w=!!y.roughnessMap,V=y.anisotropy>0,Q=y.clearcoat>0,it=y.dispersion>0,Z=y.iridescence>0,Et=y.sheen>0,ut=y.transmission>0,gt=V&&!!y.anisotropyMap,te=Q&&!!y.clearcoatMap,at=Q&&!!y.clearcoatNormalMap,vt=Q&&!!y.clearcoatRoughnessMap,Nt=Z&&!!y.iridescenceMap,Ot=Z&&!!y.iridescenceThicknessMap,xt=Et&&!!y.sheenColorMap,qt=Et&&!!y.sheenRoughnessMap,zt=!!y.specularMap,he=!!y.specularColorMap,z=!!y.specularIntensityMap,pt=ut&&!!y.transmissionMap,K=ut&&!!y.thicknessMap,et=!!y.gradientMap,dt=!!y.alphaMap,mt=y.alphaTest>0,Jt=!!y.alphaHash,Te=!!y.extensions;let nn=Kn;y.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(nn=i.toneMapping);const ee={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:N,fragmentShader:W,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:ht,instancingColor:ht&&D.instanceColor!==null,instancingMorph:ht&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Qn,alphaToCoverage:!!y.alphaToCoverage,map:$t,matcap:Gt,envMap:O,envMapMode:O&&U.mapping,envMapCubeUVHeight:J,aoMap:Xe,lightMap:Kt,bumpMap:Qt,normalMap:Ut,displacementMap:f&&pe,emissiveMap:Bt,normalMapObjectSpace:Ut&&y.normalMapType===If,normalMapTangentSpace:Ut&&y.normalMapType===gu,metalnessMap:I,roughnessMap:w,anisotropy:V,anisotropyMap:gt,clearcoat:Q,clearcoatMap:te,clearcoatNormalMap:at,clearcoatRoughnessMap:vt,dispersion:it,iridescence:Z,iridescenceMap:Nt,iridescenceThicknessMap:Ot,sheen:Et,sheenColorMap:xt,sheenRoughnessMap:qt,specularMap:zt,specularColorMap:he,specularIntensityMap:z,transmission:ut,transmissionMap:pt,thicknessMap:K,gradientMap:et,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:Jt,combine:y.combine,mapUv:$t&&g(y.map.channel),aoMapUv:Xe&&g(y.aoMap.channel),lightMapUv:Kt&&g(y.lightMap.channel),bumpMapUv:Qt&&g(y.bumpMap.channel),normalMapUv:Ut&&g(y.normalMap.channel),displacementMapUv:pe&&g(y.displacementMap.channel),emissiveMapUv:Bt&&g(y.emissiveMap.channel),metalnessMapUv:I&&g(y.metalnessMap.channel),roughnessMapUv:w&&g(y.roughnessMap.channel),anisotropyMapUv:gt&&g(y.anisotropyMap.channel),clearcoatMapUv:te&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:qt&&g(y.sheenRoughnessMap.channel),specularMapUv:zt&&g(y.specularMap.channel),specularColorMapUv:he&&g(y.specularColorMap.channel),specularIntensityMapUv:z&&g(y.specularIntensityMap.channel),transmissionMapUv:pt&&g(y.transmissionMap.channel),thicknessMapUv:K&&g(y.thicknessMap.channel),alphaMapUv:dt&&g(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ut||V),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&($t||dt),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:nn,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Me,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function x(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(b(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){c.disableAll(),M.supportsVertexTextures&&c.enable(0),M.instancing&&c.enable(1),M.instancingColor&&c.enable(2),M.instancingMorph&&c.enable(3),M.matcap&&c.enable(4),M.envMap&&c.enable(5),M.normalMapObjectSpace&&c.enable(6),M.normalMapTangentSpace&&c.enable(7),M.clearcoat&&c.enable(8),M.iridescence&&c.enable(9),M.alphaTest&&c.enable(10),M.vertexColors&&c.enable(11),M.vertexAlphas&&c.enable(12),M.vertexUv1s&&c.enable(13),M.vertexUv2s&&c.enable(14),M.vertexUv3s&&c.enable(15),M.vertexTangents&&c.enable(16),M.anisotropy&&c.enable(17),M.alphaHash&&c.enable(18),M.batching&&c.enable(19),M.dispersion&&c.enable(20),M.batchingColor&&c.enable(21),y.push(c.mask),c.disableAll(),M.fog&&c.enable(0),M.useFog&&c.enable(1),M.flatShading&&c.enable(2),M.logarithmicDepthBuffer&&c.enable(3),M.reverseDepthBuffer&&c.enable(4),M.skinning&&c.enable(5),M.morphTargets&&c.enable(6),M.morphNormals&&c.enable(7),M.morphColors&&c.enable(8),M.premultipliedAlpha&&c.enable(9),M.shadowMapEnabled&&c.enable(10),M.doubleSided&&c.enable(11),M.flipSided&&c.enable(12),M.useDepthPacking&&c.enable(13),M.dithering&&c.enable(14),M.transmission&&c.enable(15),M.sheen&&c.enable(16),M.opaque&&c.enable(17),M.pointsUvs&&c.enable(18),M.decodeVideoTexture&&c.enable(19),M.alphaToCoverage&&c.enable(20),y.push(c.mask)}function T(y){const M=v[y.type];let L;if(M){const k=kn[M];L=oa.clone(k.uniforms)}else L=y.uniforms;return L}function S(y,M){let L;for(let k=0,D=u.length;k<D;k++){const B=u[k];if(B.cacheKey===M){L=B,++L.usedTimes;break}}return L===void 0&&(L=new U1(i,M,y,r),u.push(L)),L}function E(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){o.remove(y)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:T,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function z1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function c(h,d,f,p,v,g){const m=a(h,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function o(h,d,f,p,v,g){const m=a(h,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||G1),n.length>1&&n.sort(d||ih),s.length>1&&s.sort(d||ih)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:l}}function H1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function V1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Mt};break;case"SpotLight":e={position:new P,direction:new P,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function W1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let $1=0;function X1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j1(i){const t=new V1,e=W1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new Yt,a=new Yt;function c(l){let u=0,h=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,b=0,_=0,T=0,S=0,E=0;l.sort(X1);for(let R=0,y=l.length;R<y;R++){const M=l[R],L=M.color,k=M.intensity,D=M.distance,B=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=L.r*k,h+=L.g*k,d+=L.b*k;else if(M.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(M.sh.coefficients[F],k);E++}else if(M.isDirectionalLight){const F=t.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const j=M.shadow,U=e.get(M);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=M.shadow.matrix,x++}n.directional[f]=F,f++}else if(M.isSpotLight){const F=t.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(L).multiplyScalar(k),F.distance=D,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,n.spot[v]=F;const j=M.shadow;if(M.map&&(n.spotLightMap[T]=M.map,T++,j.updateMatrices(M),M.castShadow&&S++),n.spotLightMatrix[v]=j.matrix,M.castShadow){const U=e.get(M);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=B,_++}v++}else if(M.isRectAreaLight){const F=t.get(M);F.color.copy(L).multiplyScalar(k),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),n.rectArea[g]=F,g++}else if(M.isPointLight){const F=t.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){const j=M.shadow,U=e.get(M);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,U.shadowCameraNear=j.camera.near,U.shadowCameraFar=j.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=M.shadow.matrix,b++}n.point[p]=F,p++}else if(M.isHemisphereLight){const F=t.get(M);F.skyColor.copy(M.color).multiplyScalar(k),F.groundColor.copy(M.groundColor).multiplyScalar(k),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==x||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=f,A.pointLength=p,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=x,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=E,n.version=$1++)}function o(l,u){let h=0,d=0,f=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const b=l[m];if(b.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:c,setupView:o,state:n}}function rh(i){const t=new j1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function c(){t.setup(e)}function o(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:c,setupLightsView:o,pushLight:r,pushShadow:a}}function K1(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let c;return a===void 0?(c=new rh(i),t.set(s,[c])):r>=a.length?(c=new rh(i),a.push(c)):c=a[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}class q1 extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Y1 extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function Q1(i,t,e){let n=new Wc;const s=new rt,r=new rt,a=new le,c=new q1({depthPacking:kf}),o=new Y1,l={},u=e.maxTextureSize,h={[Yn]:Je,[Je]:Yn,[Me]:Me},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:J1,fragmentShader:Z1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new xe;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let m=this.type;this.render=function(S,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const R=i.getRenderTarget(),y=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),L=i.state;L.setBlending(jn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const k=m!==Vn&&this.type===Vn,D=m===Vn&&this.type!==Vn;for(let B=0,F=S.length;B<F;B++){const j=S[B],U=j.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const J=U.getFrameExtents();if(s.multiply(J),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,U.mapSize.y=r.y)),U.map===null||k===!0||D===!0){const st=this.type!==Vn?{minFilter:an,magFilter:an}:{};U.map!==null&&U.map.dispose(),U.map=new dn(s.x,s.y,st),U.map.texture.name=j.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const nt=U.getViewportCount();for(let st=0;st<nt;st++){const Rt=U.getViewport(st);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),L.viewport(a),U.updateMatrices(j,st),n=U.getFrustum(),_(E,A,U.camera,j,this.type)}U.isPointLightShadow!==!0&&this.type===Vn&&x(U,A),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,y,M)};function x(S,E){const A=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new dn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,f,v,null)}function b(S,E,A,R){let y=null;const M=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)y=M;else if(y=A.isPointLight===!0?o:c,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const L=y.uuid,k=E.uuid;let D=l[L];D===void 0&&(D={},l[L]=D);let B=D[k];B===void 0&&(B=y.clone(),D[k]=B,E.addEventListener("dispose",T)),y=B}if(y.visible=E.visible,y.wireframe=E.wireframe,R===Vn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=A}return y}function _(S,E,A,R,y){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Vn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const k=t.update(S),D=S.material;if(Array.isArray(D)){const B=k.groups;for(let F=0,j=B.length;F<j;F++){const U=B[F],J=D[U.materialIndex];if(J&&J.visible){const nt=b(S,J,R,y);S.onBeforeShadow(i,S,E,A,k,nt,U),i.renderBufferDirect(A,null,k,nt,S,U),S.onAfterShadow(i,S,E,A,k,nt,U)}}}else if(D.visible){const B=b(S,D,R,y);S.onBeforeShadow(i,S,E,A,k,B,null),i.renderBufferDirect(A,null,k,B,S,null),S.onAfterShadow(i,S,E,A,k,B,null)}}const L=S.children;for(let k=0,D=L.length;k<D;k++)_(L[k],E,A,R,y)}function T(S){S.target.removeEventListener("dispose",T);for(const A in l){const R=l[A],y=S.target.uuid;y in R&&(R[y].dispose(),delete R[y])}}}const tv={[Lo]:Do,[Uo]:Bo,[No]:Fo,[fs]:Oo,[Do]:Lo,[Bo]:Uo,[Fo]:No,[Oo]:fs};function ev(i){function t(){let z=!1;const pt=new le;let K=null;const et=new le(0,0,0,0);return{setMask:function(dt){K!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){z=dt},setClear:function(dt,mt,Jt,Te,nn){nn===!0&&(dt*=Te,mt*=Te,Jt*=Te),pt.set(dt,mt,Jt,Te),et.equals(pt)===!1&&(i.clearColor(dt,mt,Jt,Te),et.copy(pt))},reset:function(){z=!1,K=null,et.set(-1,0,0,0)}}}function e(){let z=!1,pt=!1,K=null,et=null,dt=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?Y(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(mt){K!==mt&&!z&&(i.depthMask(mt),K=mt)},setFunc:function(mt){if(pt&&(mt=tv[mt]),et!==mt){switch(mt){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){z=mt},setClear:function(mt){dt!==mt&&(i.clearDepth(mt),dt=mt)},reset:function(){z=!1,K=null,et=null,dt=null}}}function n(){let z=!1,pt=null,K=null,et=null,dt=null,mt=null,Jt=null,Te=null,nn=null;return{setTest:function(ee){z||(ee?Y(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(ee){pt!==ee&&!z&&(i.stencilMask(ee),pt=ee)},setFunc:function(ee,sn,Nn){(K!==ee||et!==sn||dt!==Nn)&&(i.stencilFunc(ee,sn,Nn),K=ee,et=sn,dt=Nn)},setOp:function(ee,sn,Nn){(mt!==ee||Jt!==sn||Te!==Nn)&&(i.stencilOp(ee,sn,Nn),mt=ee,Jt=sn,Te=Nn)},setLocked:function(ee){z=ee},setClear:function(ee){nn!==ee&&(i.clearStencil(ee),nn=ee)},reset:function(){z=!1,pt=null,K=null,et=null,dt=null,mt=null,Jt=null,Te=null,nn=null}}}const s=new t,r=new e,a=new n,c=new WeakMap,o=new WeakMap;let l={},u={},h=new WeakMap,d=[],f=null,p=!1,v=null,g=null,m=null,x=null,b=null,_=null,T=null,S=new Mt(0,0,0),E=0,A=!1,R=null,y=null,M=null,L=null,k=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,F=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=F>=1):j.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=F>=2);let U=null,J={};const nt=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Rt=new le().fromArray(nt),At=new le().fromArray(st);function N(z,pt,K,et){const dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(z,mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<K;Jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(pt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}const W={};W[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),r.setFunc(fs),Kt(!1),Qt(ml),Y(i.CULL_FACE),O(jn);function Y(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function tt(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function yt(z,pt){return u[z]!==pt?(i.bindFramebuffer(z,pt),u[z]=pt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function ht(z,pt){let K=d,et=!1;if(z){K=h.get(pt),K===void 0&&(K=[],h.set(pt,K));const dt=z.textures;if(K.length!==dt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Jt=dt.length;mt<Jt;mt++)K[mt]=i.COLOR_ATTACHMENT0+mt;K.length=dt.length,et=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,et=!0);et&&i.drawBuffers(K)}function Ft(z){return f!==z?(i.useProgram(z),f=z,!0):!1}const $t={[Ei]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};$t[rf]=i.MIN,$t[af]=i.MAX;const Gt={[of]:i.ZERO,[cf]:i.ONE,[lf]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,pt,K,et,dt,mt,Jt,Te,nn,ee){if(z===jn){p===!0&&(tt(i.BLEND),p=!1);return}if(p===!1&&(Y(i.BLEND),p=!0),z!==ef){if(z!==v||ee!==A){if((g!==Ei||b!==Ei)&&(i.blendEquation(i.FUNC_ADD),g=Ei,b=Ei),ee)switch(z){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,x=null,_=null,T=null,S.set(0,0,0),E=0,v=z,A=ee}return}dt=dt||pt,mt=mt||K,Jt=Jt||et,(pt!==g||dt!==b)&&(i.blendEquationSeparate($t[pt],$t[dt]),g=pt,b=dt),(K!==m||et!==x||mt!==_||Jt!==T)&&(i.blendFuncSeparate(Gt[K],Gt[et],Gt[mt],Gt[Jt]),m=K,x=et,_=mt,T=Jt),(Te.equals(S)===!1||nn!==E)&&(i.blendColor(Te.r,Te.g,Te.b,nn),S.copy(Te),E=nn),v=z,A=!1}function Xe(z,pt){z.side===Me?tt(i.CULL_FACE):Y(i.CULL_FACE);let K=z.side===Je;pt&&(K=!K),Kt(K),z.blending===ki&&z.transparent===!1?O(jn):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const et=z.stencilWrite;a.setTest(et),et&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function Qt(z){z!==Qd?(Y(i.CULL_FACE),z!==y&&(z===ml?i.cullFace(i.BACK):z===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),y=z}function Ut(z){z!==M&&(B&&i.lineWidth(z),M=z)}function pe(z,pt,K){z?(Y(i.POLYGON_OFFSET_FILL),(L!==pt||k!==K)&&(i.polygonOffset(pt,K),L=pt,k=K)):tt(i.POLYGON_OFFSET_FILL)}function Bt(z){z?Y(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+D-1),U!==z&&(i.activeTexture(z),U=z)}function w(z,pt,K){K===void 0&&(U===null?K=i.TEXTURE0+D-1:K=U);let et=J[K];et===void 0&&(et={type:void 0,texture:void 0},J[K]=et),(et.type!==z||et.texture!==pt)&&(U!==K&&(i.activeTexture(K),U=K),i.bindTexture(z,pt||W[z]),et.type=z,et.texture=pt)}function V(){const z=J[U];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(z){Rt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Rt.copy(z))}function xt(z){At.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),At.copy(z))}function qt(z,pt){let K=o.get(pt);K===void 0&&(K=new WeakMap,o.set(pt,K));let et=K.get(z);et===void 0&&(et=i.getUniformBlockIndex(pt,z.name),K.set(z,et))}function zt(z,pt){const et=o.get(pt).get(z);c.get(pt)!==et&&(i.uniformBlockBinding(pt,et,z.__bindingPointIndex),c.set(pt,et))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},U=null,J={},u={},h=new WeakMap,d=[],f=null,p=!1,v=null,g=null,m=null,x=null,b=null,_=null,T=null,S=new Mt(0,0,0),E=0,A=!1,R=null,y=null,M=null,L=null,k=null,Rt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Y,disable:tt,bindFramebuffer:yt,drawBuffers:ht,useProgram:Ft,setBlending:O,setMaterial:Xe,setFlipSided:Kt,setCullFace:Qt,setLineWidth:Ut,setPolygonOffset:pe,setScissorTest:Bt,activeTexture:I,bindTexture:w,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:vt,texImage3D:Nt,updateUBOMapping:qt,uniformBlockBinding:zt,texStorage2D:te,texStorage3D:at,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Ot,viewport:xt,reset:he}}function ah(i,t,e,n){const s=nv(n);switch(e){case hu:return i*t;case du:return i*t;case fu:return i*t*2;case Oc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case pu:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case zr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case Xo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mu:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nv(i){switch(i){case Zn:case ou:return{byteLength:1,components:1};case qs:case cu:case Ln:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case Li:case Dc:case In:return{byteLength:4,components:1};case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function iv(i,t,e,n,s,r,a){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return f?new OffscreenCanvas(I,w):aa("canvas")}function v(I,w,V){let Q=1;const it=Bt(I);if((it.width>V||it.height>V)&&(Q=V/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Z=Math.floor(Q*it.width),Et=Math.floor(Q*it.height);h===void 0&&(h=p(Z,Et));const ut=w?p(Z,Et):h;return ut.width=Z,ut.height=Et,ut.getContext("2d").drawImage(I,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Et+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function g(I){return I.generateMipmaps&&I.minFilter!==an&&I.minFilter!==Cn}function m(I){i.generateMipmap(I)}function x(I,w,V,Q,it=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=w;if(w===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){const Et=it?na:re.getTransfer(Q);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Et===ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function b(I,w){let V;return I?w===null||w===Li||w===gs?V=i.DEPTH24_STENCIL8:w===In?V=i.DEPTH32F_STENCIL8:w===qs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===gs?V=i.DEPTH_COMPONENT24:w===In?V=i.DEPTH_COMPONENT32F:w===qs&&(V=i.DEPTH_COMPONENT16),V}function _(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){const w=I.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&u.delete(w)}function S(I){const w=I.target;w.removeEventListener("dispose",S),R(w)}function E(I){const w=n.get(I);if(w.__webglInit===void 0)return;const V=I.source,Q=d.get(V);if(Q){const it=Q[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&A(I),Object.keys(Q).length===0&&d.delete(V)}n.remove(I)}function A(I){const w=n.get(I);i.deleteTexture(w.__webglTexture);const V=I.source,Q=d.get(V);delete Q[w.__cacheKey],a.memory.textures--}function R(I){const w=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let it=0;it<w.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=I.textures;for(let Q=0,it=V.length;Q<it;Q++){const Z=n.get(V[Q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[Q])}n.remove(I)}let y=0;function M(){y=0}function L(){const I=y;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),y+=1,I}function k(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function D(I,w){const V=n.get(I);if(I.isVideoTexture&&Ut(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){const Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{At(V,I,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function B(I,w){const V=n.get(I);if(I.version>0&&V.__version!==I.version){At(V,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function F(I,w){const V=n.get(I);if(I.version>0&&V.__version!==I.version){At(V,I,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function j(I,w){const V=n.get(I);if(I.version>0&&V.__version!==I.version){N(V,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const U={[ea]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},J={[an]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},nt={[Lf]:i.NEVER,[Ff]:i.ALWAYS,[Df]:i.LESS,[vu]:i.LEQUAL,[Uf]:i.EQUAL,[Bf]:i.GEQUAL,[Nf]:i.GREATER,[Of]:i.NOTEQUAL};function st(I,w){if(w.type===In&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===Da||w.magFilter===rr||w.magFilter===Pi||w.minFilter===Cn||w.minFilter===Da||w.minFilter===rr||w.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,U[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,U[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,U[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==rr&&w.minFilter!==Pi||w.type===In&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",T));const Q=w.source;let it=d.get(Q);it===void 0&&(it={},d.set(Q,it));const Z=k(w);if(Z!==I.__cacheKey){it[Z]===void 0&&(it[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[Z].usedTimes++;const Et=it[I.__cacheKey];Et!==void 0&&(it[I.__cacheKey].usedTimes--,Et.usedTimes===0&&A(w)),I.__cacheKey=Z,I.__webglTexture=it[Z].texture}return V}function At(I,w,V){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);const it=Rt(I,w),Z=w.source;e.bindTexture(Q,I.__webglTexture,i.TEXTURE0+V);const Et=n.get(Z);if(Z.version!==Et.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const ut=re.getPrimaries(re.workingColorSpace),gt=w.colorSpace===$n?null:re.getPrimaries(w.colorSpace),te=w.colorSpace===$n||ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=v(w.image,!1,s.maxTextureSize);at=pe(w,at);const vt=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type);let Ot=x(w.internalFormat,vt,Nt,w.colorSpace,w.isVideoTexture);st(Q,w);let xt;const qt=w.mipmaps,zt=w.isVideoTexture!==!0,he=Et.__version===void 0||it===!0,z=Z.dataReady,pt=_(w,at);if(w.isDepthTexture)Ot=b(w.format===vs,w.type),he&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ot,at.width,at.height,0,vt,Nt,null));else if(w.isDataTexture)if(qt.length>0){zt&&he&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,qt[0].width,qt[0].height);for(let K=0,et=qt.length;K<et;K++)xt=qt[K],zt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,vt,Nt,xt.data):e.texImage2D(i.TEXTURE_2D,K,Ot,xt.width,xt.height,0,vt,Nt,xt.data);w.generateMipmaps=!1}else zt?(he&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,at.width,at.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,vt,Nt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,at.width,at.height,0,vt,Nt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){zt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ot,qt[0].width,qt[0].height,at.depth);for(let K=0,et=qt.length;K<et;K++)if(xt=qt[K],w.format!==Pn)if(vt!==null)if(zt){if(z)if(w.layerUpdates.size>0){const dt=ah(xt.width,xt.height,w.format,w.type);for(const mt of w.layerUpdates){const Jt=xt.data.subarray(mt*dt/xt.data.BYTES_PER_ELEMENT,(mt+1)*dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,mt,xt.width,xt.height,1,vt,Jt,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xt.width,xt.height,at.depth,vt,xt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ot,xt.width,xt.height,at.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xt.width,xt.height,at.depth,vt,Nt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Ot,xt.width,xt.height,at.depth,0,vt,Nt,xt.data)}else{zt&&he&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,qt[0].width,qt[0].height);for(let K=0,et=qt.length;K<et;K++)xt=qt[K],w.format!==Pn?vt!==null?zt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Ot,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,vt,Nt,xt.data):e.texImage2D(i.TEXTURE_2D,K,Ot,xt.width,xt.height,0,vt,Nt,xt.data)}else if(w.isDataArrayTexture)if(zt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ot,at.width,at.height,at.depth),z)if(w.layerUpdates.size>0){const K=ah(at.width,at.height,w.format,w.type);for(const et of w.layerUpdates){const dt=at.data.subarray(et*K/at.data.BYTES_PER_ELEMENT,(et+1)*K/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,vt,Nt,dt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Nt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,vt,Nt,at.data);else if(w.isData3DTexture)zt?(he&&e.texStorage3D(i.TEXTURE_3D,pt,Ot,at.width,at.height,at.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Nt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,vt,Nt,at.data);else if(w.isFramebufferTexture){if(he)if(zt)e.texStorage2D(i.TEXTURE_2D,pt,Ot,at.width,at.height);else{let K=at.width,et=at.height;for(let dt=0;dt<pt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Ot,K,et,0,vt,Nt,null),K>>=1,et>>=1}}else if(qt.length>0){if(zt&&he){const K=Bt(qt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ot,K.width,K.height)}for(let K=0,et=qt.length;K<et;K++)xt=qt[K],zt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,vt,Nt,xt):e.texImage2D(i.TEXTURE_2D,K,Ot,vt,Nt,xt);w.generateMipmaps=!1}else if(zt){if(he){const K=Bt(at);e.texStorage2D(i.TEXTURE_2D,pt,Ot,K.width,K.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ot,vt,Nt,at);g(w)&&m(Q),Et.__version=Z.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function N(I,w,V){if(w.image.length!==6)return;const Q=Rt(I,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);const Z=n.get(it);if(it.version!==Z.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const Et=re.getPrimaries(re.workingColorSpace),ut=w.colorSpace===$n?null:re.getPrimaries(w.colorSpace),gt=w.colorSpace===$n||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const te=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let et=0;et<6;et++)!te&&!at?vt[et]=v(w.image[et],!0,s.maxCubemapSize):vt[et]=at?w.image[et].image:w.image[et],vt[et]=pe(w,vt[et]);const Nt=vt[0],Ot=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),qt=x(w.internalFormat,Ot,xt,w.colorSpace),zt=w.isVideoTexture!==!0,he=Z.__version===void 0||Q===!0,z=it.dataReady;let pt=_(w,Nt);st(i.TEXTURE_CUBE_MAP,w);let K;if(te){zt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,qt,Nt.width,Nt.height);for(let et=0;et<6;et++){K=vt[et].mipmaps;for(let dt=0;dt<K.length;dt++){const mt=K[dt];w.format!==Pn?Ot!==null?zt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,qt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,mt.width,mt.height,Ot,xt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,qt,mt.width,mt.height,0,Ot,xt,mt.data)}}}else{if(K=w.mipmaps,zt&&he){K.length>0&&pt++;const et=Bt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,qt,et.width,et.height)}for(let et=0;et<6;et++)if(at){zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,vt[et].width,vt[et].height,Ot,xt,vt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,vt[et].width,vt[et].height,0,Ot,xt,vt[et].data);for(let dt=0;dt<K.length;dt++){const Jt=K[dt].image[et].image;zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Jt.width,Jt.height,Ot,xt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,qt,Jt.width,Jt.height,0,Ot,xt,Jt.data)}}else{zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,xt,vt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,qt,Ot,xt,vt[et]);for(let dt=0;dt<K.length;dt++){const mt=K[dt];zt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Ot,xt,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,qt,Ot,xt,mt.image[et])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),Z.__version=it.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function W(I,w,V,Q,it,Z){const Et=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),gt=x(V.internalFormat,Et,ut,V.colorSpace);if(!n.get(w).__hasExternalTextures){const at=Math.max(1,w.width>>Z),vt=Math.max(1,w.height>>Z);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,gt,at,vt,w.depth,0,Et,ut,null):e.texImage2D(it,Z,gt,at,vt,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Qt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,n.get(V).__webglTexture,0,Kt(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,n.get(V).__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(I,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){const Q=w.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,Z=b(w.stencilBuffer,it),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Kt(w);Qt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,I)}else{const Q=w.textures;for(let it=0;it<Q.length;it++){const Z=Q[it],Et=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),gt=x(Z.internalFormat,Et,ut,Z.colorSpace),te=Kt(w);V&&Qt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,gt,w.width,w.height):Qt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const Q=n.get(w.depthTexture).__webglTexture,it=Kt(w);if(w.depthTexture.format===ls)Qt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===vs)Qt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function yt(I){const w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const Q=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=Q}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");tt(w.__webglFramebuffer,I)}else if(V){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),Y(w.__webglDepthbuffer[Q],I,!1);else{const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Y(w.__webglDepthbuffer,I,!1);else{const Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,w,V){const Q=n.get(I);w!==void 0&&W(Q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&yt(I)}function Ft(I){const w=I.texture,V=n.get(I),Q=n.get(w);I.addEventListener("dispose",S);const it=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let gt=0;gt<w.mipmaps.length;gt++)V.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,gt=it.length;ut<gt;ut++){const te=n.get(it[ut]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Qt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const gt=it[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);const te=r.convert(gt.format,gt.colorSpace),at=r.convert(gt.type),vt=x(gt.internalFormat,te,at,gt.colorSpace,I.isXRRenderTarget===!0),Nt=Kt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,vt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),st(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)W(V.__webglFramebuffer[ut][gt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else W(V.__webglFramebuffer[ut],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,gt=it.length;ut<gt;ut++){const te=it[ut],at=n.get(te);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),st(i.TEXTURE_2D,te),W(V.__webglFramebuffer,I,te,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Q.__webglTexture),st(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)W(V.__webglFramebuffer[gt],I,w,i.COLOR_ATTACHMENT0,ut,gt);else W(V.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ut,0);g(w)&&m(ut),e.unbindTexture()}I.depthBuffer&&yt(I)}function $t(I){const w=I.textures;for(let V=0,Q=w.length;V<Q;V++){const it=w[V];if(g(it)){const Z=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Et=n.get(it).__webglTexture;e.bindTexture(Z,Et),m(Z),e.unbindTexture()}}}const Gt=[],O=[];function Xe(I){if(I.samples>0){if(Qt(I)===!1){const w=I.textures,V=I.width,Q=I.height;let it=i.COLOR_BUFFER_BIT;const Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(I),ut=w.length>1;if(ut)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);const te=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,it,i.NEAREST),o===!0&&(Gt.length=0,O.length=0,Gt.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Gt.push(Z),O.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[gt]);const te=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&o){const w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Kt(I){return Math.min(s.maxSamples,I.samples)}function Qt(I){const w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ut(I){const w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function pe(I,w){const V=I.colorSpace,Q=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Qn&&V!==$n&&(re.getTransfer(V)===ge?(Q!==Pn||it!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=M,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=F,this.setTextureCube=j,this.rebindTextures=ht,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Qt}function sv(i,t){function e(n,s=$n){let r;const a=re.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.BYTE;if(n===cu)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Pn)return i.RGBA;if(n===du)return i.LUMINANCE;if(n===fu)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===pu)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===zr||n===Gr||n===Hr||n===Vr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===$o||n===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Ko||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Ko)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Jo||n===Zo||n===Qo||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===hc||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mu||n===dc||n===fc||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class rv extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ne extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const av={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const c=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(av)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`;class lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ye({vertexShader:ov,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hv extends Ms{constructor(t,e){super();const n=this;let s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,h=null,d=null,f=null,p=null;const v=new lv,g=e.getContextAttributes();let m=null,x=null;const b=[],_=[],T=new rt;let S=null;const E=new Ye;E.layers.enable(1),E.viewport=new le;const A=new Ye;A.layers.enable(2),A.viewport=new le;const R=[E,A],y=new rv;y.layers.enable(1),y.layers.enable(2);let M=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let W=b[N];return W===void 0&&(W=new co,b[N]=W),W.getTargetRaySpace()},this.getControllerGrip=function(N){let W=b[N];return W===void 0&&(W=new co,b[N]=W),W.getGripSpace()},this.getHand=function(N){let W=b[N];return W===void 0&&(W=new co,b[N]=W),W.getHandSpace()};function k(N){const W=_.indexOf(N.inputSource);if(W===-1)return;const Y=b[W];Y!==void 0&&(Y.update(N.inputSource,N.frame,l||a),Y.dispatchEvent({type:N.type,data:N.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let N=0;N<b.length;N++){const W=_[N];W!==null&&(_[N]=null,b[N].disconnect(W))}M=null,L=null,v.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){c=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const W={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new dn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let W=null,Y=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=g.stencil?vs:ls,Y=g.stencil?gs:Li);const yt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new dn(d.textureWidth,d.textureHeight,{format:Pn,type:Zn,depthTexture:new Pu(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(N){for(let W=0;W<N.removed.length;W++){const Y=N.removed[W],tt=_.indexOf(Y);tt>=0&&(_[tt]=null,b[tt].disconnect(Y))}for(let W=0;W<N.added.length;W++){const Y=N.added[W];let tt=_.indexOf(Y);if(tt===-1){for(let ht=0;ht<b.length;ht++)if(ht>=_.length){_.push(Y),tt=ht;break}else if(_[ht]===null){_[ht]=Y,tt=ht;break}if(tt===-1)break}const yt=b[tt];yt&&yt.connect(Y)}}const F=new P,j=new P;function U(N,W,Y){F.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(Y.matrixWorld);const tt=F.distanceTo(j),yt=W.projectionMatrix.elements,ht=Y.projectionMatrix.elements,Ft=yt[14]/(yt[10]-1),$t=yt[14]/(yt[10]+1),Gt=(yt[9]+1)/yt[5],O=(yt[9]-1)/yt[5],Xe=(yt[8]-1)/yt[0],Kt=(ht[8]+1)/ht[0],Qt=Ft*Xe,Ut=Ft*Kt,pe=tt/(-Xe+Kt),Bt=pe*-Xe;if(W.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Bt),N.translateZ(pe),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),yt[10]===-1)N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const I=Ft+pe,w=$t+pe,V=Qt-Bt,Q=Ut+(tt-Bt),it=Gt*$t/w*I,Z=O*$t/w*I;N.projectionMatrix.makePerspective(V,Q,it,Z,I,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function J(N,W){W===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(W.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let W=N.near,Y=N.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(Y=v.depthFar)),y.near=A.near=E.near=W,y.far=A.far=E.far=Y,(M!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,L=y.far);const tt=N.parent,yt=y.cameras;J(y,tt);for(let ht=0;ht<yt.length;ht++)J(yt[ht],tt);yt.length===2?U(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),nt(N,y,tt)};function nt(N,W,Y){Y===null?N.matrix.copy(W.matrixWorld):(N.matrix.copy(Y.matrixWorld),N.matrix.invert(),N.matrix.multiply(W.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=xs*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(N){o=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let st=null;function Rt(N,W){if(u=W.getViewerPose(l||a),p=W,u!==null){const Y=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let tt=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,tt=!0);for(let ht=0;ht<Y.length;ht++){const Ft=Y[ht];let $t=null;if(f!==null)$t=f.getViewport(Ft);else{const O=h.getViewSubImage(d,Ft);$t=O.viewport,ht===0&&(t.setRenderTargetTextures(x,O.colorTexture,d.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(x))}let Gt=R[ht];Gt===void 0&&(Gt=new Ye,Gt.layers.enable(ht),Gt.viewport=new le,R[ht]=Gt),Gt.matrix.fromArray(Ft.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ft.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set($t.x,$t.y,$t.width,$t.height),ht===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),tt===!0&&y.cameras.push(Gt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const ht=h.getDepthInformation(Y[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let Y=0;Y<b.length;Y++){const tt=_[Y],yt=b[Y];tt!==null&&yt!==void 0&&yt.update(tt,W,l||a)}st&&st(N,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),p=null}const At=new Au;At.setAnimationLoop(Rt),this.setAnimationLoop=function(N){st=N},this.dispose=function(){}}}const yi=new bn,uv=new Yt;function dv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,b,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?o(g,m,x,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),b=x.envMap,_=x.envMapRotation;b&&(g.envMap.value=b,yi.copy(_),yi.x*=-1,yi.y*=-1,yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(yi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fv(i,t,e,n){let s={},r={},a=[];const c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(x,b){const _=b.program;n.uniformBlockBinding(x,_)}function l(x,b){let _=s[x.id];_===void 0&&(p(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",g));const T=b.program;n.updateUBOMapping(x,T);const S=t.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function u(x){const b=h();x.__bindingPointIndex=b;const _=i.createBuffer(),T=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let x=0;x<c;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const b=s[x.id],_=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,E=_.length;S<E;S++){const A=Array.isArray(_[S])?_[S]:[_[S]];for(let R=0,y=A.length;R<y;R++){const M=A[R];if(f(M,S,R,T)===!0){const L=M.__offset,k=Array.isArray(M.value)?M.value:[M.value];let D=0;for(let B=0;B<k.length;B++){const F=k[B],j=v(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+D,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,b,_,T){const S=x.value,E=b+"_"+_;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{const A=T[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(x){const b=x.uniforms;let _=0;const T=16;for(let E=0,A=b.length;E<A;E++){const R=Array.isArray(b[E])?b[E]:[b[E]];for(let y=0,M=R.length;y<M;y++){const L=R[y],k=Array.isArray(L.value)?L.value:[L.value];for(let D=0,B=k.length;D<B;D++){const F=k[D],j=v(F),U=_%T,J=U%j.boundary,nt=U+J;_+=J,nt!==0&&T-nt<j.storage&&(_+=T-nt),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=j.storage}}}const S=_%T;return S>0&&(_+=T-S),x.__size=_,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){const b=x.target;b.removeEventListener("dispose",g);const _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:o,update:l,dispose:m}}class pv{constructor(t={}){const{canvas:e=np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),p=new Int32Array(4);let v=null,g=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Kn,this.toneMappingExposure=1;const b=this;let _=!1,T=0,S=0,E=null,A=-1,R=null;const y=new le,M=new le;let L=null;const k=new Mt(0);let D=0,B=e.width,F=e.height,j=1,U=null,J=null;const nt=new le(0,0,B,F),st=new le(0,0,B,F);let Rt=!1;const At=new Wc;let N=!1,W=!1;const Y=new Yt,tt=new Yt,yt=new P,ht=new le,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Gt(){return E===null?j:1}let O=n;function Xe(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){const G="webgl2";if(O=Xe(G,C),O===null)throw Xe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Kt,Qt,Ut,pe,Bt,I,w,V,Q,it,Z,Et,ut,gt,te,at,vt,Nt,Ot,xt,qt,zt,he,z;function pt(){Kt=new _g(O),Kt.init(),zt=new sv(O,Kt),Qt=new fg(O,Kt,t,zt),Ut=new ev(O),Qt.reverseDepthBuffer&&Ut.buffers.depth.setReversed(!0),pe=new Mg(O),Bt=new z1,I=new iv(O,Kt,Ut,Bt,Qt,zt,pe),w=new mg(b),V=new xg(b),Q=new Pp(O),he=new ug(O,Q),it=new yg(O,Q,pe,he),Z=new Tg(O,it,Q,pe),Ot=new Sg(O,Qt,I),at=new pg(Bt),Et=new F1(b,w,V,Kt,Qt,he,at),ut=new dv(b,Bt),gt=new H1,te=new K1(Kt),Nt=new hg(b,w,V,Ut,Z,d,o),vt=new Q1(b,Z,Qt),z=new fv(O,pe,Qt,Ut),xt=new dg(O,Kt,pe),qt=new bg(O,Kt,pe),pe.programs=Et.programs,b.capabilities=Qt,b.extensions=Kt,b.properties=Bt,b.renderLists=gt,b.shadowMap=vt,b.state=Ut,b.info=pe}pt();const K=new hv(b,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const C=Kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(B,F,!1))},this.getSize=function(C){return C.set(B,F)},this.setSize=function(C,G,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,F=G,e.width=Math.floor(C*j),e.height=Math.floor(G*j),$===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(B*j,F*j).floor()},this.setDrawingBufferSize=function(C,G,$){B=C,F=G,j=$,e.width=Math.floor(C*$),e.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,G,$,X){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,G,$,X),Ut.viewport(y.copy(nt).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(st)},this.setScissor=function(C,G,$,X){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,G,$,X),Ut.scissor(M.copy(st).multiplyScalar(j).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(C){Ut.setScissorTest(Rt=C)},this.setOpaqueSort=function(C){U=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(C=!0,G=!0,$=!0){let X=0;if(C){let H=!1;if(E!==null){const ot=E.texture.format;H=ot===zc||ot===Fc||ot===Bc}if(H){const ot=E.texture.type,ft=ot===Zn||ot===Li||ot===qs||ot===gs||ot===Uc||ot===Nc,bt=Nt.getClearColor(),Tt=Nt.getClearAlpha(),It=bt.r,Dt=bt.g,wt=bt.b;ft?(f[0]=It,f[1]=Dt,f[2]=wt,f[3]=Tt,O.clearBufferuiv(O.COLOR,0,f)):(p[0]=It,p[1]=Dt,p[2]=wt,p[3]=Tt,O.clearBufferiv(O.COLOR,0,p))}else X|=O.COLOR_BUFFER_BIT}G&&(X|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),gt.dispose(),te.dispose(),Bt.dispose(),w.dispose(),V.dispose(),Z.dispose(),he.dispose(),z.dispose(),Et.dispose(),K.dispose(),K.removeEventListener("sessionstart",ol),K.removeEventListener("sessionend",cl),pi.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const C=pe.autoReset,G=vt.enabled,$=vt.autoUpdate,X=vt.needsUpdate,H=vt.type;pt(),pe.autoReset=C,vt.enabled=G,vt.autoUpdate=$,vt.needsUpdate=X,vt.type=H}function mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){const G=C.target;G.removeEventListener("dispose",Jt),Te(G)}function Te(C){nn(C),Bt.remove(C)}function nn(C){const G=Bt.get(C).programs;G!==void 0&&(G.forEach(function($){Et.releaseProgram($)}),C.isShaderMaterial&&Et.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,X,H,ot){G===null&&(G=Ft);const ft=H.isMesh&&H.matrixWorld.determinant()<0,bt=Kd(C,G,$,X,H);Ut.setMaterial(X,ft);let Tt=$.index,It=1;if(X.wireframe===!0){if(Tt=it.getWireframeAttribute($),Tt===void 0)return;It=2}const Dt=$.drawRange,wt=$.attributes.position;let ae=Dt.start*It,me=(Dt.start+Dt.count)*It;ot!==null&&(ae=Math.max(ae,ot.start*It),me=Math.min(me,(ot.start+ot.count)*It)),Tt!==null?(ae=Math.max(ae,0),me=Math.min(me,Tt.count)):wt!=null&&(ae=Math.max(ae,0),me=Math.min(me,wt.count));const be=me-ae;if(be<0||be===1/0)return;he.setup(H,X,bt,$,Tt);let cn,ie=xt;if(Tt!==null&&(cn=Q.get(Tt),ie=qt,ie.setIndex(cn)),H.isMesh)X.wireframe===!0?(Ut.setLineWidth(X.wireframeLinewidth*Gt()),ie.setMode(O.LINES)):ie.setMode(O.TRIANGLES);else if(H.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Ut.setLineWidth(Ct*Gt()),H.isLineSegments?ie.setMode(O.LINES):H.isLineLoop?ie.setMode(O.LINE_LOOP):ie.setMode(O.LINE_STRIP)}else H.isPoints?ie.setMode(O.POINTS):H.isSprite&&ie.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ie.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ie.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ct=H._multiDrawStarts,Ue=H._multiDrawCounts,se=H._multiDrawCount,Sn=Tt?Q.get(Tt).bytesPerElement:1,zi=Bt.get(X).currentProgram.getUniforms();for(let ln=0;ln<se;ln++)zi.setValue(O,"_gl_DrawID",ln),ie.render(Ct[ln]/Sn,Ue[ln])}else if(H.isInstancedMesh)ie.renderInstances(ae,be,H.count);else if($.isInstancedBufferGeometry){const Ct=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,Ct);ie.renderInstances(ae,be,Ue)}else ie.render(ae,be)};function ee(C,G,$){C.transparent===!0&&C.side===Me&&C.forceSinglePass===!1?(C.side=Je,C.needsUpdate=!0,sr(C,G,$),C.side=Yn,C.needsUpdate=!0,sr(C,G,$),C.side=Me):sr(C,G,$)}this.compile=function(C,G,$=null){$===null&&($=C),g=te.get($),g.init(G),x.push(g),$.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),C!==$&&C.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();const X=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ot=H.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){const bt=ot[ft];ee(bt,$,H),X.add(bt)}else ee(ot,$,H),X.add(ot)}),x.pop(),g=null,X},this.compileAsync=function(C,G,$=null){const X=this.compile(C,G,$);return new Promise(H=>{function ot(){if(X.forEach(function(ft){Bt.get(ft).currentProgram.isReady()&&X.delete(ft)}),X.size===0){H(C);return}setTimeout(ot,10)}Kt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let sn=null;function Nn(C){sn&&sn(C)}function ol(){pi.stop()}function cl(){pi.start()}const pi=new Au;pi.setAnimationLoop(Nn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(C){sn=C,K.setAnimationLoop(C),C===null?pi.stop():pi.start()},K.addEventListener("sessionstart",ol),K.addEventListener("sessionend",cl),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,G,E),g=te.get(C,x.length),g.init(G),x.push(g),tt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),At.setFromProjectionMatrix(tt),W=this.localClippingEnabled,N=at.init(this.clippingPlanes,W),v=gt.get(C,m.length),v.init(),m.push(v),K.enabled===!0&&K.isPresenting===!0){const ot=b.xr.getDepthSensingMesh();ot!==null&&Ra(ot,G,-1/0,b.sortObjects)}Ra(C,G,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(U,J),$t=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,$t&&Nt.addToRenderList(v,C),this.info.render.frame++,N===!0&&at.beginShadows();const $=g.state.shadowsArray;vt.render($,C,G),N===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,H=v.transmissive;if(g.setupLights(),G.isArrayCamera){const ot=G.cameras;if(H.length>0)for(let ft=0,bt=ot.length;ft<bt;ft++){const Tt=ot[ft];hl(X,H,C,Tt)}$t&&Nt.render(C);for(let ft=0,bt=ot.length;ft<bt;ft++){const Tt=ot[ft];ll(v,C,Tt,Tt.viewport)}}else H.length>0&&hl(X,H,C,G),$t&&Nt.render(C),ll(v,C,G);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(b,C,G),he.resetDefaultState(),A=-1,R=null,x.pop(),x.length>0?(g=x[x.length-1],N===!0&&at.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Ra(C,G,$,X){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||At.intersectsSprite(C)){X&&ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);const ft=Z.update(C),bt=C.material;bt.visible&&v.push(C,ft,bt,$,ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||At.intersectsObject(C))){const ft=Z.update(C),bt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ht.copy(C.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),ht.copy(ft.boundingSphere.center)),ht.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(bt)){const Tt=ft.groups;for(let It=0,Dt=Tt.length;It<Dt;It++){const wt=Tt[It],ae=bt[wt.materialIndex];ae&&ae.visible&&v.push(C,ft,ae,$,ht.z,wt)}}else bt.visible&&v.push(C,ft,bt,$,ht.z,null)}}const ot=C.children;for(let ft=0,bt=ot.length;ft<bt;ft++)Ra(ot[ft],G,$,X)}function ll(C,G,$,X){const H=C.opaque,ot=C.transmissive,ft=C.transparent;g.setupLightsView($),N===!0&&at.setGlobalState(b.clippingPlanes,$),X&&Ut.viewport(y.copy(X)),H.length>0&&ir(H,G,$),ot.length>0&&ir(ot,G,$),ft.length>0&&ir(ft,G,$),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function hl(C,G,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new dn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Ln:Zn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const ot=g.state.transmissionRenderTarget[X.id],ft=X.viewport||y;ot.setSize(ft.z,ft.w);const bt=b.getRenderTarget();b.setRenderTarget(ot),b.getClearColor(k),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),$t&&Nt.render($);const Tt=b.toneMapping;b.toneMapping=Kn;const It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),N===!0&&at.setGlobalState(b.clippingPlanes,X),ir(C,$,X),I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let wt=0,ae=G.length;wt<ae;wt++){const me=G[wt],be=me.object,cn=me.geometry,ie=me.material,Ct=me.group;if(ie.side===Me&&be.layers.test(X.layers)){const Ue=ie.side;ie.side=Je,ie.needsUpdate=!0,ul(be,$,X,cn,ie,Ct),ie.side=Ue,ie.needsUpdate=!0,Dt=!0}}Dt===!0&&(I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot))}b.setRenderTarget(bt),b.setClearColor(k,D),It!==void 0&&(X.viewport=It),b.toneMapping=Tt}function ir(C,G,$){const X=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ot=C.length;H<ot;H++){const ft=C[H],bt=ft.object,Tt=ft.geometry,It=X===null?ft.material:X,Dt=ft.group;bt.layers.test($.layers)&&ul(bt,G,$,Tt,It,Dt)}}function ul(C,G,$,X,H,ot){C.onBeforeRender(b,G,$,X,H,ot),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(b,G,$,X,C,ot),H.transparent===!0&&H.side===Me&&H.forceSinglePass===!1?(H.side=Je,H.needsUpdate=!0,b.renderBufferDirect($,G,X,H,C,ot),H.side=Yn,H.needsUpdate=!0,b.renderBufferDirect($,G,X,H,C,ot),H.side=Me):b.renderBufferDirect($,G,X,H,C,ot),C.onAfterRender(b,G,$,X,H,ot)}function sr(C,G,$){G.isScene!==!0&&(G=Ft);const X=Bt.get(C),H=g.state.lights,ot=g.state.shadowsArray,ft=H.state.version,bt=Et.getParameters(C,H.state,ot,G,$),Tt=Et.getProgramCacheKey(bt);let It=X.programs;X.environment=C.isMeshStandardMaterial?G.environment:null,X.fog=G.fog,X.envMap=(C.isMeshStandardMaterial?V:w).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,It===void 0&&(C.addEventListener("dispose",Jt),It=new Map,X.programs=It);let Dt=It.get(Tt);if(Dt!==void 0){if(X.currentProgram===Dt&&X.lightsStateVersion===ft)return fl(C,bt),Dt}else bt.uniforms=Et.getUniforms(C),C.onBeforeCompile(bt,b),Dt=Et.acquireProgram(bt,Tt),It.set(Tt,Dt),X.uniforms=bt.uniforms;const wt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(wt.clippingPlanes=at.uniform),fl(C,bt),X.needsLights=Yd(C),X.lightsStateVersion=ft,X.needsLights&&(wt.ambientLightColor.value=H.state.ambient,wt.lightProbe.value=H.state.probe,wt.directionalLights.value=H.state.directional,wt.directionalLightShadows.value=H.state.directionalShadow,wt.spotLights.value=H.state.spot,wt.spotLightShadows.value=H.state.spotShadow,wt.rectAreaLights.value=H.state.rectArea,wt.ltc_1.value=H.state.rectAreaLTC1,wt.ltc_2.value=H.state.rectAreaLTC2,wt.pointLights.value=H.state.point,wt.pointLightShadows.value=H.state.pointShadow,wt.hemisphereLights.value=H.state.hemi,wt.directionalShadowMap.value=H.state.directionalShadowMap,wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,wt.spotShadowMap.value=H.state.spotShadowMap,wt.spotLightMatrix.value=H.state.spotLightMatrix,wt.spotLightMap.value=H.state.spotLightMap,wt.pointShadowMap.value=H.state.pointShadowMap,wt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Dt,X.uniformsList=null,Dt}function dl(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function fl(C,G){const $=Bt.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Kd(C,G,$,X,H){G.isScene!==!0&&(G=Ft),I.resetTextureUnits();const ot=G.fog,ft=X.isMeshStandardMaterial?G.environment:null,bt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Qn,Tt=(X.isMeshStandardMaterial?V:w).get(X.envMap||ft),It=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Dt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!$.morphAttributes.position,ae=!!$.morphAttributes.normal,me=!!$.morphAttributes.color;let be=Kn;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(be=b.toneMapping);const cn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ie=cn!==void 0?cn.length:0,Ct=Bt.get(X),Ue=g.state.lights;if(N===!0&&(W===!0||C!==R)){const mn=C===R&&X.id===A;at.setState(X,C,mn)}let se=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ue.state.version||Ct.outputColorSpace!==bt||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==Tt||X.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==at.numPlanes||Ct.numIntersection!==at.numIntersection)||Ct.vertexAlphas!==It||Ct.vertexTangents!==Dt||Ct.morphTargets!==wt||Ct.morphNormals!==ae||Ct.morphColors!==me||Ct.toneMapping!==be||Ct.morphTargetsCount!==ie)&&(se=!0):(se=!0,Ct.__version=X.version);let Sn=Ct.currentProgram;se===!0&&(Sn=sr(X,G,H));let zi=!1,ln=!1,ka=!1;const Se=Sn.getUniforms(),ti=Ct.uniforms;if(Ut.useProgram(Sn.program)&&(zi=!0,ln=!0,ka=!0),X.id!==A&&(A=X.id,ln=!0),zi||R!==C){Qt.reverseDepthBuffer?(Y.copy(C.projectionMatrix),sp(Y),rp(Y),Se.setValue(O,"projectionMatrix",Y)):Se.setValue(O,"projectionMatrix",C.projectionMatrix),Se.setValue(O,"viewMatrix",C.matrixWorldInverse);const mn=Se.map.cameraPosition;mn!==void 0&&mn.setValue(O,yt.setFromMatrixPosition(C.matrixWorld)),Qt.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,ln=!0,ka=!0)}if(H.isSkinnedMesh){Se.setOptional(O,H,"bindMatrix"),Se.setOptional(O,H,"bindMatrixInverse");const mn=H.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Se.setValue(O,"boneTexture",mn.boneTexture,I))}H.isBatchedMesh&&(Se.setOptional(O,H,"batchingTexture"),Se.setValue(O,"batchingTexture",H._matricesTexture,I),Se.setOptional(O,H,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",H._indirectTexture,I),Se.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",H._colorsTexture,I));const Ia=$.morphAttributes;if((Ia.position!==void 0||Ia.normal!==void 0||Ia.color!==void 0)&&Ot.update(H,$,Sn),(ln||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,Se.setValue(O,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ti.envMap.value=Tt,ti.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&G.environment!==null&&(ti.envMapIntensity.value=G.environmentIntensity),ln&&(Se.setValue(O,"toneMappingExposure",b.toneMappingExposure),Ct.needsLights&&qd(ti,ka),ot&&X.fog===!0&&ut.refreshFogUniforms(ti,ot),ut.refreshMaterialUniforms(ti,X,j,F,g.state.transmissionRenderTarget[C.id]),Xr.upload(O,dl(Ct),ti,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xr.upload(O,dl(Ct),ti,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(O,"center",H.center),Se.setValue(O,"modelViewMatrix",H.modelViewMatrix),Se.setValue(O,"normalMatrix",H.normalMatrix),Se.setValue(O,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const mn=X.uniformsGroups;for(let La=0,Jd=mn.length;La<Jd;La++){const pl=mn[La];z.update(pl,Sn),z.bind(pl,Sn)}}return Sn}function qd(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Yd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,G,$){Bt.get(C.texture).__webglTexture=G,Bt.get(C.depthTexture).__webglTexture=$;const X=Bt.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const $=Bt.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){E=C,T=G,S=$;let X=!0,H=null,ot=!1,ft=!1;if(C){const Tt=Bt.get(C);if(Tt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Tt.__hasExternalTextures)I.rebindTextures(C,Bt.get(C.texture).__webglTexture,Bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const wt=C.depthTexture;if(Tt.__boundDepthTexture!==wt){if(wt!==null&&Bt.has(wt)&&(C.width!==wt.image.width||C.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const It=C.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ft=!0);const Dt=Bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Dt[G])?H=Dt[G][$]:H=Dt[G],ot=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?H=Bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[$]:H=Dt,y.copy(C.viewport),M.copy(C.scissor),L=C.scissorTest}else y.copy(nt).multiplyScalar(j).floor(),M.copy(st).multiplyScalar(j).floor(),L=Rt;if(Ut.bindFramebuffer(O.FRAMEBUFFER,H)&&X&&Ut.drawBuffers(C,H),Ut.viewport(y),Ut.scissor(M),Ut.setScissorTest(L),ot){const Tt=Bt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,$)}else if(ft){const Tt=Bt.get(C.texture),It=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tt.__webglTexture,$||0,It)}A=-1},this.readRenderTargetPixels=function(C,G,$,X,H,ot,ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){Ut.bindFramebuffer(O.FRAMEBUFFER,bt);try{const Tt=C.texture,It=Tt.format,Dt=Tt.type;if(!Qt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-X&&$>=0&&$<=C.height-H&&O.readPixels(G,$,X,H,zt.convert(It),zt.convert(Dt),ot)}finally{const Tt=E!==null?Bt.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,X,H,ot,ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){const Tt=C.texture,It=Tt.format,Dt=Tt.type;if(!Qt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-X&&$>=0&&$<=C.height-H){Ut.bindFramebuffer(O.FRAMEBUFFER,bt);const wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),O.readPixels(G,$,X,H,zt.convert(It),zt.convert(Dt),0);const ae=E!==null?Bt.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(O.FRAMEBUFFER,ae);const me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ip(O,me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(wt),O.deleteSync(me),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){C.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const X=Math.pow(2,-$),H=Math.floor(C.image.width*X),ot=Math.floor(C.image.height*X),ft=G!==null?G.x:0,bt=G!==null?G.y:0;I.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,ft,bt,H,ot),Ut.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,X=null,H=0){C.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],G=arguments[2],H=arguments[3]||0,$=null);let ot,ft,bt,Tt,It,Dt;$!==null?(ot=$.max.x-$.min.x,ft=$.max.y-$.min.y,bt=$.min.x,Tt=$.min.y):(ot=C.image.width,ft=C.image.height,bt=0,Tt=0),X!==null?(It=X.x,Dt=X.y):(It=0,Dt=0);const wt=zt.convert(G.format),ae=zt.convert(G.type);I.setTexture2D(G,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const me=O.getParameter(O.UNPACK_ROW_LENGTH),be=O.getParameter(O.UNPACK_IMAGE_HEIGHT),cn=O.getParameter(O.UNPACK_SKIP_PIXELS),ie=O.getParameter(O.UNPACK_SKIP_ROWS),Ct=O.getParameter(O.UNPACK_SKIP_IMAGES),Ue=C.isCompressedTexture?C.mipmaps[H]:C.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Ue.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ue.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Tt),C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,It,Dt,ot,ft,wt,ae,Ue.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,It,Dt,Ue.width,Ue.height,wt,Ue.data):O.texSubImage2D(O.TEXTURE_2D,H,It,Dt,ot,ft,wt,ae,Ue),O.pixelStorei(O.UNPACK_ROW_LENGTH,me),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be),O.pixelStorei(O.UNPACK_SKIP_PIXELS,cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ct),H===0&&G.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),Ut.unbindTexture()},this.copyTextureToTexture3D=function(C,G,$=null,X=null,H=0){C.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,C=arguments[2],G=arguments[3],H=arguments[4]||0);let ot,ft,bt,Tt,It,Dt,wt,ae,me;const be=C.isCompressedTexture?C.mipmaps[H]:C.image;$!==null?(ot=$.max.x-$.min.x,ft=$.max.y-$.min.y,bt=$.max.z-$.min.z,Tt=$.min.x,It=$.min.y,Dt=$.min.z):(ot=be.width,ft=be.height,bt=be.depth,Tt=0,It=0,Dt=0),X!==null?(wt=X.x,ae=X.y,me=X.z):(wt=0,ae=0,me=0);const cn=zt.convert(G.format),ie=zt.convert(G.type);let Ct;if(G.isData3DTexture)I.setTexture3D(G,0),Ct=O.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)I.setTexture2DArray(G,0),Ct=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const Ue=O.getParameter(O.UNPACK_ROW_LENGTH),se=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Sn=O.getParameter(O.UNPACK_SKIP_PIXELS),zi=O.getParameter(O.UNPACK_SKIP_ROWS),ln=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,be.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Tt),O.pixelStorei(O.UNPACK_SKIP_ROWS,It),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Dt),C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Ct,H,wt,ae,me,ot,ft,bt,cn,ie,be.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,H,wt,ae,me,ot,ft,bt,cn,be.data):O.texSubImage3D(Ct,H,wt,ae,me,ot,ft,bt,cn,ie,be),O.pixelStorei(O.UNPACK_ROW_LENGTH,Ue),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,se),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Sn),O.pixelStorei(O.UNPACK_SKIP_ROWS,zi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ln),H===0&&G.generateMipmaps&&O.generateMipmap(Ct),Ut.unbindTexture()},this.initRenderTarget=function(C){Bt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,Ut.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Gc?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===xa?"display-p3":"srgb"}}class Xc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Xc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ys extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new P;class ca{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ca(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class la extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Ls=new P,ns=new P,is=new P,ss=new rt,Ds=new rt,Du=new Yt,wr=new P,Us=new P,Cr=new P,oh=new rt,lo=new rt,ch=new rt;class xc extends _e{constructor(t=new la){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mv(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new ca(n,3,0,!1)),es.setAttribute("uv",new ca(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ar(wr.set(-.5,-.5,0),is,a,ns,s,r),Ar(Us.set(.5,-.5,0),is,a,ns,s,r),Ar(Cr.set(.5,.5,0),is,a,ns,s,r),oh.set(0,0),lo.set(1,0),ch.set(1,1);let c=t.ray.intersectTriangle(wr,Us,Cr,!1,Ls);if(c===null&&(Ar(Us.set(-.5,.5,0),is,a,ns,s,r),lo.set(0,1),c=t.ray.intersectTriangle(wr,Cr,Us,!1,Ls),c===null))return;const o=t.ray.origin.distanceTo(Ls);o<t.near||o>t.far||e.push({distance:o,point:Ls.clone(),uv:_n.getInterpolation(Ls,wr,Us,Cr,oh,lo,ch,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ar(i,t,e,n,s,r){ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ds.x=r*ss.x-s*ss.y,Ds.y=s*ss.x+r*ss.y):Ds.copy(ss),i.copy(t),i.x+=Ds.x,i.y+=Ds.y,i.applyMatrix4(Du)}class gv extends Ve{constructor(t=null,e=1,n=1,s,r,a,c,o,l=an,u=an,h,d){super(null,a,c,o,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lh extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rs=new Yt,hh=new Yt,Pr=[],uh=new hi,vv=new Yt,Ns=new Pt,Os=new Ni;class Js extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),uh.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(uh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Os.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),hh.multiplyMatrices(n,rs),Ns.matrixWorld=hh,Ns.raycast(t,Pr);for(let a=0,c=Pr.length;a<c;a++){const o=Pr[a];o.instanceId=r,o.object=this,e.push(o)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gv(new Float32Array(s*this.count),s,this.count,Oc,In));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const c=this.geometry.morphTargetsRelative?1:1-a,o=s*t;r[o]=c,r.set(n,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class xv extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ha=new P,ua=new P,dh=new Yt,Bs=new Vc,Rr=new Ni,ho=new P,fh=new P;class _v extends _e{constructor(t=new xe,e=new xv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;dh.copy(s).invert(),Bs.copy(t.ray).applyMatrix4(dh);const c=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=c*c,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){const m=u.getX(v),x=u.getX(v+1),b=kr(this,t,Bs,o,m,x);b&&e.push(b)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(f),m=kr(this,t,Bs,o,v,g);m&&e.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){const m=kr(this,t,Bs,o,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=kr(this,t,Bs,o,p-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}}function kr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(ha,ua,ho,fh)>n)return;ho.applyMatrix4(i.matrixWorld);const o=t.ray.origin.distanceTo(ho);if(!(o<t.near||o>t.far))return{distance:o,point:fh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class yv extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ph=new Yt,_c=new Vc,Ir=new Ni,Lr=new P;class bv extends _e{constructor(t=new xe,e=new yv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,t.ray.intersectsSphere(Ir)===!1)return;ph.copy(s).invert(),_c.copy(t.ray).applyMatrix4(ph);const c=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=c*c,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,v=f;p<v;p++){const g=l.getX(p);Lr.fromBufferAttribute(h,g),mh(Lr,g,o,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Lr.fromBufferAttribute(h,p),mh(Lr,p,o,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}}function mh(i,t,e,n,s,r,a){const c=_c.distanceSqToPoint(i);if(c<e){const o=new P;_c.closestPointToPoint(i,o),o.applyMatrix4(n);const l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class di extends Ve{constructor(t,e,n,s,r,a,c,o,l){super(t,e,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let c=0,o=r-1,l;for(;c<=o;)if(s=Math.floor(c+(o-c)/2),l=n[s]-a,l<0)c=s+1;else if(l>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),c=this.getPoint(r),o=e||(a.isVector2?new rt:new P);return o.copy(c).sub(a).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],a=[],c=new P,o=new Yt;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),c.crossVectors(s[f-1],s[f]),c.length()>Number.EPSILON){c.normalize();const p=Math.acos(De(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(c,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(De(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jc extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=o}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const c=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,f=l-this.aY;o=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mv extends jc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Kc(){let i=0,t=0,e=0,n=0;function s(r,a,c,o){i=r,t=c,e=-3*r+3*a-2*c-o,n=2*r-2*a+c+o}return{initCatmullRom:function(r,a,c,o,l){s(a,c,l*(c-r),l*(o-a))},initNonuniformCatmullRom:function(r,a,c,o,l,u,h){let d=(a-r)/l-(c-r)/(l+u)+(c-a)/u,f=(c-a)/u-(o-a)/(u+h)+(o-c)/h;d*=u,f*=u,s(a,c,d,f)},calc:function(r){const a=r*r,c=a*r;return i+t*r+e*a+n*c}}}const Dr=new P,uo=new Kc,fo=new Kc,po=new Kc;class Ma extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let c=Math.floor(a),o=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:o===0&&c===r-1&&(c=r-2,o=1);let l,u;this.closed||c>0?l=s[(c-1)%r]:(Dr.subVectors(s[0],s[1]).add(s[0]),l=Dr);const h=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?u=s[(c+2)%r]:(Dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),uo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,v,g),fo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,v,g),po.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),fo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),po.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(uo.calc(o),fo.calc(o),po.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,c=i*i,o=i*c;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*c+r*i+e}function Sv(i,t){const e=1-i;return e*e*t}function Tv(i,t){return 2*(1-i)*i*t}function Ev(i,t){return i*i*t}function js(i,t,e,n){return Sv(i,t)+Tv(i,e)+Ev(i,n)}function wv(i,t){const e=1-i;return e*e*e*t}function Cv(i,t){const e=1-i;return 3*e*e*i*t}function Av(i,t){return 3*(1-i)*i*i*t}function Pv(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return wv(i,t)+Cv(i,e)+Av(i,n)+Pv(i,s)}class Uu extends Un{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Ks(t,s.x,r.x,a.x,c.x),Ks(t,s.y,r.y,a.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rv extends Un{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Ks(t,s.x,r.x,a.x,c.x),Ks(t,s.y,r.y,a.y,c.y),Ks(t,s.z,r.z,a.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends Un{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kv extends Un{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends Un{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(js(t,s.x,r.x,a.x),js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends Un{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(js(t,s.x,r.x,a.x),js(t,s.y,r.y,a.y),js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),c=r-a,o=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(gh(c,o.x,l.x,u.x,h.x),gh(c,o.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var yc=Object.freeze({__proto__:null,ArcCurve:Mv,CatmullRomCurve3:Ma,CubicBezierCurve:Uu,CubicBezierCurve3:Rv,EllipseCurve:jc,LineCurve:Nu,LineCurve3:kv,QuadraticBezierCurve:Ou,QuadraticBezierCurve3:Bu,SplineCurve:Fu});class Iv extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,c=this.curves[r],o=c.getLength(),l=o===0?0:1-a/o;return c.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(c);for(let l=0;l<o.length;l++){const u=o[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yc[s.type]().fromJSON(s))}return this}}class Lv extends Iv{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ou(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const c=new Uu(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Fu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const c=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+c,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,c,o){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,c,o),this}absellipse(t,e,n,s,r,a,c,o){const l=new jc(t,e,n,s,r,a,c,o);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sa extends xe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);const r=[],a=[],c=[],o=[],l=[],u=1/e,h=new P,d=new rt,f=new P,p=new P,v=new P;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case t.length-1:o.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),o.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=e;x++){const b=n+x*u*s,_=Math.sin(b),T=Math.cos(b);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*_,h.y=t[S].y,h.z=t[S].x*T,a.push(h.x,h.y,h.z),d.x=x/e,d.y=S/(t.length-1),c.push(d.x,d.y);const E=o[3*S+0]*_,A=o[3*S+1],R=o[3*S+0]*T;l.push(E,A,R)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){const _=b+x*t.length,T=_,S=_+t.length,E=_+t.length+1,A=_+1;r.push(T,S,A),r.push(E,A,S)}this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.points,t.segments,t.phiStart,t.phiLength)}}class Ta extends Sa{constructor(t=1,e=1,n=4,s=8){const r=new Lv;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ta(t.radius,t.length,t.capSegments,t.radialSegments)}}class fi extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],c=[],o=[],l=new P,u=new rt;a.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),c.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,o.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ze extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function x(){const _=new P,T=new P;let S=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const R=[],y=A/r,M=y*(e-t)+t;for(let L=0;L<=s;L++){const k=L/s,D=k*o+c,B=Math.sin(D),F=Math.cos(D);T.x=M*B,T.y=-y*n+g,T.z=M*F,h.push(T.x,T.y,T.z),_.set(B,E,F).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-y),R.push(p++)}v.push(R)}for(let A=0;A<s;A++)for(let R=0;R<r;R++){const y=v[R][A],M=v[R+1][A],L=v[R+1][A+1],k=v[R][A+1];t>0&&(u.push(y,M,k),S+=3),e>0&&(u.push(M,L,k),S+=3)}l.addGroup(m,S,0),m+=S}function b(_){const T=p,S=new rt,E=new P;let A=0;const R=_===!0?t:e,y=_===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),p++;const M=p;for(let L=0;L<=s;L++){const D=L/s*o+c,B=Math.cos(D),F=Math.sin(D);E.x=R*F,E.y=g*y,E.z=R*B,h.push(E.x,E.y,E.z),d.push(0,y,0),S.x=B*.5+.5,S.y=F*.5*y+.5,f.push(S.x,S.y),p++}for(let L=0;L<s;L++){const k=T+L,D=M+L;_===!0?u.push(D,D+1,k):u.push(D+1,D,k),A+=3}l.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yn extends Ze{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,c=Math.PI*2){super(0,t,e,n,s,r,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c}}static fromJSON(t){return new yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qs extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];c(s),l(n),u(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(x){const b=new P,_=new P,T=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],_),f(e[S+2],T),o(b,_,T,x)}function o(x,b,_,T){const S=T+1,E=[];for(let A=0;A<=S;A++){E[A]=[];const R=x.clone().lerp(_,A/S),y=b.clone().lerp(_,A/S),M=S-A;for(let L=0;L<=M;L++)L===0&&A===S?E[A][L]=R:E[A][L]=R.clone().lerp(y,L/M)}for(let A=0;A<S;A++)for(let R=0;R<2*(S-A)-1;R++){const y=Math.floor(R/2);R%2===0?(d(E[A][y+1]),d(E[A+1][y]),d(E[A][y])):(d(E[A][y+1]),d(E[A+1][y+1]),d(E[A+1][y]))}}function l(x){const b=new P;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){const x=new P;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const _=g(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(_,1-T)}p(),h()}function h(){for(let x=0;x<a.length;x+=6){const b=a[x+0],_=a[x+2],T=a[x+4],S=Math.max(b,_,T),E=Math.min(b,_,T);S>.9&&E<.1&&(b<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,b){const _=x*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){const x=new P,b=new P,_=new P,T=new P,S=new rt,E=new rt,A=new rt;for(let R=0,y=0;R<r.length;R+=9,y+=6){x.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),T.copy(x).add(b).add(_).divideScalar(3);const M=g(T);v(S,y+0,x,M),v(E,y+2,b,M),v(A,y+4,_,M)}}function v(x,b,_,T){T<0&&x.x===1&&(a[b]=x.x-1),_.x===0&&_.z===0&&(a[b]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.vertices,t.indices,t.radius,t.details)}}class pn extends Qs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pn(t.radius,t.detail)}}class Ts extends Qs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ts(t.radius,t.detail)}}class Es extends Qs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Es(t.radius,t.detail)}}class ws extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const c=[],o=[],l=[],u=[];let h=t;const d=(e-t)/s,f=new P,p=new rt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=r+g/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),o.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const x=m+g,b=x,_=x+n+1,T=x+n+2,S=x+1;c.push(b,_,S),c.push(_,T,S)}}this.setIndex(c),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ae extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(a+c,Math.PI);let l=0;const u=[],h=new P,d=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],b=m/n;let _=0;m===0&&a===0?_=.5/e:m===n&&o===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const S=T/e;h.x=-t*Math.cos(s+S*r)*Math.sin(a+b*c),h.y=t*Math.cos(a+b*c),h.z=t*Math.sin(s+S*r)*Math.sin(a+b*c),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(S+_,1-b),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const b=u[m][x+1],_=u[m][x],T=u[m+1][x],S=u[m+1][x+1];(m!==0||a>0)&&f.push(b,_,S),(m!==n-1||o<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jt extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],o=[],l=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),c.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),o.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,x=(s+1)*f+p;a.push(v,g,x),a.push(g,m,x)}this.setIndex(a),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ea extends xe{constructor(t=new Bu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const c=new P,o=new P,l=new rt;let u=new P;const h=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function v(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),m()}function g(b){u=t.getPointAt(b/e,u);const _=a.normals[b],T=a.binormals[b];for(let S=0;S<=s;S++){const E=S/s*Math.PI*2,A=Math.sin(E),R=-Math.cos(E);o.x=R*_.x+A*T.x,o.y=R*_.y+A*T.y,o.z=R*_.z+A*T.z,o.normalize(),d.push(o.x,o.y,o.z),c.x=u.x+n*o.x,c.y=u.y+n*o.y,c.z=u.z+n*o.z,h.push(c.x,c.y,c.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){const T=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),E=(s+1)*b+_,A=(s+1)*(b-1)+_;p.push(T,S,A),p.push(S,E,A)}}function x(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)l.x=b/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ea(new yc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class zu extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wa extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gu extends wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mo=new Yt,vh=new P,xh=new P;class qc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Dv extends qc{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=xs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Hu extends wa{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const _h=new Yt,Fs=new P,go=new P;class Uv extends qc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),go.copy(n.position),go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(go),n.updateMatrixWorld(),s.makeTranslation(-Fs.x,-Fs.y,-Fs.z),_h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h)}}class da extends wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nv extends qc{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bc extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Nv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ov{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=yh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function yh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);const bh=[277.18,293.66,329.63,415.3,440,554.37,587.33];class Bv{ctx=null;masterGain=null;noiseBuffer=null;ambientStarted=!1;gamelanTimer=null;volume=1;setVolume(t){this.volume=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(.55*t,this.ctx.currentTime,.05)}tone(t,e,n,s,r="sine",a=0){if(!this.ctx||!this.masterGain)return;const c=this.ctx.currentTime+a,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(t,c),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),c+n),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(s,c+.012),l.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(l),l.connect(this.masterGain),o.start(c),o.stop(c+n+.02)}hiss(t,e,n,s="bandpass",r=0){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const a=this.ctx.currentTime+r,c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type=s,o.frequency.value=t;const l=this.ctx.createGain();l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(1e-4,a+e),c.connect(o),o.connect(l),l.connect(this.masterGain),c.start(a,Math.random()),c.stop(a+e)}playJump(){this.hiss(700,.14,.22)}playLand(t){this.tone(t?95:120,45,.16,t?.5:.28),this.hiss(420,.12,t?.5:.26,"lowpass")}playPickup(){this.tone(520,540,.09,.16,"triangle"),this.tone(780,800,.14,.16,"triangle",.07)}playSwap(){this.hiss(1900,.07,.12)}playThrow(){this.hiss(1100,.2,.3)}playDrink(){for(let t=0;t<3;t++)this.tone(190+t*12,330,.09,.22,"sine",.22+t*.19)}playApply(){this.hiss(2400,.16,.16,"bandpass",.15),this.hiss(1700,.18,.16,"bandpass",.42)}playHit(){this.tone(240,60,.2,.5,"square"),this.hiss(900,.14,.5)}playBang(){for(let t=0;t<9;t++)this.hiss(1600+Math.random()*900,.09,.75,"highpass",t*.075+Math.random()*.04),this.tone(150,50,.08,.4,"square",t*.075)}playIgnite(){this.hiss(3200,1.3,.3,"highpass")}playBlink(){this.tone(260,1500,.17,.24,"sawtooth"),this.hiss(2600,.22,.25)}playRewind(){for(let t=0;t<6;t++)this.tone(900-t*110,1300-t*110,.08,.17,"triangle",t*.06)}playShield(){this.tone(130,330,.5,.3,"triangle"),this.tone(196,495,.5,.2,"triangle",.05)}playCloak(){this.tone(700,160,.6,.18),this.hiss(800,.7,.22)}playTrack(t){const e={track_quantum:[[330,495,660,990],"sine"],track_circuit:[[220,220,440,880],"square"],track_scent:[[660,587,784,698],"triangle"],track_archive:[[415,554,440,587],"triangle"],track_tactical:[[1200,1200,1600],"square"]},[n,s]=e[t]??e.track_quantum;n.forEach((r,a)=>this.tone(r,r*1.01,.22,s==="square"?.07:.18,s,a*.09))}playZap(){this.tone(1900,180,.11,.2,"sawtooth"),this.hiss(3e3,.1,.3,"highpass")}init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.55*this.volume,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(2)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.ambientStarted&&this.ctx&&this.masterGain&&this.startAmbientSoundscape()}createNoiseBuffer(t){const e=this.ctx,n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);let a=0,c=0,o=0;for(let l=0;l<n;l++){const u=Math.random()*2-1;a=.99765*a+u*.099046,c=.963*c+u*.2965164,o=.57*o+u*.5528,r[l]=(a+c+o+u*.1848)*.22}return s}startAmbientSoundscape(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;this.ambientStarted=!0;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=185,e.Q.value=1.8;const n=this.ctx.createGain();n.gain.value=.18,t.connect(e),e.connect(n),n.connect(this.masterGain),t.start();const s=()=>{const r=6500+Math.random()*8500;this.gamelanTimer=window.setTimeout(()=>{this.playEerieGamelanPhrase(),s()},r)};s()}playEerieGamelanPhrase(){if(!this.ctx||!this.masterGain||this.ctx.state!=="running")return;const t=this.ctx.currentTime,e=2+Math.floor(Math.random()*3),n=this.ctx.createDelay(1);n.delayTime.value=.42;const s=this.ctx.createGain();s.gain.value=.36;const r=this.ctx.createGain();r.gain.value=.11,n.connect(s),s.connect(n),n.connect(r),r.connect(this.masterGain);for(let a=0;a<e;a++){const c=t+a*(.55+Math.random()*.4),l=bh[Math.floor(Math.random()*bh.length)]*(Math.random()<.3?.5:1)*(1+(Math.random()-.5)*.018),u=this.ctx.createOscillator(),h=this.ctx.createOscillator(),d=this.ctx.createGain(),f=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(l,c),u.frequency.linearRampToValueAtTime(l*.991,c+2.4),h.type="triangle",h.frequency.setValueAtTime(l*2.41,c),d.gain.setValueAtTime(l*1.3,c),d.gain.exponentialRampToValueAtTime(1,c+.45),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(.55,c+.02),f.gain.exponentialRampToValueAtTime(8e-4,c+2.5),h.connect(d),d.connect(u.frequency),u.connect(f),f.connect(r),f.connect(n),u.start(c),h.start(c),u.stop(c+2.55),h.stop(c+2.55)}}playFootstep(t="concrete",e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=t==="metal"?1350:t==="dirt"?380:720,r.Q.value=t==="metal"?4.2:1.6;const a=this.ctx.createGain(),c=e?.28:.12;a.gain.setValueAtTime(c,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(n,Math.random()*1.2,.09)}playFlashlight(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(t?1500:1900,e),n.frequency.setValueAtTime(t?2100:1100,e+.018),s.gain.setValueAtTime(.12,e),s.gain.exponentialRampToValueAtTime(.001,e+.045),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.05)}playScannerPulse(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1650,t),e.frequency.exponentialRampToValueAtTime(380,t+.65),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.68),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.7)}playEmpBlast(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(42,t+.55),n.gain.setValueAtTime(.38,t),n.gain.exponentialRampToValueAtTime(.001,t+.58),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.6)}playBioSpray(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1800;const s=this.ctx.createGain();s.gain.setValueAtTime(.22,t),s.gain.exponentialRampToValueAtTime(.001,t+.5),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t,0,.52)}playWelderSpark(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(220,t),e.frequency.linearRampToValueAtTime(880,t+.18),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.24)}playStalkerFreezeThud(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(85,t),e.frequency.exponentialRampToValueAtTime(28,t+.28),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playSirenShriek(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();e.type="sawtooth",n.type="sawtooth",e.frequency.setValueAtTime(540,t),e.frequency.linearRampToValueAtTime(1180,t+.35),e.frequency.linearRampToValueAtTime(430,t+1),n.frequency.setValueAtTime(559,t),n.frequency.linearRampToValueAtTime(1215,t+.35),n.frequency.linearRampToValueAtTime(412,t+1),s.type="bandpass",s.frequency.value=950,s.Q.value=5,r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.32,t+.08),r.gain.exponentialRampToValueAtTime(.001,t+1.05),e.connect(s),n.connect(s),s.connect(r),r.connect(this.masterGain),e.start(t),n.start(t),e.stop(t+1.08),n.stop(t+1.08)}playChronoStormHorn(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(95,t),e.frequency.linearRampToValueAtTime(165,t+2.2),e.frequency.linearRampToValueAtTime(80,t+3.6),n.type="lowpass",n.frequency.value=420,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.34,t+.5),s.gain.exponentialRampToValueAtTime(.001,t+3.7),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t),e.stop(t+3.75)}playDamageHit(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(150,t),e.frequency.exponentialRampToValueAtTime(36,t+.35),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.4)}playPuzzleSuccess(){if(!this.ctx||!this.masterGain)return;const t=[440,554.37,659.25,880],e=this.ctx.currentTime;t.forEach((n,s)=>{const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,e+s*.08),a.gain.setValueAtTime(.18,e+s*.08),a.gain.exponentialRampToValueAtTime(.001,e+s*.08+.25),r.connect(a),a.connect(this.masterGain),r.start(e+s*.08),r.stop(e+s*.08+.26)})}playPingBeep(t=!1){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t?520:1180,e),n.frequency.setValueAtTime(t?390:1480,e+.07),s.gain.setValueAtTime(.16,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.17)}}const Mh=["S-sini... aku nemu baterai cadangan di balik kabut...","Tolong ke posisiku sebentar, pintunya macet...","Matikan sentermu dan jalan kemari sendiri...","Kalian di mana? Sinyalku dingin sekali di sini..."];function Be(i,t,e){const[n,s]=e[0]??[0,0];return{id:i,type:t,x:n,y:0,z:s,yaw:0,aiState:t==="echo"?"LOOPING":t==="stalker"?"UNOBSERVED_SPRINT":"PATROL",stunTimer:0,waypoints:e,wpIndex:0,exposureSec:0,attackCooldown:0,mimicCooldown:14+Math.random()*10,investigateTarget:null,investigateTimer:0}}function Sh(i,t,e,n,s){const r=t.x-i.x,a=t.z-i.z,c=Math.hypot(r,a);if(c>.05&&(i.yaw=Math.atan2(-r,-a)),c<1.1)return;const o=s.resolveMove(i.x,i.z,i.x+r/c*e*n,i.z+a/c*e*n,i.y,.4);i.x=o.x,i.z=o.z}function Fv(i,t,e,n,s,r,a,c){const o=e.filter(u=>!u.downed&&u.cloak<=0),l=e.filter(u=>!u.downed);for(let u=t.length-1;u>=0;u--){const h=t[u];if(h.y=s.getGroundInfo(h.x,h.z).y,h.attackCooldown>0&&(h.attackCooldown-=i),h.stunTimer>0){h.stunTimer-=i,h.aiState="STUNNED";continue}let d=0,f=!1;for(const v of l){const g=h.x-v.x,m=h.y+1.2-(v.y+(v.crouching?1:1.6)),x=h.z-v.z,b=Math.hypot(g,m,x);if(b<.01||b>25.5)continue;const _=-Math.sin(v.yaw)*Math.cos(v.pitch),T=Math.sin(v.pitch),S=-Math.cos(v.yaw)*Math.cos(v.pitch),E=(g*_+m*T+x*S)/b;E>.71&&(v.flashlightOn||r)&&s.hasLineOfSight(v.x,v.y+(v.crouching?1:1.55),v.z,h.x,h.y+1.2,h.z)&&(f=!0,v.flashlightOn&&E>.86&&b<17&&d++)}for(const v of a){const g=Math.hypot(v.x-h.x,v.z-h.z);g<6.5&&(f=!0),g<5&&d++}const p=n.find(v=>v.kind==="holo"&&Math.hypot(v.x-h.x,v.z-h.z)<20);if(h.type==="echo"){const v=h.waypoints[h.wpIndex]??[h.x,h.z],g=v[0]-h.x,m=v[1]-h.z,x=Math.hypot(g,m);x<.6?h.wpIndex=(h.wpIndex+1)%Math.max(1,h.waypoints.length):(h.yaw=Math.atan2(-g,-m),h.x+=g/x*1.45*i,h.z+=m/x*1.45*i);let b=null;for(const _ of o)if(Math.hypot(_.x-h.x,_.z-h.z)<1.45){b=_;break}if(d>0?h.exposureSec+=i:h.exposureSec=Math.max(0,h.exposureSec-i*.8),h.aiState=h.exposureSec>.7?"SHRIEK":"LOOPING",(b||h.exposureSec>1.75)&&h.attackCooldown<=0){h.attackCooldown=4.5,h.exposureSec=0,c.onFx("shriek",[h.x,h.y+1.4,h.z]);for(const _ of o)Math.hypot(_.x-h.x,_.z-h.z)<7.5&&c.onDamagePlayer(_.id,18,12,24);for(const _ of t)_.type==="siren"&&(_.investigateTarget=[h.x,h.z],_.investigateTimer=7)}continue}if(h.type==="siren"){if(h.mimicCooldown-=i,h.mimicCooldown<=0&&o.length>0){h.mimicCooldown=19+Math.random()*11;const T=e[Math.floor(Math.random()*e.length)],S=Mh[Math.floor(Math.random()*Mh.length)];c.onMimicRadio(T.name,S)}let v=null,g=null;if(n.length>0){const T=n[0];Math.hypot(T.x-h.x,T.z-h.z)<35&&(v=[T.x,T.z],h.aiState="INVESTIGATE")}if(!v){let T=1/0;for(const S of o){const E=Math.hypot(S.x-h.x,S.z-h.z);E<Math.max(2.1,S.noiseRadius)&&E<T&&(T=E,g=S)}g?(v=[g.x,g.z],h.investigateTarget=[g.x,g.z],h.investigateTimer=5.5,h.aiState="HUNT"):h.investigateTarget&&h.investigateTimer>0?(h.investigateTimer-=i,v=h.investigateTarget,h.aiState="INVESTIGATE"):(h.aiState="PATROL",v=h.waypoints[h.wpIndex]??[h.x,h.z])}const m=h.aiState==="HUNT"?4.65:h.aiState==="INVESTIGATE"?3.2:1.9,x=v[0]-h.x,b=v[1]-h.z,_=Math.hypot(x,b);if(_<.8&&h.aiState==="PATROL")h.wpIndex=(h.wpIndex+1)%Math.max(1,h.waypoints.length);else if(_>.2){h.yaw=Math.atan2(-x,-b);const T=s.resolveMove(h.x,h.z,h.x+x/_*m*i,h.z+b/_*m*i,h.y,.42);h.x=T.x,h.z=T.z}if(h.attackCooldown<=0){for(const T of o)if(Math.hypot(T.x-h.x,T.z-h.z)<1.55){h.attackCooldown=2.4,c.onDamagePlayer(T.id,38,0,20);break}}continue}if(h.type==="stalker"){if(f){h.aiState!=="QUANTUM_LOCKED"&&(h.aiState="QUANTUM_LOCKED",c.onFx("stalker_lock",[h.x,h.y+1.2,h.z]));continue}h.aiState="UNOBSERVED_SPRINT";let v=null,g=1/0;if(p){Sh(h,p,6.8,i,s);continue}for(const m of o){const x=Math.hypot(m.x-h.x,m.z-h.z);x<g&&(g=x,v=m)}if(v&&g>.2){const m=v.x-h.x,x=v.z-h.z;h.yaw=Math.atan2(-m,-x);const b=6.8,_=s.resolveMove(h.x,h.z,h.x+m/g*b*i,h.z+x/g*b*i,h.y,.42);if(h.x=_.x,h.z=_.z,g<1.45&&h.attackCooldown<=0){h.attackCooldown=2.6,c.onDamagePlayer(v.id,48,8,28);const T=Math.random()*Math.PI*2,S=s.resolveMove(h.x,h.z,h.x+Math.cos(T)*9,h.z+Math.sin(T)*9,h.y,.42);h.x=S.x,h.z=S.z}}continue}if(h.type==="hound"){if(d>0&&(h.exposureSec+=i*d,h.exposureSec>=1.65)){t.splice(u,1);continue}h.aiState="HUNT";let v=null,g=1/0;if(p){Sh(h,p,d>0?2.1:5.1,i,s);continue}for(const m of o){const x=Math.hypot(m.x-h.x,m.z-h.z);x<g&&(g=x,v=m)}if(v&&g>.2){const m=v.x-h.x,x=v.z-h.z;h.yaw=Math.atan2(-m,-x);const b=d>0?2.1:5.1,_=s.resolveMove(h.x,h.z,h.x+m/g*b*i,h.z+x/g*b*i,h.y,.35);h.x=_.x,h.z=_.z,g<1.35&&h.attackCooldown<=0&&(h.attackCooldown=1.9,c.onDamagePlayer(v.id,22,4,12))}}}}class zv{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return Gv(t).buffer}}function Gv(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function Vu(i){return new Hv(i).unpack()}function Wu(i){const t=new Vv,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class Hv{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Vv{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,c=e<<31|n+1023<<20|r/a&1048575,o=r%a;this._bufferBuilder.append(203),this.pack_int32(c),this.pack_int32(o)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const a=e[r];if(t.hasOwnProperty(a)){this.pack(a);const c=this.pack(t[a]);if(c instanceof Promise)return c.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new zv,this._textEncoder=new TextEncoder}}let $u=!0,Xu=!0;function Ws(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Oi(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Yc("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(c,o){if(c!==t)return r.apply(this,arguments);const l=u=>{const h=e(u);h&&(o.handleEvent?o.handleEvent(h):o(h))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(o,l),r.apply(this,[c,l])};const a=s.removeEventListener;s.removeEventListener=function(c,o){if(c!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(o))return a.apply(this,arguments);const l=this._eventMap[t].get(o);return this._eventMap[t].delete(o),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[c,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(c){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),c&&this.addEventListener(t,this["_on"+t]=c)},enumerable:!0,configurable:!0})}function Wv(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):($u=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function $v(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Xu=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Yc(){if(typeof window=="object"){if($u)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Jc(i,t){Xu&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Xv(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Ws(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Ws(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Ws(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=Ws(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Th(i){return Object.prototype.toString.call(i)==="[object Object]"}function ju(i){return Th(i)?Object.keys(i).reduce(function(t,e){const n=Th(i[e]),s=n?ju(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function Mc(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?Mc(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{Mc(i,i.get(s),e)})}))}function Eh(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(c=>{c.type===n&&c.trackId===a.id&&Mc(i,c,s)})}),s}const wh=Yc;function Ku(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(c){if(typeof c!="object"||c.mandatory||c.optional)return c;const o={};return Object.keys(c).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const u=typeof c[l]=="object"?c[l]:{ideal:c[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const h=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(u.ideal!==void 0){o.optional=o.optional||[];let d={};typeof u.ideal=="number"?(d[h("min",l)]=u.ideal,o.optional.push(d),d={},d[h("max",l)]=u.ideal,o.optional.push(d)):(d[h("",l)]=u.ideal,o.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(o.mandatory=o.mandatory||{},o.mandatory[h("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(o.mandatory=o.mandatory||{},o.mandatory[h(d,l)]=u[d])})}),c.advanced&&(o.optional=(o.optional||[]).concat(c.advanced)),o},s=function(c,o){if(t.version>=61)return o(c);if(c=JSON.parse(JSON.stringify(c)),c&&typeof c.audio=="object"){const l=function(u,h,d){h in u&&!(d in u)&&(u[d]=u[h],delete u[h])};c=JSON.parse(JSON.stringify(c)),l(c.audio,"autoGainControl","googAutoGainControl"),l(c.audio,"noiseSuppression","googNoiseSuppression"),c.audio=n(c.audio)}if(c&&typeof c.video=="object"){let l=c.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const u=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete c.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(p=>p.kind==="videoinput");let f=d.find(p=>h.some(v=>p.label.toLowerCase().includes(v)));return!f&&d.length&&h.includes("back")&&(f=d[d.length-1]),f&&(c.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),c.video=n(c.video),wh("chrome: "+JSON.stringify(c)),o(c)})}c.video=n(c.video)}return wh("chrome: "+JSON.stringify(c)),o(c)},r=function(c){return t.version>=64?c:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[c.name]||c.name,message:c.message,constraint:c.constraint||c.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(c,o,l){s(c,u=>{e.webkitGetUserMedia(u,o,h=>{l&&l(r(h))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){const c=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(o){return s(o,l=>c(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function qu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Yu(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(o=>o.track&&o.track.id===r.track.id):a={track:r.track};const c=new Event("track");c.track=r.track,c.receiver=a,c.transceiver={receiver:a},c.streams=[s.stream],this.dispatchEvent(c)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(o=>o.track&&o.track.id===r.id):a={track:r};const c=new Event("track");c.track=r,c.receiver=a,c.transceiver={receiver:a},c.streams=[s.stream],this.dispatchEvent(c)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Oi(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Ju(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(c,o){let l=s.apply(this,arguments);return l||(l=t(this,c),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(c){r.apply(this,arguments);const o=this._senders.indexOf(c);o!==-1&&this._senders.splice(o,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{const c=this._senders.find(o=>o.track===a);c&&this._senders.splice(this._senders.indexOf(c),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Zu(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const a=n.apply(this,[]);return a.forEach(c=>c._pc=this),a});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(c=>Eh(c,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Oi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>Eh(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,a,c;return this.getSenders().forEach(o=>{o.track===s&&(r?c=!0:r=o)}),this.getReceivers().forEach(o=>(o.track===s&&(a?c=!0:a=o),o.track===s)),c||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Qu(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){if(!c)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const o=t.apply(this,arguments);return this._shimmedLocalStreams[c.id]?this._shimmedLocalStreams[c.id].indexOf(o)===-1&&this._shimmedLocalStreams[c.id].push(o):this._shimmedLocalStreams[c.id]=[c,o],o};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const c=this.getSenders();e.apply(this,arguments);const o=this.getSenders().filter(l=>c.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(o)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(c=>{const o=this._shimmedLocalStreams[c].indexOf(a);o!==-1&&this._shimmedLocalStreams[c].splice(o,1),this._shimmedLocalStreams[c].length===1&&delete this._shimmedLocalStreams[c]}),s.apply(this,arguments)}}function td(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Qu(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const u=e.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(f=>f.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const h=new i.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}n.apply(this,[u])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const p=this._streams[h.id];if(p)p.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const v=new i.MediaStream([u]);this._streams[h.id]=v,this._reverseStreams[v.id]=h,this.addStream(v)}return this.getSenders().find(v=>v.track===u)};function r(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],p=l._streams[f.id];h=h.replace(new RegExp(p.id,"g"),f.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],p=l._streams[f.id];h=h.replace(new RegExp(f.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){const u=i.RTCPeerConnection.prototype[l],h={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[p=>{const v=r(this,p);d[0].apply(null,[v])},p=>{d[1]&&d[1].apply(null,p)},arguments[2]]):u.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[l]=h[l]});const c=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?c.apply(this,arguments):(arguments[0]=a(this,arguments[0]),c.apply(this,arguments))};const o=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=o.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(v=>u.track===v)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Sc(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function ed(i,t){t.version>102||Oi(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const Ch=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:ed,shimAddTrackRemoveTrack:td,shimAddTrackRemoveTrackWithNative:Qu,shimGetSendersWithDtmf:Ju,shimGetUserMedia:Ku,shimMediaStream:qu,shimOnTrack:Yu,shimPeerConnection:Sc,shimSenderReceiverGetStats:Zu},Symbol.toStringTag,{value:"Module"}));function nd(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){Jc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(a,c,o){c in a&&!(o in a)&&(a[o]=a[c],delete a[c])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){const a=n.prototype.getSettings;n.prototype.getSettings=function(){const c=a.apply(this,arguments);return s(c,"mozAutoGainControl","autoGainControl"),s(c,"mozNoiseSuppression","noiseSuppression"),c}}if(n&&n.prototype.applyConstraints){const a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(c){return this.kind==="audio"&&typeof c=="object"&&(c=JSON.parse(JSON.stringify(c)),s(c,"autoGainControl","mozAutoGainControl"),s(c,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[c])}}}}function jv(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function id(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Tc(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function sd(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,a,c]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(o=>{if(t.version<53&&!a)try{o.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;o.forEach((u,h)=>{o.set(h,Object.assign({},u,{type:e[u.type]||u.type}))})}return o}).then(a,c)}}function rd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function ad(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Oi(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function od(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){Jc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function cd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function ld(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(c=>{if("rid"in c&&!/^[a-z0-9]{0,16}$/i.test(c.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in c&&!(parseFloat(c.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in c&&!(parseFloat(c.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=e.apply(this,arguments);if(r){const{sender:c}=a,o=c.getParameters();(!("encodings"in o)||o.encodings.length===1&&Object.keys(o.encodings[0]).length===0)&&(o.encodings=s,c.sendEncodings=s,this.setParametersPromises.push(c.setParameters(o).then(()=>{delete c.sendEncodings}).catch(()=>{delete c.sendEncodings})))}return a})}function hd(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ud(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function dd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const Ah=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:ld,shimCreateAnswer:dd,shimCreateOffer:ud,shimGetDisplayMedia:jv,shimGetParameters:hd,shimGetStats:sd,shimGetUserMedia:nd,shimOnTrack:id,shimPeerConnection:Tc,shimRTCDataChannel:cd,shimReceiverGetStats:ad,shimRemoveStream:od,shimSenderGetStats:rd},Symbol.toStringTag,{value:"Module"}));function fd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function pd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function md(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,u){const h=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[h]);return u?(d.then(l,u),Promise.resolve()):d},t.createAnswer=function(l,u){const h=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[h]);return u?(d.then(l,u),Promise.resolve()):d};let c=function(o,l,u){const h=s.apply(this,[o]);return u?(h.then(l,u),Promise.resolve()):h};t.setLocalDescription=c,c=function(o,l,u){const h=r.apply(this,[o]);return u?(h.then(l,u),Promise.resolve()):h},t.setRemoteDescription=c,c=function(o,l,u){const h=a.apply(this,[o]);return u?(h.then(l,u),Promise.resolve()):h},t.addIceCandidate=c}function gd(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(vd(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function vd(i){return i&&i.video!==void 0?Object.assign({},i,{video:ju(i.video)}):i}function xd(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let a=0;a<n.iceServers.length;a++){let c=n.iceServers[a];c.urls===void 0&&c.url?(Jc("RTCIceServer.url","RTCIceServer.urls"),c=JSON.parse(JSON.stringify(c)),c.urls=c.url,delete c.url,r.push(c)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function _d(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function yd(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function bd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Ph=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:bd,shimCallbacksAPI:md,shimConstraints:vd,shimCreateOfferLegacy:yd,shimGetUserMedia:gd,shimLocalStreamsAPI:fd,shimRTCIceServerUrls:xd,shimRemoteStreamsAPI:pd,shimTrackEventTransceiver:_d},Symbol.toStringTag,{value:"Module"}));function Kv(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Md={exports:{}};(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
`).map(n=>n.trim())},t.splitSections=function(e){return e.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},t.getDescription=function(e){const n=t.splitSections(e);return n&&n[0]},t.getMediaSections=function(e){const n=t.splitSections(e);return n.shift(),n},t.matchPrefix=function(e,n){return t.splitLines(e).filter(s=>s.indexOf(n)===0)},t.parseCandidate=function(e){let n;e.indexOf("a=candidate:")===0?n=e.substring(12).split(" "):n=e.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},t.writeCandidate=function(e){const n=[];n.push(e.foundation);const s=e.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(e.protocol.toUpperCase()),n.push(e.priority),n.push(e.address||e.ip),n.push(e.port);const r=e.type;return n.push("typ"),n.push(r),r!=="host"&&e.relatedAddress&&e.relatedPort!==void 0&&(n.push("raddr"),n.push(e.relatedAddress),n.push("rport"),n.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(n.push("ufrag"),n.push(e.usernameFragment||e.ufrag)),"candidate:"+n.join(" ")},t.parseIceOptions=function(e){return e.substring(14).split(" ")},t.parseRtpMap=function(e){let n=e.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},t.writeRtpMap=function(e){let n=e.payloadType;e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType);const s=e.channels||e.numChannels||1;return"a=rtpmap:"+n+" "+e.name+"/"+e.clockRate+(s!==1?"/"+s:"")+`\r
`},t.parseExtmap=function(e){const n=e.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},t.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&e.direction!=="sendrecv"?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+`\r
`},t.parseFmtp=function(e){const n={},s=e.substring(e.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[a,...c]=s[r].trim().split("=");n[a.trim()]=c.length?c.join("="):void 0}return n},t.writeFmtp=function(e){let n="",s=e.payloadType;if(e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){const r=[];Object.keys(e.parameters).forEach(a=>{e.parameters[a]!==void 0?r.push(a+"="+e.parameters[a]):r.push(a)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},t.parseRtcpFb=function(e){const n=e.substring(e.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},t.writeRtcpFb=function(e){let n="",s=e.payloadType;return e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},t.parseSsrcMedia=function(e){const n=e.indexOf(" "),s={ssrc:parseInt(e.substring(7,n),10)},r=e.indexOf(":",n);return r>-1?(s.attribute=e.substring(n+1,r),s.value=e.substring(r+1)):s.attribute=e.substring(n+1),s},t.parseSsrcGroup=function(e){const n=e.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},t.getMid=function(e){const n=t.matchPrefix(e,"a=mid:")[0];if(n)return n.substring(6)},t.parseFingerprint=function(e){const n=e.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},t.getDtlsParameters=function(e,n){return{role:"auto",fingerprints:t.matchPrefix(e+n,"a=fingerprint:").map(t.parseFingerprint)}},t.writeDtlsParameters=function(e,n){let s="a=setup:"+n+`\r
`;return e.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},t.parseCryptoLine=function(e){const n=e.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},t.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+(typeof e.keyParams=="object"?t.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+`\r
`},t.parseCryptoKeyParams=function(e){if(e.indexOf("inline:")!==0)return null;const n=e.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},t.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},t.getCryptoParameters=function(e,n){return t.matchPrefix(e+n,"a=crypto:").map(t.parseCryptoLine)},t.getIceParameters=function(e,n){const s=t.matchPrefix(e+n,"a=ice-ufrag:")[0],r=t.matchPrefix(e+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},t.writeIceParameters=function(e){let n="a=ice-ufrag:"+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(n+=`a=ice-lite\r
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let c=3;c<r.length;c++){const o=r[c],l=t.matchPrefix(e,"a=rtpmap:"+o+" ")[0];if(l){const u=t.parseRtpMap(l),h=t.matchPrefix(e,"a=fmtp:"+o+" ");switch(u.parameters=h.length?t.parseFmtp(h[0]):{},u.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+o+" ").map(t.parseRtcpFb),n.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(u.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(c=>{n.headerExtensions.push(t.parseExtmap(c))});const a=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(c=>{a.forEach(o=>{c.rtcpFeedback.find(u=>u.type===o.type&&u.parameter===o.parameter)||c.rtcpFeedback.push(o)})}),n},t.writeRtpDescription=function(e,n){let s="";s+="m="+e+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(a=>{s+=t.writeRtpMap(a),s+=t.writeFmtp(a),s+=t.writeRtcpFb(a)});let r=0;return n.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(a=>{s+=t.writeExtmap(a)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,a=s.fecMechanisms.indexOf("ULPFEC")!==-1,c=t.matchPrefix(e,"a=ssrc:").map(d=>t.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),o=c.length>0&&c[0].ssrc;let l;const u=t.matchPrefix(e,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(p=>parseInt(p,10)));u.length>0&&u[0].length>1&&u[0][0]===o&&(l=u[0][1]),s.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(d.parameters.apt,10)};o&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:a?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&o&&n.push({ssrc:o});let h=t.matchPrefix(e,"b=");return h.length&&(h[0].indexOf("b=TIAS:")===0?h=parseInt(h[0].substring(7),10):h[0].indexOf("b=AS:")===0?h=parseInt(h[0].substring(5),10)*1e3*.95-50*40*8:h=void 0,n.forEach(d=>{d.maxBitrate=h})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(c=>t.parseSsrcMedia(c)).filter(c=>c.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const a=t.matchPrefix(e,"a=rtcp-mux");return n.mux=a.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
`),e.mux&&(n+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(n+="a=ssrc:"+e.ssrc+" cname:"+e.cname+`\r
`),n},t.parseMsid=function(e){let n;const s=t.matchPrefix(e,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},t.parseSctpDescription=function(e){const n=t.parseMLine(e),s=t.matchPrefix(e,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const a=t.matchPrefix(e,"a=sctp-port:");if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const c=t.matchPrefix(e,"a=sctpmap:");if(c.length>0){const o=c[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:r}}},t.writeSctpDescription=function(e,n){let s=[];return e.protocol!=="DTLS/SCTP"?s=["m="+e.kind+" 9 "+e.protocol+" "+n.protocol+`\r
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
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(Md);var Sd=Md.exports;const us=Kv(Sd),qv=Zd({__proto__:null,default:us},[Sd]);function jr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=us.parseCandidate(n.candidate);for(const a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Oi(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Ec(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Oi(i,"icecandidate",t=>{if(t.candidate){const e=us.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Kr(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(c){if(!c||!c.sdp)return!1;const o=us.splitSections(c.sdp);return o.shift(),o.some(l=>{const u=us.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(c){const o=c.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(o===null||o.length<2)return-1;const l=parseInt(o[1],10);return l!==l?-1:l},s=function(c){let o=65536;return t.browser==="firefox"&&(t.version<57?c===-1?o=16384:o=2147483637:t.version<60?o=t.version===57?65535:65536:o=2147483637),o},r=function(c,o){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const u=us.matchPrefix(c.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):t.browser==="firefox"&&o!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:o}=this.getConfiguration();o==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const o=n(arguments[0]),l=s(o),u=r(arguments[0],o);let h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return h}}),this._sctp=d}return a.apply(this,arguments)}}function qr(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const a=s.send;s.send=function(){const o=arguments[0],l=o.length||o.size||o.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Oi(i,"datachannel",s=>(e(s.channel,s.target),s))}function wc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Cc(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Yr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Jr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}const Yv=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Cc,shimAddIceCandidateNullOrEmpty:Yr,shimConnectionState:wc,shimMaxMessageSize:Kr,shimParameterlessSetLocalDescription:Jr,shimRTCIceCandidate:jr,shimRTCIceCandidateRelayProtocol:Ec,shimSendThrowTypeError:qr},Symbol.toStringTag,{value:"Module"}));function Jv({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=Yc,n=Xv(i),s={browserDetails:n,commonShim:Yv,extractVersion:Ws,disableLog:Wv,disableWarnings:$v,sdp:qv};switch(n.browser){case"chrome":if(!Ch||!Sc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Ch,Yr(i,n),Jr(i),Ku(i,n),qu(i),Sc(i,n),Yu(i,n),td(i,n),Ju(i),Zu(i,n),ed(i,n),jr(i),Ec(i),wc(i),Kr(i,n),qr(i,n),Cc(i,n);break;case"firefox":if(!Ah||!Tc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Ah,Yr(i,n),Jr(i),nd(i,n),Tc(i,n),sd(i,n),id(i),od(i),rd(i),ad(i),cd(i),ld(i,n),hd(i,n),ud(i,n),dd(i,n),jr(i),wc(i),Kr(i,n),qr(i,n);break;case"safari":if(!Ph||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Ph,Yr(i,n),Jr(i),xd(i),yd(i),md(i),fd(i),pd(i),_d(i),gd(i),bd(i),jr(i),Ec(i),Kr(i,n),qr(i,n),Cc(i,n);break;default:e("Unsupported browser!");break}return s}const Rh=Jv({window:typeof window>"u"?void 0:window});function Bi(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Td{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,a=0;for(;a<n;){const c=Math.min(n,a+this.chunkedMTU),o=t.slice(a,c),l={__peerData:this._dataCount,n:r,data:o,total:s};e.push(l),a=c,r++}return this._dataCount++,e}}}function Zv(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const vo=Rh.default||Rh,zs=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return vo.browserDetails.browser}getVersion(){return vo.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=vo.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Qv=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Ed=()=>Math.random().toString(36).slice(2),kh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class tx extends Td{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=kh,this.browser=zs.getBrowser(),this.browserVersion=zs.getVersion(),this.pack=Wu,this.unpack=Vu,this.supports=function(){const e={browser:zs.isBrowserSupported(),webRTC:zs.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(kh),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!zs.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e}(),this.validateId=Qv,this.randomToken=Ed}}const rn=new tx,ex="PeerJS: ";class nx{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[ex,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var _t=new nx,Zc={},ix=Object.prototype.hasOwnProperty,Qe="~";function Zs(){}Object.create&&(Zs.prototype=Object.create(null),new Zs().__proto__||(Qe=!1));function sx(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function wd(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new sx(e,n||i,s),a=Qe?Qe+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function Zr(i,t){--i._eventsCount===0?i._events=new Zs:delete i._events[t]}function $e(){this._events=new Zs,this._eventsCount=0}$e.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)ix.call(e,n)&&t.push(Qe?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};$e.prototype.listeners=function(t){var e=Qe?Qe+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};$e.prototype.listenerCount=function(t){var e=Qe?Qe+t:t,n=this._events[e];return n?n.fn?1:n.length:0};$e.prototype.emit=function(t,e,n,s,r,a){var c=Qe?Qe+t:t;if(!this._events[c])return!1;var o=this._events[c],l=arguments.length,u,h;if(o.fn){switch(o.once&&this.removeListener(t,o.fn,void 0,!0),l){case 1:return o.fn.call(o.context),!0;case 2:return o.fn.call(o.context,e),!0;case 3:return o.fn.call(o.context,e,n),!0;case 4:return o.fn.call(o.context,e,n,s),!0;case 5:return o.fn.call(o.context,e,n,s,r),!0;case 6:return o.fn.call(o.context,e,n,s,r,a),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];o.fn.apply(o.context,u)}else{var d=o.length,f;for(h=0;h<d;h++)switch(o[h].once&&this.removeListener(t,o[h].fn,void 0,!0),l){case 1:o[h].fn.call(o[h].context);break;case 2:o[h].fn.call(o[h].context,e);break;case 3:o[h].fn.call(o[h].context,e,n);break;case 4:o[h].fn.call(o[h].context,e,n,s);break;default:if(!u)for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];o[h].fn.apply(o[h].context,u)}}return!0};$e.prototype.on=function(t,e,n){return wd(this,t,e,n,!1)};$e.prototype.once=function(t,e,n){return wd(this,t,e,n,!0)};$e.prototype.removeListener=function(t,e,n,s){var r=Qe?Qe+t:t;if(!this._events[r])return this;if(!e)return Zr(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&Zr(this,r);else{for(var c=0,o=[],l=a.length;c<l;c++)(a[c].fn!==e||s&&!a[c].once||n&&a[c].context!==n)&&o.push(a[c]);o.length?this._events[r]=o.length===1?o[0]:o:Zr(this,r)}return this};$e.prototype.removeAllListeners=function(t){var e;return t?(e=Qe?Qe+t:t,this._events[e]&&Zr(this,e)):(this._events=new Zs,this._eventsCount=0),this};$e.prototype.off=$e.prototype.removeListener;$e.prototype.addListener=$e.prototype.on;$e.prefixed=Qe;$e.EventEmitter=$e;Zc=$e;var Fi={};Bi(Fi,"ConnectionType",()=>ci);Bi(Fi,"PeerErrorType",()=>we);Bi(Fi,"BaseConnectionErrorType",()=>Ac);Bi(Fi,"DataConnectionErrorType",()=>Qc);Bi(Fi,"SerializationType",()=>Ca);Bi(Fi,"SocketEventType",()=>oi);Bi(Fi,"ServerMessageType",()=>He);var ci=function(i){return i.Data="data",i.Media="media",i}({}),we=function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i}({}),Ac=function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i}({}),Qc=function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i}({}),Ca=function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i}({}),oi=function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i}({}),He=function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i}({});const Cd="1.5.5";class rx extends Zc.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const c=t?"wss://":"ws://";this._baseUrl=c+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Cd),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),_t.log("Server message received:",r)}catch{_t.log("Invalid server message",s.data);return}this.emit(oi.Message,r)},this._socket.onclose=s=>{this._disconnected||(_t.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(oi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),_t.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){_t.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:He.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(oi.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Ad{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===ci.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){_t.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;_t.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(_t.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:He.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":_t.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Ac.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":_t.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Ac.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":_t.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},_t.log("Listening for data channel"),t.ondatachannel=a=>{_t.log("Received data channel");const c=a.channel;r.getConnection(e,n)._initializeDataChannel(c)},_t.log("Listening for remote stream"),t.ontrack=a=>{_t.log("Received remote stream");const c=a.streams[0],o=r.getConnection(e,n);if(o.type===ci.Media){const l=o;this._addStreamToMediaConnection(c,l)}}}cleanup(){_t.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);_t.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),_t.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ci.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:He.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(we.WebRTC,s),_t.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(we.WebRTC,n),_t.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();_t.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),_t.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:He.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(we.WebRTC,s),_t.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(we.WebRTC,n),_t.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;_t.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),_t.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(we.WebRTC,a),_t.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){_t.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),_t.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(we.WebRTC,e),_t.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(_t.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return _t.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){_t.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Pd extends Zc.EventEmitter{emitError(t,e){_t.error("Error:",e),this.emit("error",new ax(`${t}`,e))}}class ax extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Rd extends Pd{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}class fa extends Rd{static#t=this.ID_PREFIX="mc_";get type(){return ci.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||fa.ID_PREFIX+rn.randomToken(),this._negotiator=new Ad(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{_t.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{_t.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){_t.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case He.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case He.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:_t.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){_t.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class ox{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,c=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return c.searchParams.set("ts",`${Date.now()}${Math.random()}`),c.searchParams.set("version",Cd),fetch(c.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){_t.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==rn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===rn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw _t.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}class pa extends Rd{static#t=this.ID_PREFIX="dc_";static#e=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ci.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||pa.ID_PREFIX+Ed(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Ad(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{_t.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{_t.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{_t.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Qc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case He.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case He.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:_t.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}}class tl extends pa{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>pa.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return _t.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class xo extends tl{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Td,this.serialization=Ca.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=Vu(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=Zv(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=Wu(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);_t.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class cx extends tl{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Ca.None}}class lx extends tl{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=rn.chunkedMTU){this.emitError(Qc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Ca.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class el extends Pd{static#t=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:cx,json:lx,binary:xo,"binary-utf8":xo,default:xo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:rn.CLOUD_HOST,port:rn.CLOUD_PORT,path:"/",key:el.DEFAULT_KEY,token:rn.randomToken(),config:rn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==rn.CLOUD_HOST?this._options.secure=rn.isSecure():this._options.host==rn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&_t.setLogFunction(this._options.logFunction),_t.logLevel=this._options.debug||0,this._api=new ox(e),this._socket=this._createServerConnection(),!rn.supports.audioVideo&&!rn.supports.data){this._delayedAbort(we.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!rn.validateId(n)){this._delayedAbort(we.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(we.ServerError,s))}_createServerConnection(){const t=new rx(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(oi.Message,e=>{this._handleMessage(e)}),t.on(oi.Error,e=>{this._abort(we.SocketError,e)}),t.on(oi.Disconnected,()=>{this.disconnected||(this.emitError(we.Network,"Lost connection to server."),this.disconnect())}),t.on(oi.Close,()=>{this.disconnected||this._abort(we.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case He.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case He.Error:this._abort(we.ServerError,n.msg);break;case He.IdTaken:this._abort(we.UnavailableID,`ID "${this.id}" is taken`);break;case He.InvalidKey:this._abort(we.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case He.Leave:_t.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case He.Expire:this.emitError(we.PeerUnavailable,`Could not connect to peer ${s}`);break;case He.Offer:{const r=n.connectionId;let a=this.getConnection(s,r);if(a&&(a.close(),_t.warn(`Offer received for existing Connection ID:${r}`)),n.type===ci.Media){const o=new fa(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=o,this._addConnection(s,a),this.emit("call",o)}else if(n.type===ci.Data){const o=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=o,this._addConnection(s,a),this.emit("connection",o)}else{_t.warn(`Received malformed connection type:${n.type}`);return}const c=this._getMessages(r);for(const o of c)a.handleMessage(o);break}default:{if(!n){_t.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):_t.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){_t.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(we.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){_t.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(we.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){_t.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new fa(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){_t.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){_t.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(_t.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;_t.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)_t.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)_t.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(we.ServerError,e))}}var Ih=el;const Ce={physicist:{id:"physicist",codeName:"DR. ARIS",title:"Fisikawan Kuantum",colorHex:8373478,cssColor:"#7fc4e6",skills:[{id:"scan",name:"Chrono-Scanner",desc:"Gelombang 28 m yang menandai misi, arsip, dan monster menembus dinding.",batteryCost:8,cooldownSec:8},{id:"blink",name:"Langkah Fase",desc:"Melesat 8 m ke arah pandangan dalam sekejap.",batteryCost:10,cooldownSec:9},{id:"track_quantum",name:"Resonansi Takion",desc:"Pilar cahaya muncul di atas target misi dan Kristal Takion, terlihat dari mana saja.",batteryCost:5,cooldownSec:22}],passiveDesc:"Distorsi waktu berkurang 35%",startItems:["scanner","crystal"],maxBattery:100,maxStamina:100},engineer:{id:"engineer",codeName:"IR. MAYA",title:"Teknisi Lapangan",colorHex:15763786,cssColor:"#f0894a",skills:[{id:"overcharge",name:"Plasma Overcharge",desc:"Mengisi 28 baterai untukmu dan rekan dalam radius 7 m.",batteryCost:0,cooldownSec:24},{id:"tesla",name:"Menara Tesla",desc:"Memasang menara yang menyetrum monster di radius 7 m selama 15 detik.",batteryCost:22,cooldownSec:26},{id:"track_circuit",name:"Jejak Arus",desc:"Aliran listrik di tanah menuntunmu ke target misi, serta menandai baterai, linggis, dan alat elektronik.",batteryCost:5,cooldownSec:22}],passiveDesc:"Memperbaiki 2x lebih cepat, baterai 125",startItems:["crowbar","battery"],maxBattery:125,maxStamina:100},biochemist:{id:"biochemist",codeName:"DR. SARI",title:"Ahli Biokimia",colorHex:9423226,cssColor:"#8fc97a",skills:[{id:"medmist",name:"Kabut Medis",desc:"Memulihkan 38 nyawa tim, membersihkan spora, dan membangunkan yang tumbang.",batteryCost:14,cooldownSec:16},{id:"cloak",name:"Kamuflase Spora",desc:"Kamu dan rekan di dekatmu tak terdeteksi monster selama 7 detik.",batteryCost:16,cooldownSec:24},{id:"track_scent",name:"Penciuman Spora",desc:"Kunang-kunang spora terbang menuju target misi, serta menandai P3K, jamu, dan kopi.",batteryCost:5,cooldownSec:22}],passiveDesc:"Kebal spora, membangunkan rekan 2,5x lebih cepat",startItems:["medkit","jamu"],maxBattery:100,maxStamina:105},archivist:{id:"archivist",codeName:"RAKA",title:"Arsiparis",colorHex:15252564,cssColor:"#e8bc54",skills:[{id:"decoy",name:"Hologram Umpan",desc:"Memasang kembaran hologram yang memancing semua monster selama 10 detik.",batteryCost:10,cooldownSec:14},{id:"rewind",name:"Putar Balik",desc:"Kembali ke posisi dan nyawamu 4 detik yang lalu.",batteryCost:14,cooldownSec:18},{id:"track_archive",name:"Peta Arsip",desc:"Membuka letak semua dokumen, peti, dan barang di stage ini pada peta.",batteryCost:5,cooldownSec:22}],passiveDesc:"Meretas 2x lebih cepat, bisa membaca petunjuk puzzle",startItems:["petasan","flare"],maxBattery:100,maxStamina:100},security:{id:"security",codeName:"BIMA",title:"Pengawal Recon",colorHex:14836812,cssColor:"#e2644c",skills:[{id:"emp",name:"Ledakan EMP",desc:"Melumpuhkan monster 5 detik dalam radius 9 m dan mementalkan Stalker.",batteryCost:18,cooldownSec:15},{id:"shield",name:"Tameng Kinetik",desc:"Menahan semua serangan selama 5 detik. Monster yang menyentuhmu terpental.",batteryCost:16,cooldownSec:22},{id:"track_tactical",name:"Radar Taktis",desc:"Menandai target misi, senjata lempar, dan posisi monster secara langsung.",batteryCost:5,cooldownSec:22}],passiveDesc:"Stamina 30% lebih besar",startItems:["emp","kopi"],maxBattery:100,maxStamina:130}},nl=["physicist","engineer","biochemist","archivist","security"],Lh="zp-bulaksumur-2345-room-",Dh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";class Uh{mode="none";localId="local-host";roomCode="SOLO";peer=null;hostConn=null;clientConns=new Map;onMessage=null;onClientDisconnect=null;onHostDisconnected=null;randomCode(){let t="";for(let e=0;e<4;e++)t+=Dh[Math.floor(Math.random()*Dh.length)];return t}getIceConfig(){return{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}}startSolo(){this.shutdown(),this.mode="solo",this.localId="solo-host",this.roomCode="SOLO"}async startHost(){return this.shutdown(),this.mode="host",new Promise((t,e)=>{let n=0;const s=()=>{n++;const r=this.randomCode(),a=Lh+r,c=new Ih(a,{debug:0,config:this.getIceConfig()});c.on("open",()=>{this.peer=c,this.localId="host",this.roomCode=`UGM-${r}`,this.bindHostEvents(c),t(this.roomCode)}),c.on("error",o=>{o.type==="unavailable-id"&&n<5?(c.destroy(),s()):this.peer||(c.destroy(),e(new Error(`Gagal membuka sinyal PeerJS: ${o.type}`)))})};s()})}bindHostEvents(t){t.on("connection",e=>{const n=e.peer;e.on("open",()=>{if(this.clientConns.size>=4){e.send({type:"JOIN_REJECT",reason:"Room ekspedisi penuh (Maksimal 5 Ilmuwan)."}),setTimeout(()=>e.close(),250);return}this.clientConns.set(n,e)}),e.on("data",s=>{s&&typeof s=="object"&&"type"in s&&this.onMessage?.(n,s)}),e.on("close",()=>{this.clientConns.has(n)&&(this.clientConns.delete(n),this.onClientDisconnect?.(n))}),e.on("error",()=>{this.clientConns.has(n)&&(this.clientConns.delete(n),this.onClientDisconnect?.(n))})})}async joinRoom(t,e,n){this.shutdown(),this.mode="client";const s=t.toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^UGM/,"");if(s.length!==4)throw new Error("Kode room harus 4 karakter (contoh: UGM-K7M9 atau K7M9).");const r=Lh+s;return this.roomCode=`UGM-${s}`,new Promise((a,c)=>{let o=!1;const l=new Ih({debug:0,config:this.getIceConfig()}),u=window.setTimeout(()=>{o||(o=!0,this.shutdown(),c(new Error("Waktu koneksi habis. Pastikan kode UGM-XXXX benar dan Host sedang membuka lobby.")))},1e4);l.on("open",h=>{this.peer=l,this.localId=h;const d=l.connect(r,{reliable:!0});d.on("open",()=>{this.hostConn=d,d.send({type:"JOIN_REQ",name:e,preferredRole:n})}),d.on("data",f=>{if(!f||typeof f!="object"||!("type"in f))return;const p=f;if(p.type==="JOIN_REJECT"){o||(o=!0,clearTimeout(u),this.shutdown(),c(new Error(p.reason)));return}p.type==="LOBBY_STATE"&&!o&&(o=!0,clearTimeout(u),a()),this.onMessage?.("host",p)}),d.on("close",()=>{this.mode==="client"&&this.onHostDisconnected?.("Sinyal Host terputus.")})}),l.on("error",h=>{o||(o=!0,clearTimeout(u),this.shutdown(),c(new Error(`Koneksi gagal (${h.type}). Cek kode room Host.`)))})})}sendToHost(t){this.mode==="host"||this.mode==="solo"?this.onMessage?.(this.localId,t):this.mode==="client"&&this.hostConn?.open&&this.hostConn.send(t)}broadcastFromHost(t){if(this.mode==="host")for(const e of this.clientConns.values())e.open&&e.send(t)}sendToClient(t,e){const n=this.clientConns.get(t);n?.open&&n.send(e)}static pickFreeRole(t,e){const n=new Set(t.map(s=>s.role));if(!n.has(e))return e;for(const s of nl)if(!n.has(s))return s;return e}shutdown(){for(const t of this.clientConns.values())try{t.close()}catch{}if(this.clientConns.clear(),this.hostConn){try{this.hostConn.close()}catch{}this.hostConn=null}if(this.peer){try{this.peer.destroy()}catch{}this.peer=null}this.mode="none"}}function ma(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,o=new xe;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}o.setIndex(h)}for(const u in r){const h=Nh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][d]);const p=Nh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}return o}function Nh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),c=new We(a,e,n);let o=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=o/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){const v=u.getComponent(d,p);c.setComponent(d+h,p,v)}}else a.set(u.array,o);o+=u.count*e}return s!==void 0&&(c.gpuType=s),c}const Gs=new P;function vn(i,t,e,n,s,r){const a=2*Math.PI*s/4,c=Math.max(r-2*s,0),o=Math.PI/4;Gs.copy(t),Gs[n]=0,Gs.normalize();const l=.5*a/(a+c),u=1-Gs.angleTo(i)/o;return Math.sign(Gs[e])===1?u*l:c/(a+c)+l+l*(1-u)}class hx extends tn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new P,o=new P,l=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,p=new P,v=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(c.fromArray(u,g),o.copy(c),o.x-=Math.sign(o.x)*v,o.y-=Math.sign(o.y)*v,o.z-=Math.sign(o.z)*v,o.normalize(),u[g+0]=l.x*Math.sign(c.x)+o.x*r,u[g+1]=l.y*Math.sign(c.y)+o.y*r,u[g+2]=l.z*Math.sign(c.z)+o.z*r,h[g+0]=o.x,h[g+1]=o.y,h[g+2]=o.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=vn(p,o,"z","y",r,n),d[m+1]=1-vn(p,o,"y","z",r,e);break;case 1:p.set(-1,0,0),d[m+0]=1-vn(p,o,"z","y",r,n),d[m+1]=1-vn(p,o,"y","z",r,e);break;case 2:p.set(0,1,0),d[m+0]=1-vn(p,o,"x","z",r,t),d[m+1]=vn(p,o,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-vn(p,o,"x","z",r,t),d[m+1]=1-vn(p,o,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-vn(p,o,"x","y",r,t),d[m+1]=1-vn(p,o,"y","x",r,e);break;case 5:p.set(0,0,-1),d[m+0]=vn(p,o,"x","y",r,t),d[m+1]=1-vn(p,o,"y","x",r,e);break}}}const ga={senja:{indoor:!1,zenith:2835560,mid:9075348,horizon:15769706,glow:16747068,glowStrength:1.5,sunDir:[-.86,.2,.34],sunColor:16754275,sunIntensity:4.6,sunDisc:1,hemiSky:9413580,hemiGround:7031866,hemiIntensity:.75,envIntensity:.6,fogColor:11569792,fogSun:16754278,fogDensity:.0088,fogHeight:.045,stars:.03,lava:.7,cloudCover:.5,merapiAzimuth:-.6,merapiHeight:.27,ash:.55,ashTint:10129288,exposure:.92,shadowTint:2375786,highlightTint:16767400,saturation:1.08,embers:0,godrays:.5},jamBiru:{indoor:!1,zenith:1321290,mid:4155015,horizon:13215118,glow:16750176,glowStrength:.8,sunDir:[-.8,.3,-.42],sunColor:11127026,sunIntensity:2.3,sunDisc:0,hemiSky:8366276,hemiGround:5925456,hemiIntensity:1.5,envIntensity:.8,fogColor:5929092,fogSun:12757912,fogDensity:.0165,fogHeight:.11,stars:.35,lava:.8,cloudCover:.42,merapiAzimuth:.35,merapiHeight:.26,ash:.22,ashTint:8359050,exposure:.98,shadowTint:1194572,highlightTint:15134940,saturation:1.05,embers:0,godrays:.25},basement:{indoor:!0,zenith:2106926,mid:2765114,horizon:3815992,glow:16756838,glowStrength:.2,sunDir:[.2,.9,.2],sunColor:16777215,sunIntensity:0,sunDisc:0,hemiSky:8098728,hemiGround:3879722,hemiIntensity:.85,envIntensity:.55,fogColor:1448736,fogSun:1448736,fogDensity:.017,fogHeight:0,stars:0,lava:0,cloudCover:0,merapiAzimuth:0,merapiHeight:0,ash:.12,ashTint:7301730,exposure:1.08,shadowTint:1388608,highlightTint:16769716,saturation:1,embers:0,godrays:0},malamTugu:{indoor:!1,zenith:1318206,mid:4998248,horizon:14715e3,glow:16743004,glowStrength:1,sunDir:[-.72,.42,.5],sunColor:12763364,sunIntensity:1.7,sunDisc:0,hemiSky:9212076,hemiGround:6048324,hemiIntensity:1,envIntensity:.35,fogColor:6048866,fogSun:11826798,fogDensity:.0085,fogHeight:.05,stars:1,lava:1.2,cloudCover:.4,merapiAzimuth:0,merapiHeight:.25,ash:.4,ashTint:9207952,exposure:1.02,shadowTint:1714764,highlightTint:16769216,saturation:1,embers:.15,godrays:0},erupsi:{indoor:!1,zenith:1708054,mid:4992560,horizon:13593148,glow:16734754,glowStrength:.95,sunDir:[-.5,.42,-.74],sunColor:16751202,sunIntensity:2.6,sunDisc:0,hemiSky:9998478,hemiGround:5126708,hemiIntensity:.85,envIntensity:.3,fogColor:6044726,fogSun:11558972,fogDensity:.0105,fogHeight:.04,stars:0,lava:3,cloudCover:.72,merapiAzimuth:-.62,merapiHeight:.33,ash:.7,ashTint:7299678,exposure:1,shadowTint:1977408,highlightTint:16763024,saturation:.98,embers:1,godrays:0}},Pc={1:"senja",2:"jamBiru",3:"basement",4:"malamTugu",5:"erupsi"},Le={uSunDir:{value:new P(0,1,0)},uFogSun:{value:new Mt},uFogHeight:{value:0},uAsh:{value:0},uAshTint:{value:new Mt},uTime:{value:0}},ux=`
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
`,dx=`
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
`,fx=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.1, r) * vA * uOpacity);
  }
`;function _o(i,t,e,n,s,r,a){const c=new Float32Array(i*3),o=new Float32Array(i);for(let h=0;h<i;h++)c[h*3]=Math.random(),c[h*3+1]=Math.random(),c[h*3+2]=Math.random(),o[h]=Math.random();const l=new xe;l.setAttribute("position",new We(c,3)),l.setAttribute("aSeed",new We(o,1));const u=new bv(l,new ye({uniforms:{uTime:Le.uTime,uPx:{value:720},uFall:{value:s},uSize:{value:n},uBox:{value:t},uColor:{value:e},uOpacity:{value:r}},vertexShader:dx,fragmentShader:fx,transparent:!0,depthWrite:!1,blending:a?Jn:ki}));return u.frustumCulled=!1,u.onBeforeRender=h=>{const d=h.getDrawingBufferSize(new rt);u.material.uniforms.uPx.value=d.y},u}const yo=new Map,bo=46;class kd{mood;hemi;sun;sky;skyUniforms;constructor(t,e,n,s={}){const r={...ga[e],...s};this.mood=r;const a=new P(...r.sunDir).normalize(),c=l=>({value:new Mt(l)});if(this.skyUniforms={uZenith:c(r.zenith),uMid:c(r.mid),uHorizon:c(r.horizon),uGlow:c(r.glow),uSun:c(r.sunColor),uFog:c(r.fogColor),uSunDir:{value:a},uGlowStrength:{value:r.glowStrength},uSunDisc:{value:r.sunDisc},uStars:{value:r.stars},uLava:{value:r.lava},uCover:{value:r.cloudCover},uMerapiAz:{value:r.merapiAzimuth},uMerapiH:{value:r.merapiHeight},uIndoor:{value:r.indoor?1:0},uTime:Le.uTime},this.sky=new Pt(new Ae(1,48,32),new ye({uniforms:this.skyUniforms,vertexShader:`varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
            gl_Position = p.xyww;
          }`,fragmentShader:ux,side:Je,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,!yo.has(e)){const l=new Ys;l.add(this.sky);const u=new gc(n);yo.set(e,u.fromScene(l,.02).texture),u.dispose()}t.environment=yo.get(e),t.environmentIntensity=r.envIntensity,t.add(this.sky),this.sky.visible=!r.indoor,t.fog=new Xc(r.fogColor,r.fogDensity),Le.uSunDir.value.copy(a),Le.uFogSun.value.setHex(r.fogSun),Le.uFogHeight.value=r.fogHeight,Le.uAsh.value=r.ash,Le.uAshTint.value.setHex(r.ashTint),this.hemi=new Gu(r.hemiSky,r.hemiGround,r.hemiIntensity),this.sun=new bc(r.sunColor,r.sunIntensity),this.sun.visible=r.sunIntensity>0,this.sun.castShadow=r.sunIntensity>0,this.sun.shadow.mapSize.set(2048,2048);const o=this.sun.shadow.camera;o.left=o.bottom=-bo,o.right=o.top=bo,o.near=1,o.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,t.add(this.hemi,this.sun,this.sun.target),r.indoor?t.add(_o(260,new P(18,5,18),new Mt(.5,.48,.42),.018,.05,.35,!1)):t.add(_o(700,new P(46,22,46),new Mt(r.ashTint).multiplyScalar(1.15),.05,.55,.55,!1)),r.embers>0&&t.add(_o(Math.round(420*r.embers),new P(50,24,50),new Mt(6,1.9,.45),.045,-.7,.95,!0)),this.follow(new P)}follow(t){const e=bo*2/2048,n=Le.uSunDir.value,s=new P().crossVectors(new P(0,1,0),n).normalize(),r=new P().crossVectors(n,s),a=Math.round(t.dot(s)/e)*e,c=Math.round(t.dot(r)/e)*e,o=s.multiplyScalar(a).addScaledVector(r,c).addScaledVector(n,t.dot(n));this.sun.target.position.copy(o),this.sun.position.copy(o).addScaledVector(n,110)}}const ve=512,Oh=new Map;function Zt(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function px(i,t,e,n,s){const r=Math.floor(i),a=Math.floor(t),c=i-r,o=t-a,l=c*c*(3-2*c),u=o*o*(3-2*o),h=(r%e+e)%e,d=(h+1)%e,f=(a%n+n)%n,p=(f+1)%n,v=Zt(h,f,s),g=Zt(d,f,s),m=Zt(h,p,s),x=Zt(d,p,s);return v+(g-v)*l+(m-v)*u+(v-g-m+x)*l*u}const Bh=new Map;function as(i,t,e,n){const s=`${i}:${t}:${e}:${n}`,r=Bh.get(s);if(r)return r;const a=new Float32Array(ve*ve);let c=.5,o=0;for(let l=0;l<e;l++){const u=i<<l,h=t<<l;for(let d=0;d<ve;d++)for(let f=0;f<ve;f++)a[d*ve+f]+=c*px(f/ve*u,d/ve*h,u,h,n+l*17);o+=c,c*=.5}for(let l=0;l<a.length;l++)a[l]/=o;return Bh.set(s,a),a}const Id=i=>i<0?0:i>1?1:i,Xt=(i,t,e)=>{const n=Id((e-i)/(t-i));return n*n*(3-2*n)},Wn=(i,t,e)=>i+(t-i)*e,Lt=(i,t,e)=>[Wn(i[0],t[0],e),Wn(i[1],t[1],e),Wn(i[2],t[2],e)];function Hn(i,t,e,n,s=0){const r=Math.floor(t/n),a=(i+r%2*s*e)%ve,c=Math.floor(a/e),o=a-c*e,l=t-r*n;return{ix:c,iy:r,edge:Math.min(o,e-o,l,n-l),u:o/e,v:l/n}}function mx(i){const t=as(4,4,5,3),e=as(3,3,5,91),n=as(48,48,3,21),s=as(40,3,4,55),r=(a,c=.012)=>{const o=Math.abs(e[a]-.5);return(1-Xt(0,c,o))*Xt(.5,.62,t[a])};switch(i){case"concrete":return{bump:2.2,paint:(a,c,o)=>{const l=Hn(a,c,256,256),u=1-Xt(1.5,4,l.edge),h=[32,224].some(g=>Math.hypot(a%256-g,c%256-128)<6)?1:0,d=r(o),f=Xt(.5,.75,s[o])*.55;let p=Lt([142,137,130],[176,170,160],t[o]*1.3-.2);p=Lt(p,[84,78,74],f*.6),p=Lt(p,[52,47,44],Math.max(u*.6,d*.85,h*.6));const v=.92+n[o]*.16;return{c:[p[0]*v,p[1]*v,p[2]*v],h:.6+n[o]*.12+t[o]*.15-u*.35-d*.4-h*.4,r:.82+n[o]*.14}}};case"plaster":return{bump:2,paint:(a,c,o)=>{const l=Xt(.7,.722,e[o]*.7+n[o]*.12+t[o]*.24),u=Hn(a,c,64,25.6,.5),h=1-Xt(1,2.6,u.edge),d=Zt(u.ix,u.iy,7),f=Lt(Lt([146,100,78],[168,124,98],d),[158,146,130],h);let p=Lt([224,214,196],[202,188,166],t[o]);p=Lt(p,[128,112,96],Xt(.52,.8,s[o])*.5),p=Lt(p,f,l);const v=r(o,.007)*(1-l);return p=Lt(p,[92,80,70],v*.8),{c:p,h:Wn(.75+n[o]*.05,.45-h*.15,l)-v*.25,r:.86+l*.08}}};case"stone":return{bump:2.4,paint:(a,c,o)=>{const l=Hn(a,c,256,128,.5),u=1-Xt(1,4,l.edge),h=Zt(l.ix,l.iy,13);let d=Lt([196,188,174],[222,214,198],h*.7+t[o]*.3);return d=Lt(d,[140,128,112],Xt(.5,.8,s[o])*.45),d=Lt(d,[96,88,78],u*.75),{c:d,h:.65+h*.06+n[o]*.08-u*.4,r:.7+n[o]*.2}}};case"paving":return{bump:3,paint:(a,c,o)=>{const l=Hn(a,c,64,64,.5),u=1-Xt(1.5,5,l.edge+n[o]*3-1.5),h=Zt(l.ix,l.iy,29),d=h>.93?1:0;let f=Lt([132,122,114],[168,154,140],h);f=Lt(f,[104,78,62],Zt(l.ix,l.iy,5)>.8?.45:0),f=Lt(f,[74,72,52],Math.max(u,d*.8));const p=.86+t[o]*.28;return{c:[f[0]*p,f[1]*p,f[2]*p],h:.6+h*.12-u*.4-d*.3+n[o]*.08,r:.8+n[o]*.16}}};case"genteng":return{bump:5,paint:(a,c,o)=>{const h=Math.floor(c/64),d=(a+h%2*(64/2))%ve,f=Math.floor(d/64),p=d%64/64,v=c%64/64,g=Zt(f,h,41),m=Math.sin(p*Math.PI);let x=Lt([142,70,48],[186,102,68],g*.75+t[o]*.25);x=Lt(x,[70,54,48],Xt(.52,.76,e[o])*.65);const b=(.5+.5*Xt(0,.22,v))*(.62+.38*Xt(0,.3,m));return{c:[x[0]*b,x[1]*b,x[2]*b],h:m*.45+v*.45,r:.78+n[o]*.18}}};case"metal":return{bump:1.6,paint:(a,c,o)=>{const l=Hn(a,c,256,256),u=1-Xt(1.5,4,l.edge),h=Math.min(l.u,1-l.u)*256,d=Math.min(l.v,1-l.v)*256,f=Math.hypot(h-16,d%56-16)<5||Math.hypot(d-16,h%56-16)<5?1:0,p=Xt(.54,.64,t[o]*.75+n[o]*.16+u*.12+s[o]*.12);let v=Lt([150,152,150],[172,172,166],e[o]);return v=Lt(v,Lt([108,58,34],[150,88,48],n[o]),p*.9),v=Lt(v,[36,34,34],u*.8),{c:v,h:.55+f*.3-u*.4+p*n[o]*.16,r:Wn(.42+n[o]*.12,.92,p)}}};case"forestFloor":return{bump:3,paint:(a,c,o)=>{const l=Hn(a,c,16,16),u=Zt(l.ix,l.iy,77),h=u*6.28,d=(l.u-.5)*Math.cos(h)+(l.v-.5)*Math.sin(h),f=-(l.u-.5)*Math.sin(h)+(l.v-.5)*Math.cos(h),p=u>.45&&Math.abs(d)/.44+Math.abs(f)/.2<1?1:0,v=Xt(.46,.6,t[o]+(n[o]-.5)*.25);let g=Lt([104,86,66],[134,114,86],e[o]);return g=Lt(g,Lt([84,106,60],[126,146,84],n[o]),v),g=Lt(g,Lt([164,122,72],[128,108,66],Zt(l.ix,l.iy,8)),p*(1-v*.6)),{c:g,h:.4+p*.09+v*.18+n[o]*.3,r:.94}}};case"ashGround":return{bump:2.6,paint:(a,c,o)=>{const l=Hn(a,c,32,32),u=Zt(l.ix,l.iy,61),h=.3+.4*Zt(l.ix,l.iy,62),d=.3+.4*Zt(l.ix,l.iy,63),f=.08+u*.16,p=u>.74?1-Xt(f*.6,f,Math.hypot(l.u-h,l.v-d)):0,v=Xt(.5,.66,t[o]+(n[o]-.5)*.3);let g=Lt([126,114,102],[152,140,126],e[o]);g=Lt(g,Lt([112,104,62],[142,126,76],n[o]),v*.8),g=Lt(g,[150,144,138],p*.7);const m=.88+n[o]*.24;return{c:[g[0]*m,g[1]*m,g[2]*m],h:.35+n[o]*.3+p*.22+t[o]*.15,r:.95}}};case"asphalt":return{bump:1.8,paint:(a,c,o)=>{const l=r(o,.01),u=Xt(.6,.615,e[o]);let h=Lt([78,77,80],[102,100,100],n[o]*.8+t[o]*.2);return h=Lt(h,[58,57,60],u*.7),h=Lt(h,[30,28,28],l*.9),{c:h,h:.5+n[o]*.35-l*.6+u*.08,r:Wn(.86,.5,u*.6)}}};case"labTile":return{bump:1.4,paint:(a,c,o)=>{const l=Hn(a,c,128,128),u=1-Xt(1,3,l.edge),h=Zt(l.ix,l.iy,19),d=h>.93?Xt(.5,.52,n[o]*.4+e[o]*.6):0;let f=Lt([176,182,176],[198,202,192],h);return f=Lt(f,[112,104,88],Xt(.5,.72,t[o])*.55),f=Lt(f,[70,66,60],Math.max(u*.85,d*.8)),{c:f,h:.7-u*.4-d*.35,r:Wn(.24+Xt(.45,.72,t[o])*.5,.9,Math.max(u,d))}}};case"wood":{const a=as(4,64,4,71);return{bump:2,paint:(c,o,l)=>{const u=Hn(c,o,512,85.34),h=1-Xt(1,4,Math.min(u.v,1-u.v)*85.34),d=Zt(0,u.iy,33);let f=Lt([112,82,56],[152,118,84],a[l]*.8+d*.35-.1);return f=Lt(f,[120,114,104],Xt(.45,.7,t[l])*.5),f=Lt(f,[26,20,16],h),{c:f,h:.55+a[l]*.3+d*.08-h*.6,r:.82+a[l]*.1}}}}case"hazard":return{bump:1.2,paint:(a,c,o)=>{const l=(a+c)%128/128,u=Xt(0,.015,l)*(1-Xt(.5,.515,l)),h=Xt(.55,.62,t[o]*.7+n[o]*.3);let d=Lt([46,44,44],[214,152,48],u);return d=Lt(d,Lt([104,74,54],[130,122,114],e[o]),h*.85),{c:d,h:.6-h*.14+n[o]*.05,r:Wn(.5,.86,h)}}};case"bark":{const a=as(16,3,5,83);return{bump:4,paint:(c,o,l)=>{const u=Math.abs(a[l]-.5)*2,h=1-Xt(0,.22,u);let d=Lt([96,78,64],[134,114,94],n[l]*.5+u*.6);return d=Lt(d,[84,98,62],Xt(.52,.7,t[l])*.55),d=Lt(d,[40,31,26],h*.8),{c:d,h:.7-h*.55+n[l]*.1,r:.94}}}}case"batik":return{bump:1.6,paint:(a,c,o)=>{const u=a%128/128-.5,h=c%128/128-.5,d=(T,S,E)=>{const A=u-T,R=h-S,y=A*Math.cos(E)+R*Math.sin(E),M=-A*Math.sin(E)+R*Math.cos(E);return Math.hypot(y/.3,M/.155)},f=Math.PI/4,p=Math.min(d(-.25,-.25,f),d(.25,.25,f),d(.25,-.25,-f),d(-.25,.25,-f)),v=1-Xt(.86,.94,p),g=(1-Xt(.36,.44,p))*Xt(.1,.2,p),m=1-Xt(.03,.045,Math.hypot(u,h)),x=Math.max(v-g,m),b=Xt(.6,.72,t[o]);let _=Lt([74,44,30],[214,164,92],x);return _=Lt(_,[120,100,82],b*.6),{c:_,h:.4+x*.4,r:Wn(.78,.46,x*(1-b))}}}}}function Mo(i,t){const e=new di(i);return e.wrapS=e.wrapT=ea,e.anisotropy=8,t&&(e.colorSpace=Ge),e}function gx(i){const t=Oh.get(i);if(t)return t;const{paint:e,bump:n}=mx(i),s=()=>{const u=document.createElement("canvas");u.width=u.height=ve;const h=u.getContext("2d");return{c:u,ctx:h,img:h.createImageData(ve,ve)}},r=s(),a=s(),c=s(),o=new Float32Array(ve*ve);for(let u=0;u<ve;u++)for(let h=0;h<ve;h++){const d=u*ve+h,f=e(h,u,d);o[d]=f.h;const p=d*4;r.img.data[p]=f.c[0],r.img.data[p+1]=f.c[1],r.img.data[p+2]=f.c[2],r.img.data[p+3]=255;const v=Id(f.r)*255;c.img.data[p]=255,c.img.data[p+1]=v,c.img.data[p+2]=0,c.img.data[p+3]=255}for(let u=0;u<ve;u++)for(let h=0;h<ve;h++){const d=(m,x)=>o[(u+x+ve)%ve*ve+(h+m+ve)%ve],f=(d(-1,0)-d(1,0))*n,p=(d(0,1)-d(0,-1))*n,v=1/Math.hypot(f,p,1),g=(u*ve+h)*4;a.img.data[g]=(f*v*.5+.5)*255,a.img.data[g+1]=(p*v*.5+.5)*255,a.img.data[g+2]=(v*.5+.5)*255,a.img.data[g+3]=255}for(const u of[r,a,c])u.ctx.putImageData(u.img,0,0);const l={map:Mo(r.c,!0),normalMap:Mo(a.c,!1),roughnessMap:Mo(c.c,!1)};return Oh.set(i,l),l}let os=null;function vx(){if(os)return os;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="rgba(92,112,58,0)",t.fillRect(0,0,256,256);for(let e=0;e<95;e++){const n=Zt(e,1,5)*Math.PI*2,s=Math.sqrt(Zt(e,2,5))*100,r=128+Math.cos(n)*s,a=128+Math.sin(n)*s,c=15+Zt(e,3,5)*12,o=Zt(e,4,5);t.save(),t.translate(r,a),t.rotate(n+(Zt(e,6,5)-.5)*2),t.fillStyle=`rgb(${88+o*74},${108+o*58},${54+o*30})`,t.beginPath(),t.moveTo(-c,0),t.quadraticCurveTo(0,-c*.6,c,0),t.quadraticCurveTo(0,c*.6,-c,0),t.fill(),t.restore()}return os=new di(i),os.colorSpace=Ge,os.anisotropy=4,os}let Hs=null;function xx(){if(Hs)return Hs;const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");for(let e=0;e<46;e++){const n=18+Zt(e,1,9)*220,s=46+Zt(e,2,9)*76,r=(Zt(e,3,9)-.5)*56,a=2.4+Zt(e,4,9)*2.6,c=Zt(e,5,9);t.fillStyle=`rgb(${132+c*64},${124+c*46},${72+c*34})`,t.beginPath(),t.moveTo(n-a,128),t.quadraticCurveTo(n+r*.3,128-s*.6,n+r,128-s),t.quadraticCurveTo(n+r*.3+a,128-s*.6,n+a,128),t.fill()}return Hs=new di(i),Hs.colorSpace=Ge,Hs}const Fh=new Map;function _x(i,t="",e={}){const{bg:n="#1f3b4d",fg:s="#f6ecdc",accent:r="#f0b46c",aspect:a=4}=e,c=[i,t,n,s,r,a].join("|"),o=Fh.get(c);if(o)return o;const l=document.createElement("canvas");l.width=1024,l.height=Math.round(1024/a);const u=l.getContext("2d"),h=l.height,d=()=>{u.fillStyle=n,u.fillRect(0,0,1024,h),u.fillStyle=r,u.fillRect(0,h-h*.045,1024,h*.045),u.textBaseline="middle",u.textAlign="left";const p=(v,g,m)=>{let x=m;do u.font=`${g} ${x}px 'Archivo Variable', 'Helvetica Neue', Arial, sans-serif`,x-=2;while(u.measureText(v).width>920&&x>12)};u.fillStyle=s,p(i,700,h*.36),u.fillText(i,52,t?h*.38:h*.5),t&&(u.fillStyle=r,p(t,500,h*.2),u.fillText(t,52,h*.7));for(let v=0;v<260;v++){const g=Zt(v,1,3);u.fillStyle=g>.8?"rgba(120,72,44,0.5)":"rgba(30,24,20,0.10)";const m=Zt(v,2,3),x=g>.8?m>.5?1024-Math.pow(Zt(v,5,3),3)*90:Math.pow(Zt(v,5,3),3)*90:m*1024;u.beginPath(),u.ellipse(x,Zt(v,3,3)*h,2+Zt(v,4,3)*10,2+Zt(v,6,3)*6,g*6,0,7),u.fill()}};d();const f=new di(l);return f.colorSpace=Ge,f.anisotropy=8,document.fonts?.load("700 40px 'Archivo Variable'").then(()=>{d(),f.needsUpdate=!0}),Fh.set(c,f),f}const So=new Map;function ct(i={}){const t=i.map?"":JSON.stringify(i);if(t&&So.has(t))return So.get(t);const e=new zu({color:i.color??16777215,roughness:i.roughness??(i.texture?1:.8),metalness:i.metalness??0,side:i.side??Yn,transparent:i.transparent??!1,opacity:i.opacity??1,alphaTest:i.alphaTest??0});if(i.emissive!==void 0&&(e.emissive.setHex(i.emissive),e.emissiveIntensity=i.emissiveIntensity??1),i.map&&(e.map=i.map),i.texture){const n=gx(i.texture);e.map=n.map,e.normalMap=n.normalMap,e.roughnessMap=n.roughnessMap;const s=i.bump??1;e.normalScale.set(s,s)}return e.userData.tile=i.tile??3,yx(e,i.weather??1,i.wind??0),t&&So.set(t,e),e}function yx(i,t,e){i.onBeforeCompile=n=>{Object.assign(n.uniforms,Le),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
          float fo = 1.0 - exp(-pow(max(fd * fogDensity, 0.0), 1.35) * thin * 1.25);
          float toward = pow(max(dot(fdir, uSunDir), 0.0), 5.0);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, uFogSun, toward), fo);
        #endif`)},i.customProgramCacheKey=()=>`surface-${t}-${e}`}function kt(i,t=2.6,e={}){const n=new _a({color:i,...e});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= ${t.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`glow-${t}`,n}function Aa(i,t=2.2,e=.08){return new ye({uniforms:{uColor:{value:new Mt(i)},uTime:Le.uTime,uPower:{value:t},uFill:{value:e}},vertexShader:`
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
        // Rounding can push the dot product past 1; a negative base would make pow() return NaN
        float rim = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), uPower);
        float band = 0.7 + 0.3 * sin(vW.y * 42.0 - uTime * 5.0);
        float a = (rim * 1.5 + uFill) * band;
        gl_FragColor = vec4(uColor * 1.9 * a, a);
      }`,transparent:!0,depthWrite:!1,side:Me,blending:Jn})}class St{parts=new Map;add(t,e,n=0,s=0,r=0,a={}){const c=a.s===void 0?[1,1,1]:typeof a.s=="number"?[a.s,a.s,a.s]:a.s,o=bx(t,e.userData.tile??1,c);o.applyMatrix4(new Yt().compose(new P(n,s,r),new Dn().setFromEuler(new bn(a.rx??0,a.ry??0,a.rz??0)),new P(c[0],c[1],c[2])));const l=this.parts.get(e);return l?l.push(o):this.parts.set(e,[o]),this}box(t,e,n,s,r=0,a=0,c=0,o){return this.add(new tn(t,e,n),s,r,a,c,o)}rbox(t,e,n,s,r,a=0,c=0,o=0,l){return this.add(new hx(t,e,n,2,Math.min(s,t/2.01,e/2.01,n/2.01)),r,a,c,o,l)}cyl(t,e,n,s,r=0,a=0,c=0,o,l=16){return this.add(new Ze(t,e,n,l),s,r,a,c,o)}sphere(t,e,n=0,s=0,r=0,a,c=18){return this.add(new Ae(t,c,Math.round(c*.7)),e,n,s,r,a)}lathe(t,e,n=0,s=0,r=0,a,c=20){return this.add(new Sa(t.map(([o,l])=>new rt(o,l)),c),e,n,s,r,a)}limb(t,e,n,s,r,a=10){const c=new P(...t),o=new P(...e),l=o.clone().sub(c),u=l.length(),h=new Dn().setFromUnitVectors(new P(0,1,0),l.normalize()),d=new bn().setFromQuaternion(h),f=c.add(o).multiplyScalar(.5);return this.add(new Ze(s,n,u,a),r,f.x,f.y,f.z,{rx:d.x,ry:d.y,rz:d.z})}tube(t,e,n,s=24){const r=new Ma(t.map(a=>new P(...a)));return this.add(new Ea(r,s,e,6),n)}hip(t,e,n,s,r,a,c=0,o=0,l=0,u){return this.add(Mx(t,e,n,s,r),a,c,o,l,u)}build(t=!0){const e=new ne;for(const[n,s]of this.parts){const r=new Pt(ma(s,!1),n);r.castShadow=t&&!n.isMeshBasicMaterial,r.receiveShadow=t,e.add(r);for(const a of s)a.dispose()}return this.parts.clear(),e}}function bx(i,t,e){const n=i.index?i.toNonIndexed():i.clone();for(const o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&n.deleteAttribute(o);n.clearGroups?.();const s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,c=i.type;if(i.userData.metricUV)for(let o=0;o<a.count;o++)a.setXY(o,a.getX(o)/t,a.getY(o)/t);else if(c==="CylinderGeometry"||c==="LatheGeometry"||c==="SphereGeometry"||c==="TubeGeometry"||c==="TorusGeometry"||c==="ConeGeometry"||c==="CapsuleGeometry"){i.computeBoundingBox();const o=i.boundingBox.getSize(new P);let l=Math.PI*Math.max(o.x,o.z)*e[0],u=Math.max(o.y*e[1],.2);if(c==="TubeGeometry"||c==="TorusGeometry"){const f=i.parameters;l=f.path?f.path.getLength():f.radius*Math.PI*2,u=Math.PI*2*(f.tube??f.radius)}const h=Math.max(1,Math.round(l/t)),d=u/t;for(let f=0;f<a.count;f++)a.setXY(f,a.getX(f)*h,a.getY(f)*d)}else for(let o=0;o<s.count;o++){const l=s.getX(o)*e[0],u=s.getY(o)*e[1],h=s.getZ(o)*e[2],d=Math.abs(r.getX(o)),f=Math.abs(r.getY(o)),p=Math.abs(r.getZ(o));f>=d&&f>=p?a.setXY(o,l/t,-h/t):d>=p?a.setXY(o,h/t,u/t):a.setXY(o,l/t,u/t)}return n}function Mx(i,t,e,n,s){const r=[[-i/2,0,t/2],[i/2,0,t/2],[i/2,0,-t/2],[-i/2,0,-t/2]],a=[[-e/2,s,n/2],[e/2,s,n/2],[e/2,s,-n/2],[-e/2,s,-n/2]],c=[],o=[],l=(f,p,v,g,m,x,b)=>{c.push(...f,...p,...v,...f,...v,...g),o.push(-m/2,0,m/2,0,x/2,b,-m/2,0,x/2,b,-x/2,b)},u=Math.hypot(s,(t-n)/2),h=Math.hypot(s,(i-e)/2);l(r[0],r[1],a[1],a[0],i,e,u),l(r[1],r[2],a[2],a[1],t,n,h),l(r[2],r[3],a[3],a[2],i,e,u),l(r[3],r[0],a[0],a[3],t,n,h),c.push(...a[0],...a[1],...a[2],...a[0],...a[2],...a[3]),o.push(0,0,e,0,e,n,0,0,e,n,0,n),c.push(...r[0],...r[3],...r[2],...r[0],...r[2],...r[1]),o.push(0,0,0,t,i,t,0,0,i,t,i,0);const d=new xe;return d.setAttribute("position",new Wt(c,3)),d.setAttribute("uv",new Wt(o,2)),d.computeVertexNormals(),d.userData.metricUV=!0,d}function en(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Mn(i,t,e=1){const n=i.attributes.position;for(let s=0;s<n.count;s++){const r=n.getX(s),a=n.getY(s),c=n.getZ(s),l=1+(Math.sin(r*5.1+e)*Math.cos(a*4.7+e*2.3)+Math.sin(c*6.3+e*1.7)*.7)*t;n.setXYZ(s,r*l,a*l,c*l)}return i.computeVertexNormals(),i}const zh=new Map;function Sx(i,t){const e=`${i}:${t}`,n=zh.get(e);if(n)return n;const s=en(i*977+13),r=[],a=[],c=new P(0,1,0),o=(u,h,d,f,p)=>{const v=u.clone().addScaledVector(h,d*.5).add(new P((s()-.5)*d*.18,0,(s()-.5)*d*.18)),g=u.clone().addScaledVector(h,d),m=new Ma([u,v,g]),x=p===0?7:4,b=new Ea(m,x,1,p===0?11:6),_=b.attributes.position,T=p===0?11:6;for(let R=0;R<=x;R++){const y=m.getPointAt(R/x),M=p===0?1+.9*Math.pow(1-R/x,7):1;for(let L=0;L<=T;L++){const k=R*(T+1)+L,D=p===0?1+.22*Math.sin(L*2.9+i)*Math.pow(1-R/x,3):1,B=f*(1-.42*(R/x))*M*D;_.setXYZ(k,y.x+(_.getX(k)-y.x)*B,y.y+(_.getY(k)-y.y)*B,y.z+(_.getZ(k)-y.z)*B)}}b.computeVertexNormals();const S=b.attributes.uv;for(let R=0;R<S.count;R++)S.setXY(R,S.getY(R)*Math.max(1,Math.round(f*6)),S.getX(R)*d/1.6);if(r.push(b.toNonIndexed()),p>=2){if(t>0){const R=Math.round(9*t);for(let y=0;y<R;y++){const M=1.25+s()*.95,L=new on(M,M);L.rotateX((s()-.5)*2.2),L.rotateY(s()*Math.PI*2);const k=g.x+(s()-.5)*2.4,D=g.y+(s()-.35)*1.1,B=g.z+(s()-.5)*2.4;L.translate(k,D,B);const F=new P(k*.35,1.4+(D-5.6)*.5,B*.35).normalize(),j=L.attributes.normal;for(let U=0;U<j.count;U++)j.setXYZ(U,F.x,F.y,F.z);a.push(L.toNonIndexed())}}return}const E=p===0?5:3,A=s()*6.28;for(let R=0;R<E;R++){const y=A+R/E*Math.PI*2+(s()-.5)*.7,M=p===0?.95+s()*.35:.75+s()*.5,L=h.clone().multiplyScalar(.55).add(new P(Math.cos(y)*M,.45+s()*.3,Math.sin(y)*M)).normalize();o(g,L,d*(p===0?.66:.62)*(.85+s()*.3),f*(p===0?.46:.5),p+1)}};o(new P(0,-.15,0),c.clone().add(new P((s()-.5)*.16,0,(s()-.5)*.16)).normalize(),3.5,.34,0);const l={wood:ma(r),leaves:a.length?ma(a):new xe};return zh.set(e,l),l}const Tx=()=>ct({texture:"bark",tile:1,color:14208192,weather:.5});let To=null;function Ex(i){To??=new Map;let t=To.get(i);return t||(t=ct({map:vx(),color:i,alphaTest:.42,side:Me,roughness:.85,weather:0,wind:.05}),To.set(i,t)),t}function Di(i,t={}){const{tint:e=16777215,foliage:n=1,seed:s=1,shadows:r=!0}=t,a=new ne,c=3,o=en(s*31+7);for(let l=0;l<c;l++){const u=i.filter((f,p)=>p%c===l);if(!u.length)continue;const h=Sx(l+1,n),d=[new Js(h.wood,Tx(),u.length)];n>0&&d.push(new Js(h.leaves,Ex(e),u.length)),u.forEach((f,p)=>{const v=(f.scale??1)*(.9+o()*.25),g=new Yt().compose(new P(f.x,f.y??0,f.z),new Dn().setFromAxisAngle(new P(0,1,0),o()*Math.PI*2),new P(v,v*(.92+o()*.2),v));for(const m of d)m.setMatrixAt(p,g)});for(const f of d)f.castShadow=r,f.receiveShadow=!0,f.frustumCulled=!1,a.add(f)}return a}let Eo=null;function Pa(i,t,e,n,s=16777215,r=.55){Eo??=new Map;let a=Eo.get(s);a||(a=ct({map:xx(),color:s,alphaTest:.35,side:Me,roughness:.95,weather:0,wind:.07}),Eo.set(s,a));const c=[];for(let v=0;v<3;v++){const g=new on(r*2,r);g.translate(0,r/2-.02,0),g.rotateY(v/3*Math.PI);const m=g.attributes.normal;for(let x=0;x<m.count;x++)m.setXYZ(x,0,1,0);c.push(g)}const o=ma(c),l=en(i+Math.round(t*7)),u=new Js(o,a,i),h=new Yt,d=new Dn,f=new P(0,1,0);let p=0;for(let v=0;p<i&&v<i*6;v++){const g=(l()*2-1)*t,m=(l()*2-1)*e;if(Math.sin(g*.21)*Math.cos(m*.17)+Math.sin(g*.07+m*.11)<l()*1.4-.7||!n(g,m))continue;const b=.6+l()*.8;h.compose(new P(g,0,m),d.setFromAxisAngle(f,l()*6.28),new P(b,b*(.7+l()*.6),b)),u.setMatrixAt(p++,h)}return u.count=p,u.receiveShadow=!0,u.frustumCulled=!1,u}const q={plaster:()=>ct({texture:"plaster",tile:7}),plasterTint:i=>ct({texture:"plaster",tile:7,color:i}),stone:()=>ct({texture:"stone",tile:3}),concrete:()=>ct({texture:"concrete",tile:5}),darkConcrete:()=>ct({texture:"concrete",tile:5,color:9077888}),genteng:()=>ct({texture:"genteng",tile:2.2}),metal:()=>ct({texture:"metal",tile:2.2,metalness:.55,color:10133154}),darkMetal:()=>ct({texture:"metal",tile:1.6,metalness:.6,color:5001300}),iron:()=>ct({color:2894636,roughness:.62,metalness:.6,weather:.3}),wood:()=>ct({texture:"wood",tile:1.8}),darkWood:()=>ct({texture:"wood",tile:2.4,color:8018500}),gold:()=>ct({color:14262858,roughness:.34,metalness:.85,weather:.35}),batik:()=>ct({texture:"batik",tile:1.1,metalness:.15}),glass:()=>ct({color:1713196,roughness:.12,metalness:.4,weather:.25}),litWindow:()=>ct({color:3810838,roughness:.4,emissive:16747064,emissiveIntensity:.8,weather:0}),white:()=>ct({color:15985369,roughness:.72,weather:.8}),hazard:()=>ct({texture:"hazard",tile:1.2,metalness:.2})};function fn(i,t,e,n,s={},r=.42){const a=new ne,c=_x(i,t,{aspect:e/n,...s}),o=new zu({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:r,roughness:.45}),l=new Pt(new on(e,n),o);return l.position.z=.055,l.receiveShadow=!0,a.add(l,new St().rbox(e+.14,n+.14,.1,.03,q.iron()).build()),a}function il(){const i=new St,t=q.plaster(),e=q.stone(),n=q.genteng(),s=q.darkWood(),r=q.glass(),a=q.litWindow(),c=q.batik(),o=q.gold(),l=en(12);i.box(38.4,.5,22.4,e,0,.25,0),i.box(37.6,1.3,21.6,t,0,1.1,0),i.box(38.2,.26,22.2,e,0,1.87,0);for(let f=0;f<10;f++)i.box(14,.2*(f+1),.42,e,0,.1*(f+1),14.3-f*.4);for(const f of[-1,1])i.box(1.1,2.35,3.2,e,f*7.6,1.17,12.2),i.box(1.35,.2,3.45,e,f*7.6,2.42,12.2),i.box(1.1,1.1,1.3,e,f*7.6,.55,14.4),i.box(1.35,.18,1.55,e,f*7.6,1.18,14.4),i.lathe([[0,0],[.38,.02],[.3,.18],[.5,.55],[.56,.8],[.46,.84],[0,.8]],e,f*7.6,2.5,12.6);i.box(32,9.2,13,t,0,6.6,-2.5),i.box(32.5,.9,13.5,e,0,2.45,-2.5),i.box(32.4,1.1,13.4,c,0,9.7,-2.5),i.box(32.7,.22,13.7,e,0,10.35,-2.5),i.box(32.7,.18,13.7,e,0,9.05,-2.5);for(const f of[-12,-6,0,6,12]){const p=Math.abs(f)<7,v=p?5.6:4.4,g=p?2+v/2:3.5+v/2;i.box(3.7,v+.35,.34,e,f,g+.1,4.1),i.box(3.2,v,.2,f===-6||f===12?a:r,f,g,4.22);for(const m of[-1.6,-.55,.55,1.6])i.box(.14,v,.16,s,f+m,g,4.34);for(let m=0;m<=4;m++)i.box(3.3,.12,.16,s,f,g-v/2+m/4*v,4.34)}for(const f of[-1,1])for(const p of[-6.5,-2.5,1.5]){i.box(.3,4.6,2.5,e,f*16.05,5.6,p),i.box(.2,4.2,2.1,r,f*16.15,5.6,p);for(const v of[-.7,0,.7])i.box(.16,4.2,.12,s,f*16.24,5.6,p+v)}for(let f=-15;f<=15;f+=6){const p=f===15,v=p?3.7:8.1;i.box(1.7,.3,1.7,e,f,2.15,8.2),i.box(1.42,.45,1.42,e,f,2.5,8.2),i.rbox(1.02,v,1.02,.09,t,f,2.7+v/2,8.2,p?{rz:-.07}:{}),p?(i.add(Mn(new pn(.62,1),.14,3),t,f+.05,2.7+v,8.2),i.rbox(1,1.7,1,.1,t,f+2.1,2.4,9.3,{rz:1.2,ry:.5})):(i.box(1.34,.26,1.34,c,f,10.45,8.2),i.box(1.66,.3,1.66,e,f,10.72,8.2))}i.box(32.6,1.15,1.5,t,-.6,11.4,8.2),i.box(33,.2,1.8,e,-.6,12,8.2),i.box(32,.35,5.6,s,-.4,11.75,5.4);const u=(f,p,v,g,m,x,b,_=0)=>{i.hip(f,p,v,g,m,n,b,x,-.6,{rz:_}),i.box(f-.1,.06,p-.1,s,b,x-.03,-.6,{rz:_}),i.box(f+.1,.34,.22,s,b,x+.02,-.6+p/2,{rz:_}),i.box(f+.1,.34,.22,s,b,x+.02,-.6-p/2,{rz:_}),i.box(.22,.34,p,s,b-f/2,x+.02-Math.sin(_)*(f/2),-.6),i.box(.22,.34,p,s,b+f/2,x+.02+Math.sin(_)*(f/2),-.6);for(const T of[-1,1])for(const S of[-1,1])i.limb([b+T*f/2,x+.06,-.6+S*p/2],[b+T*v/2,x+m+.05,-.6+S*g/2],.2,.17,n,6)};u(42,26,24,11,3.4,11.95,0),i.box(23.4,1.5,10.4,s,0,15.7,-.6);for(let f=-11;f<=11;f+=1.1)i.box(.5,.9,10.55,r,f,15.75,-.6);u(29,15.6,14.4,5.4,3.6,16.25,-.1),i.box(13.8,1.1,4.9,s,-.15,20.2,-.6),u(18.4,9.2,8.2,.4,4.4,20.6,-.3,.035),i.limb([-4.6,24.9,-.6],[4.1,25.2,-.6],.26,.26,n,8);for(const f of[-4.6,4.1])i.lathe([[0,0],[.4,.05],[.26,.3],[.48,.62],[.2,1],[.1,1.5],[0,1.9]],o,f,25,-.6);for(let f=0;f<46;f++){const p=(l()-.5)*38;Math.abs(p)<9||i.add(Mn(new pn(.12+l()*.38,0),.2,f),l()>.5?n:t,p,.08,11.6+l()*3.4,{ry:l()*6})}const h=i.build(),d=fn("GRHA SABHA PRAMANA","Universitas Gadjah Mada",9.8,1.55,{bg:"#3a2417",fg:"#f7e6c8",accent:"#e8b25e"});return d.position.set(-.6,11.42,9.02),h.add(d),h}function wx(){const i=new St,t=q.stone(),e=q.plaster(),n=q.genteng(),s=q.darkWood(),r=q.glass(),a=q.litWindow(),c=q.batik(),o=ct({texture:"paving",tile:3.2});i.box(33,.08,32,o,0,.04,0),i.box(36,6.8,1.2,e,0,3.4,-16),i.box(36.4,.9,1.5,t,0,.45,-16),i.box(31,5.4,5,e,0,9.4,-17.6),i.box(31.5,.7,5.4,c,0,11.6,-17.6),i.box(36.6,.3,6.4,t,0,6.9,-16.4);for(let h=-3;h<=3;h++){const d=h*4.6;i.box(2.7,4.2,.3,t,d,2.1,-15.35),i.add(new Ze(1.35,1.35,.3,24,1,!1,-Math.PI/2,Math.PI),t,d,4.2,-15.35,{rx:-Math.PI/2}),i.box(2.1,4.1,.2,s,d,2.05,-15.24),i.add(new Ze(1.05,1.05,.2,24,1,!1,-Math.PI/2,Math.PI),h===0?a:r,d,4.15,-15.24,{rx:-Math.PI/2}),i.box(.1,4,.12,q.iron(),d,2,-15.1),i.box(1.9,2.7,.3,t,d,9.4,-15.1),i.box(1.5,2.3,.2,h===-2?a:s,d,9.4,-14.98);for(let f=0;f<8;f++)i.box(1.4,.08,.1,s,d,8.45+f*.27,-14.86,{rx:.5})}i.hip(38,11,26,1,4.2,n,0,12,-17.4),i.box(38.2,.3,.22,s,0,12.02,-11.9),i.box(34,1.5,1.4,e,0,7.6,-13.1),i.box(34.5,.25,2,t,0,8.45,-13.1),i.box(34.2,.35,1.5,c,0,7.02,-13.1);for(const h of[-1,1]){for(let d=-12;d<=12;d+=6){const f=h===1&&d===0,p=f?2.5:5.7;if(i.box(1.5,.45,1.5,t,h*13,.22,d),i.box(1.25,.3,1.25,t,h*13,.6,d),i.rbox(.92,p,.92,.1,e,h*13,.7+p/2,d),f){i.add(Mn(new pn(.55,1),.15,9),e,13,.7+p,d),i.rbox(.9,3.1,.9,.1,e,10.4,.5,d+.9,{rz:Math.PI/2+.06,ry:.25});for(let v=0;v<9;v++)i.add(Mn(new pn(.14+v%4*.09,0),.2,v),e,11.4+Math.sin(v*2.2)*1.4,.12,d+1+Math.cos(v*1.7)*1.5)}else i.box(1.2,.2,1.2,c,h*13,6.32,d),i.box(1.5,.24,1.5,t,h*13,6.5,d)}i.box(1.3,.7,28,e,h*13,6.95,0),i.hip(5.4,30,.6,25,1.9,n,h*13,7.25,0)}const l=i.build(),u=fn("BALAIRUNG UGM","Gedung Pusat, Bulaksumur",7.6,1.2,{bg:"#24404a",fg:"#f7ecd8",accent:"#e8b25e"});return u.position.set(0,7.68,-12.3),l.add(u),l}function Ld(){const i=new ne,t=q.metal(),e=q.darkMetal(),n=q.concrete(),s=new St;s.cyl(4.5,4.9,.24,n,0,.12,0,{},48),s.cyl(3.9,4.1,.2,e,0,.32,0,{},48),s.add(new jt(4,.1,8,64),q.hazard(),0,.36,0,{rx:Math.PI/2});for(const m of[-1,1])s.limb([m*3.5,.3,.9],[m*2.85,2.5,0],.24,.16,t,8),s.limb([m*3.5,.3,-.9],[m*2.85,2.5,0],.24,.16,t,8),s.rbox(.9,1,1,.08,e,m*2.9,1,0,{rz:m*.5}),s.tube([[m*3.5,.3,.6],[m*4.6,.35,1.6],[m*5.4,.08,.6],[m*7.2,.06,1.8]],.075,q.iron()),s.tube([[m*3.4,.4,-.5],[m*4.8,.3,-1.4],[m*6,.08,-2.4],[m*6.6,.05,-4.2]],.06,q.iron());const r=[],a=[];[-Math.PI/3,0,Math.PI/3].forEach(m=>{const x=Math.sin(m)*3.4,b=Math.cos(m)*3.4;s.lathe([[.42,0],[.42,.12],[.26,.24],[.22,.85],[.36,1],[.36,1.08],[0,1.08]],t,x,.36,b);const _=kt(3817544,2.4),T=new Pt(new Ts(.2,0),_);T.position.set(x,1.72,b),i.add(T),r.push(_),a.push(T)}),i.add(s.build());const c=new St;c.add(new jt(3.1,.26,14,80),e),c.add(new jt(3.38,.07,8,80),t,0,0,.12),c.add(new jt(3.38,.07,8,80),t,0,0,-.12);for(let m=0;m<16;m++){const x=m/16*Math.PI*2,b=m%4===0;c.rbox(b?.95:.5,b?.85:.66,b?.86:.7,.06,t,Math.cos(x)*3.14,Math.sin(x)*3.14,0,{rz:x+Math.PI/2})}const o=c.build(),l=kt(8378598,2.2);o.add(new Pt(new jt(2.8,.045,8,96),l)),o.position.y=3.72,o.rotation.z=.14,i.add(o);const u=new ne;u.position.y=3.72;const h=new tn(.05,.22,.05);for(let m=0;m<36;m++){const x=m/36*Math.PI*2,b=new Pt(h,l);b.position.set(Math.cos(x)*2.58,Math.sin(x)*2.58,0),b.rotation.z=x+Math.PI/2,m%3===0&&(b.scale.y=1.7),u.add(b)}i.add(u);const d=new ye({uniforms:{uTime:Le.uTime,uPower:{value:.2},uA:{value:new Mt(2789304)},uB:{value:new Mt(14220287)}},vertexShader:"varying vec2 vP; void main() { vP = position.xy / 2.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Me}),f=new Pt(new fi(2.75,64),d);f.position.y=3.72,i.add(f);const p=new Mt(2789304),v=new Mt(14715434),g=[7332078,13214463,16762977];return{group:i,update(m,x,b){const _=b/100;u.rotation.z=m*(.25+x*.25+_*2.2),d.uniforms.uPower.value=.16+x*.13+_*.6,d.uniforms.uA.value.copy(b>=100?v:p),l.color.setHex(b>=100?16762977:x>0?8378598:3037539),r.forEach((T,S)=>{T.color.setHex(S<x?g[S]:2764598),a[S].rotation.y=m*1.4,a[S].position.y=1.72+Math.sin(m*1.6+S)*.04})}}}function Dd(i,t,e,n=16742960){const s=new St,r=en(t),a=q.darkConcrete(),c=ct({texture:"concrete",tile:2,color:7234138}),o=90;for(let h=0;h<o;h++){const d=r()*Math.PI*2,f=i*(.72+r()*.5),p=Math.cos(d)*f,v=Math.sin(d)*f;e(p,v)&&(r()>.72?s.box(.9+r()*1.5,.16,.7+r()*1.1,a,p,.12+r()*.16,v,{ry:-d+r()*.6,rz:.18+r()*.4,rx:(r()-.5)*.3}):s.add(Mn(new pn(.12+r()*r()*.6,1),.16,h),c,p,.05,v,{ry:r()*6,rx:r()*6}))}const l=s.build(),u=new Pt(new fi(i*1.5,64),new ye({uniforms:{uGlow:{value:new Mt(n)},uTime:Le.uTime},vertexShader:`varying vec2 vP; void main() { vP = position.xy / ${(i*1.5).toFixed(2)}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return u.rotation.x=-Math.PI/2,u.position.y=.015,l.add(u),l}function Ud(){const i=new St,t=q.white(),e=q.gold(),n=q.stone();i.box(5.6,.26,5.6,n,0,.13,0),i.box(4.9,.28,4.9,n,0,.4,0),i.box(4.2,.34,4.2,t,0,.71,0),i.box(3.5,.34,3.5,t,0,1.05,0);const s=(f,p,v)=>{i.box(f,p,f,t,0,v+p/2,0);for(let g=0;g<4;g++){const m=g*Math.PI/2,x=(E,A,R,y,M,L)=>i.box(E,A,M,L,Math.sin(m)*(f/2)+Math.cos(m)*R,v+y,Math.cos(m)*(f/2)-Math.sin(m)*R,{ry:m}),b=f*.68,_=p*.72;x(b,.07,0,p/2+_/2,.08,e),x(b,.07,0,p/2-_/2,.08,e),x(.07,_,b/2,p/2,.08,e),x(.07,_,-b/2,p/2,.08,e);const T=Math.sin(m)*(f/2+.03),S=Math.cos(m)*(f/2+.03);i.add(new Ze(b*.2,b*.2,.08,8).rotateX(Math.PI/2),e,T,v+p/2,S,{ry:m})}},r=(f,p)=>{i.box(f+.5,.14,f+.5,t,0,p+.07,0),i.box(f+.74,.12,f+.74,e,0,p+.2,0),i.box(f+.4,.16,f+.4,t,0,p+.34,0)};s(2.7,2.1,1.22),r(2.7,3.32),s(2.2,2.6,3.74),r(2.2,6.34),s(1.75,1.7,6.76),r(1.75,8.46);for(const[f,p]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.add(new yn(.2,.7,4),e,f*.95,9.2,p*.95,{ry:Math.PI/4}),i.add(new yn(.16,.5,4),e,f*1.2,7,p*1.2,{ry:Math.PI/4});i.cyl(.75,.95,.4,t,0,9.05,0,{},8),i.add(Mn(new Ze(.62,.74,.4,14,2),.09,4),t,0,9.4,0);const a=i.build(),c=new St,o=new Ze(.16,.86,3,48,60),l=o.attributes.position;for(let f=0;f<l.count;f++){const p=l.getX(f),v=l.getZ(f),g=l.getY(f),m=Math.atan2(v,p),x=1+.13*Math.pow(Math.abs(Math.sin(m*2+g*2.8)),.7);l.setX(f,p*x),l.setZ(f,v*x)}o.computeVertexNormals(),c.add(o,t),c.cyl(1.02,.7,.28,e,0,-1.6,0,{},24),c.add(Mn(new pn(.62,2),.12,6),t,0,-1.85,0,{s:[1,.55,1]}),c.cyl(.26,.2,.14,e,0,1.55,0),c.sphere(.27,e,0,1.82,0),c.cyl(.015,.06,.6,e,0,2.3,0);const u=c.build();u.position.y=12.8;const h=new Pt(new Es(.42,0),kt(16753980,3.4));h.scale.y=1.6,h.position.y=10.4;const d=fn("TUGU PAL PUTIH","Poros Sumbu Filosofis",1.7,.46,{bg:"#2d1d12",fg:"#f7e6c8",accent:"#e8b25e"});return d.position.set(0,1.62,1.42),a.add(u,h,d),{group:a,floatingSpire:u,crystal:h}}function Nd(i,t){const e=new St,n=q.plaster(),s=q.stone(),r=q.iron(),a=en(5),c=(o,l,u)=>{const h=Math.round(o/6),d=o/h;for(let f=0;f<=h;f++){const[p,v]=l(-o/2+f*d);if(e.box(.8,2.5,.8,n,p,1.25,v,{ry:u}),e.box(1.05,.2,1.05,s,p,2.6,v,{ry:u}),f===h)break;const[g,m]=l(-o/2+(f+.5)*d);if(e.box(d-.8,.95,.42,n,g,.47,m,{ry:u}),e.box(d-.8,.12,.56,s,g,1,m,{ry:u}),a()>.86)continue;const x=a()>.85?.16:0;for(const b of[1.25,2.15])e.box(d-.8,.06,.05,r,g,b,m,{ry:u,rx:x});for(let b=1;b<16;b++){const[_,T]=l(-o/2+(f+b/16)*d);e.box(.035,1.35,.035,r,_,1.72,T,{ry:u})}}};return c(i*2,o=>[o,-t],0),c(i*2,o=>[o,t],0),c(t*2,o=>[-i,o],Math.PI/2),c(t*2,o=>[i,o],Math.PI/2),e.build()}function Od(i,t,e=3){const n=new St,s=en(e),r=q.plaster(),a=q.genteng(),c=q.glass(),o=q.litWindow(),l=(u,h,d)=>{const f=18+s()*18,p=10+s()*6,v=2+Math.floor(s()*3),g=v*3.8,m=Math.cos(d),x=Math.sin(d),b=(_,T)=>[u+_*m+T*x,h-_*x+T*m];n.box(f,g,p,r,u,g/2,h,{ry:d}),n.hip(f+3,p+3,f*.62,.6,4.4,a,u,g,h,{ry:d});for(let _=0;_<v;_++)for(let T=-f/2+2;T<f/2-1;T+=3){const[S,E]=b(T,p/2+.03);n.box(1.7,1.9,.1,s()>.94?o:c,S,_*3.8+2.1,E,{ry:d})}};for(let u=0;u<4;u++)l(-i-24-s()*22,-t+14+u*((t*2-10)/3),Math.PI/2);for(let u=0;u<4;u++)l(i+24+s()*22,-t+14+u*((t*2-10)/3),-Math.PI/2);for(const u of[-.8,.7])l(u*i,-t-30-s()*14,0);return n.build(!1)}function ds(i,t,e,n,s=0){const r=ct({color:2376764,roughness:.5,metalness:.5,weather:.3}),a=q.gold(),c={rz:s};i.lathe([[.22,0],[.22,.16],[.12,.2],[.13,.7],[.16,.74],[.075,.9],[.07,4.1],[.12,4.2],[.05,4.35]],r,t,0,e,c,10);for(const o of[-1,1])i.tube([[t-s*4,4,e],[t-s*4+o*.45,4.42,e],[t-s*4+o*.85,4.15,e]],.035,r,10),i.lathe([[.05,.62],[.24,.5],[.2,.44]],a,t-s*4+o*.85,3.62,e,{},6),i.lathe([[.1,0],[.2,.44]],n?Cx:q.glass(),t-s*4+o*.85,3.62,e,{},6)}const Cx=kt(16761466,3.2);function Ax(i){const t=new St,e=en(i*71),n=ct({texture:"metal",tile:3.4,color:6266762,metalness:.3}),s=ct({texture:"metal",tile:3,color:14921804,metalness:.3}),r=q.iron(),a=q.glass(),c=ct({color:1841947,roughness:.95}),o=3.1,l=8.6;t.rbox(o,1.25,l,.14,n,0,1.02,0),t.box(o+.03,.26,l-.3,s,0,1.34,0),t.rbox(o,.42,l,.18,n,0,3,0),t.box(o-.24,1.3,l-.24,a,0,2.2,0);for(let f=0;f<=6;f++){const p=-l/2+.16+f/6*(l-.32);for(const v of[-1,1])t.box(.12,1.3,.2,n,v*(o/2-.07),2.2,p)}for(const f of[-1,1]){t.box(.14,1.3,.16,n,f*(o/2-.1),2.2,l/2-.08);for(const p of[-2.7,2.5])t.cyl(.52,.52,.34,c,f*(o/2-.16),.5,p,{rz:Math.PI/2},20),t.cyl(.24,.24,.36,q.metal(),f*(o/2-.15),.5,p,{rz:Math.PI/2},12);t.cyl(.13,.13,.06,a,f*1.1,.95,l/2+.01,{rx:Math.PI/2})}t.box(o-.5,.24,.16,r,0,.52,l/2+.03),t.box(1.5,.1,2.4,n,.2,3.28,-1),t.box(.08,2.1,.9,r,o/2+.03,1.7,1.1,{ry:.25});for(let f=0;f<5;f++)t.box(.4+e()*.7,.05,.3+e()*.5,e()>.5?n:r,-o/2-.5-e()*.9,.05,(e()-.5)*l,{ry:e()*6,rz:e()*.15});const u=new ne,h=t.build();h.rotation.z=(e()-.5)*.07,h.rotation.x=(e()-.5)*.03,u.add(h);const d=fn("TRANS JOGJA","Koridor Malioboro – Tugu",2,.34,{bg:"#141414",fg:"#ffb648",accent:"#ff9a3c"},.7);return d.position.set(0,3,l/2+.03),h.add(d),u}function Ur(i,t,e,n,s){const r=new St,a=en(s),c=[16774368,13623508,15781304,15257496,12569302,15130064],o=q.stone(),l=q.genteng(),u=q.darkWood(),h=q.glass(),d=q.litWindow(),f=ct({texture:"metal",tile:2,color:9146256,metalness:.35}),p=[["BATIK SEKAR JAGAD","Grosir & Eceran"],["GUDEG BU MARNI","Buka 24 Jam"],["BAKPIA 2041","Oleh-oleh Khas Jogja"],["ANGKRINGAN LIK DAR","Kopi Joss"],["TOKO BUKU SUDIRMAN","Kitab & Alat Tulis"],["BENGKEL SEPEDA ONTHEL","Servis & Onderdil"],["FOTO KOPI CERIA","Jilid, Cetak, Laminasi"]],v=new ne;let g=t,m=Math.floor(a()*p.length);for(;g<e-3;){const x=Math.min(5.5+a()*4,e-g),b=2+(a()>.55?1:0),_=.6+b*3.5,T=g+x/2,S=q.plasterTint(c[Math.floor(a()*c.length)]),E=8,A=D=>i+n*D;r.box(E,_,x-.06,S,A(-E/2),_/2,T),r.box(E+.2,.6,x,o,A(-E/2+.1),.3,T),r.box(.16,2.7,x-1.6,f,A(.02),1.95,T);for(let D=0;D<12;D++)r.box(.05,.05,x-1.7,u,A(.12),.75+D*.22,T);r.box(1.7,.12,x-.7,l,A(.75),3.62,T,{rz:-n*.24});for(const D of[-1,1])r.limb([A(.05),2.9,T+D*(x/2-.6)],[A(1.4),3.42,T+D*(x/2-.6)],.035,.035,u,6);const R=Math.max(2,Math.round(x/2.4));for(let D=1;D<b;D++){const B=.6+D*3.5+1.75;r.box(.24,.18,x,o,A(.06),B-1.7,T);for(let F=0;F<R;F++){const j=T+((F+.5)/R-.5)*(x-.6);r.box(.16,2,1.2,o,A(.02),B,j),r.box(.14,1.7,.92,a()>.86?d:h,A(.06),B,j);const U=a()>.4?.5:0;for(const J of[-1,1])r.box(.06,1.75,.46,u,A(.14+U*.2),B,j+J*(.24+U*.42),{ry:J*U*n})}}a()>.45?r.hip(E+1.4,x+.9,.5,Math.max(.6,x-5),2.4,l,A(-E/2+.2),_,T):(r.box(.4,1.1,x,S,A(-.2),_+.5,T),r.box(.6,.18,x+.1,o,A(-.2),_+1.1,T),r.box(.44,.9,x*.4,S,A(-.2),_+1.5,T));const[y,M]=p[m++%p.length],L=Math.min(x-1.4,4.6),k=fn(y,M,L,.95,{bg:["#6e2a20","#1f3b4d","#2f4a34","#4a2f52"][m%4]},.22);k.position.set(A(.2),4.35,T),k.rotation.y=n*Math.PI/2,v.add(k),g+=x}return v.add(r.build()),v}function Px(i,t){const e=new St,n=q.concrete(),s=q.iron();return t.forEach((r,a)=>{e.cyl(.12,.19,8.6,n,i,4.3,r,{rz:a%2?.02:-.03},10),e.box(1.9,.12,.12,s,i,7.9,r),e.box(1.4,.1,.1,s,i,7.3,r);const c=t[a+1];if(c!==void 0)for(const[o,l,u]of[[-.85,7.95,.9],[0,7.95,1.1],[.85,7.95,.8],[-.6,7.35,1.4],[.6,7.35,1.6]])e.tube([[i+o,l,r],[i+o,l-u,(r+c)/2],[i+o,l,c]],.022,s,14)}),e.build()}function Rx(i,t){const e=new St,n=q.wood(),s=ct({color:9071690,roughness:.95,weather:.3}),r=en(44);for(let a=-i;a<i;a+=.34)r()>.94||e.box(.27,.07,t-r()*.3,n,a+.16,-.035+(r()-.5)*.025,(r()-.5)*.14,{ry:(r()-.5)*.05,rx:(r()-.5)*.02});for(const a of[-1,1]){const c=a*t/2;e.limb([-i,-.12,c*.8],[i,-.12,c*.8],.07,.07,s,6);for(const o of[-i,i])e.cyl(.16,.2,2.6,n,o,1.2,c,{},10),e.cyl(.21,.21,.12,s,o,1.75,c,{},10),e.limb([o,2.2,c],[o+Math.sign(o)*2.6,0,c*1.25],.04,.04,s,6);for(const[o,l]of[[1.95,.85],[1.2,.55]]){const u=[];for(let h=0;h<=10;h++){const d=h/10;u.push([-i+d*i*2,o-l*4*d*(1-d),c])}e.tube(u,.04,s,40)}for(let o=1;o<14;o++){const l=o/14,u=-i+l*i*2;e.limb([u,-.1,c],[u,1.95-.85*4*l*(1-l),c],.018,.018,s,5)}}return e.build()}function kx(){const i=new St,t=ct({texture:"metal",tile:1.6,color:14673628,metalness:.35}),e=ct({color:12576470,roughness:.12,metalness:.1,transparent:!0,opacity:.2,side:Me,weather:0}),n=ct({color:5073466,roughness:.9,weather:.2}),s=en(8),r=12,a=9.1,c=(p,v,g)=>[Math.cos(p)*v,g,Math.sin(p)*v],o=[[a,0],[a,3.2],[7.4,5.4],[4.2,7],[1.1,7.7]],l=[];for(let p=0;p<r;p++){const v=p/r*Math.PI*2,g=(p+1)/r*Math.PI*2;for(let m=0;m<o.length;m++){const[x,b]=o[m];if(m>0&&i.limb(c(v,x,b),c(g,x,b),.055,.055,t,6),m<o.length-1){const[_,T]=o[m+1];if(i.limb(c(v,x,b),c(v,_,T),.075,.075,t,6),m>0&&s()>.22){const S=[c(v,x,b),c(g,x,b),c(g,_,T),c(v,_,T)];l.push(...S[0],...S[1],...S[2],...S[0],...S[2],...S[3])}}}if(s()>.35){const m=[];for(let x=0;x<=8;x++)m.push(c(v+Math.sin(x*1.4+p)*.05,a+.05-Math.max(0,x-4)*.42,x*.78*(x>4?.94:.95)));i.tube(m,.045,n,26)}}i.lathe([[0,0],[1.2,0],[.9,.35],[.3,.6],[.08,1.4],[0,1.5]],t,0,7.65,0,{},12);const u=ct({texture:"labTile",tile:2.4,color:15133920});i.cyl(a+.25,a+.4,.12,u,0,0,0,{},r);const h=ct({texture:"forestFloor",tile:1.5});for(let p=0;p<6;p++){const v=(p+.5)/6*Math.PI*2;i.box(3,.55,.9,q.wood(),Math.cos(v)*6.9,.28,Math.sin(v)*6.9,{ry:-v+Math.PI/2}),i.box(2.8,.1,.72,h,Math.cos(v)*6.9,.56,Math.sin(v)*6.9,{ry:-v+Math.PI/2})}const d=i.build(),f=new xe;return f.setAttribute("position",new Wt(l,3)),f.setAttribute("uv",new Wt(new Float32Array(l.length/3*2),2)),f.computeVertexNormals(),d.add(new Pt(f,e)),d}const de=(i,t=.55,e=0)=>ct({color:i,roughness:t,metalness:e,weather:0}),xn=(i,t,e=0,n=0,s=0)=>{const r=new Pt(i,t);return r.position.set(e,n,s),r};function Cs(i){const t=new St,e=de(11186356,.32,.85),n=de(2960432,.6,.3),s=[];switch(i){case"battery":t.cyl(.036,.036,.05,e,0,-.075,0,{},20),t.cyl(.036,.036,.03,e,0,.088,0,{},20),t.cyl(.014,.014,.02,e,0,.112,0,{},12);for(const a of[0,2.1,4.2])t.box(.01,.15,.01,n,Math.cos(a)*.036,0,Math.sin(a)*.036);s.push(xn(new Ze(.031,.031,.135,20),kt(10215530,1.8),0,.008,0));break;case"medkit":{const a=de(13187116),c=de(16051680);t.rbox(.25,.17,.085,.022,a,0,-.125,0),t.box(.252,.008,.087,n,0,-.095,0);for(const o of[-1,1])t.box(.034,.1,.003,c,0,-.135,o*.0435),t.box(.1,.034,.003,c,0,-.135,o*.0435),t.rbox(.03,.03,.012,.004,e,o*.075,-.095,.046);t.tube([[-.07,-.045,0],[-.06,0,0],[.06,0,0],[.07,-.045,0]],.012,n,16);break}case"jamu":{const a=ct({color:14715410,roughness:.12,metalness:.1,emissive:13134336,emissiveIntensity:.35,weather:0});t.lathe([[0,-.1],[.036,-.1],[.039,-.09],[.039,.02],[.034,.05],[.014,.085],[.014,.125],[0,.125]],a,0,0,0,{},22),t.cyl(.0165,.0165,.028,de(11108687,.9),0,.135,0,{},14),t.cyl(.0398,.0398,.062,de(15852742,.9),0,-.035,0,{},22),t.cyl(.0402,.0402,.014,de(5077562,.9),0,-.012,0,{},22);break}case"kopi":{const a=de(15262420,.4);t.lathe([[0,-.05],[.034,-.05],[.041,.05],[.037,.05],[.032,-.04],[0,-.04]],a,0,0,0,{},24);for(const c of[.034,-.03])t.add(new jt(c>0?.0402:.0355,.0022,6,28),de(4157327),0,c,0,{rx:Math.PI/2});t.add(new jt(.024,.006,8,20),a,.05,0,0),t.cyl(.0365,.0365,.003,de(2364428,.2),0,.034,0,{},22),s.push(xn(new pn(.013,0),kt(16738852,3),.008,.04,.004));break}case"flare":t.cyl(.018,.018,.2,de(12728870,.7),0,0,0,{},16),t.cyl(.0195,.0195,.03,e,0,-.095,0,{},16),t.cyl(.0188,.0188,.05,de(15852742,.9),0,.02,0,{},16),t.cyl(.014,.0185,.03,n,0,.112,0,{},16),s.push(xn(new Ae(.009,10,8),kt(16734768,4),0,.13,0));break;case"emp":t.sphere(.047,de(4150624,.4,.6),0,0,0,{s:[1,1.12,1]},22);for(const a of[-.028,.028])t.add(new jt(.043,.005,8,26),e,0,a,0,{rx:Math.PI/2});t.cyl(.018,.022,.035,e,0,.062,0,{},14),t.rbox(.014,.075,.01,.004,e,.03,.05,0,{rz:.35}),t.add(new jt(.015,.0025,6,18),e,-.03,.075,0),s.push(xn(new jt(.0485,.0045,8,30).rotateX(Math.PI/2),kt(7259903,3)));break;case"petasan":{const a=[13777454,14722350,13185102];for(let c=0;c<7;c++){const o=c/6*Math.PI*2,l=c===6?0:.026;t.cyl(.0125,.0125,.105,de(a[c%3],.8),Math.cos(o)*l,0,Math.sin(o)*l,{},12)}t.cyl(.0405,.0405,.018,de(15852742,.9),0,0,0,{},20),t.tube([[0,.05,0],[.01,.075,.004],[-.008,.095,0],[.012,.118,0]],.0028,de(12034682,.9),12),s.push(xn(new Ae(.006,8,6),kt(16756816,4),.012,.12,0));break}case"crystal":{const a=ct({color:10185704,roughness:.1,metalness:.2,emissive:8010976,emissiveIntensity:.9,weather:0}),c=(o,l,u,h,d,f)=>{t.add(new yn(l,o*.4,6),a,u-d*o*.55,o*.62,h+f*o*.55,{rz:d,rx:f}),t.cyl(l,l*.8,o*.5,a,u-d*o*.16,o*.18,h+f*o*.16,{rz:d,rx:f},6)};c(.2,.025,0,0,.04,0),c(.13,.018,.028,.005,-.4,.1),c(.11,.016,-.026,.008,.48,-.1),t.cyl(.032,.026,.05,n,0,-.045,0,{},12),s.push(xn(new jt(.031,.004,8,24).rotateX(Math.PI/2),kt(13081599,3),0,-.02,0));break}case"scanner":{t.rbox(.085,.15,.03,.012,de(4016714,.5,.2),0,.03,0),t.rbox(.05,.08,.034,.012,n,0,-.07,0),t.cyl(.004,.005,.07,e,.032,.135,0,{},8);for(let l=0;l<3;l++)t.cyl(.0065,.0065,.006,de(14721082),-.022+l*.022,-.022,.017,{rx:Math.PI/2},12);const a=document.createElement("canvas");a.width=a.height=128;const c=a.getContext("2d");c.fillStyle="#0a2220",c.fillRect(0,0,128,128),c.strokeStyle="#8ff5e6",c.lineWidth=3;for(const l of[16,34,52])c.beginPath(),c.arc(64,64,l,0,7),c.stroke();c.fillStyle="#ffb45c";for(const[l,u]of[[84,40],[40,78],[92,88]])c.fillRect(l,u,9,9);const o=kt(16777215,1.3,{map:new di(a)});o.map.colorSpace=Ge,s.push(xn(new on(.068,.07),o,0,.055,.0158));break}case"crowbar":{const a=de(10107690,.45,.5);t.cyl(.0125,.0125,.44,a,0,.12,0,{},8),t.tube([[0,.33,0],[0,.375,0],[0,.405,-.025],[0,.4,-.07],[0,.375,-.098]],.0125,a,18);for(const c of[-1,1])t.box(.008,.008,.045,e,c*.007,.36,-.115,{rx:-.65,ry:c*.1});t.box(.026,.05,.007,e,0,-.12,0,{rx:.16}),t.cyl(.0165,.0165,.12,n,0,0,0,{},12);break}}const r=t.build(!1);for(const a of s)r.add(a);return r}function Bd(){const i=new St,t=de(3356218,.45,.55);i.cyl(.02,.02,.17,t,0,0,0,{},18);for(let s=0;s<6;s++)i.add(new jt(.0202,.0018,6,22),de(2039842),0,-.06+s*.018,0,{rx:Math.PI/2});i.lathe([[.02,0],[.034,.04],[.036,.075],[.032,.078],[.03,.066]],t,0,.08,0,{},22),i.rbox(.01,.022,.012,.003,de(14712890),.02,.05,0);const e=i.build(!1),n=kt(16770749,4);return e.add(xn(new fi(.031,22).rotateX(-Math.PI/2),n,0,.15,0)),{group:e,lens:n}}function Ix(i){const t=new St,e=de(11186356,.32,.85),n=[];if(i==="core")t.add(new jt(.1,.014,10,32),e,0,.12,0),t.add(new jt(.1,.011,10,32),q.darkMetal(),0,.12,0,{ry:Math.PI/2}),t.cyl(.03,.036,.04,e,0,0,0),n.push(xn(new Ts(.048,1),kt(8381680,2.6),0,.12,0));else if(i==="coolant"){for(const r of[-.06,.13])t.cyl(.042,.042,.03,e,0,r,0,{},20);for(const r of[0,1.57,3.14,4.71])t.cyl(.004,.004,.17,e,Math.cos(r)*.036,.035,Math.sin(r)*.036,{},6);n.push(xn(new Ze(.03,.03,.16,20),kt(8376575,1.5),0,.035,0))}else if(i==="keycard")t.rbox(.09,.058,.005,.004,de(15854296,.4),0,.05,0),t.box(.09,.014,.006,de(3108751),0,.068,0),n.push(xn(new tn(.016,.012,.007),kt(16761446,2.4),-.028,.045,0));else{const r=de(13138762,.28,.9);t.add(new jt(.085,.016,10,32),e,0,.1,0);for(let a=0;a<16;a++){const c=a/16*Math.PI*2;t.add(new jt(.02,.0035,6,12),r,Math.cos(c)*.085,.1+Math.sin(c)*.085,0,{rx:Math.PI/2,ry:c})}n.push(xn(new jt(.058,.004,8,32),kt(13214463,3),0,.1,0))}const s=t.build(!1);for(const r of n)s.add(r);return s}function Fd(i,t){const e=new ne,n=Cs(i);n.scale.setScalar(i==="crowbar"?1.5:2.3),n.rotation.z=i==="crowbar"?.9:.16,n.position.y=.52,n.traverse(a=>a.castShadow=!0);const s=new Mt(t),r=new Pt(new ws(.27,.3,40).rotateX(-Math.PI/2),kt(s.getHex(),1.6,{transparent:!0,opacity:.75,side:Me,depthWrite:!1}));return r.position.y=.035,e.add(n,r),e.userData.item=n,e.userData.phase=Math.random()*6,e}function zd(i,t){const e=i.userData.item;e&&(e.rotation.y=t*.9+i.userData.phase,e.position.y=.52+Math.sin(t*1.8+i.userData.phase)*.05)}function li(i,t,e,n){const s=new St;i(s);const r=s.build();return r.position.set(t,e,n),r}function sl(i){const t=new ne,e=ct({color:14275268,roughness:.82,weather:.25}),n=ct({color:Ce[i].colorHex,roughness:.6,weather:.25}),s=ct({color:3421242,roughness:.75,weather:.2}),r=ct({color:9409690,roughness:.4,metalness:.7,weather:.2}),a=ct({color:2759698,roughness:.08,metalness:.9,emissive:16752714,emissiveIntensity:.18,weather:0}),c=(R,y)=>new Ta(R,y,5,12),o=R=>li(y=>{y.add(c(.095,.24),e,0,-.18,0),y.rbox(.17,.12,.12,.04,n,0,-.38,-.05),y.add(c(.082,.22),e,0,-.55,.01),y.rbox(.17,.14,.29,.05,s,0,-.77,-.04)},R*.12,.84,0),l=R=>li(y=>{y.sphere(.115,n,0,0,0),y.add(c(.072,.2),e,R*.03,-.16,0),y.add(c(.064,.2),e,R*.045,-.4,-.05,{rx:.25}),y.rbox(.13,.08,.13,.03,n,R*.05,-.49,-.08),y.sphere(.075,s,R*.05,-.58,-.1)},R*.29,1.3,0),u=o(-1),h=o(1),d=l(-1),f=l(1),p=new St;p.lathe([[0,0],[.19,.02],[.2,.12],[.17,.22],[.22,.42],[.225,.52],[.13,.62],[0,.64]],e,0,.78,0,{s:[1.05,1,.78]}),p.rbox(.4,.09,.3,.03,s,0,.9,0),p.rbox(.28,.2,.08,.03,n,0,1.18,-.16),p.rbox(.12,.08,.05,.02,r,.05,1.19,-.21),p.add(new jt(.15,.035,8,24),r,0,1.4,0,{rx:Math.PI/2}),p.rbox(.36,.5,.17,.05,s,0,1.12,.22);for(const R of[-1,1])p.add(c(.065,.3),r,R*.1,1.14,.33),p.tube([[R*.13,1.36,.28],[R*.24,1.45,.12],[R*.13,1.42,-.08]],.018,s,12),p.rbox(.05,.42,.02,.01,n,R*.12,1.2,-.185);t.add(p.build(),u,h,d,f);const v=new ne;v.position.set(.05,-.58,-.12),v.rotation.x=-1.1,f.add(v);const g=kt(9426580,2.4),m=new Pt(new tn(.05,.26,.02),g);m.position.set(0,1.14,.41),t.add(m);const x=new ne;x.position.set(0,1.54,0);const b=new St;b.sphere(.195,e,0,.02,0,{s:[1,1.05,1.05]},24),b.sphere(.165,a,0,.02,-.062,{s:[1,.78,.98]},24),b.add(new jt(.15,.02,8,28),n,0,.02,-.115,{s:[1.06,.82,1]}),b.rbox(.07,.07,.15,.02,r,.19,.08,-.06),b.cyl(.006,.006,.22,r,-.17,.22,.05),x.add(b.build());const _=new Pt(new fi(.028,12),kt(16770749,5));_.position.set(.19,.08,-.137),_.rotation.y=Math.PI,x.add(_);const T=new Hu(16771528,18,27,Math.PI/6,.65,.9);T.position.set(.19,.08,-.15);const S=new _e;S.position.set(.16,.05,-10),x.add(T,S),T.target=S;const E=new yn(2.6,8,32,1,!0);E.rotateX(Math.PI/2),E.translate(.19,.08,-4.12);const A=new Pt(E,new ye({vertexShader:`varying float vD; varying float vF;
        void main() {
          vD = clamp(-position.z / 8.0, 0.0, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vF = abs(dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`varying float vD; varying float vF;
        void main() { float a = pow(max(1.0 - vD, 0.0), 2.2) * vF * vF * 0.2; gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a, a); }`,transparent:!0,side:Me,depthWrite:!1,blending:Jn}));return x.add(A),t.add(x),{root:t,headGroup:x,leftArm:d,rightArm:f,leftLeg:u,rightLeg:h,spotLight:T,spotTarget:S,beamCone:A,batteryMat:g,walkPhase:0,hand:v,heldId:null,bubble:null}}function rl(i,t,e,n,s,r,a,c,o){i.root.rotation.y=r,i.headGroup.rotation.x=a,s?(i.root.rotation.z=1.35,i.spotLight.color.setHex(16734780),i.spotLight.intensity=5+4*Math.sin(performance.now()*.006),i.beamCone.visible=!1):(i.root.rotation.z=0,i.spotLight.color.setHex(16771528),i.spotLight.intensity=c?18:0,i.beamCone.visible=c),i.root.scale.y=n&&!s?.74:1,e&&!s?i.walkPhase+=t*9.5:i.walkPhase=0;const l=Math.sin(i.walkPhase)*.55;i.leftLeg.rotation.x=l,i.rightLeg.rotation.x=-l,i.leftArm.rotation.x=.12-l*.8,i.rightArm.rotation.x=.12+l*.8,i.batteryMat.color.setHex(o>55?9426580:o>25?16757575:16732216)}function Lx(i,t){t!==i.heldId&&(i.heldId=t,i.hand.clear(),t&&i.hand.add(Cs(t))),t&&(i.rightArm.rotation.x=.95+i.rightArm.rotation.x*.25)}function Dx(i,t,e,n){if(!e&&!n){i.bubble&&(i.bubble.visible=!1);return}i.bubble||(i.bubble=new Pt(new Ae(1,36,24),Aa(16777215,2.6,.03)),i.bubble.position.y=.95,i.root.add(i.bubble)),i.bubble.visible=!0,i.bubble.scale.set(.95,1.15,.95).multiplyScalar(1+Math.sin(t*5)*.02),i.bubble.material.uniforms.uColor.value.setHex(e?16747098:8378522)}function Ux(i){const t=Aa(10475752,1.7,.1);i.ghostMat=t;const e=new St;e.lathe([[0,0],[.15,.02],[.17,.14],[.13,.28],[.19,.5],[.17,.58],[.06,.64],[.055,.7]],t,0,.86,0,{s:[1.1,1,.75]}),e.sphere(.115,t,0,1.68,-.02,{s:[.92,1.15,1]}),e.rbox(.28,.24,.1,.04,t,.2,.92,.1);const n=e.build(!1),s=o=>li(l=>{l.limb([0,0,0],[0,-.42,-.03],.085,.065,t),l.limb([0,-.42,-.03],[0,-.84,.04],.062,.045,t)},o*.09,.88,0),r=o=>li(l=>{l.limb([0,0,0],[o*.05,-.28,.02],.05,.042,t),l.limb([o*.05,-.28,.02],[o*.03,-.54,-.1],.04,.03,t)},o*.2,1.38,0),a=s(-1),c=s(1);i.leftLimb=r(-1),i.rightLimb=r(1),i.legs=[a,c],i.body.add(n,a,c,i.leftLimb,i.rightLimb)}function Nx(i){const t=ct({texture:"bark",tile:.7,color:10259066,weather:.2}),e=ct({color:5905436,roughness:.5,weather:0}),n=ct({color:5904928,roughness:.5,side:Me,weather:0,emissive:2753542,emissiveIntensity:.8}),s=kt(12724254,3);i.coreMat=s;const r=new St;r.limb([0,1.15,.05],[.03,1.55,.12],.13,.1,t),r.limb([.03,1.55,.12],[0,2.08,.02],.09,.1,t);for(let l=0;l<6;l++){const u=1.46+l*.1,h=.2+Math.sin(l/5*Math.PI)*.1;for(const d of[-1,1])r.tube([[0,u+.05,.13],[d*h,u+.03,.04],[d*h*.75,u-.05,-.17],[d*.05,u-.07,-.2]],.02,t,10)}r.sphere(.11,s,0,1.72,-.03,{s:[.8,1.3,.8]}),r.limb([-.4,2,0],[.4,2,0],.07,.07,t),r.limb([0,2.05,.02],[0,2.36,-.1],.07,.055,t);for(let l=0;l<6;l++){const u=l*1.1;r.tube([[Math.cos(u)*.05,2.1,Math.sin(u)*.05],[Math.cos(u)*.12,1.7,.12+Math.sin(u)*.08],[Math.cos(u)*.2,1.05,.12+Math.sin(u)*.14]],.014,t,12)}const a=[0,2.42,-.14];r.sphere(.1,e,...a),r.sphere(.065,s,0,2.42,-.22);for(const[l,u,h,d]of[[6,.44,.95,0],[6,.32,.5,.52]])for(let f=0;f<l;f++){const p=new Ae(1,10,8);p.scale(u*.24,u*.5,.022);const v=p.attributes.position;for(let g=0;g<v.count;g++){const m=v.getY(g)/u+.5;v.setX(g,v.getX(g)*(1.25-m*m*.95)),v.setZ(g,v.getZ(g)+m*m*u*.24)}p.computeVertexNormals(),p.translate(0,u*.5,0),p.rotateX(-Math.PI/2+h),p.rotateZ(f/l*Math.PI*2+d),r.add(p,n,...a)}const c=l=>li(u=>{u.limb([0,0,0],[l*.14,-.66,.08],.062,.045,t),u.limb([l*.14,-.66,.08],[l*.06,-1.42,-.16],.045,.03,t);for(let h=-1;h<=1;h++)u.tube([[l*.06,-1.4,-.16],[l*.06+h*.06,-1.6,-.24],[l*.05+h*.09,-1.86,-.2]],.014,t,8)},l*.4,2.02,0),o=l=>li(u=>{u.limb([0,0,0],[l*.08,-.58,-.16],.09,.055,t),u.limb([l*.08,-.58,-.16],[l*.05,-1.14,.06],.055,.04,t);for(let h=-1;h<=1;h++)u.limb([l*.05,-1.12,.06],[l*.05+h*.12,-1.19,-.16],.035,.012,t,6)},l*.13,1.2,.04);i.leftLimb=c(-1),i.rightLimb=c(1),i.legs=[o(-1),o(1)],i.body.add(r.build(),i.leftLimb,i.rightLimb,...i.legs)}function Ox(i){const t=ct({texture:"concrete",tile:1.5,color:6580074,bump:1.8,weather:.6}),e=kt(13660415,3.4);i.coreMat=e;const n=new St;n.lathe([[0,0],[.42,0],[.44,.08],[.36,.14],[.31,.5],[.34,.86],[.29,1.02],[0,1.04]],t,0,0,0,{s:[1.05,1,.85]},22);for(let r=0;r<9;r++)n.limb([-.2+r*.05,.98,-.27],[-.26+r*.065,.1,-.34],.022,.03,t,6);n.add(new jt(.3,.055,8,24),t,0,1,0,{rx:Math.PI/2,s:[1,.85,1]}),n.rbox(.18,.55,.08,.03,t,0,.75,-.31),n.add(Mn(new Ae(.36,20,14),.02,2),t,0,1.36,0,{s:[1.05,1.05,.78]}),n.add(new jt(.21,.04,8,24),t,0,1.6,-.06,{rx:1.25});for(const r of[-1,1])n.sphere(.17,t,r*.42,1.58,0),n.add(new yn(.1,.24,8),t,r*.5,1.74,0,{rz:-r*.5});n.sphere(.21,t,0,1.9,-.02,{s:[1,1.08,.95]}),n.rbox(.3,.05,.1,.02,t,0,1.99,-.18),n.rbox(.09,.09,.09,.03,t,0,1.89,-.23),n.rbox(.2,.05,.08,.02,t,0,1.79,-.2);for(const r of[-1,1])n.sphere(.062,t,r*.082,1.93,-.185),n.sphere(.03,e,r*.082,1.93,-.235),n.add(new yn(.018,.08,6),t,r*.07,1.8,-.25,{rx:.1}),n.rbox(.06,.26,.1,.03,t,r*.23,1.86,.02);n.lathe([[.23,0],[.25,.05],[.21,.09],[.2,.16],[.22,.19],[.15,.23],[.14,.31],[.16,.34],[.09,.38],[.07,.5],[.03,.6],[0,.62]],t,0,2.03,0),n.tube([[.12,1.62,-.24],[.04,1.5,-.3],[.1,1.38,-.3],[-.03,1.26,-.29],[.02,1.14,-.27]],.012,e,20),n.tube([[.04,1.5,-.3],[-.12,1.44,-.27],[-.2,1.33,-.24]],.008,e,12);const s=r=>li(a=>{a.limb([0,0,0],[r*.1,-.36,-.06],.13,.105,t,12),a.add(new jt(.12,.028,6,16),t,r*.06,-.2,-.03,{rx:Math.PI/2}),a.limb([r*.1,-.36,-.06],[r*.04,-.52,-.48],.1,.08,t,12),a.sphere(.1,t,r*.04,-.52,-.52);for(let c=-1;c<=2;c++)a.add(new yn(.03,.26,6),t,r*.04+(c-.5)*.055,-.5,-.7,{rx:-Math.PI/2-.15})},r*.45,1.55,0);i.leftLimb=s(-1),i.rightLimb=s(1),i.body.add(n.build(),i.leftLimb,i.rightLimb)}function Bx(i){const t=ct({color:2826281,roughness:.55,weather:0}),e=ct({color:9075314,roughness:.7,weather:0}),n=kt(16738890,3);i.coreMat=n;const s=new St;s.add(new Ae(.25,18,12),t,0,.74,-.24,{s:[.86,1.08,1.3]}),s.add(new Ae(.18,16,10),t,0,.76,.18,{s:[.75,.9,1.5]}),s.add(new Ae(.2,16,10),t,0,.76,.46,{s:[.85,1,1]});for(let a=0;a<5;a++)for(const c of[-1,1])s.tube([[0,.94,-.3+a*.12],[c*.21,.78,-.32+a*.12],[c*.1,.55,-.34+a*.1]],.012,e,8);s.limb([0,.86,-.44],[0,1,-.72],.14,.1,t),s.add(new Ae(.13,14,10),t,0,1.02,-.78,{s:[.95,.9,1.15]}),s.limb([0,1.01,-.84],[0,.95,-1.14],.085,.045,t),s.limb([0,.93,-.82],[0,.82,-1.06],.055,.03,t);for(const a of[-1,1]){s.add(new yn(.045,.2,5),t,a*.08,1.17,-.7,{rx:.4,rz:-a*.25}),s.sphere(.022,n,a*.062,1.05,-.89);for(let c=0;c<4;c++)s.add(new yn(.01,.055,5),e,a*.035,.91,-.94-c*.055,{rx:Math.PI})}for(let a=0;a<9;a++){const c=-.5+a*.13,o=.12+Math.sin(a/8*Math.PI)*.17;s.add(new yn(.026,o,4),a%2?n:t,0,.96+o*.35-Math.abs(a-3)*.012,c,{rx:.55})}s.tube([[0,.82,.62],[0,.78,.9],[0,.55,1.12],[0,.6,1.3]],.024,t,14);const r=(a,c,o)=>li(l=>{const u=o?1:-1;l.limb([0,0,0],[0,-.28,-.06*u],.09,.05,t),l.limb([0,-.28,-.06*u],[0,-.5,.09*u],.046,.03,t),l.limb([0,-.5,.09*u],[0,-.7,0],.03,.03,t),l.rbox(.09,.05,.15,.02,t,0,-.7,-.04)},a,.73,c);i.legs=[r(-.15,-.34,!1),r(.15,-.34,!1),r(-.14,.46,!0),r(.14,.46,!0)],i.body.add(s.build(),...i.legs)}function Fx(i){const t=new ne,e=new ne;t.add(e);const n={root:t,body:e,coreMat:null,ghostMat:null,legs:[],kind:i};return i==="echo"?Ux(n):i==="siren"?Nx(n):i==="stalker"?Ox(n):Bx(n),n}function zx(i,t,e,n){const s=a=>{i.coreMat?.color.setHex(a),i.ghostMat?.uniforms.uColor.value.setHex(a)};if(n){s(9422591),i.body.rotation.z=Math.sin(t*28)*.07;return}i.body.rotation.z=0;const r=(a,c)=>{const o=Math.sin(t*a)*c;return i.legs.forEach((l,u)=>l.rotation.x=u%2?-o:o),o};if(i.kind==="echo"){const a=e==="SHRIEK";s(a?16734792:10475752),i.body.position.y=.06+Math.sin(t*2)*.03;const c=r(4.5,.45);i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=a?2.6:-c,i.rightLimb.rotation.x=a?2.6:c)}else if(i.kind==="siren"){const a=e==="HUNT";s(a?16726562:10231832);const c=r(a?9:3,a?.6:.26);i.body.rotation.x=a?-.24:-.06,i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=(a?1.1:.1)-c,i.rightLimb.rotation.x=(a?1.1:.1)+c)}else if(i.kind==="stalker"){const a=e==="QUANTUM_LOCKED";s(a?3809862:13660415),a||(i.body.rotation.x=-.2,i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=.75+Math.sin(t*13)*.35,i.rightLimb.rotation.x=.75-Math.sin(t*13)*.35))}else{const a=Math.sin(t*13);i.legs.forEach((c,o)=>c.rotation.x=(o<2?a:-a)*.7+o%2*.18),i.body.position.y=Math.abs(a)*.06,i.body.rotation.x=a*.05}}const Gd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Gx=new ya(-1,1,1,-1,0,1);class Hx extends xe{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const Vx=new Hx;class Hd{constructor(t){this._mesh=new Pt(Vx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Rc extends tr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=oa.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Hd(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Gh extends tr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,c;this.inverse?(a=0,c=1):(a=1,c=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(c),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Wx extends tr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $x{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rc(Gd),this.copyPass.material.blending=jn,this.clock=new Ov}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const c=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Gh!==void 0&&(a instanceof Gh?n=!0:a instanceof Wx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Xx extends tr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const jx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ys extends tr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(r,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new dn(r,a,{type:Ln});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new dn(r,a,{type:Ln});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const c=jx;this.highPassUniforms=oa.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const o=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Gd;this.copyUniforms=oa.clone(u.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new _a,this.fsQuad=new Hd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let c=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this.fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[o].uniforms.direction.value=ys.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=ys.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this.fsQuad.render(t),c=this.renderTargetsVertical[o];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ys.BlurDirectionX=new rt(1,0);ys.BlurDirectionY=new rt(0,1);const Hh=[1.5,1.25,1,.8,.62,.5],Kx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uInstability:{value:0},uDamage:{value:0},uScan:{value:0},uExposure:{value:1},uShadowTint:{value:new Mt},uHighlightTint:{value:new Mt},uSaturation:{value:1},uSunScreen:{value:new P(.5,.5,0)},uAspect:{value:16/9}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
  `},qx={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    bool bad(vec3 c) { return any(isnan(c)) || any(isinf(c)); }
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (bad(c)) {
        // Borrow a healthy neighbour so the repair is invisible
        vec2 px = 2.0 / vec2(textureSize(tDiffuse, 0));
        c = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb;
        if (bad(c)) c = texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb;
        if (bad(c)) c = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb;
        if (bad(c)) c = vec3(0.0);
      }
      gl_FragColor = vec4(clamp(c, 0.0, 200.0), 1.0);
    }
  `};class Yx{renderer;camera;composer;scenePass;bloom;final;atmosphere=null;quality="auto";autoStep=1;frameAvg=16;sampleTime=0;lastFrame=0;constructor(t){this.renderer=new pv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=su,this.renderer.toneMapping=Kn,this.camera=new Ye(68,window.innerWidth/window.innerHeight,.08,420);const e=new dn(4,4,{type:Ln,samples:4});this.composer=new $x(this.renderer,e),this.scenePass=new Xx(new Ys,this.camera),this.bloom=new ys(new rt(4,4),.42,.72,1.05),this.final=new Rc(Kx),this.composer.addPass(this.scenePass),this.composer.addPass(new Rc(qx)),this.composer.addPass(this.bloom),this.composer.addPass(this.final),window.addEventListener("resize",()=>this.applySize()),this.applySize()}setFov(t){this.camera.fov=t,this.camera.updateProjectionMatrix()}setQuality(t){this.quality=t,this.applySize()}setAtmosphere(t){this.atmosphere=t}renderScale(){const t=window.devicePixelRatio||1;return this.quality==="high"?Math.min(2,Math.max(1,t)):this.quality==="light"?.7:Math.min(Hh[this.autoStep],Math.max(1,t))}applySize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=this.renderScale();this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}tuneAuto(t){const e=t-this.lastFrame;this.lastFrame=t,!(this.quality!=="auto"||e>400||e<=0)&&(this.frameAvg+=(e-this.frameAvg)*.05,this.sampleTime+=e,!(this.sampleTime<2500)&&(this.sampleTime=0,this.frameAvg>25&&this.autoStep<Hh.length-1&&(this.autoStep++,this.applySize())))}render(t,e,n,s,r){this.tuneAuto(performance.now());const a=this.atmosphere?.mood??ga.senja,c=this.final.uniforms;c.uTime.value=e%1e3,c.uInstability.value=Rn.clamp(n,0,1),c.uDamage.value=Rn.clamp(s,0,1),c.uScan.value=Rn.clamp(r,0,1),c.uExposure.value=a.exposure,c.uSaturation.value=a.saturation,c.uShadowTint.value.setHex(a.shadowTint),c.uHighlightTint.value.setHex(a.highlightTint,Qn),c.uAspect.value=this.camera.aspect,this.camera.updateMatrixWorld();const o=c.uSunScreen.value;if(o.z=0,a.godrays>0&&this.quality!=="light"){const l=new P(...a.sunDir).normalize(),u=l.dot(this.camera.getWorldDirection(new P));if(u>.1){const h=l.multiplyScalar(100).add(this.camera.position).project(this.camera);o.set(h.x*.5+.5,h.y*.5+.5,a.godrays*Rn.smoothstep(u,.1,.6))}}this.scenePass.scene=t,this.composer.render()}projectToEdge(t,e){const n=window.innerWidth,s=window.innerHeight,r=t.clone().applyMatrix4(this.camera.matrixWorldInverse),a=t.clone().project(this.camera),c=r.z>-.1,o=(a.x*.5+.5)*n,l=(-a.y*.5+.5)*s;if(!c&&o>e&&o<n-e&&l>e&&l<s*.96)return{x:o,y:l,off:!1,angle:0};const u=c?r.x:o-n/2,h=c?Math.max(Math.abs(r.x)*.35,Math.abs(r.z)*.6):l-s/2,d=Math.min((n/2-e)/Math.max(.001,Math.abs(u)),s*(h>0?.2:.4)/Math.max(.001,Math.abs(h)));return{x:n/2+u*d,y:s/2+h*d,off:!0,angle:Math.atan2(h,u)}}projectToScreen(t){const e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight,visible:e.z>=-1&&e.z<=1}}}function Jx(i,t){const e=new kd(i,"senja",t,{sunDir:[-.5,.17,-.7],merapiAzimuth:-.17,merapiHeight:.36,sunIntensity:5,fogDensity:.0075,hemiIntensity:.95,godrays:.75}),n=new St().add(new on(420,420).rotateX(-Math.PI/2),ct({texture:"ashGround",tile:5})).add(new on(7,120).rotateX(-Math.PI/2),ct({texture:"paving",tile:3.2}),2.5,.02,-20).build();n.children.forEach(o=>o.castShadow=!1),i.add(n);const s=il();s.position.set(27,0,-38),s.rotation.y=-.42;const r=Ud();r.group.position.set(2.5,0,-14),i.add(s,r.group);const a=new St;ds(a,-1.6,8,!1,.05),ds(a,6.6,-2,!0),ds(a,-1.6,-26,!0),i.add(a.build());for(const[o,l]of[[6.6,-2],[-1.6,-26]]){const u=new da(16756839,20,14,1.6);u.position.set(o,4,l),i.add(u)}i.add(Di([{x:-17,z:2,scale:1.5},{x:19,z:6,scale:1.5},{x:-28,z:-20,scale:1.5},{x:-38,z:-46,scale:1.3},{x:48,z:-12,scale:1.4},{x:-16,z:-64,scale:1.2},{x:8,z:-72,scale:1.1},{x:-52,z:-70,scale:1.4}],{tint:14727304,foliage:.8,seed:3}),Pa(2200,46,44,(o,l)=>Math.abs(o-2.5)>4&&!(o>6&&l<-24),15126428,.65));const c=[{role:"physicist",x:1,z:18.6,yaw:.12,torch:!0},{role:"engineer",x:2.6,z:17.2,yaw:-.2,torch:!0},{role:"archivist",x:4,z:19,yaw:.28,torch:!1}];for(const o of c){const l=sl(o.role);l.root.position.set(o.x,0,o.z),rl(l,0,!1,!1,!1,o.yaw,.06,o.torch,100),i.add(l.root)}return e}const fe={battery:{name:"Sel Baterai",desc:"Mengisi 38 baterai",verb:"Pasang",style:"apply",max:3,give:1,css:"#a6e07c"},medkit:{name:"Kotak P3K",desc:"Memulihkan 45 nyawa",verb:"Obati",style:"apply",max:2,give:1,css:"#ff7d68"},jamu:{name:"Jamu Kunir Asam",desc:"20 nyawa, 40 stabilitas, stamina penuh",verb:"Minum",style:"drink",max:2,give:1,css:"#ffc24d"},kopi:{name:"Kopi Joss",desc:"Lari tanpa lelah dan lebih cepat, 12 detik",verb:"Minum",style:"drink",max:2,give:1,css:"#e39a62"},flare:{name:"Suar",desc:"Cahaya 20 detik. Membekukan Stalker, membakar Hound",verb:"Lempar",style:"throw",max:3,give:1,css:"#ff6a4a"},emp:{name:"Granat EMP",desc:"Melumpuhkan monster 4 detik, radius 6,5 m",verb:"Lempar",style:"throw",max:3,give:1,css:"#7cc8f5"},petasan:{name:"Petasan",desc:"Suaranya memancing Siren selama 8 detik",verb:"Lempar",style:"throw",max:4,give:2,css:"#ff5c8a"},crystal:{name:"Kristal Takion",desc:"50 stabilitas dan semua skill langsung siap",verb:"Serap",style:"apply",max:2,give:1,css:"#c79bff"},scanner:{name:"Pemindai Saku",desc:"Menandai misi dan monster di sekitar",verb:"Pindai",style:"apply",max:3,give:2,css:"#6fe0d2"},crowbar:{name:"Linggis",desc:"Pukul monster di depanmu sampai terpental",verb:"Pukul",style:"swing",max:8,give:8,css:"#d9b48a"}},Vd=Object.keys(fe),Ri=4,Zx=()=>Array.from({length:Ri},()=>null),wo=i=>i.map(t=>t?{...t}:null);function kc(i,t){return i.some(e=>!e||e.id===t&&e.n<fe[t].max)}function Co(i,t,e){const n=fe[t].max;for(const s of i)if(s?.id===t&&e>0){const r=Math.min(e,n-s.n);s.n+=r,e-=r}for(let s=0;s<i.length&&e>0;s++)if(!i[s]){const r=Math.min(e,n);i[s]={id:t,n:r},e-=r}return e}function Vh(i,t,e=1){const n=i[t];return n?(n.n-=e,n.n<=0&&(i[t]=null),n.id):null}const Qx={1:[["crowbar",5.6,31],["medkit",-6.5,37],["flare",3,38],["petasan",-24,12],["emp",30,9],["kopi",-4.5,-15.5],["scanner",-22,-30],["jamu",8.5,-44],["flare",-5,-60],["medkit",8,-66],["battery",37,18],["petasan",-30,-16],["crystal",20,44],["emp",22,-36]],2:[["flare",-40,-8],["petasan",-33,6],["petasan",-15,-5],["medkit",-22,20],["crowbar",-43,8],["kopi",-36,-26],["medkit",21,-12],["emp",34,10],["jamu",24,-20],["crystal",42,-10],["flare",14,7],["battery",40,30],["scanner",20,34],["petasan",13,-22]],3:[["flare",-4,28],["medkit",5,28],["crowbar",-6,24],["emp",-5.5,-4],["kopi",6,4],["flare",-30,10],["battery",-36,30],["jamu",-36,-16],["medkit",-22,-30],["scanner",36,14],["emp",36,-14],["crystal",24,-34],["petasan",4,-16],["flare",7,-31]],4:[["flare",-2,68],["emp",5,61],["kopi",-11,60],["medkit",10,56],["petasan",-12,38],["crowbar",3,46],["jamu",12,22],["battery",-11,20],["emp",-3,-10],["flare",11,-18],["medkit",-12,-30],["crystal",4,-42],["kopi",-7,-50],["battery",12,-62],["scanner",-12,-66]],5:[["emp",-8,20],["emp",8,20],["flare",-14,-7],["flare",14,-7],["medkit",-21,12],["medkit",21,12],["kopi",6,-13],["jamu",-6,-13],["crystal",-24,26],["crowbar",4,15],["petasan",24,26],["battery",-26,0],["scanner",26,0],["battery",4,34]]},Wh=["medkit","medkit","flare","flare","emp","battery","battery","jamu","kopi","petasan","crystal"],t_=()=>Wh[Math.floor(Math.random()*Wh.length)];function e_(i){const e=new dn(288,288,{samples:4,colorSpace:$n}),n=new Uint8Array(288*288*4),s=document.createElement("canvas");s.width=s.height=288;const r=s.getContext("2d"),a=Le.uAsh.value,c=i.getRenderTarget(),o=i.getClearAlpha();Le.uAsh.value=0,i.setClearAlpha(0);const l=d=>{const f=new Ys;f.add(new Gu(14674175,6965816,2.2));const p=new bc(16769725,3.4);p.position.set(-2,3,3);const v=new bc(16751189,3.2);v.position.set(3,1.4,-2.4),f.add(p,v);const g=d(f);i.setRenderTarget(e),i.clear(),i.render(f,g),i.readRenderTargetPixels(e,0,0,288,288,n);const m=r.createImageData(288,288);for(let x=0;x<288;x++)for(let b=0;b<288;b++){const _=((287-x)*288+b)*4,T=(x*288+b)*4,S=n[_+3]/255;for(let E=0;E<3;E++)m.data[T+E]=S>0?255*Math.pow(Math.min(1,n[_+E]/255/Math.max(S,.01)),1/2.2):0;m.data[T+3]=n[_+3]}return r.putImageData(m,0,0),f.traverse(x=>x.isMesh&&x.geometry.dispose()),s.toDataURL("image/png")},u={};for(const d of[...Vd,"torch"])u[d]=l(f=>{const p=d==="torch"?Bd().group:Cs(d),v=new ne;v.add(p),p.rotation.set(.25,d==="crowbar"?1.1:-.45,d==="medkit"||d==="kopi"?-.08:-.55),f.add(v);const g=new hi().setFromObject(v),m=g.getCenter(new P),x=g.getSize(new P),b=Math.max(x.x,x.y)*.54,_=new ya(-b,b,b,-b,.01,10);return _.position.set(m.x,m.y,m.z+2),_});const h={};for(const d of nl)h[d]=l(f=>{const p=sl(d);rl(p,0,!1,!1,!1,Math.PI-.5,0,!1,100),p.headGroup.rotation.y=.18,f.add(p.root);const v=new Ye(25,1,.1,20);return v.position.set(0,1.5,2.15),v.lookAt(0,1.38,0),v});return Le.uAsh.value=a,i.setClearAlpha(o),i.setRenderTarget(c),e.dispose(),{items:u,portraits:h}}const n_={torch:{p:[.27,-.26,-.56],r:[2,.1,.3]},battery:{p:[.28,-.27,-.56],r:[-.25,.3,.1]},medkit:{p:[.28,-.19,-.6],r:[.1,-.35,.04]},jamu:{p:[.28,-.28,-.55],r:[-.12,.2,.08]},kopi:{p:[.28,-.27,-.54],r:[.08,-.5,.02]},flare:{p:[.29,-.28,-.56],r:[-.4,0,.25]},emp:{p:[.28,-.26,-.55],r:[-.2,.4,.1]},petasan:{p:[.28,-.27,-.55],r:[-.25,.3,.15]},crystal:{p:[.28,-.27,-.55],r:[-.15,0,.12]},scanner:{p:[.26,-.26,-.52],r:[-.42,-.28,.04]},crowbar:{p:[.32,-.32,-.56],r:[-.45,.2,.22]}},Ic={apply:{hit:.75,total:1},drink:{hit:.85,total:1.15},throw:{hit:.2,total:.55},swing:{hit:.17,total:.5}},Qr=new P(.05,-.036,.066),i_=new P(.46,-.78,-.12);function $h(i,t){const e=new St,n=ct({color:10722448,roughness:.9,weather:0}),s=ct({color:Ce[i].colorHex,roughness:.55,weather:0}),r=ct({color:4608608,roughness:.72,weather:0}),a=ct({color:6648447,roughness:.6,weather:0});e.rbox(.032,.088,.074,.014,r,t*.041,0,.016),e.rbox(.012,.066,.05,.005,a,t*.06,.004,.016);for(let d=0;d<4;d++){const f=.033-d*.0215,p=1-Math.abs(d-1.2)*.05;e.tube([[t*.044,f,-.014],[t*.028,f+.001,-.046*p],[-t*.012,f,-.05*p],[-t*.038,f-.001,-.026*p],[-t*.036,f-.002,0]],.0112,r,14),e.sphere(.0125,a,t*.034,f,-.041*p,{},10)}e.tube([[t*.034,.018,.04],[t*.008,.042,.047],[-t*.024,.05,.026],[-t*.033,.05,.002]],.0135,r,14);const c=e.build(!1);c.add(new Pt(new Ae(.034,16,12),r).translateX(t*Qr.x).translateY(Qr.y).translateZ(Qr.z));const o=new St;o.lathe([[.03,-.012],[.034,.03],[.037,.055]],r,0,0,0,{},20),o.lathe([[.038,.045],[.045,.05],[.047,.085],[.041,.092]],s,0,0,0,{},22),o.lathe([[.04,.088],[.044,.13],[.043,.17],[.05,.24],[.056,.34],[.06,.7]],n,0,0,0,{},22);for(const d of[.15,.21,.28])o.add(new jt(.0455+(d-.15)*.06,.0035,6,24),n,0,d,0,{rx:Math.PI/2});const l=o.build(!1),u=kt(Ce[i].colorHex,1.4),h=new Pt(new Ta(.0065,.024,4,10),u);return h.position.set(-t*.012,.068,.046),l.add(h),{group:c,forearm:l,emitter:u}}const s_=new P(0,1,0),bi=i=>i*i*(3-2*i),Ao=i=>Math.sin(Math.min(1,Math.max(0,i))*Math.PI);class r_{group=new ne;right=new ne;left=new ne;rightItem=new ne;leftItem=new ne;arms=[];emitters=[];torchLens=null;roleColor;cache=new Map;shown="torch";wanted="torch";swap=1;carry=null;carryIn=0;use=null;skillT=1;phase=0;sway=new rt;drop=0;lastYaw=0;lastPitch=0;constructor(t){this.roleColor=new Mt(Ce[t].colorHex);const e=$h(t,1),n=$h(t,-1);this.right.add(e.group,this.rightItem),this.left.add(n.group,this.leftItem),this.emitters.push(e.emitter,n.emitter),this.arms.push({hand:this.right,forearm:e.forearm,side:1},{hand:this.left,forearm:n.forearm,side:-1}),this.group.add(this.right,this.left,e.forearm,n.forearm),this.mountRight("torch")}model(t,e){let n=this.cache.get(t);return n||(n=e(),this.cache.set(t,n)),n}mountRight(t){this.shown=t,this.rightItem.clear(),this.rightItem.rotation.x=t==="torch"?Math.PI:0,this.rightItem.add(this.model(t,()=>{if(t!=="torch")return Cs(t);const e=Bd();return this.torchLens=e.lens,e.group})),this.bindDepth()}bindDepth(){this.group.traverse(t=>{const e=t;!e.isMesh||e.userData.near||(e.userData.near=!0,e.castShadow=!1,e.frustumCulled=!1,e.onBeforeRender=n=>n.getContext().depthRange(0,.06),e.onAfterRender=n=>n.getContext().depthRange(0,1))})}setItem(t){this.wanted=t??"torch"}setCarry(t){t!==this.carry&&(this.carry=t,t&&(this.leftItem.clear(),this.leftItem.add(this.model(`carry:${t}`,()=>Ix(t))),this.bindDepth()))}get busy(){return this.use!==null||this.swap<1}playUse(t){this.use={style:fe[t].style,t:0}}playSkill(){this.skillT=0}land(t){this.drop=Math.min(.09,t)}update(t,e,n){if(this.group.visible=!n.hidden,this.group.position.copy(e.position),this.group.quaternion.copy(e.quaternion),this.wanted!==this.shown&&this.swap>=1&&!this.use&&(this.swap=0),this.swap<1){const b=this.swap;this.swap=Math.min(1,this.swap+t*4.2),b<.5&&this.swap>=.5&&this.mountRight(this.wanted)}const s=this.swap<1?Ao(this.swap):0,r=Math.min(1,t*9),a=Rn.clamp((n.yaw-this.lastYaw)/Math.max(t,.001)*.012,-.05,.05),c=Rn.clamp((n.pitch-this.lastPitch)/Math.max(t,.001)*.012,-.05,.05);this.lastYaw=n.yaw,this.lastPitch=n.pitch,this.sway.x+=(a-this.sway.x)*r,this.sway.y+=(c-this.sway.y)*r,this.phase+=t*(1.4+n.speed*1.9);const o=n.airborne?0:Math.min(1,n.speed/5),l=Math.cos(this.phase)*.011*o,u=-Math.abs(Math.sin(this.phase))*.014*o+Math.sin(performance.now()*.0016)*.0028;this.drop+=(0-this.drop)*Math.min(1,t*8);const h=n.airborne?.018:0,d=n_[this.shown],f=this.right.position.set(d.p[0],d.p[1],d.p[2]),p=new P(...d.r);if(this.use){this.use.t+=t;const b=Ic[this.use.style],_=Math.min(1,this.use.t/b.total);if(this.use.style==="swing"){const T=bi(Math.min(1,_/.25)),S=bi(Rn.clamp((_-.25)/.2,0,1)),E=bi(Rn.clamp((_-.5)/.5,0,1));p.x+=(.75*T-1.9*S)*(1-E),p.z+=(-.5*T+1.15*S)*(1-E),f.x+=(.05*T-.26*S)*(1-E),f.y+=(.15*T-.08*S)*(1-E),f.z+=-.12*S*(1-E)}else if(this.use.style==="throw"){const T=bi(Math.min(1,_/.25)),S=bi(Rn.clamp((_-.25)/.2,0,1));p.x+=.9*T-2*S,f.y+=.14*T-.12*S,f.z+=.12*T-.3*S,this.rightItem.visible=this.use.t<b.hit}else if(this.use.style==="drink"){const T=bi(Math.min(1,_/.35))*(1-bi(Rn.clamp((_-.78)/.22,0,1)));f.x+=(.05-d.p[0])*T,f.y+=.13*T,f.z+=.2*T,p.x+=1.25*T}else{const T=Ao(_);f.x-=.14*T,f.y+=.07*T,f.z+=.05*T,p.y+=.9*T,p.x-=.25*Math.sin(_*22)*T*.25}this.use.t>=b.total&&(this.use=null,this.rightItem.visible=!0,this.swap=.5)}this.skillT=Math.min(1,this.skillT+t*1.7);const v=this.skillT<1?Ao(Math.pow(this.skillT,.6)):0;for(const b of this.emitters)b.color.copy(this.roleColor).multiplyScalar(.5+v*3.2);const g=this.sway.x+l,m=u-this.sway.y*.6-this.drop-h;f.x+=g,f.y+=m-s*.34,p.x-=s*.5,this.right.rotation.set(p.x+this.sway.y,p.y+this.sway.x*1.6,p.z),this.carryIn+=((this.carry?1:0)-this.carryIn)*Math.min(1,t*7);const x=Math.max(this.carryIn,v);this.left.visible=x>.02,this.leftItem.visible=this.carryIn>.05,this.left.position.set(-.3+v*.1+g,-.31-(1-x)*.32+v*.1+m,-.58-v*.06),this.left.rotation.set(-.15-v*.7+this.sway.y,-.25+this.sway.x*1.6,-.12);for(const b of this.arms){const _=Qr.clone();_.x*=b.side,_.applyEuler(b.hand.rotation).add(b.hand.position);const T=i_.clone();T.x*=b.side,b.forearm.position.copy(_),b.forearm.quaternion.setFromUnitVectors(s_,T.sub(_).normalize()),b.forearm.visible=b.hand.visible}this.torchLens?.color.setHex(n.torchOn?16770749:3814960)}dispose(){this.group.traverse(t=>t.isMesh&&t.geometry.dispose());for(const t of this.cache.values())t.traverse(e=>e.isMesh&&e.geometry.dispose())}}const Wd={physicist:{items:["crystal"],logs:!1,crate:!1,monsters:!1,seconds:20},engineer:{items:["battery","crowbar","scanner","emp"],logs:!1,crate:!1,monsters:!1,seconds:20},biochemist:{items:["medkit","jamu","kopi"],logs:!1,crate:!1,monsters:!1,seconds:20},archivist:{items:Vd,logs:!0,crate:!0,monsters:!1,seconds:30},security:{items:["flare","emp","petasan","crowbar"],logs:!1,crate:!1,monsters:!0,seconds:18}},$d={echo:"Time-Echo",siren:"Siren",stalker:"Stalker",hound:"Hound"};function a_(i,t,e){const n=[];for(const s of i){if(!s.isObjectiveTarget)continue;const r=s.getPrompt(t,e);!r||/^\[(Gerbang )?Terkunci/.test(r)||n.some(a=>Math.hypot(a.x-s.x,a.z-s.z)<.5)||n.push({id:s.id,kind:"mission",label:"Target misi",css:"#ffb066",x:s.x,y:s.y,z:s.z})}return n}function o_(i,t,e,n){const s=Wd[i],r=a_(t,e.flags,n);for(const a of t)a.pickup&&s.items.includes(a.pickup)&&!e.flags[a.id]?r.push({id:a.id,kind:"item",item:a.pickup,label:fe[a.pickup].name,css:fe[a.pickup].css,x:a.x,y:a.y,z:a.z}):s.logs&&a.logId&&!e.flags[`log_${a.logId}_read`]?r.push({id:a.id,kind:"log",label:"Dokumen",css:"#f4e3bd",x:a.x,y:a.y,z:a.z}):s.crate&&a.id==="supply_crate"&&!e.flags.supply_crate&&r.push({id:a.id,kind:"crate",label:"Peti darurat",css:"#b7c58a",x:a.x,y:a.y,z:a.z});for(const a of e.drops)s.items.includes(a.item)&&r.push({id:a.id,kind:"item",item:a.item,label:fe[a.item].name,css:fe[a.item].css,x:a.x,y:a.y+.5,z:a.z});if(s.monsters)for(const a of e.monsters)r.push({id:a.id,kind:"monster",label:$d[a.type],css:"#ff5a45",x:a.x,y:a.y+1.4,z:a.z});return r}const c_=new Ze(.32,.32,46,20,1,!0).translate(0,23,0),l_=new tn(.09,.02,.5),h_=new Ts(.026,1),u_=new ws(.62,.7,48).rotateX(-Math.PI/2),Nr=220,d_=i=>new ye({uniforms:{uColor:{value:new Mt(i)},uTime:Le.uTime,uK:{value:1}},vertexShader:`varying vec2 vUv; varying float vF;
      void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying float vF; uniform vec3 uColor; uniform float uTime, uK;
      void main() { float p = 0.72 + 0.28 * sin(vUv.y * 90.0 - uTime * 6.0); float a = vF * vF * p * pow(max(1.0 - vUv.y, 0.0), 1.4) * uK; gl_FragColor = vec4(uColor * 1.9 * a, a); }`,transparent:!0,depthWrite:!1,depthTest:!1,side:Me,blending:Jn});class Xh{group=new ne;beams=new Map;dashes=new Js(l_,kt(16753226,3.2,{depthWrite:!1}),Nr);motes=new Js(h_,kt(11071626,3.4),Nr);samples=[];constructor(){for(const t of[this.dashes,this.motes])t.count=0,t.frustumCulled=!1,this.group.add(t)}setPath(t,e){if(this.samples=[],t.length<2)return;const n=t.map(([a,c])=>new P(a,0,c)),s=new Ma(n,!1,"centripetal"),r=Math.min(Nr,Math.max(2,Math.round(s.getLength()/.85)));for(const a of s.getSpacedPoints(r))this.samples.push(a.setY(e(a.x,a.z)))}update(t,e,n,s){const r=Math.min(1,s/1.5),a=new Yt,c=new Dn,o=new P(0,1,0),l=new Set;if(t==="physicist")for(const u of e){l.add(u.id);let h=this.beams.get(u.id);if(!h){const d=d_(u.kind==="mission"?"#ffb066":u.css),f=new Pt(c_,d);f.renderOrder=5;const p=new Pt(u_,kt(new Mt(u.css).getHex(),2.4,{transparent:!0,side:Me,depthWrite:!1}));h={mesh:f,mat:d,ring:p},this.beams.set(u.id,h),this.group.add(f,p)}h.mesh.position.set(u.x,u.y-.8,u.z),h.mesh.scale.x=h.mesh.scale.z=u.kind==="mission"?1.5:.8,h.mat.uniforms.uK.value=r,h.ring.position.set(u.x,Math.max(.05,u.y-1),u.z),h.ring.scale.setScalar(1+n%1.4)}for(const[u,h]of this.beams)l.has(u)||(this.group.remove(h.mesh,h.ring),h.mat.dispose(),this.beams.delete(u));if(this.dashes.count=0,t==="engineer"){const u=this.samples.length-1;for(let h=0;h<u;h++){const d=this.samples[h],f=this.samples[h+1],p=.35+.65*Math.pow(.5+.5*Math.sin(h*.55-n*9),3);c.setFromAxisAngle(o,Math.atan2(f.x-d.x,f.z-d.z));const v=Math.sin(h*12.9+Math.floor(n*14))*.05;a.compose(new P(d.x+v,d.y+.07,d.z-v),c,new P(p*1.7*r,1,.7+p*.8)),this.dashes.setMatrixAt(this.dashes.count++,a)}this.dashes.instanceMatrix.needsUpdate=!0}if(this.motes.count=0,t==="biochemist"&&this.samples.length>1){const u=Math.min(Nr,this.samples.length*3);for(let h=0;h<u;h++){const d=(h/u+n*(2.6/this.samples.length))%1*(this.samples.length-1),f=Math.floor(d),p=this.samples[f].clone().lerp(this.samples[Math.min(f+1,this.samples.length-1)],d-f),v=h*2.399;p.x+=Math.sin(v+n*1.7)*.42,p.y+=.75+Math.sin(v*1.7+n*2.1)*.4,p.z+=Math.cos(v*1.3+n*1.4)*.42;const g=(.55+.6*Math.abs(Math.sin(v+n*4)))*r;a.compose(p,c.identity(),new P(g,g,g)),this.motes.setMatrixAt(this.motes.count++,a)}this.motes.instanceMatrix.needsUpdate=!0}}}function jh(i){const t=new ne;if(i==="tesla"){const e=new St,n=ct({color:13138762,roughness:.3,metalness:.85,weather:0});for(let o=0;o<3;o++){const l=o/3*Math.PI*2;e.limb([Math.cos(l)*.4,0,Math.sin(l)*.4],[Math.cos(l)*.08,.55,Math.sin(l)*.08],.035,.03,q.darkMetal(),8)}e.cyl(.1,.13,.16,q.metal(),0,.58,0),e.cyl(.05,.06,.6,q.darkMetal(),0,.92,0);for(let o=0;o<9;o++)e.add(new jt(.075,.012,6,22),n,0,.72+o*.05,0,{rx:Math.PI/2});t.add(e.build());const s=new Pt(new Ae(.12,20,14),kt(10475775,2.6));s.position.y=1.32;const r=new Pt(new ws(6.94,7,96).rotateX(-Math.PI/2),kt(16753226,1.2,{transparent:!0,opacity:.4,side:Me,depthWrite:!1}));r.position.y=.05;const a=kt(12576511,4),c=Array.from({length:4},()=>new _v(new xe().setAttribute("position",new We(new Float32Array(21),3)),a));c.forEach(o=>{o.position.y=1.32,o.frustumCulled=!1}),t.add(s,r,...c),t.userData.update=(o,l)=>{s.scale.setScalar(1+Math.sin(o*21)*.08),s.visible=l>2||Math.sin(o*18)>0;for(const u of c){const h=u.geometry.attributes.position,d=Math.random()*6.28,f=Math.random()*1.4-.5;for(let p=0;p<7;p++){const v=.1+p*.07,g=p?.05:0;h.setXYZ(p,Math.cos(d)*v+(Math.random()-.5)*g,f*v+(Math.random()-.5)*g,Math.sin(d)*v+(Math.random()-.5)*g)}h.needsUpdate=!0}}}else if(i==="flare"){const e=Cs("flare");e.rotation.z=Math.PI/2-.12,e.position.y=.03;const n=new Pt(new Ae(.05,12,10),kt(16734772,9));n.position.set(-.14,.06,0);const s=new Pt(new fi(6.5,64).rotateX(-Math.PI/2),new ye({vertexShader:"varying vec2 vP; void main() { vP = position.xz / 6.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vP; uniform float uK; void main() { float r = length(vP); float a = (pow(max(1.0 - r, 0.0), 1.6) * 0.75 + smoothstep(0.97, 0.985, r) * 0.35) * uK; gl_FragColor = vec4(vec3(1.0, 0.2, 0.08) * a, a); }",uniforms:{uK:{value:1}},transparent:!0,depthWrite:!1,blending:Jn}));s.position.y=.06;const r=Array.from({length:7},(a,c)=>{const o=new xc(new la({color:16747114,transparent:!0,opacity:.16,depthWrite:!1,map:Kh()}));return o.userData.o=c/7,o});t.add(e,n,s,...r),t.userData.update=(a,c)=>{const o=Math.min(1,c/3)*(.82+.18*Math.sin(a*31)*Math.sin(a*17));n.scale.setScalar(.7+o*.6),s.material.uniforms.uK.value=o;for(const l of r){const u=(a*.32+l.userData.o)%1;l.position.set(-.14+u*.5,.15+u*2.4,Math.sin(u*6+l.userData.o*9)*.16),l.scale.setScalar(.25+u*1.3),l.material.opacity=.24*(1-u)*o}}}else if(i==="holo"){const e=Aa(16764778,1.4,.16),n=new St;n.sphere(.2,e,0,1.56,0),n.lathe([[0,0],[.19,.02],[.2,.12],[.17,.22],[.22,.42],[.225,.52],[.13,.62],[0,.64]],e,0,.78,0,{s:[1.05,1,.78]}),n.rbox(.36,.5,.17,.05,e,0,1.12,.22);for(const c of[-1,1])n.limb([c*.12,.84,0],[c*.13,.04,0],.1,.075,e),n.limb([c*.29,1.3,0],[c*.34,.76,-.12],.085,.06,e);const s=n.build(!1),r=new St().cyl(.26,.3,.06,q.darkMetal(),0,.03,0).build(),a=new Pt(new jt(.24,.012,8,40).rotateX(Math.PI/2),kt(16762977,3));a.position.y=.065,t.add(s,r,a),t.userData.update=(c,o)=>{s.position.y=.05+Math.sin(c*2)*.02,s.rotation.y=Math.sin(c*.9)*.5,s.visible=o>1.5||Math.sin(c*30)>0}}else{const e=Array.from({length:10},()=>new Pt(new Es(.035,0),kt(16756816,6))),n=new xc(new la({color:13287342,transparent:!0,opacity:.3,depthWrite:!1,map:Kh()}));n.position.y=.5,n.scale.setScalar(1.8),t.add(...e,n),t.userData.update=(s,r)=>{e.forEach((a,c)=>{const o=(s*3.1+c*.37)%1,l=c*2.4+Math.floor(s*3.1+c*.37);a.position.set(Math.cos(l)*o*.8,.05+o*(1-o)*2.2,Math.sin(l)*o*.8),a.scale.setScalar((1-o)*Math.min(1,r/2))}),n.material.opacity=.3*Math.min(1,r/5)}}return t}let Or=null;function Kh(){if(Or)return Or;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,31);return e.addColorStop(0,"rgba(255,255,255,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Or=new di(i),Or}const qh=[{id:1,stage:1,title:"Selebaran Darurat Rektorat",authorDate:"Rektorat UGM, 13 Nov 2041, 22:15 WIB",content:"Diberitahukan kepada seluruh mahasiswa yang masih berada di area GSP dan Perpustakaan: segera tinggalkan area kampus sebelum pukul 23:00 WIB. Getaran tremor dari arah utara bukan gempa tektonik biasa. Seluruh daya listrik gedung pusat dialihkan sementara ke fasilitas bawah tanah FMIPA."},{id:2,stage:1,title:"Catatan Saku Satpam Balairung",authorDate:"Pos Keamanan Bulaksumur, Jam Berhenti 23:45",content:"Jam tangan saya mati tepat pukul 23:45, tapi rasanya malam penuh abu ini sudah berlangsung berhari-hari. Tadi saya melihat siluet mahasiswa berlari di sela pilar Balairung. Waktu saya sorot senter terlalu lama, tubuhnya pecah seperti layar televisi rusak lalu menjerit memekakkan telinga. Jangan dekati bayangan itu!"},{id:3,stage:2,title:"Rekaman Suara Mahasiswi Biologi",authorDate:"Taman Kebijaksanaan Lembah UGM, Siklus Tak Dikenal",content:"Kalau ada yang menemukan alat perekam ini... jangan berlari di jembatan kayu Lembah! Sesuatu di bawah pohon-pohon itu tumbuh menyatu dengan spora radiasi. Dia tidak punya mata, cahaya senter tidak mempengaruhinya, tapi telinganya luar biasa tajam. Tadi dia memanggil namaku melalui radio dengan suara persis rekan satu timku..."},{id:4,stage:2,title:"Memo Sintesis Cryo-Flora",authorDate:"Lab Rumah Kaca Biologi, Dr. Ratna",content:"Eksperimen pendinginan isotop berhasil. Campuran berurutan ekstraksi [1: SIAN-LUMUT], [2: SULFUR-MERAPI], dan [3: ISOTOP-UNGU] mampu menyerap panas reaktor kuantum hingga mendekati nol mutlak. Saya simpan unit ekstraktornya di meja Kubah Utama Rumah Kaca. Nyalakan dulu kipas ventilasi luar agar sporanya menipis!"},{id:5,stage:3,title:"Transkrip Proyek Sumbu Nol",authorDate:"Arsip Rahasia Teknik-MIPA, Oktober 2040",content:"Garis imajiner Gunung Merapi – Tugu Pal Putih – Bulaksumur ternyata bukan sekadar simbol filosofis leluhur. Pengukuran interferometer kami membuktikan adanya jalur resonansi gravitasi mikro di sepanjang poros tersebut. Jika kita membuka jembatan Einstein-Rosen di titik ini, energi vakum yang dipanen tak terbatas—atau justru merobek waktu lokal."},{id:6,stage:3,title:"Protokol Pengamat Kuantum",authorDate:"Divisi Keamanan Bawah Tanah FMIPA, DARURAT",content:"PERINGATAN KERAS: Entitas padat di Sektor Fisika bersifat Observer-Locked (Terikat-Pengamat). Fungsi gelombangnya runtuh menjadi patung batu tak bergerak SELAMA foton cahaya senter dan mata manusia menatapnya secara langsung. Jangan berpaling bersama-sama, gunakan operator Ruang CCTV untuk menutup pintu sekat!"},{id:7,stage:3,title:"Cetak Biru Reaktor Cincin MK-I",authorDate:"Lab Fisika Kuantum, Prof. Wijaya (13 Nov 2041)",content:'Skema Kumparan Superkonduktor Ganda. Catatan Akhir: Reaktor bawah tanah kami gagal distabilkan malam ini. Desain ini saya enkripsi dengan penanda digital "NEO-2345" dan saya pancarkan lewat gelombang takion ke masa depan, berharap ilmuwan tiga abad mendatang datang kemari untuk memutus paradoks ini.'},{id:8,stage:4,title:"Kotak Hitam Helm Neo-Nusantara",authorDate:"Bunderan UGM, Stempel Waktu: 2345 (Korosi Berat)",content:"LOG AUDIO KRU 2345 — SIKLUS KE-4: Ini rekaman suara kalian sendiri! Dengarkan! Helm berkarat di Bunderan ini milik kita dari percobaan sebelumnya! Setiap kali kita hanya kabur pulang ke 2345 tanpa menyelaraskan kunci poros di Tugu Jogja, lingkaran waktu ini melempar kita kembali ke kawah GSP. Cari 5 digit Kode Harmonik di dasar Tugu!"},{id:9,stage:4,title:"Jurnal Badai Poros Tugu",authorDate:"Pos Pengamatan Jalan Jend. Sudirman",content:"Gelombang kejut Chrono-Wave memancar dari puncak Tugu tepat setiap 30 detik. Berlindunglah di balik bangkai bus atau tembok beton tebal saat sirene rendah berbunyi! Untuk menyeberangi jembatan sungai yang runtuh, putar kedua Katup Jangkar Tachyon agar jembatan memantul kembali ke wujud utuhnya di tahun 2041."},{id:10,stage:4,title:"Prasasti Harmonik Sumbu Filosofis",authorDate:"Pelataran Tugu Pal Putih Yogyakarta",content:"Lima angka penyatu ruang dan waktu yang terbelah: Dua sisi gunung dan samudra (2), Tiga poros kehidupan (3), Empat penjuru mata angin Tugu (4), Lima jiwa penjaga ilmu (5), kembali ke Titik Nol (0). Masukkan kode harmonik [ 2 3 4 5 0 ] pada terminal akhir portal di GSP untuk menyelamatkan kedua zaman!"}],Mi={place:"Stasiun Riset Orbital Neo-Nusantara",time:"26 Desember 2345, pukul 23.44 WIB",lines:["Uji coba Portal Einstein-Rosen MK-IV berjalan sempurna sampai angka 99%.","Lalu sesuatu di seberang sana menjawab. Resonansi asing membajak koordinat dan menarik kalian ke sinyal tua di permukaan Bumi:","Cincin portal meledak. Kalian jatuh menembus lipatan waktu."],coords:"7°46′14″ LS, 110°22′40″ BT",zone:"Bulaksumur, Yogyakarta. Zona mati sejak 2041."},ta={1:{name:"Kawah GSP & Balairung",subtitle:"Grha Sabha Pramana, kampus UGM yang membeku di senja abu",introRadio:"Visor aktif! Portal kita hancur di tengah lapangan GSP. Cari rangka inti di tangga gedung, nyalakan 3 kapasitor, dan sinkronkan radar!"},2:{name:"Hutan Spora Lembah",subtitle:"Jembatan Lembah UGM & Kompleks Rumah Kaca Bermutasi",introRadio:"Jangan lari di jembatan kayu! Ada Siren Lembah buta yang memburu suara—dan hati-hati kalau ada pesan radio aneh yang meniru nama kita."},3:{name:"Basement Teknik & FMIPA",subtitle:"Lorong Utilitas Bawah Tanah, Ruang CCTV & Lab Gravitasi Kuantum",introRadio:"Gelap gulita... Ingat protokol: patung Chrono-Stalker membeku HANYA saat disorot senter dan ditatap. Gunakan Ruang Kontrol CCTV untuk buka sekat!"},4:{name:"Bunderan UGM ke Tugu Jogja",subtitle:"Poros Sumbu Filosofis di Pusat Badai Gelombang Waktu",introRadio:"Puncak Tugu Jogja memancarkan gelombang kejut tiap 30 detik! Berlindung di balik bangkai bus saat sirene berbunyi, dan aktifkan katup waktu jembatan!"},5:{name:"Badai Merapi di GSP",subtitle:"Pertahanan Pilon Portal & Keputusan Akhir Paradoks 2345",introRadio:"Semua komponen siap! Pasang ke inti Portal GSP dan jaga ke-3 Pilon Penstabil dari serbuan anomali sampai daya mencapai 100%!"}},f_={A:{title:"Pulang ke Tahun 2345",subtitle:"Selamat dari Reruntuhan, Namun Lingkaran Waktu Tetap Terbuka",body:`Tim ilmuwan melompat menembus gerbang biru tepat sebelum gelombang kegelapan Merapi menelan Lapangan GSP.

Kalian terbangun di lantai metalik Laboratorium Orbital Neo-Nusantara tahun 2345. Kalian selamat.
Namun di luar jendela observasi Bumi, kawah gelap di pulau Jawa bagian selatan masih tercatat sebagai Zona Mati sejak abad ke-21.

Lebih mengerikan lagi... di indikator kotak hitam helm kalian, sebuah sinyal SOS baru saja masuk dari koordinat 7°46'14" LS — dengan tanda suara milik kalian sendiri. Lingkaran waktu belum sepenuhnya terputus.`},B:{title:"Penjaga Sumbu Abadi",subtitle:"Pengorbanan Heroik Menyegel Retakan Kuantum Yogyakarta",body:`Alih-alih melarikan diri ke tahun 2345, kalian membalikkan polaritas cincin portal di tengah kepungan makhluk anomali.

Cahaya putih menyilaukan menyapu dari Lapangan GSP, melewati Bunderan, hingga menyatukan kembali puncak Tugu Pal Putih. Badai abu berhenti. Monster dan distorsi waktu lenyap selamanya.

Saat fajar menyingsing pertama kalinya di atas atap Joglo GSP dan pilar Balairung, jalan pulang ke tahun 2345 telah tertutup. Kalian tertinggal di abad ke-21 sebagai pahlawan tanpa nama yang menyelamatkan Yogyakarta dari kehancuran abadi.`},C:{title:"Paradoks Terpecahkan",subtitle:"Harmoni Sumbu Filosofis — Dua Zaman Terselamatkan",body:`Kode Harmonik [ 2 - 3 - 4 - 5 - 0 ] dari prasasti Tugu Jogja dikunci ke konsol utama Portal GSP!

Nada resonansi gamelan murni menggema dari kawah Bulaksumur hingga puncak Gunung Merapi. Gelombang takion menyegel retakan reaktor bawah tanah tahun 2041 tanpa merusak jembatan ruang-waktu menuju masa depan.

Ketika tim kalian melangkah keluar dari cahaya portal di tahun 2345, alarm darurat stasiun telah tiada. Kalian menatap layar hologram Bumi tahun 2345: Yogyakarta masih berdiri utuh, hijau, dan hidup—dengan Gedung Balairung dan Tugu Pal Putih yang tetap abadi melintasi tiga abad sejarah.`}},ue=7,Br={1:{ground:"#3d3830",paths:[[0,18.5,9,62],[23,12,40,7],[-22.5,-28,7,50],[-7,-39.5,38,7],[0,-56,33,32]],labels:[["GSP",0,-26],["Balairung",0,-58],["Portal",0,22],["Gerbang Lembah",40,5]]},2:{ground:"#2c3a2e",paths:[[30,-6,18,18]],labels:[["Rumah Kaca",30,-6],["Lembah",0,30],["Terowongan",44,5]]},3:{ground:"#33363a",paths:[],labels:[["CCTV",0,0],["Teknik",-30,-26],["Lab Kuantum",30,-26],["Keluar",0,-36]]},4:{ground:"#37333f",paths:[[0,0,30,172]],labels:[["Bunderan",0,72],["Jembatan",0,8],["Tugu",0,-60]]},5:{ground:"#40322f",paths:[[0,6,42,34]],labels:[["GSP",0,-34],["Portal",0,4]]}};class p_{layer=null;hx=1;hz=1;stage=1;physics=null;icons=new Map;setIcons(t){for(const[e,n]of Object.entries(t)){const s=new Image;s.src=n,this.icons.set(e,s)}}load(t,e){this.stage=t,this.physics=e,this.hx=e.boundsHalfX+1.2,this.hz=e.boundsHalfZ+1.2;const n=document.createElement("canvas");n.width=this.hx*2*ue,n.height=this.hz*2*ue;const s=n.getContext("2d"),r=Br[t]??Br[1],a=(o,l,u,h)=>s.fillRect((o-u/2+this.hx)*ue,(l-h/2+this.hz)*ue,u*ue,h*ue);s.fillStyle=r.ground,s.fillRect(0,0,n.width,n.height),s.fillStyle="rgba(251,241,226,0.13)";for(const[o,l,u,h]of r.paths)a(o,l,u,h);const c=e.colliders.filter(o=>!o.id);s.fillStyle="#17394a";for(const o of c)o.minY<0&&s.fillRect((o.minX+this.hx)*ue,(o.minZ+this.hz)*ue,(o.maxX-o.minX)*ue,(o.maxZ-o.minZ)*ue);for(const o of e.floors)s.fillStyle=o.rampAxis?"rgba(251,241,226,0.3)":o.surface==="metal"?"#a98a63":"rgba(251,241,226,0.2)",s.fillRect((o.minX+this.hx)*ue,(o.minZ+this.hz)*ue,(o.maxX-o.minX)*ue,(o.maxZ-o.minZ)*ue);for(const o of c){if(o.minY<0)continue;const l=o.maxX-o.minX,u=o.maxZ-o.minZ,h=(o.minX+this.hx)*ue,d=(o.minZ+this.hz)*ue;if(l<1.35&&Math.abs(l-u)<.1&&o.maxY>=5){s.fillStyle="rgba(130,160,96,0.6)",s.beginPath(),s.arc(h+l/2*ue,d+u/2*ue,2*ue,0,7),s.fill();continue}o.maxY<1?s.fillStyle="rgba(251,241,226,0.28)":o.maxY<=2.1?s.fillStyle="rgba(251,241,226,0.1)":s.fillStyle="#b9a58c",s.fillRect(h,d,l*ue,u*ue)}s.strokeStyle="rgba(251,241,226,0.55)",s.lineWidth=ue*.7,s.strokeRect(ue*.35,ue*.35,n.width-ue*.7,n.height-ue*.7),this.layer=n}drawMini(t,e,n){const s=this.stage===3?24:32;this.draw(t,e,n,t.width/2,t.height*.58,t.width/2/s,e.yaw,e.x,e.z,!0)}drawFull(t,e,n){const s=Math.min(t.width/(this.hx*2),t.height/(this.hz*2))*.97;this.draw(t,e,n,t.width/2,t.height/2,s,0,0,0,!1)}draw(t,e,n,s,r,a,c,o,l,u){const h=t.getContext("2d");if(h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,t.width,t.height),!this.layer)return;const d=Math.cos(c),f=Math.sin(c),p=(_,T)=>{const S=(_-o)*a,E=(T-l)*a;return[s+S*d-E*f,r+S*f+E*d]};h.save(),h.translate(s,r),h.rotate(c),h.translate(-o*a,-l*a),h.drawImage(this.layer,-this.hx*a,-this.hz*a,this.hx*2*a,this.hz*2*a);for(const _ of this.physics?.colliders??[])_.id&&(_.id.startsWith("door")?(h.fillStyle=_.enabled?"#ffb066":"rgba(166,224,124,0.55)",h.fillRect(_.minX*a,(_.minZ-.3)*a,(_.maxX-_.minX)*a,(_.maxZ-_.minZ+.6)*a)):(h.fillStyle=_.enabled?"#17394a":"#8fc8d6",h.fillRect(_.minX*a,_.minZ*a,(_.maxX-_.minX)*a,(_.maxZ-_.minZ)*a)));if(h.restore(),e.path.length>1&&(h.strokeStyle=e.color,h.lineWidth=u?5:4,h.lineJoin="round",h.setLineDash([12,9]),h.lineDashOffset=-n*40,h.beginPath(),e.path.forEach(([_,T],S)=>S?h.lineTo(...p(_,T)):h.moveTo(...p(_,T))),h.stroke(),h.setLineDash([])),!u){h.textAlign="center",h.font="700 21px 'Archivo Variable', sans-serif",h.lineWidth=5,h.strokeStyle="rgba(17,18,29,0.75)",h.fillStyle="rgba(251,241,226,0.92)";for(const[_,T,S]of(Br[this.stage]??Br[1]).labels){const[E,A]=p(T,S);h.strokeText(_,E,A+7),h.fillText(_,E,A+7)}}for(const _ of e.nearby){const[T,S]=p(_.x,_.z);h.fillStyle=_.css,h.beginPath(),h.arc(T,S,u?6:5,0,7),h.fill()}const v=17,g=(_,T)=>{const[S,E]=p(_,T);if(!u)return[S,E,!1];const A=Math.min(t.width-v,Math.max(v,S)),R=Math.min(t.height-v,Math.max(v,E));return[A,R,A!==S||R!==E]};for(const _ of[...e.targets].sort((T,S)=>+(T.kind==="mission")-+(S.kind==="mission"))){const[T,S,E]=g(_.x,_.z);if(!(E&&_.kind==="item"))if(_.kind==="mission"){const A=(E?11:13)+Math.sin(n*5)*2;h.fillStyle="#ffb066",h.strokeStyle="#14151f",h.lineWidth=3,h.beginPath(),h.moveTo(T,S-A),h.lineTo(T+A,S),h.lineTo(T,S+A),h.lineTo(T-A,S),h.closePath(),h.fill(),h.stroke()}else if(_.kind==="monster")h.fillStyle="#ff5a45",h.beginPath(),h.moveTo(T,S+9),h.lineTo(T-10,S-8),h.lineTo(T+10,S-8),h.fill();else{const A=_.item?this.icons.get(_.item):void 0;h.fillStyle="rgba(17,18,29,0.85)",h.strokeStyle=_.css,h.lineWidth=2.5,h.beginPath(),h.arc(T,S,17,0,7),h.fill(),h.stroke(),A?.complete?h.drawImage(A,T-14,S-14,28,28):(h.fillStyle=_.css,_.kind==="log"?h.fillRect(T-6,S-8,12,16):h.fillRect(T-9,S-6,18,12))}}for(const _ of e.pings){const[T,S]=g(_.x,_.z);h.fillStyle=h.strokeStyle=_.css,h.beginPath(),h.arc(T,S,6,0,7),h.fill(),h.lineWidth=3,h.beginPath(),h.arc(T,S,7+n*22%16,0,7),h.stroke()}const m=(_,T,S,E,A)=>{h.save(),h.translate(_,T),h.rotate(S),h.fillStyle=E,h.strokeStyle="#14151f",h.lineWidth=3,h.beginPath(),h.moveTo(0,-A),h.lineTo(A*.72,A*.8),h.lineTo(0,A*.42),h.lineTo(-A*.72,A*.8),h.closePath(),h.stroke(),h.fill(),h.restore()};for(const _ of e.mates){const[T,S]=g(_.x,_.z);m(T,S,c-_.yaw,_.downed?"#ff5a45":_.color,11)}const[x,b]=p(e.x,e.z);if(m(x,b,c-e.yaw,"#fbf1e2",u?14:13),u){const _=c-Math.PI/2,T=Math.min(s,t.height-r)-4,S=Math.min(t.width-14,Math.max(14,s+Math.cos(_)*T*1.5)),E=Math.min(t.height-12,Math.max(16,r+Math.sin(_)*T*1.5));h.font="800 20px 'Archivo Variable', sans-serif",h.textAlign="center",h.lineWidth=5,h.strokeStyle="rgba(17,18,29,0.9)",h.strokeText("U",S,E+6),h.fillStyle="#fbf1e2",h.fillText("U",S,E+6)}}}const Ie=i=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Yh={scan:Ie('<path d="M16 27a11 11 0 1 1 11-11"/><path d="M16 21.5a5.5 5.5 0 1 1 5.5-5.5"/><path d="M16 16 27 27"/>'),blink:Ie('<path d="m13 7 9 9-9 9"/><path d="m21 7 9 9-9 9" /><path d="M3 11h6M2 16h9M3 21h6"/>'),overcharge:Ie('<path d="M18 3 7 18h8l-1 11 11-15h-8z" fill="currentColor" stroke="none"/>'),tesla:Ie('<path d="M11 29 16 14l5 15M13 23h6"/><circle cx="16" cy="9.5" r="3.4" fill="currentColor" stroke="none"/><path d="m24 4-2.5 4 4 1.5L23 14M8 4l2.5 4-4 1.5L9 14"/>'),medmist:Ie('<path d="M16 8v16M8 16h16" stroke-width="5.5" stroke-linecap="butt"/><path d="M4 9a14 14 0 0 1 5-5M28 23a14 14 0 0 1-5 5"/>'),cloak:Ie('<path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z"/><circle cx="16" cy="16" r="3.6"/><path d="M5 27 27 5"/>'),decoy:Ie('<circle cx="12" cy="9" r="4"/><path d="M4 27c0-6 3-10 8-10s8 4 8 10"/><path d="M20 5.5a4 4 0 0 1 0 7M23 17c3.400 1.500 5 5 5 10" stroke-dasharray="2.500 4"/>'),rewind:Ie('<path d="M6 7v7h7"/><path d="M6.800 14A11 11 0 1 1 5 18"/><path d="M16 11v6l4 3"/>'),emp:Ie('<circle cx="16" cy="16" r="3.800" fill="currentColor" stroke="none"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M6.800 6.800l3.500 3.500M21.700 21.700l3.500 3.500M25.200 6.800l-3.500 3.500M10.300 21.700l-3.500 3.500"/>'),track_quantum:Ie('<path d="M16 3v26"/><path d="M11 7v18M21 7v18" opacity=".55"/><circle cx="16" cy="16" r="5" fill="currentColor" stroke="none"/><path d="M5 27h22"/>'),track_circuit:Ie('<circle cx="6" cy="25" r="3"/><path d="M9 25h6v-8h6V9"/><circle cx="21" cy="6" r="3" fill="currentColor"/><path d="M15 17H7M21 13h6"/>'),track_scent:Ie('<path d="M4 25c5 0 4-6 9-6s4-7 9-7"/><circle cx="25.500" cy="9" r="3" fill="currentColor"/><circle cx="8" cy="13" r="1.200" fill="currentColor"/><circle cx="16" cy="8" r="1.200" fill="currentColor"/><circle cx="21" cy="22" r="1.200" fill="currentColor"/>'),track_archive:Ie('<path d="m4 8 8-3 8 3 8-3v19l-8 3-8-3-8 3z"/><path d="M12 5v19M20 8v19"/>'),track_tactical:Ie('<path d="M5 11V5h6M21 5h6v6M27 21v6h-6M11 27H5v-6"/><circle cx="16" cy="16" r="4"/><path d="M16 9v3M16 20v3M9 16h3M20 16h3"/>'),shield:Ie('<path d="M16 3 27 7v8c0 7-4.500 11.500-11 14C9.500 26.500 5 22 5 15V7z"/><path d="m11 15.500 4 4 6.500-7.500"/>')},Po={heart:Ie('<path d="M16 27S4 19.500 4 11.500A6.500 6.500 0 0 1 16 8a6.500 6.500 0 0 1 12 3.500C28 19.500 16 27 16 27Z" fill="currentColor" stroke="none"/>'),battery:Ie('<path d="M18 3 7 18h8l-1 11 11-15h-8z" fill="currentColor" stroke="none"/>'),lock:Ie('<rect x="7" y="14" width="18" height="13" rx="2"/><path d="M11 14v-4a5 5 0 0 1 10 0v4"/>')};function Ne(i){return i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`)}const m_={auto:"Otomatis",high:"Tinggi",light:"Ringan"},Jh={CYAN:"Sian-Lumut",SULFUR:"Sulfur-Merapi",VIOLET:"Isotop-Ungu"},Zh=i=>i>180?"bad":i>90?"mid":"ok",Qh=["Q","R","Z"],ce=i=>`<kbd>${i}</kbd>`;function g_(i){const t=i.replace(/\s*>>\s*$/,""),e=/^\[(Tahan )?E\]\s*(.*)$/.exec(t);if(e)return{cap:"E",hold:!!e[1],locked:!1,text:e[2]};const n=/^\[(?:Gerbang )?Terkunci(?:\s*—\s*([^\]]*))?\]\s*(.*)$/.exec(t);return n?{cap:"",hold:!1,locked:!0,text:(n[1]||n[2]||"").trim()}:{cap:"",hold:!1,locked:!1,text:t}}class v_{root;markersLayer;cracksOverlay;cb;activeScreen="menu";activeModal=null;chatOpen=!1;radioHistory=[];lastHtml={};latestFlags=null;art=null;map=new p_;bigMap=!1;netAt=0;pauseEl=null;pausedAt=0;lastInv=[];merapiDeg=0;merapiVisible=!0;hudEls={};cctvCanvas=null;constructor(t,e,n,s){this.root=t,this.markersLayer=e,this.cracksOverlay=n,this.cb=s,window.addEventListener("resize",()=>this.fitHud())}fitHud(){const t=document.getElementById("hud");if(!t)return;const e=Math.min(window.innerWidth/1280,window.innerHeight/720);t.style.setProperty("zoom",String(e<1?Math.max(.5,e):1+(e-1)*.5))}isModalOrChatOpen(){return this.activeScreen!=="hud"||this.activeModal!==null||this.chatOpen||this.pauseEl!==null}setArt(t){this.art=t,this.map.setIcons(t.items)}portrait(t){return this.art?`<img src="${this.art.portraits[t]}" alt="" draggable="false" />`:""}showMainMenu(t,e=""){this.hidePause(),this.activeScreen="menu",this.activeModal=null,this.chatOpen=!1,this.radioHistory=[],this.markersLayer.innerHTML="",this.cracksOverlay.classList.add("hidden"),this.root.innerHTML=`
      <main class="screen title-screen">
        <header>
          <h1 class="game-title">Lost<br />Scientist</h1>
          <p class="game-sub">Bulaksumur 2345</p>
        </header>

        ${e?`<p class="notice" role="alert">${Ne(e)}</p>`:""}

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
          <input id="inp-name" maxlength="14" value="${Ne(t.playerName)}" autocomplete="off" spellcheck="false" />
        </label>
      </main>
    `;const n=document.getElementById("inp-name");n.addEventListener("change",()=>this.cb.onNameChange(n.value)),document.getElementById("btn-host").addEventListener("click",()=>{this.cb.onNameChange(n.value),this.cb.onHostCreate()}),document.getElementById("join-form").addEventListener("submit",s=>{s.preventDefault(),this.cb.onNameChange(n.value);const r=document.getElementById("inp-code").value;this.cb.onClientJoin(r)}),document.getElementById("btn-solo").addEventListener("click",()=>{this.cb.onNameChange(n.value),this.cb.onStartSolo()}),document.getElementById("btn-logs").addEventListener("click",()=>{this.showMenuSheet(t,"Arsip UGM",`${t.collectedLogs.length} dari 10 dokumen ditemukan`,this.archiveList(t.collectedLogs))}),document.getElementById("btn-controls").addEventListener("click",()=>{this.showMenuSheet(t,"Kontrol","",this.controlsList())}),document.getElementById("btn-settings").addEventListener("click",()=>{this.showMenuSheet(t,"Pengaturan","",this.settingsForm(t)),this.bindSettings(document.querySelector(".sheet-body"),t)})}settingsForm(t){const e=(n,s,r,a,c,o)=>`
      <label class="setting">
        <span>${s}</span>
        <input type="range" data-set="${n}" min="${r}" max="${a}" step="${c}" value="${o}" />
        <output></output>
      </label>`;return`
      <div class="settings">
        ${e("sensitivity","Kecepatan mouse",.2,3,.05,t.sensitivity)}
        ${e("fov","Luas pandang",55,95,1,t.fov)}
        ${e("volume","Suara",0,1,.05,t.volume)}
        <div class="setting">
          <span>Grafik</span>
          <div class="segmented" role="group" aria-label="Kualitas grafik">
            ${["auto","high","light"].map(n=>`<button data-graphics="${n}" aria-pressed="${t.graphics===n}">${m_[n]}</button>`).join("")}
          </div>
        </div>
        <div class="setting">
          <span>Layar penuh</span>
          <div class="segmented"><button data-fullscreen aria-pressed="${!!document.fullscreenElement}">${document.fullscreenElement?"Aktif":"Nyalakan"}</button></div>
        </div>
      </div>`}bindSettings(t,e){t.querySelectorAll("[data-set]").forEach(n=>{const s=n.dataset.set,r=()=>{const a=Number(n.value);n.style.setProperty("--fill",`${(a-Number(n.min))/(Number(n.max)-Number(n.min))*100}%`),n.nextElementSibling.textContent=s==="volume"?`${Math.round(a*100)}`:s==="fov"?`${a}°`:a.toFixed(2)};r(),n.addEventListener("input",()=>{r(),e[s]=Number(n.value),this.cb.onSettings({[s]:Number(n.value)})})}),t.querySelectorAll("[data-graphics]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.graphics;e.graphics=s,t.querySelectorAll("[data-graphics]").forEach(r=>r.setAttribute("aria-pressed",String(r===n))),this.cb.onSettings({graphics:s})})}),t.querySelector("[data-fullscreen]")?.addEventListener("click",async n=>{const s=n.currentTarget;try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}s.setAttribute("aria-pressed",String(!!document.fullscreenElement)),s.textContent=document.fullscreenElement?"Aktif":"Nyalakan"})}controlsList(){return`<dl class="controls">${[[["W","A","S","D"].map(ce).join(""),"Jalan"],[ce("Spasi"),"Loncat"],[ce("Shift"),"Lari. Berisik, dan memakai stamina"],[`${ce("Ctrl")}${ce("C")}`,"Mengendap, hampir tanpa suara"],[`${ce("Q")}${ce("R")}`,"Dua skill khas karaktermu"],[ce("Z"),"Lacak target misi dan barang sesuai keahlianmu"],[ce("M"),"Peta besar"],[`${ce("1")}–${ce("5")}`,"Pilih item. Scroll mouse juga bisa"],[ce("Klik kiri"),"Pakai, lempar, atau pukul dengan item di tangan"],[ce("G"),"Jatuhkan item"],[ce("E"),"Ambil. Tahan untuk memperbaiki atau membangunkan rekan"],[ce("F"),"Senter"],[ce("X"),"Kembali ke item sebelumnya"],[ce("V"),"Ping: tandai monster, item, atau titik yang kamu bidik. Klik tengah juga bisa"],[ce("T"),"Pesan radio"],[ce("Tab"),"Arsip"],[ce("Esc"),"Jeda"]].map(([e,n])=>`<div><dt>${e}</dt><dd>${n}</dd></div>`).join("")}</dl>`}archiveList(t){return`<ol class="archive">${qh.map(e=>t.includes(e.id)?`<li><h3>${e.title}</h3><p class="meta">${e.authorDate}</p><p>${e.content}</p></li>`:`<li class="missing"><h3>Dokumen ${e.id} belum ditemukan</h3><p class="meta">Cari di stage ${e.stage}</p></li>`).join("")}</ol>`}showMenuSheet(t,e,n,s){this.root.innerHTML=`
      <main class="screen sheet-screen">
        <section class="sheet">
          <header class="sheet-head">
            <div><h2>${e}</h2>${n?`<p class="meta">${n}</p>`:""}</div>
            <button id="btn-back-menu" class="btn">Kembali</button>
          </header>
          <div class="sheet-body">${s}</div>
        </section>
      </main>
    `,document.getElementById("btn-back-menu").addEventListener("click",()=>this.showMainMenu(t))}showLobby(t,e,n,s,r,a){this.activeScreen="lobby";const c=a.find(v=>v.id===e)??a[0],o=new Set(a.filter(v=>v.id!==e).map(v=>v.role)),l=t==="SOLO",u=Ce[c?.role??"physicist"],h=nl.map(v=>{const g=Ce[v],m=o.has(v);return`
        <button class="hero" data-role="${v}" style="--role:${g.cssColor}" aria-pressed="${c?.role===v}" ${m?"disabled":""}>
          ${this.portrait(v)}
          <span><b>${g.codeName}</b><small>${m?"Dipakai rekan":g.title}</small></span>
        </button>`}).join(""),d=v=>{const g=u.skills[v];return`
        <div class="skill-card">
          <div class="skill-icon">${Yh[g.id]}</div>
          <div>
            <h3>${g.name} ${ce(Qh[v])}</h3>
            <p>${g.desc}</p>
            <p class="cost">${g.batteryCost>0?`${g.batteryCost} baterai, `:""}jeda ${g.cooldownSec} detik</p>
          </div>
        </div>`},f=Array.from({length:l?0:5},(v,g)=>{const m=a[g];if(!m)return'<li class="empty"><span></span>Kosong</li>';const x=m.isHost?"Ketua":m.ready?"Siap":"Memilih";return`<li style="--role:${Ce[m.role].cssColor}">${this.portrait(m.role)}<div><b>${Ne(m.name)}</b><small class="${m.ready||m.isHost?"ok":""}">${x}</small></div></li>`}).join(""),p=ta[s]??ta[1];this.root.innerHTML=`
      <main class="screen lobby" style="--role:${u.cssColor}">
        <header class="lobby-top">
          <div class="mission">
            <span class="stage-no">${s}</span>
            <div><h2>${p.name}</h2><p>${p.subtitle}</p></div>
            ${n&&r>1?`<div class="stepper">
                    <button id="btn-prev-st" aria-label="Stage sebelumnya" ${s<=1?"disabled":""}>‹</button>
                    <button id="btn-next-st" aria-label="Stage berikutnya" ${s>=r?"disabled":""}>›</button>
                  </div>`:""}
          </div>
          ${l?"":`<div class="room"><small>Kode ruang</small><output>${Ne(t)}</output><button id="btn-copy-code" class="btn">Salin</button></div>`}
        </header>

        <section class="hero-detail">
          <div class="hero-big">${this.portrait(u.id)}</div>
          <div class="hero-info">
            <p class="hero-title">${u.title}</p>
            <h1>${u.codeName}</h1>
            <div class="skills">${d(0)}${d(1)}${d(2)}</div>
            <p class="passive"><b>Pasif</b> ${u.passiveDesc}</p>
            <div class="loadout"><b>Bawaan</b>${u.startItems.map(v=>`<span>${this.art?`<img src="${this.art.items[v]}" alt="" />`:""}${fe[v].name}</span>`).join("")}</div>
          </div>
        </section>
        ${l?"":`<ul class="crew">${f}</ul>`}

        <footer class="lobby-bottom">
          <button id="btn-leave-lobby" class="btn quiet">Keluar</button>
          <div class="heroes">${h}</div>
          ${n?'<button id="btn-launch" class="plate primary go"><b>Mulai</b></button>':`<button id="btn-ready" class="plate primary go"><b>${c?.ready?"Batal siap":"Siap"}</b></button>`}
        </footer>
      </main>
    `,document.getElementById("btn-copy-code")?.addEventListener("click",()=>{navigator.clipboard?.writeText(t).catch(()=>{}),document.getElementById("btn-copy-code").textContent="Tersalin"}),document.querySelectorAll(".hero").forEach(v=>{v.addEventListener("click",()=>{const g=v.dataset.role;!o.has(g)&&c&&this.cb.onSelectRole(g,c.ready)})}),document.getElementById("btn-leave-lobby").addEventListener("click",()=>this.cb.onLeaveLobby()),n?(document.getElementById("btn-prev-st")?.addEventListener("click",()=>this.cb.onHostChangeStage(s-1)),document.getElementById("btn-next-st")?.addEventListener("click",()=>this.cb.onHostChangeStage(s+1)),document.getElementById("btn-launch").addEventListener("click",()=>this.cb.onHostLaunch())):document.getElementById("btn-ready").addEventListener("click",()=>{c&&this.cb.onSelectRole(c.role,!c.ready)})}showPrologue(){this.hidePause(),this.activeScreen="cutscene",this.markersLayer.innerHTML="",this.root.innerHTML=`
      <main class="screen story-screen">
        <article class="story">
          <p class="meta">${Mi.place}<br />${Mi.time}</p>
          <p class="d1">${Mi.lines[0]}</p>
          <p class="d2">${Mi.lines[1]}</p>
          <p class="coords d3"><b>${Mi.coords}</b>${Mi.zone}</p>
          <p class="d4">${Mi.lines[2]}</p>
          <button id="btn-prologue-go" class="btn primary">Buka visor</button>
        </article>
      </main>
    `,document.getElementById("btn-prologue-go").addEventListener("click",()=>this.cb.onPrologueContinue())}showEnding(t,e){this.hidePause(),this.activeScreen="cutscene",this.activeModal=null,this.markersLayer.innerHTML="",this.cracksOverlay.classList.add("hidden");const n=f_[t];this.root.innerHTML=`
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
        <button class="plate primary" data-act="resume"><b>Lanjutkan</b>${ce("Esc")}</button>
        <button class="plate" data-tab="settings"><b>Pengaturan</b></button>
        <button class="plate" data-tab="controls"><b>Kontrol</b></button>
        <button class="plate" data-tab="archive"><b>Arsip</b><small>${t.collectedLogs.length}/10</small></button>
        ${e.canRestart?`<button class="plate" data-act="restart"><b>Ulangi stage ${e.stage}</b></button>`:""}
        <button class="plate danger" data-act="quit"><b>Keluar ke menu</b></button>
      </nav>
      <section class="pause-panel"></section>
    `,this.root.append(n),this.pauseEl=n;const s=n.querySelector(".pause-panel"),r=a=>{n.querySelectorAll("[data-tab]").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.tab===a))),s.innerHTML=a==="settings"?`<h3>Pengaturan</h3>${this.settingsForm(t)}`:a==="controls"?`<h3>Kontrol</h3>${this.controlsList()}`:`<h3>Arsip UGM</h3>${this.archiveList(t.collectedLogs)}`,a==="settings"&&this.bindSettings(s,t),s.scrollTop=0};r("settings"),n.querySelectorAll("[data-tab]").forEach(a=>a.addEventListener("click",()=>r(a.dataset.tab))),n.querySelectorAll("[data-act]").forEach(a=>a.addEventListener("click",()=>{const c=a.dataset.act;if(c==="resume")return this.cb.onResume();if(!a.classList.contains("sure")){a.classList.add("sure"),a.querySelector("b").textContent=c==="quit"?"Yakin keluar?":"Yakin mengulang?";return}this.hidePause(),c==="quit"?this.cb.onReturnMainMenu():this.cb.onRetryStage()}))}hidePause(){this.pauseEl?.remove(),this.pauseEl=null}pauseAge(){return performance.now()-this.pausedAt}toast(t,e=""){const n=this.hudEls.toasts;if(!n||this.activeScreen!=="hud")return;const s=document.createElement("div");for(s.className="toast",s.innerHTML=`${e?`<img src="${e}" alt="" />`:""}<span>${Ne(t)}</span>`,n.append(s);n.children.length>4;)n.firstElementChild.remove();window.setTimeout(()=>s.remove(),2600)}mountInGameHUD(t,e){this.hidePause(),this.activeScreen="hud",this.activeModal=null,this.chatOpen=!1,this.lastHtml={},this.lastInv=[],this.bigMap=!1;const n=ta[t]?.name??`Stage ${t}`;this.merapiDeg=ga[Pc[t]??"senja"].merapiAzimuth*180/Math.PI,this.merapiVisible=!ga[Pc[t]??"senja"].indoor;const s=Array.from({length:Ri+1},(o,l)=>`<div class="slot" id="slot-${l}"><i class="num">${l+1}</i><div class="slot-body"></div></div>`).join("");this.root.innerHTML=`
      <div class="hud" id="hud">
        <div class="minimap"><canvas id="hud-map" width="400" height="340"></canvas><span class="map-key">${ce("M")}</span><div id="hud-track" class="track-timer hidden"></div></div>
        <div id="hud-net" class="net"></div>
        <div class="hud-right">
          <section class="hud-mission panel">
            <header><span class="stage-no">${t}</span><b>${n}</b>${e==="SOLO"?"":`<small>${Ne(e)}</small>`}</header>
            <p id="hud-obj" class="obj"></p>
            <p id="hud-sub" class="obj-sub"></p>
          </section>
          <div id="hud-team" class="hud-team"></div>
        </div>
        <div id="hud-bigmap" class="bigmap hidden">
          <canvas id="hud-bigmap-c"></canvas>
          <aside>
            <h2>${n}</h2>
            <ul>
              <li><i class="you"></i>Kamu</li>
              <li><i class="mission"></i>Target misi</li>
              <li><i class="log"></i>Dokumen</li>
              <li><i class="monster"></i>Monster</li>
            </ul>
            <p>Tekan ${ce("Z")} untuk melacak. Hasilnya juga muncul di peta rekanmu.</p>
            <p>${ce("M")} Tutup peta</p>
          </aside>
        </div>

        <canvas id="hud-compass" class="hud-compass" width="720" height="72" aria-hidden="true"></canvas>
        <div id="hud-alert" class="hud-alert hidden" role="alert"></div>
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
              <div class="bar-row hp" id="vital-hp">${Po.heart}<div class="bar"><i class="ghost" id="ghost-hp"></i><i id="bar-hp"></i></div><b id="txt-hp"></b></div>
              <div class="bar-row bat" id="vital-bat">${Po.battery}<div class="bar"><i id="bar-bat"></i></div><b id="txt-bat"></b></div>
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
    `;const r=o=>document.getElementById(o);this.hudEls={hud:r("hud"),map:r("hud-map"),track:r("hud-track"),net:r("hud-net"),bigmap:r("hud-bigmap"),obj:r("hud-obj"),sub:r("hud-sub"),compass:r("hud-compass"),alert:r("hud-alert"),toasts:r("hud-toasts"),prompt:r("hud-prompt"),click:r("hud-click"),holdWrap:r("hud-hold-wrap"),holdFill:r("hud-hold-fill"),radio:r("hud-radio"),status:r("hud-status"),face:r("hud-face"),barHp:r("bar-hp"),ghostHp:r("ghost-hp"),txtHp:r("txt-hp"),vitalHp:r("vital-hp"),barBat:r("bar-bat"),txtBat:r("txt-bat"),vitalBat:r("vital-bat"),barStab:r("bar-stab"),vitalStab:r("vital-stab"),barStam:r("bar-stam"),team:r("hud-team"),held:r("hud-held"),skills:r("hud-skills"),chatBar:r("hud-chat-bar"),modalSlot:r("modal-slot")},this.fitHud();const a=document.getElementById("hud-chat-inp"),c=()=>{const o=a.value.trim();o&&this.cb.onSendChat(o),a.value="",this.toggleChatInput(!1)};document.getElementById("hud-chat-send").addEventListener("click",c),a.addEventListener("keydown",o=>{o.key==="Enter"&&(o.stopPropagation(),c())}),this.renderRadioFeed()}toggleChatInput(t){if(this.activeScreen==="hud"&&(this.chatOpen=t,!!this.hudEls.chatBar))if(t){this.hudEls.chatBar.classList.remove("hidden");const e=document.getElementById("hud-chat-inp");setTimeout(()=>e?.focus(),20)}else this.hudEls.chatBar.classList.add("hidden")}pushRadioMessage(t,e,n=!1,s=!1){this.radioHistory.push({sender:t,text:e,isMimic:n,isSystem:s,at:performance.now()}),this.radioHistory.length>4&&this.radioHistory.shift(),this.renderRadioFeed()}renderRadioFeed(){this.hudEls.radio&&(this.hudEls.radio.innerHTML=this.radioHistory.map(t=>{const e=t.isMimic?"mimic":t.isSystem?"system":"",n=((performance.now()-t.at)/1e3).toFixed(1);return`<p class="${e}" style="animation-delay:-${n}s"><b>${Ne(t.sender)}</b> ${Ne(t.text)}</p>`}).join(""))}setHtml(t,e){this.lastHtml[t]!==e&&(this.lastHtml[t]=e,this.hudEls[t].innerHTML=e)}updateHUD(t){if(this.activeScreen!=="hud"||!this.hudEls.obj)return;const e=this.hudEls,{me:n,snapshot:s}=t,r=Ce[n.role];if(this.setHtml("obj",Ne(s.objectiveText.replace(/\s*>>\s*$/,""))),this.setHtml("sub",Ne(s.subObjectiveText)),this.setHtml("alert",Ne(s.alertBanner)),e.alert.classList.toggle("hidden",!s.alertBanner),this.drawCompass(e.compass,-n.yaw*180/Math.PI),e.hud.style.setProperty("--role",r.cssColor),performance.now()-this.netAt>500){this.netAt=performance.now();const u=Math.round(t.fps);this.setHtml("net",`<span class="${u<25?"bad":u<45?"mid":"ok"}">${u} FPS</span>${t.rtt===null?"":`<span class="${Zh(t.rtt)}">${t.rtt>0?Math.round(t.rtt):"–"} ms</span>`}`)}this.setHtml("face",this.portrait(n.role));const a=Math.max(0,Math.round(n.hp)),c=Math.min(100,n.battery/n.maxBattery*100),o=Math.max(0,n.stability);e.barHp.style.width=`${a}%`,e.ghostHp.style.width=`${a}%`,e.barBat.style.width=`${c}%`,e.barStab.style.width=`${o}%`,e.barStam.style.width=`${Math.max(0,Math.min(100,t.staminaPct))}%`,this.setHtml("txtHp",n.downed?"0":`${a}`),this.setHtml("txtBat",`${Math.round(n.battery)}`),e.vitalHp.classList.toggle("low",a<38),e.vitalBat.classList.toggle("low",c<25),e.vitalStab.classList.toggle("low",o<40),this.cracksOverlay.classList.toggle("hidden",!(n.hp<38||n.downed)),e.hud.classList.toggle("cloaked",n.cloak>0),e.hud.classList.toggle("shielded",n.shield>0);const l=(u,h,d)=>u>0?`<span class="${d}">${h}<b>${Math.ceil(u)}</b></span>`:"";if(this.setHtml("status",l(n.shield,"Tameng","shield")+l(n.cloak,"Kamuflase","cloak")+l(n.haste,"Kopi Joss","haste")),t.promptText){const u=g_(t.promptText);this.setHtml("prompt",`${u.cap?ce(u.cap):""}${u.locked?Po.lock:""}<span>${u.hold?"<em>Tahan</em> ":""}${Ne(u.text)}</span>`),e.prompt.classList.toggle("locked",u.locked)}e.prompt.classList.toggle("hidden",!t.promptText),e.click.classList.toggle("hidden",!t.needsClick),e.holdWrap.classList.toggle("hidden",t.holdPct<=.01),e.holdFill.style.strokeDashoffset=`${100-Math.min(100,t.holdPct*100)}`,this.setHtml("team",s.players.filter(u=>u.id!==n.id).map(u=>`
          <div class="mate panel ${u.downed?"down":""}" style="--role:${Ce[u.role].cssColor}">
            <div class="face">${this.portrait(u.role)}</div>
            <div>
              <b>${Ne(u.name)}${u.ping>0?`<em class="${Zh(u.ping)}">${u.ping} ms</em>`:""}</b>
              ${u.downed?`<small>Tumbang, ${Math.ceil(u.downedTimer)} dtk</small>`:`<div class="thin"><i style="width:${Math.round(u.hp)}%"></i></div><div class="thin bat"><i style="width:${Math.round(u.battery/u.maxBattery*100)}%"></i></div>`}
            </div>
          </div>`).join("")),this.setHtml("skills",r.skills.map((u,h)=>`<div class="skill"><div class="skill-icon">${Yh[u.id]}<div class="sweep"></div><b class="cd"></b></div>${ce(Qh[h])}<span>${u.name}</span></div>`).join("")),r.skills.forEach((u,h)=>{const d=t.skillCooldown[h],f=e.skills.children[h];f.style.setProperty("--cd",`${d/u.cooldownSec*360}deg`),f.classList.toggle("cooling",d>0),f.classList.toggle("poor",n.battery<u.batteryCost);const p=f.querySelector(".cd"),v=d>0?d<3?d.toFixed(1):`${Math.ceil(d)}`:"";p.textContent!==v&&(p.textContent=v)}),this.updateHotbar(t),this.activeModal?.kind==="cctv"&&this.cctvCanvas&&this.drawCCTVRadar(this.cctvCanvas,s)}updateHotbar(t){const{me:e}=t,n=e.inv.map(a=>a?`${a.id}:${a.n}`:""),s=a=>document.getElementById(`slot-${a}`);this.lastInv.length===0&&(s(0).querySelector(".slot-body").innerHTML=this.art?`<img src="${this.art.items.torch}" alt="Senter" />`:""),n.forEach((a,c)=>{if(this.lastInv[c]===a)return;const o=e.inv[c],l=s(c+1),[u,h]=(this.lastInv[c]??"").split(":");l.querySelector(".slot-body").innerHTML=o?`<img src="${this.art?.items[o.id]??""}" alt="${fe[o.id].name}" />${o.id==="crowbar"?`<div class="wear"><i style="width:${o.n/fe.crowbar.max*100}%"></i></div>`:o.n>1?`<b class="count">${o.n}</b>`:""}`:"",l.style.setProperty("--item",o?fe[o.id].css:"transparent"),o&&this.lastInv.length>0&&(u!==o.id||o.n>Number(h))&&(this.toast(fe[o.id].name,this.art?.items[o.id]),l.classList.remove("got"),l.offsetWidth,l.classList.add("got"))}),this.lastInv=n;for(let a=0;a<=Ri;a++)s(a).classList.toggle("on",a===t.selectedSlot);s(0).classList.toggle("lit",e.flashlightOn);const r=t.selectedSlot>0?e.inv[t.selectedSlot-1]:null;this.setHtml("held",r?`<b>${fe[r.id].name}</b><p>${fe[r.id].desc}</p>`:t.selectedSlot===0?`<b>Senter</b><p>${e.flashlightOn?"Menyala":"Mati"}</p>`:"")}loadMap(t,e){this.map.load(t,e);const n=document.getElementById("hud-bigmap-c");n.width=Math.round((e.boundsHalfX+1.2)*2*8),n.height=Math.round((e.boundsHalfZ+1.2)*2*8)}setBigMap(t){this.bigMap=t,this.hudEls.bigmap?.classList.toggle("hidden",!t)}updateMap(t,e,n){this.activeScreen!=="hud"||!this.hudEls.map||(this.map.drawMini(this.hudEls.map,t,e),this.bigMap&&this.map.drawFull(document.getElementById("hud-bigmap-c"),t,e),this.hudEls.track.classList.toggle("hidden",!n),n&&this.setHtml("track",`${n.name}<b>${Math.ceil(n.left)}</b>`))}trackIcon(t){return t.item&&this.art?`<img src="${this.art.items[t.item]}" alt="" />`:"<i></i>"}drawCompass(t,e){const n=t.getContext("2d"),s=t.width,r=t.height;n.clearRect(0,0,s,r);const a=120,c=h=>{const d=(h-e+540)%360-180;return Math.abs(d)>a/2?null:s/2+d/a*s},o=h=>Math.min(1,(s/2-Math.abs(h-s/2))/110),l={0:"U",45:"TL",90:"T",135:"TG",180:"S",225:"BD",270:"B",315:"BL"};n.textAlign="center",n.fillStyle="#fbf1e2",n.shadowColor="rgba(20,12,8,0.7)",n.shadowBlur=8;for(let h=0;h<360;h+=15){const d=c(h);d!==null&&(n.globalAlpha=Math.max(0,o(d))*(l[h]?1:.55),l[h]?(n.font=`${h%90===0?700:500} ${h%90===0?28:22}px 'Archivo Variable', sans-serif`,n.fillText(l[h],d,52)):n.fillRect(d-1,34,2,14))}const u=this.merapiVisible?c((this.merapiDeg+360)%360):null;u!==null&&(n.globalAlpha=Math.max(0,o(u)),n.fillStyle="#ffb066",n.beginPath(),n.moveTo(u-20,24),n.quadraticCurveTo(u-6,20,u-3,6),n.lineTo(u+3,6),n.quadraticCurveTo(u+6,20,u+20,24),n.fill()),n.globalAlpha=1,n.fillStyle="#ffb066",n.fillRect(s/2-1.5,60,3,12)}openModal(t,e){if(this.activeScreen!=="hud"||!this.hudEls.modalSlot)return;this.activeModal={kind:t,targetId:e.targetId,logId:e.logId},this.cctvCanvas=null;const n=(s,r,a,c="")=>`
      <div class="modal">
        <section class="sheet ${c}" role="dialog" aria-label="${s}">
          <header class="sheet-head">
            <div><h2>${s}</h2>${r?`<p class="meta">${r}</p>`:""}</div>
            <button id="modal-close" class="btn">Tutup ${ce("Esc")}</button>
          </header>
          <div class="sheet-body">${a}</div>
        </section>
      </div>`;if(t==="single_log"&&e.logId){const s=qh.find(r=>r.id===e.logId);this.hudEls.modalSlot.innerHTML=n(s.title,s.authorDate,`<p>${s.content}</p>`,"paper")}else if(t==="archive")this.hudEls.modalSlot.innerHTML=n("Arsip UGM",`${e.collectedLogs.length} dari 10 dokumen ditemukan`,this.archiveList(e.collectedLogs));else if(t==="reagent"){const s=e.me.role==="archivist";this.hudEls.modalSlot.innerHTML=n("Meja sintesis bio-coolant","Urutan tiga reagen tertulis di papan tulis dekat rumah kaca",`${s?'<p class="notice">Holo-Decoder membaca urutannya: Sian, Sulfur, Ungu.</p>':""}
        <ol id="reagent-seq" class="slots"><li></li><li></li><li></li></ol>
        <div class="reagents">
          ${Object.entries(Jh).map(([o,l])=>`<button class="reagent ${o.toLowerCase()}" data-rg="${o}"><i></i>${l}</button>`).join("")}
        </div>
        <div class="field-row end">
          <button id="rg-reset" class="btn quiet">Kosongkan</button>
          <button id="rg-submit" class="btn primary">Sintesis</button>
        </div>`,"narrow");const r=[],a=document.querySelectorAll("#reagent-seq li"),c=()=>a.forEach((o,l)=>{o.className=r[l]?r[l].toLowerCase():"",o.textContent=r[l]?Jh[r[l]]:""});this.hudEls.modalSlot.querySelectorAll("[data-rg]").forEach(o=>{o.addEventListener("click",()=>{r.length<3&&(r.push(o.dataset.rg),c())})}),document.getElementById("rg-reset").addEventListener("click",()=>{r.length=0,c()}),document.getElementById("rg-submit").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,r.join("-")),this.closeModal()})}else if(t==="cctv"){const s=this.latestFlags??e.snapshot.flags,r=(a,c,o)=>{const l=!!s[`door${a}_open`];return`<button class="door ${l?"open":""}" data-door="TOGGLE_${a}" aria-pressed="${l}"><b>${c}</b><span>${o}</span><em>${l?"Terbuka":"Terkunci"}</em></button>`};this.hudEls.modalSlot.innerHTML=n("Ruang kontrol CCTV",'<span class="legend crew">Kru</span><span class="legend threat">Anomali</span>',`<div class="cctv">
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
        </div>`),document.getElementById("end-a").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,"ENDING_A"),this.closeModal()}),document.getElementById("end-b").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,"ENDING_B"),this.closeModal()}),document.getElementById("end-c-form").addEventListener("submit",a=>{a.preventDefault(),document.getElementById("inp-harmonic").value.trim()==="23450"?(this.cb.onModalSubmit(e.targetId,"23450"),this.closeModal()):document.getElementById("end-c-err").textContent="Kode tidak cocok. Baca lagi arsip Prasasti Harmonik."})}document.getElementById("modal-close")?.addEventListener("click",()=>this.closeModal())}closeModal(){this.activeModal=null,this.cctvCanvas=null,this.hudEls.modalSlot&&(this.hudEls.modalSlot.innerHTML=""),this.cb.onCloseModal()}drawCCTVRadar(t,e){this.latestFlags=e.flags;const n=t.getContext("2d"),s=t.width,r=t.height,a=u=>s/2+u/43*(s/2-14),c=u=>r/2+u/43*(r/2-14),o=(u,h,d,f)=>n.fillRect(a(u-d/2),c(h-f/2),a(u+d/2)-a(u-d/2),c(h+f/2)-c(h-f/2));n.fillStyle="#1b1613",n.fillRect(0,0,s,r),n.fillStyle="#2a221d",o(0,0,84,84),n.fillStyle="#8f7c68";for(const[u,h,d,f]of[[-9,0,1.4,16],[9,0,1.4,16],[0,-8,18,1.4],[-25,-8,18,1.4],[-18,14,1.4,22],[25,8,18,1.4],[18,-14,1.4,22]])o(u,h,d,f);n.font="600 17px 'Archivo Variable', sans-serif",n.textAlign="center";for(const[u,h,d,f]of[["A",-12.6,-8,7.2],["B",12.6,8,7.2],["C",0,-26,8.5]]){const p=!!e.flags[`door${u}_open`];n.fillStyle=p?"rgba(155,224,138,0.35)":"#e8a24a",o(h,d,f,1.6),n.fillStyle=p?"#9be08a":"#ffcf8f",n.fillText(u,a(h),c(d)-11)}n.fillStyle="rgba(243,230,212,0.62)",n.font="500 15px 'Archivo Variable', sans-serif",n.fillText("Keluar",a(0),c(-37)),n.fillText("Teknik",a(-30),c(-27)),n.fillText("Lab Kuantum",a(30),c(-27)),n.fillText("CCTV",a(0),c(1));for(const u of e.players)n.fillStyle=Ce[u.role].cssColor,n.beginPath(),n.arc(a(u.x),c(u.z),7,0,Math.PI*2),n.fill();const l=.5+.5*Math.sin(performance.now()*.005);for(const u of e.monsters)n.fillStyle="#ff5a3c",n.beginPath(),n.arc(a(u.x),c(u.z),6,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,90,60,${.7*(1-l)})`,n.lineWidth=2,n.beginPath(),n.arc(a(u.x),c(u.z),8+l*14,0,Math.PI*2),n.stroke()}}function Ui(i,t,e,n,s,r=0){const a=new Pt(i,t);return a.position.set(e,n,s),a.rotation.x=r,a}function bs(i=16756768){const t=new St,e=q.metal(),n=q.darkMetal();t.rbox(1,.16,.8,.03,q.concrete(),0,.08,0),t.rbox(.74,1.1,.5,.05,e,0,.7,0),t.rbox(.56,.62,.05,.02,n,0,.78,.26);for(const a of[-.2,0,.2]){t.cyl(.07,.07,.22,n,a,1.35,0,{},14);for(let c=0;c<3;c++)t.cyl(.095,.095,.025,q.stone(),a,1.29+c*.06,0,{},14)}t.rbox(.05,.24,.07,.015,q.hazard(),.17,.66,.31,{rx:.35}),t.tube([[.34,.4,0],[.62,.3,.1],[.7,.04,.3],[1.2,.03,.4]],.04,q.iron(),14);const s=t.build(),r=kt(i,3);return s.add(Ui(new Ae(.09,16,12),r,0,1.56,0),Ui(new tn(.4,.06,.02),r,0,.98,.29)),{group:s,bulbMat:r}}function Ii(i=3733736){const t=new St,e=q.metal(),n=q.darkMetal();t.rbox(1.15,.12,.85,.03,n,0,.06,0),t.rbox(.72,.8,.44,.05,e,0,.5,-.04),t.rbox(1.12,.1,.62,.03,e,0,.96,.08,{rx:.3}),t.rbox(1,.62,.09,.03,n,0,1.4,-.12,{rx:-.2});for(let o=0;o<3;o++)for(let l=0;l<9;l++)t.rbox(.07,.03,.07,.01,n,-.36+l*.09,1.01-o*.03,.02+o*.1,{rx:.3});for(const o of[-1,1])t.rbox(.05,.9,.3,.02,e,o*.53,1.18,-.1,{rx:-.2});const s=t.build(),r=kt(i,.9),a=document.createElement("canvas");a.width=256,a.height=144;const c=a.getContext("2d");c.fillStyle="#2a2a2a",c.fillRect(0,0,256,144),c.strokeStyle="rgba(255,255,255,0.18)";for(let o=16;o<256;o+=24)c.strokeRect(o,14,.5,116);c.strokeStyle="#fff",c.lineWidth=3,c.beginPath();for(let o=12;o<170;o++)c.lineTo(o,84-Math.sin(o*.09)*26*Math.sin(o*.021)-Math.sin(o*.31)*6);return c.stroke(),c.fillStyle="#fff",[92,60,78,40,70].forEach((o,l)=>c.fillRect(184+l*12,128-o,7,o)),r.map=new di(a),r.map.colorSpace=Ge,s.add(Ui(new on(.88,.5),r,0,1.41,-.07,-.2)),{group:s,screenMat:r}}function x_(){const i=new St;i.lathe([[0,0],[.24,0],[.24,.05],[.07,.12],[.055,.78],[.12,.84],[0,.85]],q.darkMetal(),0,0,0,{},16),i.rbox(.46,.035,.34,.015,q.darkWood(),0,.92,0,{rx:.42});const t=ct({color:15917760,roughness:.9,emissive:16763008,emissiveIntensity:.35,weather:0});i.box(.34,.01,.25,t,0,.945,0,{rx:.42,ry:.06});const e=i.build(),n=kt(16758620,2.6);return e.add(Ui(new fi(.028,16),n,.1,.925,.09,-Math.PI/2+.42)),e}function __(){const i=new St,t=new St,e=ct({texture:"metal",tile:1.4,color:7305818,metalness:.3});i.rbox(1.3,.56,.8,.05,e,0,.32,0),i.box(1.16,.02,.66,q.iron(),0,.605,0),t.rbox(1.34,.18,.84,.05,e,0,.09,.4);for(const r of[-.45,.45])i.rbox(.12,.6,.87,.03,q.darkMetal(),r,.3,0),t.rbox(.12,.2,.87,.03,q.darkMetal(),r,.1,.4),t.rbox(.14,.13,.05,.02,q.metal(),r,0,.85);i.box(.66,.16,.02,q.hazard(),0,.32,.405);for(const r of[-1,1])i.tube([[r*.65,.5,-.16],[r*.76,.45,-.12],[r*.76,.45,.12],[r*.65,.5,.16]],.02,q.iron(),10);const n=i.build(),s=t.build();return s.position.set(0,.6,-.4),n.add(s,Ui(new tn(.3,.025,.02),kt(16758620,2.6),0,.5,.425)),n.userData.lid=s,n}function Xd(){const i=new St,t=q.metal(),e=q.darkMetal();i.cyl(.85,.98,.22,q.concrete(),0,.11,0,{},8),i.cyl(.3,.42,2,e,0,1.2,0,{},12);for(let a=0;a<3;a++){const c=a/3*Math.PI*2+.3;i.limb([Math.cos(c)*.78,.2,Math.sin(c)*.78],[Math.cos(c)*.36,2.3,Math.sin(c)*.36],.09,.055,t,8),i.limb([Math.cos(c)*.36,2.3,Math.sin(c)*.36],[Math.cos(c)*.5,3.35,Math.sin(c)*.5],.055,.03,t,8)}for(const a of[.8,1.35,1.9])i.add(new jt(.4,.05,8,28),t,0,a,0,{rx:Math.PI/2});const n=i.build(),s=kt(8378598,2.8),r=Ui(new Es(.26,0),s,0,2.9,0);return r.scale.y=1.7,n.add(r,Ui(new Ze(.31,.33,.05,24),s,0,1.62,0)),{group:n,coreMat:s}}function er(i,t,e){i.boundsHalfX=t-1.2,i.boundsHalfZ=e-1.2}function Ci(i,t,e,n,s=0,r=0,a=0){const c=new St().add(new on(e,n).rotateX(-Math.PI/2),t,s,r,a).build();c.children.forEach(o=>o.castShadow=!1),i.add(c)}function al(i,t,e,n,s=5,r=16){const a=en(n),c=[];for(let o=0;o<e;o++){const l=a()*2-1,u=s+a()*r,h=Math.floor(a()*4),d=h<2?l*(i+10):(h===2?-1:1)*(i+u),f=h<2?(h===0?-1:1)*(t+u):l*(t+10);c.push({x:d,z:f,scale:.9+a()*.6})}return c}function Oe(i,t,e,n,s,r,a){const c=new da(t,e,n,1.6);return c.position.set(s,r,a),i.add(c),c}function jd(i,t,e,n,s,r,a){const c=Fd(n,fe[n].css);return c.position.set(s,r,a),i.add(c),t.push({id:e,x:s,y:r+.5,z:a,radius:2.3,kind:"instant",pickup:n,mesh:c,getPrompt:(o,l)=>o[e]?null:kc(l.inv,n)?`[E] Ambil ${fe[n].name}`:"[Terkunci — Tas penuh, jatuhkan item dengan G]"}),c}function nr(i,t,e,n,s,r){const a=[];for(const o of n){const l=x_();l.position.set(o.x,o.y,o.z),i.add(l),e.push({id:`log_${o.id}`,x:o.x,y:o.y+.8,z:o.z,radius:2.3,kind:"instant",logId:o.id,mesh:l,getPrompt:u=>u[`log_${o.id}_read`]?"[E] Baca Ulang Arsip UGM":`[E] Ambil Dokumen Arsip #0${o.id}`})}for(const o of s)a.push({flag:o.key,mesh:jd(i,e,o.key,"battery",o.x,o.y,o.z)});const c=__();return c.position.set(r[0],r[1],r[2]),c.name="supply_crate",i.add(c),t.addBox(r[0],r[2],1.35,.85,.8),e.push({id:"supply_crate",x:r[0],y:r[1]+.5,z:r[2],radius:2.5,kind:"hold",holdSeconds:1.1,mesh:c,getPrompt:o=>o.supply_crate?null:"[Tahan E] Bongkar peti darurat"}),a.map(o=>(o.mesh.userData.hideFlag=o.flag,o.mesh))}function y_(i,t,e,n,s){e.clear();const r=i===1?b_(t,e,n):i===2?M_(t,e,n):i===3?S_(t,e,n,s):i===4?T_(t,e,n):E_(t,e);(Qx[i]??[]).forEach(([l,u,h],d)=>{jd(t,r.interactables,`item_s${i}_${d}`,l,u,e.getGroundInfo(u,h).y,h)});const a=r.interactables.filter(l=>l.pickup),c=t.getObjectByName("supply_crate")?.userData.lid,o=r.updateVisuals;return r.updateVisuals=(l,u,h,d)=>{o(l,u,h,d);for(const f of a)f.mesh.visible=!h[f.id],f.mesh.visible&&zd(f.mesh,l);c&&(c.rotation.x+=((h.supply_crate?-1.9:0)-c.rotation.x)*Math.min(1,u*6))},r}function b_(i,t,e){t.defaultSurface="dirt",er(t,52,74),Ci(i,ct({texture:"ashGround",tile:5}),420,420);const n=ct({texture:"paving",tile:3.2});Ci(i,n,9,62,0,.02,18.5),Ci(i,n,40,7,23,.018,12),Ci(i,n,7,50,-22.5,.018,-28),Ci(i,n,38,7,-7,.022,-39.5),i.add(Nd(52,74),Od(52,74)),i.add(Di(al(52,74,46,21),{tint:14727304,foliage:.7,seed:4,shadows:!1}));const s=(R,y)=>Math.abs(R)<5&&y>-13&&y<50||R>2&&Math.abs(y-12)<4||Math.hypot(R,y-22)<11||Math.abs(R)<20&&y<-11&&y>-74||Math.abs(R+22.5)<4;i.add(Pa(2600,51,73,(R,y)=>!s(R,y),15126428));const r=new St;for(const[R,y,M]of[[-6,4,1],[6,4,0],[-6,40,0],[6,40,1],[24,8,0],[38,8,1],[-18.6,-34,1]])ds(r,R,y,M===1,M?0:.05);i.add(r.build()),Oe(i,16756839,14,13,-6,4,4),Oe(i,16756839,14,13,38,4,8);const a=Ld();a.group.position.set(0,0,22),i.add(a.group),t.addBox(0,22,3.6,3.6,4);const c=Dd(7.2,17,(R,y)=>!(Math.abs(R)<5.4&&y>2)&&Math.hypot(R,y)>5.2&&!(R>2&&y>0));c.position.set(0,.025,22),i.add(c),Oe(i,7327974,22,16,0,3.4,22);const o=il();o.position.set(0,0,-24),i.add(o),t.addBox(0,-26.5,32,13,10),t.addFloor({minX:-7,maxX:7,minZ:-13.5,maxZ:-9.5,yStart:2,yEnd:0,rampAxis:"z",surface:"concrete"}),t.addFloor({minX:-19,maxX:19,minZ:-20,maxZ:-13.5,yStart:2,yEnd:2,surface:"concrete"}),t.addBox(0,-24,38,21,2);const l=wx();l.position.set(0,0,-56),i.add(l),t.addBox(0,-72,34,2,8),t.addBox(-13,-56,2.2,26,7),t.addBox(13,-56,2.2,26,7);const u=[[-28,10],[-32,-10],[28,24],[32,-18],[-26,42],[24,46]];i.add(Di(u.map(([R,y])=>({x:R,z:y,scale:1.25})),{tint:15253644,foliage:.85,seed:2}));for(const[R,y]of u)t.addBox(R,y,1.2,1.2,5);Oe(i,16752718,26,18,-6,5,-17.2),Oe(i,16752718,30,20,0,4.6,-67);const h=new St;h.box(.5,4.2,7.2,q.darkMetal());for(let R=-3;R<=3;R++)h.box(.66,4.3,.16,q.metal(),0,0,R*1.1);for(const R of[-1.9,0,1.9])h.box(.7,.2,7.3,q.metal(),0,R,0);h.box(.72,.5,7.1,q.hazard(),0,-1.4,0);const d=h.build();d.position.set(46,2.25,12);const f=new St;for(const R of[7.6,16.4])f.box(1.5,6.4,1.3,q.plaster(),46,3.2,R),f.box(1.8,.6,1.6,q.stone(),46,.3,R),f.hip(2.4,2.2,.3,.2,1.3,q.genteng(),46,6.4,R);f.box(1.2,1.5,7.6,q.plaster(),46,5.35,12),f.box(1.4,.24,7.8,q.batik(),46,6.2,12);for(const R of[-1,1])for(let y=0;y<9;y++){const M=12+R*(7.8+y*1.05);f.box(.6,2.8,1.02,q.plaster(),46.2,1.4,M),f.box(.8,.16,1.06,q.stone(),46.2,2.85,M)}i.add(f.build());const p=fn("LEMBAH UGM","Jalur timur, zona hutan biologi",5.2,1.1);p.position.set(45.32,5.35,12),p.rotation.y=-Math.PI/2,i.add(d,p);const v=[],g=new St;g.add(new jt(.42,.06,10,32),q.metal()),g.add(new jt(.42,.045,10,32),q.darkMetal(),0,0,0,{ry:Math.PI/2});for(const R of[-.42,.42])g.cyl(.13,.13,.12,q.metal(),0,R,0);const m=g.build();m.add(new Pt(new Ts(.2,1),kt(8381680,3))),m.position.set(0,1.3,-11.5),i.add(m),v.push({id:"core_pickup",x:0,y:1.3,z:-11.5,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:m,getPrompt:R=>R.coreTaken?null:"[E] Ambil Rangka Inti Portal yang Terpental"});const x=Ii(8373478);x.group.position.set(0,0,26.2),i.add(x.group),v.push({id:"portal_mount",x:0,y:1.1,z:26.2,radius:2.8,kind:"hold",holdSeconds:2.5,fastRole:"engineer",isObjectiveTarget:!0,mesh:x.group,getPrompt:R=>R.coreTaken?R.coreInstalled?null:"[Tahan E] Pasang Rangka Inti Portal":"[Terkunci] Cari Rangka Inti di Tangga GSP Dulu"});const b=[["cap_1","Kapasitor Serambi GSP",-11,2,-16],["cap_2","Kapasitor Pilar Balairung",-9.5,0,-56],["cap_3","Kapasitor Pos Jaga Timur",34,0,14]],_=[];for(const[R,y,M,L,k]of b){const D=bs(16732216);D.group.position.set(M,L,k),i.add(D.group),_.push({key:R,mat:D.bulbMat}),v.push({id:R,x:M,y:L+1,z:k,radius:2.6,kind:"hold",holdSeconds:2.8,fastRole:"engineer",isObjectiveTarget:!0,mesh:D.group,getPrompt:B=>B.coreInstalled?B[R]?null:`[Tahan E] Nyalakan ${y}`:null})}const T=Ii(16757575);T.group.position.set(0,0,-64);const S=Ii(16757575);S.group.position.set(4.2,0,24),i.add(T.group,S.group),v.push({id:"sync_a",x:0,y:1,z:-64,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:T.group,getPrompt:R=>!(R.cap_1&&R.cap_2&&R.cap_3)||R.radarSynced?null:"[E] Kunci Sinyal Frekuensi Balairung (1/2)"},{id:"sync_b",x:4.2,y:1,z:24,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:S.group,getPrompt:R=>!(R.cap_1&&R.cap_2&&R.cap_3)||R.radarSynced?null:"[E] Kunci Sinyal Frekuensi Kawah GSP (2/2)"}),v.push({id:"exit_stage_1",x:44.5,y:1.5,z:12,radius:3.4,kind:"instant",isObjectiveTarget:!0,mesh:d,getPrompt:R=>R.radarSynced?"[E] Masuk ke Hutan Lembah UGM (Stage 2) >>":"[Gerbang Terkunci — Sinkronkan Radar Portal]"});const E=nr(i,t,v,[{id:1,x:5.5,y:0,z:-8.5},{id:2,x:9.5,y:0,z:-50}],[{key:"bat_s1_1",x:12,y:2,z:-16},{key:"bat_s1_2",x:-20,y:0,z:26}],[-4.5,0,25]),A=[Be("echo_1","echo",[[-6,-44],[-6,-62],[6,-62],[6,-44]]),Be("echo_2","echo",[[16,4],[28,12],[18,22]]),Be("echo_3","echo",[[-18,-4],[-8,-10],[-18,-18]])];return{stageIndex:1,ambientBright:()=>!1,spawnPoints:[[-2,0,32],[2,0,32],[-4,0,34],[4,0,34],[0,0,35]],interactables:v,initialMonsters:A,updateVisuals(R,y,M){m.visible=!M.coreTaken,m.rotation.y=R*2.2,a.update(R,M.coreInstalled?1:0,M.radarSynced?35:0);for(const L of _)L.mat.color.setHex(M[L.key]?10215562:16732216);d.position.y+=((M.radarSynced?6.9:2.25)-d.position.y)*Math.min(1,y*1.6);for(const L of E)L.visible=!M[L.userData.hideFlag]},updateHostLogic(R,y,M){typeof M.syncTimerA=="number"&&M.syncTimerA>0&&(M.syncTimerA=Math.max(0,M.syncTimerA-R)),typeof M.syncTimerB=="number"&&M.syncTimerB>0&&(M.syncTimerB=Math.max(0,M.syncTimerB-R));let L="Ambil Rangka Inti Portal di tangga depan Gedung GSP",k="Hati-hati dengan siluet Time-Echoes biru: jangan sentuh atau sorot terlalu lama!",D="";if(M.coreTaken&&!M.coreInstalled)L="Pasang Rangka Inti kembali ke mesin Portal di tengah Kawah GSP";else if(M.coreInstalled&&!(M.cap_1&&M.cap_2&&M.cap_3))L=`Nyalakan 3 Kapasitor Darurat Kampus (${(M.cap_1?1:0)+(M.cap_2?1:0)+(M.cap_3?1:0)}/3)`,k="Lokasi: Serambi Atas GSP, Lorong Pilar Balairung, dan Pos Jaga Timur.";else if(M.coreInstalled&&!M.radarSynced){L=`Sinkronkan Konsol Balairung & Konsol Kawah dalam selisih < ${e>=2?9:18} detik!`;const F=Number(M.syncTimerA||0),j=Number(M.syncTimerB||0);(F>0||j>0)&&(D=`Sinyal terkunci ${Math.max(F,j).toFixed(1)} dtk lagi. Tekan konsol kedua!`)}else M.radarSynced&&(L="Gerbang Timur Terbuka! Berkumpul & masuk ke Hutan Lembah UGM >>",k="Radar mendeteksi 3 komponen: Lembah Biologi, Basement MIPA, dan Tugu Jogja.");return{objective:L,subObjective:k,alertBanner:D,stormTimer:0,portalCharge:0}},onInteract(R,y,M,L,k,D){if(R.startsWith("log_")){const B=Number(R.replace("log_",""));L[`${R}_read`]=!0,D.collectLog(B);return}if(R==="core_pickup"&&!L.coreTaken)L.coreTaken=!0,L.carrier=y.id,D.emitFx("puzzle_ok",[0,1.3,-11.5]),D.broadcastRadio(y.name,"Rangka Inti ditemukan! Ayo kembali ke kawah GSP.");else if(R==="portal_mount"&&L.coreTaken&&!L.coreInstalled)L.coreInstalled=!0,D.emitFx("puzzle_ok",[0,1.5,22]),D.broadcastRadio("SISTEM","Inti terpasang. Daya kritis: aktifkan 3 Kapasitor Darurat!",!0);else if((R==="cap_1"||R==="cap_2"||R==="cap_3")&&L.coreInstalled&&!L[R]){L[R]=!0,D.emitFx("weld",[y.x,y.y+1,y.z]);const B=(L.cap_1?1:0)+(L.cap_2?1:0)+(L.cap_3?1:0);D.broadcastRadio(y.name,`Kapasitor menyala (${B}/3)!`)}else if(R==="sync_a"&&L.cap_1&&L.cap_2&&L.cap_3&&!L.radarSynced){const B=e>=2?9:18;L.syncTimerA=B,Number(L.syncTimerB||0)>0?(L.radarSynced=!0,D.emitFx("puzzle_ok",[0,2,0]),D.broadcastRadio("SISTEM","Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.",!0)):D.broadcastRadio(y.name,`Konsol Balairung dikunci! Cepat tekan Konsol Kawah dalam ${B} detik!`)}else if(R==="sync_b"&&L.cap_1&&L.cap_2&&L.cap_3&&!L.radarSynced){const B=e>=2?9:18;L.syncTimerB=B,Number(L.syncTimerA||0)>0?(L.radarSynced=!0,D.emitFx("puzzle_ok",[0,2,22]),D.broadcastRadio("SISTEM","Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.",!0)):D.broadcastRadio(y.name,`Konsol Kawah dikunci! Cepat tekan Konsol Balairung dalam ${B} detik!`)}else R==="exit_stage_1"&&L.radarSynced&&D.advanceToStage(2)}}}function M_(i,t,e){t.defaultSurface="dirt",er(t,54,54);const n=ct({texture:"forestFloor",tile:4}),s=ct({texture:"bark",tile:5,color:11049608}),r=new St,a=en(77);for(const U of[-1,1]){r.box(150,1,260,n,U*84.2,-.5,0);for(let J=-70;J<70;J+=2.6){const nt=a();r.add(Mn(new pn(1.9+nt*.9,1),.1,J),s,U*(10.7+nt*.5),-3.1-nt*.8,J,{ry:nt*6,s:[.75,1.15,1]}),a()>.5&&r.add(Mn(new pn(.5+a()*.8,1),.14,J),s,U*(6.5+a()*2.5),-6,J+a()*2)}}i.add(r.build());const c=new Pt(new on(22,160),ct({color:1455162,roughness:.08,metalness:.35,emissive:870986,emissiveIntensity:.5,weather:0}));c.rotation.x=-Math.PI/2,c.position.y=-6,i.add(c);for(const U of[-22,6,30])Oe(i,5227188,26,18,0,-3.6,U);t.addBox(0,-28,17.5,51,8,-4,{blocksSight:!1}),t.addBox(0,28,17.5,51,8,-4,{blocksSight:!1}),i.add(Rx(9.4,3.8)),t.addFloor({minX:-9.8,maxX:9.8,minZ:-2.1,maxZ:2.1,yStart:0,yEnd:0,surface:"metal"});const o=new St;for(const U of[-5.4,-2.7])o.cyl(.07,.08,2.5,q.wood(),-10.6,1.25,U,{},8);i.add(o.build());const l=fn("JEMBATAN LEMBAH","Jangan berlari. Zona akustik.",3.2,.85,{bg:"#28402f"},.5);l.position.set(-10.68,2,-4.05),l.rotation.y=-Math.PI/2,i.add(l);const u=[[-38,-22],[-26,-30],[-18,-15],[-34,14],[-20,26],[-42,32],[16,24],[26,36],[42,22],[18,-32],[44,-28]];i.add(Di(u.map(([U,J])=>({x:U,z:J,scale:1.45})),{tint:10469530,foliage:1.1,seed:6}));for(const[U,J]of u)t.addBox(U,J,1.3,1.3,5);i.add(Di(al(54,54,80,9,2,22).filter(U=>Math.abs(U.x)>14),{tint:8363914,foliage:.9,seed:8,shadows:!1}));const h=(U,J)=>Math.hypot(U-30,J+6)<10;i.add(Pa(3e3,53,53,(U,J)=>Math.abs(U)>11.5&&!h(U,J)&&!(Math.abs(J)<1.8&&U<0),10273930,.7));const d=kt(6740420,1.7),f=ct({color:12108976,weather:0}),p=new St;for(const[U,J]of u)for(let nt=0;nt<7;nt++){const st=a()*Math.PI*2,Rt=.8+a()*1.1,At=.1+a()*.26,N=U+Math.cos(st)*Rt,W=J+Math.sin(st)*Rt;p.cyl(.018,.028,At,f,N,At/2,W,{},6),p.add(new Ae(.05+At*.3,12,6,0,Math.PI*2,0,Math.PI/2),d,N,At-.01,W,{s:[1,.7,1]})}i.add(p.build());const v=kx();v.position.set(30,0,-6),i.add(v),Oe(i,11071672,34,17,30,4.6,-6);for(let U=0;U<6;U++){const J=(U+.5)/6*Math.PI*2;t.addBox(30+Math.cos(J)*6.9,-6+Math.sin(J)*6.9,1.9,1.9,.6)}const g=new ne,m=document.createElement("canvas");m.width=m.height=128;const x=m.getContext("2d"),b=x.createRadialGradient(64,64,4,64,64,62);b.addColorStop(0,"rgba(255,255,255,0.55)"),b.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=b,x.fillRect(0,0,128,128);const _=new la({map:new di(m),color:9420618,transparent:!0,opacity:.34,depthWrite:!1});for(let U=0;U<30;U++){const J=a()*Math.PI*2,nt=Math.sqrt(a())*7.6,st=new xc(_);st.position.set(Math.cos(J)*nt,.6+a()*2.2,Math.sin(J)*nt),st.scale.setScalar(3.2+a()*2.6),st.userData.phase=a()*6.28,st.userData.y=st.position.y,g.add(st)}g.position.set(30,0,-6),i.add(g);const T=fn("FORMULA CRYO-COOLANT","1 Sian   →   2 Sulfur   →   3 Ungu",4.4,1.5,{bg:"#23342e",fg:"#eef2e4",accent:"#f0c879"},.55);T.position.set(24,1.95,14),T.rotation.y=Math.PI;const S=new St;for(const U of[22.1,25.9])S.box(.09,2.9,.09,q.wood(),U,1.42,14.1),S.limb([U,1.9,14.12],[U,0,15],.035,.035,q.wood(),6);i.add(T,S.build());const E=T.clone();E.rotation.y=0,E.position.z=14.12,i.add(E);const A=[],R=bs(16757575);R.group.position.set(28,0,-20),i.add(R.group),A.push({id:"vent_fan",x:28,y:1,z:-20,radius:2.7,kind:"hold",holdSeconds:3,fastRole:"engineer",isObjectiveTarget:!0,mesh:R.group,getPrompt:U=>U.ventOn?null:"[Tahan E] Nyalakan Kipas Ekstraktor Spora rumah kaca (berisik!)"});const y=Ii(2278750);y.group.position.set(30,0,-6),i.add(y.group),A.push({id:"bio_synth",x:30,y:1.1,z:-6,radius:2.7,kind:"modal",modalType:"reagent",isObjectiveTarget:!0,mesh:y.group,getPrompt:U=>U.coolantReady?null:"[E] Meja Sintesis Isotop Cryo Bio-Coolant"});const M=new St,L=q.darkConcrete();for(const U of[-1,1])M.box(5,4.6,1.2,L,48.4,2.3,U*2.7);M.box(5.4,1.2,6.9,L,48.4,5,0),M.box(.4,.3,7.1,q.batik(),45.75,5.5,0);for(const U of[-1,1])M.box(6,2.2,5,L,48.8,1.1,U*5.7,{rx:U*.12});i.add(M.build());const k=new St;k.box(.5,4.2,4.2,q.metal(),0,.2,0),k.box(.6,.5,4.2,q.hazard(),0,-1.2,0),k.add(new jt(.42,.05,8,28),q.iron(),-.36,0,0,{ry:Math.PI/2});for(let U=0;U<3;U++)k.box(.06,.82,.06,q.iron(),-.36,0,0,{rx:U*Math.PI/3});const D=k.build();D.position.set(47,1.8,0),i.add(D);const B=fn("TEROWONGAN SEKIP","Menuju basement Teknik & FMIPA",4.6,.9);B.position.set(45.62,4.85,0),B.rotation.y=-Math.PI/2,i.add(B),Oe(i,16756839,16,12,44.4,4.2,0),A.push({id:"exit_stage_2",x:45,y:1.5,z:0,radius:3.2,kind:"instant",isObjectiveTarget:!0,mesh:D,getPrompt:U=>U.coolantReady?"[E] Turun ke Labirin Basement Teknik/MIPA (Stage 3) >>":"[Terkunci — Ambil Cryo Bio-Coolant Dulu]"});const F=nr(i,t,A,[{id:3,x:-14,y:0,z:4.5},{id:4,x:24,y:0,z:12.5}],[{key:"bat_s2_1",x:-24,y:0,z:-12},{key:"bat_s2_2",x:36,y:0,z:16}],[-42,0,4]),j=[Be("siren_1","siren",[[18,-14],[16,12],[34,16],[38,-16]])];return e>=4&&j.push(Be("siren_2","siren",[[-24,-22],[-18,18],[-34,16]])),{stageIndex:2,ambientBright:()=>!1,spawnPoints:[[-45,0,-2],[-45,0,2],[-47,0,0],[-43,0,-3],[-43,0,3]],interactables:A,initialMonsters:j,updateVisuals(U,J,nt){for(const Rt of g.children)Rt.position.y=Rt.userData.y+Math.sin(U*.5+Rt.userData.phase)*.35;const st=!!nt.ventOn||Number(nt.sporeNeutralTimer||0)>0;g.visible=!st,R.bulbMat.color.setHex(nt.ventOn?10215562:16757575);for(const Rt of F)Rt.visible=!nt[Rt.userData.hideFlag]},updateHostLogic(U,J,nt,st,Rt,At){if(Number(nt.sporeNeutralTimer||0)>0&&(nt.sporeNeutralTimer=Math.max(0,Number(nt.sporeNeutralTimer)-U)),!nt.ventOn&&Number(nt.sporeNeutralTimer||0)<=0&&(nt.sporeTick=Number(nt.sporeTick||0)+U,Number(nt.sporeTick)>=1)){nt.sporeTick=0;for(const tt of st)!tt.downed&&tt.role!=="biochemist"&&Math.hypot(tt.x-30,tt.z- -6)<8.3&&At.damagePlayer(tt.id,6,0,5)}let N="Seberangi Jembatan Lembah dengan mengendap (Ctrl/C) menuju Rumah Kaca Biologi",W="Siren Lembah buta terhadap senter, tetapi langsung mengejar suara lari & mesin!",Y="";return!nt.ventOn&&!nt.coolantReady?(N="Nyalakan Kipas Ekstraktor di luar Rumah Kaca, lalu racik Cryo Bio-Coolant",W="Petunjuk urutan warna reagen tertulis di papan tulis Kubah Selatan."):nt.coolantReady?(N="Cryo Bio-Coolant didapat! Masuk ke Pintu Terowongan Timur menuju MIPA >>",Y="Komponen 1 dari 3 aman: Bio-Coolant"):N="Kipas menyala! Racik Cryo Bio-Coolant di konsol tengah Rumah Kaca",{objective:N,subObjective:W,alertBanner:Y,stormTimer:0,portalCharge:0}},onInteract(U,J,nt,st,Rt,At){if(U.startsWith("log_")){st[`${U}_read`]=!0,At.collectLog(Number(U.replace("log_","")));return}if(U==="vent_fan"&&!st.ventOn){st.ventOn=!0,At.emitFx("weld",[28,1.2,-20]),At.broadcastRadio("SISTEM","Kipas Ekstraktor aktif! Spora Rumah Kaca bersih—AWAS suara kipas memancing Siren!",!0);for(const N of Rt)N.type==="siren"&&(N.investigateTarget=[28,-20],N.investigateTimer=8)}else U==="bio_synth"&&!st.coolantReady?nt==="CYAN-SULFUR-VIOLET"?(st.coolantReady=!0,st.carrier=J.id,At.emitFx("puzzle_ok",[30,1.4,-6]),At.broadcastRadio(J.name,"Sintesis Cryo Bio-Coolant berhasil! Ayo turun ke terowongan MIPA!")):(At.damagePlayer(J.id,10,5,10),At.broadcastRadio("SISTEM","Reaksi isotop gagal! Cek urutan warna di papan tulis Kubah Selatan.",!0)):U==="exit_stage_2"&&st.coolantReady&&At.advanceToStage(3)}}}function S_(i,t,e,n){const s=n.hemi,r=s.intensity;t.defaultSurface="concrete",er(t,42,42);const a=new St,c=ct({texture:"plaster",tile:5,color:14081231}),o=ct({texture:"labTile",tile:1.6,color:10467496}),l=q.darkConcrete(),u=q.iron(),h=q.metal();a.box(84,.2,84,ct({texture:"labTile",tile:3.2,color:14210760}),0,-.1,0),a.box(84,.2,84,l,0,4.2,0);for(const N of[-1,1])a.box(84,4.2,1.5,c,0,2.05,N*42),a.box(1.5,4.2,84,c,N*42,2.05,0),a.box(82,1.2,.1,o,0,.6,N*41.2),a.box(.1,1.2,82,o,N*41.2,.6,0);for(let N=-36;N<=36;N+=8)a.box(83,.42,.4,l,0,3.95,N),a.box(.3,.3,83,l,N,4,0);for(const[N,W]of[[-11.4,.2],[-11.95,.1],[11.5,.24],[12.1,.09]]){a.cyl(W,W,82,h,N,3.42,0,{rx:Math.PI/2},14);for(let Y=-38;Y<=38;Y+=6)a.cyl(W+.05,W+.05,.14,u,N,3.42,Y,{rx:Math.PI/2},14)}a.box(1.1,.55,40,h,-4.8,3.5,21),a.box(40,.55,1.1,h,22,3.5,-11);const d=[[-9,0,1.4,16],[9,0,1.4,16],[0,-8,18,1.4],[-25,-8,18,1.4],[-18,14,1.4,22],[25,8,18,1.4],[18,-14,1.4,22]];for(const[N,W,Y,tt]of d)a.box(Y,4.1,tt,c,N,2.05,W),a.box(Y+.08,1.2,tt+.08,o,N,.6,W),a.box(Y+.16,.08,tt+.16,q.darkWood(),N,1.24,W),t.addBox(N,W,Y,tt,4.1);const f=(N,W)=>{const Y=new St;Y.box(N,3.9,.5,q.metal());for(const yt of[-1,1]){Y.box(N,.5,.6,q.hazard(),0,yt*1.65,0);for(let ht=-2;ht<=2;ht++)Y.rbox(.22,2.7,.18,.04,q.darkMetal(),ht*N/5.4,0,yt*.3)}const tt=Y.build();for(const yt of[0,Math.PI]){const ht=fn(`SEKAT ${W}`,"",1.7,.6,{bg:"#d99a3a",fg:"#241a10",accent:"#241a10"},.35);ht.position.set(0,.7,yt===0?.42:-.42),ht.rotation.y=yt,tt.add(ht)}return tt},p=f(7.2,"A");p.position.set(-12.6,1.95,-8),t.addBox(-12.6,-8,7.2,.9,4,0,{id:"doorA",enabled:!0});const v=f(7.2,"B");v.position.set(12.6,1.95,8),t.addBox(12.6,8,7.2,.9,4,0,{id:"doorB",enabled:!0});const g=f(8.5,"C");g.position.set(0,1.95,-26),t.addBox(0,-26,8.5,.9,4,0,{id:"doorC",enabled:!0}),i.add(p,v,g);const m=[],x=en(31),b=q.wood();for(let N=0;N<4;N++){const W=new St;W.rbox(2.2,.08,1.1,.03,b);for(const tt of[-1,1])for(const yt of[-1,1])W.box(.05,.75,.05,u,tt*1,-.41,yt*.48);W.rbox(.5,.36,.06,.02,q.darkMetal(),.3,.26,-.2,{rx:-.1});const Y=W.build();Y.position.set(25+N%2*5,1.4+N*.35,-18-N*3),Y.rotation.set(.45,N*.5,.32),Y.userData.y=Y.position.y,m.push(Y),i.add(Y)}const _=ct({texture:"metal",tile:1.8,color:8362648,metalness:.4}),T=(N,W,Y,tt)=>{for(let yt=0;yt<Y;yt++){const ht=(yt-(Y-1)/2)*.62,Ft=N+Math.cos(tt)*ht,$t=W-Math.sin(tt)*ht;a.rbox(.58,2.1,.5,.03,_,Ft,1.05,$t,{ry:tt});for(let Gt=0;Gt<4;Gt++)a.box(.34,.025,.52,u,Ft,1.62+Gt*.08,$t,{ry:tt})}};T(-40.8,26,9,Math.PI/2),T(-24,40.8,11,0),T(24,40.8,11,0),T(40.8,24,9,Math.PI/2);const S=kt(16752714,2);for(let N=0;N<6;N++){a.rbox(1,2.5,2,.05,q.darkMetal(),-40.5,1.25,-14-N*2.4);for(let W=0;W<5;W++)a.box(.02,.05,.9,W%2?S:u,-39.98,.6+W*.36,-14-N*2.4);a.cyl(.52,.52,1.9,q.metal(),40.2,1.05,-13-N*2.6,{},20),a.sphere(.52,q.metal(),40.2,2,-13-N*2.6,{s:[1,.5,1]}),a.tube([[40.2,2.2,-13-N*2.6],[40.2,3,-13-N*2.6],[41,3.3,-13-N*2.6]],.05,u,10)}for(let N=0;N<60;N++){const W=(x()-.5)*80,Y=(x()-.5)*80;a.add(Mn(new pn(.05+x()*.13,0),.2,N),l,W,.03,Y,{ry:x()*6}),N%3===0&&a.box(.3,.004,.21,ct({color:14273972,weather:.4}),W+1,.008,Y,{ry:x()*6})}const E=kt(3356730,2.2),A=kt(16753479,3),R=[];for(const[N,W]of[[0,2],[0,22],[-26,4],[26,2],[-26,-22],[26,-22],[0,-18],[0,-34]])a.box(2.6,.08,.5,u,N,3.7,W),a.box(2.4,.05,.08,E,N,3.64,W-.12),a.box(2.4,.05,.08,E,N,3.64,W+.12);for(const[N,W]of[[0,4],[-26,-2],[26,-6]])R.push(Oe(i,14217471,0,34,N,3.4,W));for(const[N,W,Y,tt]of[[-8.2,5,-7.2,5],[8.2,-3,7.2,-3],[0,41.1,0,39.5],[-41.1,-20,-39,-20],[-41.1,14,-39,14],[41.1,-20,39,-20],[41.1,14,39,14],[0,-8.85,0,-10]])a.sphere(.13,A,N,2.9,W),a.add(new jt(.19,.03,6,20),u,N,2.9,W,{ry:Math.abs(N)>5?Math.PI/2:0}),Oe(i,16751176,15,17,Y,2.8,tt);i.add(a.build());const y=fn("RUANG KONTROL CCTV","Kendali pintu sekat A, B, C",4.8,1.05);y.position.set(0,2.75,-7.2),i.add(y);const M=[],L=Ii(10215562);L.group.position.set(0,0,-5.5),i.add(L.group),M.push({id:"cctv_terminal",x:0,y:1.1,z:-5.5,radius:2.8,kind:"modal",modalType:"cctv",isObjectiveTarget:!0,mesh:L.group,getPrompt:()=>"[E] Buka Monitor Radar CCTV & Saklar Sekat Pintu A/B/C"});const k=new St;k.rbox(.46,.3,.025,.02,ct({color:15854296,roughness:.4,weather:0})),k.box(.46,.07,.03,ct({color:3108751,weather:0}),0,.1,0);const D=k.build();D.add(new Pt(new tn(.09,.07,.035),kt(16761446,2.6))),D.position.set(-30,1.1,-24),i.add(D),M.push({id:"dean_keycard",x:-30,y:1.1,z:-24,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:D,getPrompt:N=>N.hasKeycard?null:"[E] Ambil Kartu Akses Kepala Lab Kuantum (Sayap Teknik)"});const B=bs(10215562);B.group.position.set(-28,0,18),i.add(B.group),M.push({id:"wall_charger",x:-28,y:1.1,z:18,radius:2.6,kind:"hold",holdSeconds:3.2,mesh:B.group,getPrompt:()=>"[Tahan E] Isi Daya Baterai Kostum (+50% — Berdengung)"});const F=new St,j=ct({color:13138762,roughness:.28,metalness:.9,weather:0});F.add(new jt(.55,.1,10,40),q.metal());for(let N=0;N<24;N++){const W=N/24*Math.PI*2;F.add(new jt(.13,.022,6,14),j,Math.cos(W)*.55,Math.sin(W)*.55,0,{rx:Math.PI/2,ry:W,rz:0})}const U=F.build();U.add(new Pt(new jt(.38,.018,8,40),kt(13214463,3))),U.position.set(30,1.4,-24),i.add(U),M.push({id:"superconductor_coil",x:30,y:1.3,z:-24,radius:2.8,kind:"hold",holdSeconds:2.8,fastRole:"archivist",isObjectiveTarget:!0,mesh:U,getPrompt:N=>N.coilTaken?null:N.hasKeycard?"[Tahan E] Cabut Kumparan Superkonduktor (2/3)":"[Terkunci] Butuh Kartu Akses dari Sayap Teknik Barat"});const J=new St;J.box(3.6,3.5,.3,q.metal()),J.box(4.4,.35,.8,q.hazard(),0,1.85,0);for(const N of[-1,1])J.box(.35,3.8,.8,q.hazard(),N*2,0,0),J.rbox(1,.09,.09,.03,q.iron(),N*.8,-.1,.24),J.box(1.1,.8,.06,q.glass(),N*.85,.85,.16);J.box(.05,3.5,.34,q.iron());const nt=J.build(),st=fn("KELUAR","Bunderan UGM",1.9,.6,{bg:"#1f6a4a",fg:"#f4f6ea",accent:"#bfe6a8"},1.1);st.position.set(0,1.62,.46),nt.add(st),nt.position.set(0,1.9,-40.5),i.add(nt),M.push({id:"exit_stage_3",x:0,y:1.5,z:-39,radius:3.2,kind:"instant",isObjectiveTarget:!0,mesh:nt,getPrompt:N=>N.coilTaken?"[E] Naik Tangga Darurat ke Bunderan UGM (Stage 4) >>":"[Terkunci — Ambil Kumparan Superkonduktor Dulu]"});const Rt=nr(i,t,M,[{id:5,x:-6,y:0,z:18},{id:6,x:4.5,y:0,z:-4.5},{id:7,x:26,y:0,z:-26}],[{key:"bat_s3_1",x:6,y:0,z:22},{key:"bat_s3_2",x:28,y:0,z:18}],[0,0,26]),At=[Be("stalker_1","stalker",[[-24,-18]])];return e>=3&&At.push(Be("stalker_2","stalker",[[26,-10]])),e>=5&&At.push(Be("stalker_3","stalker",[[0,-18]])),At.push(Be("echo_mipa","echo",[[-14,4],[-14,24]])),{stageIndex:3,ambientBright:N=>N%14>12.2,spawnPoints:[[-2,0,32],[2,0,32],[-4,0,34],[4,0,34],[0,0,30]],interactables:M,initialMonsters:At,updateVisuals(N,W,Y){const yt=N%14>12.2?N%14<12.6?Math.sin(N*70)>0?1:.15:1:0;s.intensity=r+yt*.9,E.color.setHex(yt>.5?14479359:3356730);for(const O of R)O.intensity=yt*60;m.forEach((O,Xe)=>O.position.y=O.userData.y+Math.sin(N*.6+Xe*1.7)*.12);const ht=!!Y.doorA_open,Ft=!!Y.doorB_open,$t=!!Y.doorC_open,Gt=Math.min(1,W*3.5);p.position.y+=((ht?5.75:1.95)-p.position.y)*Gt,v.position.y+=((Ft?5.75:1.95)-v.position.y)*Gt,g.position.y+=(($t?5.75:1.95)-g.position.y)*Gt,t.setColliderEnabled("doorA",!ht),t.setColliderEnabled("doorB",!Ft),t.setColliderEnabled("doorC",!$t),D.visible=!Y.hasKeycard,D.rotation.y=N*2.5,U.visible=!Y.coilTaken,U.rotation.y=N*3;for(const O of Rt)O.visible=!Y[O.userData.hideFlag]},updateHostLogic(N,W,Y){t.setColliderEnabled("doorA",!Y.doorA_open),t.setColliderEnabled("doorB",!Y.doorB_open),t.setColliderEnabled("doorC",!Y.doorC_open);let tt="Gunakan Terminal Ruang CCTV (tengah) untuk membuka Sekat A menuju Sayap Teknik",yt="PENTING: Sorot & tatap Chrono-Stalker agar membeku menjadi batu!",ht="";return Y.doorA_open&&!Y.hasKeycard?tt="Ambil Kartu Akses Kepala Lab di ujung Sayap Teknik Barat":Y.hasKeycard&&!Y.coilTaken?tt="Buka Sekat B dari Ruang CCTV, lalu ambil Kumparan Superkonduktor di Lab Fisika Timur!":Y.coilTaken&&(tt="Buka Sekat C (Utara) dan mundur bersama menyorot Stalker menuju Tangga Keluar >>",ht="Semua sekat terbuka. Jangan lepas pandangan dari Stalker!"),{objective:tt,subObjective:yt,alertBanner:ht,stormTimer:0,portalCharge:0}},onInteract(N,W,Y,tt,yt,ht){if(N.startsWith("log_")){tt[`${N}_read`]=!0,ht.collectLog(Number(N.replace("log_","")));return}if(N==="wall_charger"){ht.giveBattery(W.id,50),ht.emitFx("weld",[-28,1.2,18]);return}if(N==="cctv_terminal"&&typeof Y=="string"){if(Y==="TOGGLE_A"||Y==="TOGGLE_B"||Y==="TOGGLE_C"){const Ft=Y==="TOGGLE_A"?"doorA_open":Y==="TOGGLE_B"?"doorB_open":"doorC_open";tt[Ft]=!tt[Ft];const $t=Y.replace("TOGGLE_","SEKAT ");ht.broadcastRadio(W.name,`${$t} ${tt[Ft]?"DIBUKA":"DIKUNCI"} dari Ruang CCTV!`)}}else N==="dean_keycard"&&!tt.hasKeycard?(tt.hasKeycard=!0,tt.carrier=W.id,ht.emitFx("puzzle_ok",[-30,1.2,-24]),ht.broadcastRadio(W.name,"Kartu Akses Kepala Lab didapat! Buka Sekat B ke Lab Kuantum Timur!")):N==="superconductor_coil"&&tt.hasKeycard&&!tt.coilTaken?(tt.coilTaken=!0,tt.carrier=W.id,tt.doorA_open=!0,tt.doorB_open=!0,tt.doorC_open=!0,ht.emitFx("puzzle_ok",[30,1.4,-24]),ht.broadcastRadio("SISTEM","Kumparan Superkonduktor dicabut! Pintu Darurat Sekat C Utara terbuka!",!0)):N==="exit_stage_3"&&tt.coilTaken&&ht.advanceToStage(4)}}}function T_(i,t,e){t.defaultSurface="concrete",er(t,26,86);const n=new St,s=ct({texture:"asphalt",tile:5}),r=ct({texture:"paving",tile:2.6}),a=q.stone(),c=ct({texture:"plaster",tile:2,color:15787728}),o=q.darkConcrete(),l=en(404);for(const[k,D]of[[14,110],[-150,2]]){const B=D-k,F=(k+D)/2;n.box(30,3,B,s,0,-1.5,F);for(const j of[-1,1])n.box(60,3,B,r,j*45,-1.4,F),n.box(.3,.16,B,a,j*15,.06,F);for(let j=k+3;j<D-3;j+=5.5)if(!(l()>.88)){n.box(.2,.012,2.8,c,0,.005,j);for(const U of[-1,1])n.box(.14,.012,2.8,c,U*7.2,.005,j)}}for(let k=-12;k<=12;k+=1.4)n.box(.7,.012,3.2,c,k,.006,-47);for(let k=0;k<70;k++){const D=k%2===0,B=(l()-.5)*56,F=D?2.2+l()*.5:13.8-l()*.5;Math.abs(B)<3.6||(n.add(Mn(new pn(.5+l()*.9,1),.14,k),o,B,-.75-l()*1.6,F),k%4===0&&n.limb([B,-.4,F],[B+l()-.5,-.1+l()*.4,F+(D?1.2:-1.2)],.02,.02,q.iron(),5))}i.add(n.build());const u=new Pt(new on(120,12.6),ct({color:1709104,roughness:.06,metalness:.4,emissive:5909114,emissiveIntensity:.8,weather:0}));u.rotation.x=-Math.PI/2,u.position.set(0,-2.9,8),i.add(u);for(const k of[-14,0,14])Oe(i,11826943,26,15,k,-1.2,8);i.add(Ur(-26.2,15,86,1,5),Ur(-26.2,-100,1,1,9)),i.add(Ur(26.2,15,86,-1,14),Ur(26.2,-100,1,-1,23)),i.add(Px(-18.5,[80,60,40,18,-6,-26,-46]));const h=new St,d=[];for(let k=72;k>-84;k-=13)k>0&&k<16||d.push([-15.8,k,l()>.35],[15.8,k-6,l()>.35]);for(const[k,D,B]of d)ds(h,k,D,B,l()>.85?.08:0);i.add(h.build()),d.filter(k=>k[2]).filter((k,D)=>D%2===0).slice(0,7).forEach(([k,D])=>Oe(i,16756839,22,16,k-Math.sign(k)*.6,3.9,D)),i.add(Di([[-20.5,66],[20.5,48],[-20.5,28],[20.5,-8],[-20.5,-18],[20.5,-38],[-20.5,-70],[20.5,-72]].map(([k,D])=>({x:k,z:D,scale:.9})),{tint:12098224,foliage:.75,seed:12})),t.addBox(-15,8,22,12,8,-3,{blocksSight:!1}),t.addBox(15,8,22,12,8,-3,{blocksSight:!1}),t.addBox(0,8,8,12,8,-3,{id:"chasm_blocker",enabled:!0,blocksSight:!1});const f=new ne,p=new St;p.box(7.2,.3,12.6,q.concrete());for(const k of[-1,1])p.box(.4,.9,12.6,q.stone(),k*3.5,.6,0),p.box(.6,.12,12.6,q.stone(),k*3.5,1.1,0);f.add(p.build());const v=kt(9428208,2.4);for(const k of[-1,1]){const D=new Pt(new tn(.06,.06,12.6),v);D.position.set(k*3.24,.22,0),f.add(D)}f.position.set(0,-.14,8),i.add(f);const g=new St;for(let k=0;k<15;k++){if(k===10)continue;const D=(k+.5)/15*Math.PI;g.rbox(1.34,1.5,1.6,.06,q.stone(),Math.cos(D)*6.5,.2+Math.sin(D)*6.5,72,{rz:D+(k===9?.09:0)})}for(const k of[-1,1])g.box(2.4,.7,2.4,q.stone(),k*6.5,.35,72);g.rbox(1.3,1.4,1.5,.06,q.stone(),-3.9,.55,69.6,{rz:.4,ry:.7});for(const k of[-2.4,2.4])g.limb([k,4.5,72.1],[k,6,72.1],.02,.02,q.iron(),6);i.add(g.build());const m=fn("BUNDERAN UGM","Menuju poros Tugu Yogyakarta",5.6,1.15);m.position.set(0,4,72.1),i.add(m);const x=[[-7,52],[7,30],[-8,-14],[8,-34]],b=kt(10215562,1.7,{transparent:!0,opacity:.85,side:Me});for(const[k,D]of x){const B=Ax(k*3+D);B.position.set(k,0,D),i.add(B),t.addBox(k,D,3.6,8.2,3),t.addCover(k,D,8.8,12.2);const F=new Pt(new ws(4.95,5.12,96),b);F.scale.set(.84,1.16,1),F.rotation.x=-Math.PI/2,F.position.set(k,.05,D),i.add(F)}const _=Ud();_.group.position.set(0,0,-60),i.add(_.group),t.addBox(0,-60,4.2,4.2,9),t.addCover(0,-55,7,5),Oe(i,16756816,60,26,0,10.6,-57.5);for(const[k,D]of[[-4.5,-55.5],[4.5,-55.5]])Oe(i,16763274,26,14,k,.8,D);const T=[],S=bs(8378598);S.group.position.set(-6.5,0,16.5);const E=bs(8378598);E.group.position.set(6.5,0,16.5),i.add(S.group,E.group),T.push({id:"valve_w",x:-6.5,y:1,z:16.5,radius:2.7,kind:"hold",holdSeconds:2,fastRole:"engineer",isObjectiveTarget:!0,mesh:S.group,getPrompt:k=>k.valveW?null:"[Tahan E] Putar Katup Jangkar Waktu Barat (1/2)"},{id:"valve_e",x:6.5,y:1,z:16.5,radius:2.7,kind:"hold",holdSeconds:2,fastRole:"engineer",isObjectiveTarget:!0,mesh:E.group,getPrompt:k=>k.valveE?null:"[Tahan E] Putar Katup Jangkar Waktu Timur (2/2)"});const A=[["tugu_n","Poros Utara (Merapi)",0,-66.5],["tugu_s","Poros Selatan (Keraton)",0,-53.5],["tugu_e","Poros Timur",6.5,-60],["tugu_w","Poros Barat",-6.5,-60]],R=[];for(const[k,D,B,F]of A){const j=Xd();j.group.scale.setScalar(.65),j.group.position.set(B,0,F),i.add(j.group),R.push({key:k,mat:j.coreMat}),T.push({id:k,x:B,y:1.2,z:F,radius:2.6,kind:"hold",holdSeconds:1.8,fastRole:"archivist",isObjectiveTarget:!0,mesh:j.group,getPrompt:U=>U[k]?null:`[Tahan E] Selaraskan Segel ${D}`})}const y=Ii(16096779);y.group.position.set(0,0,-73),i.add(y.group),T.push({id:"take_crystal_and_rift",x:0,y:1.2,z:-73,radius:3.4,kind:"hold",holdSeconds:2.5,isObjectiveTarget:!0,mesh:y.group,getPrompt:k=>k.tugu_n&&k.tugu_s&&k.tugu_e&&k.tugu_w?"[Tahan E] Cabut Volcanic Crystal & Lompat ke Retakan GSP (Finale) >>":"[Terkunci — Selaraskan Ke-4 Segel Mata Angin Tugu Dulu]"});const M=nr(i,t,T,[{id:8,x:-3.5,y:0,z:68},{id:9,x:4,y:0,z:22},{id:10,x:3.8,y:0,z:-56}],[{key:"bat_s4_1",x:-6,y:0,z:46},{key:"bat_s4_2",x:7,y:0,z:-28}],[4.5,0,75]),L=[Be("echo_tugu_1","echo",[[-4,40],[5,40]]),Be("hound_1","hound",[[-10,-24]])];return e>=3&&L.push(Be("hound_2","hound",[[10,-40]])),{stageIndex:4,ambientBright:()=>!1,spawnPoints:[[-2,0,78],[2,0,78],[-4,0,80],[4,0,80],[0,0,76]],interactables:T,initialMonsters:L,updateVisuals(k,D,B){const F=!!(B.valveW&&B.valveE);f.visible=F,t.setColliderEnabled("chasm_blocker",!F),_.floatingSpire.position.y=12.7+Math.sin(k*2.2)*.45,_.floatingSpire.rotation.y=k*.8,_.crystal.rotation.y=-k*2.5,_.crystal.rotation.x=k*1.4;for(const j of R)j.mat.color.setHex(B[j.key]?10215562:16096779);for(const j of M)j.visible=!B[j.userData.hideFlag]},updateHostLogic(k,D,B,F,j,U){const J=!!(B.valveW&&B.valveE);t.setColliderEnabled("chasm_blocker",!J);const nt=Number(B.stormClock??24);let st=nt-k;if(nt>5&&st<=5&&U.emitFx("storm_horn",[0,10,-60]),st<=0){st=26,U.emitFx("storm_hit",[0,4,0]);for(const Y of F)!Y.downed&&!t.isInCover(Y.x,Y.z)&&U.damagePlayer(Y.id,26,8,22);j.filter(Y=>Y.type==="hound").length<Math.min(3,e)&&j.push(Be(`hound_${Date.now()}`,"hound",[[(Math.random()-.5)*20,-45]]))}B.stormClock=st;let Rt="";st<=5.5&&(Rt=`Badai waktu datang dalam ${st.toFixed(1)} dtk. Masuk ke lingkaran hijau di dekat bus!`);let At="Maju dari Bunderan UGM & putar 2 Katup Jangkar Waktu di bibir jembatan putus",N="Berlindung di lingkaran hijau dekat bangkai Bus TransJogja setiap kali sirene badai berbunyi!";if(J){const W=(B.tugu_n?1:0)+(B.tugu_s?1:0)+(B.tugu_e?1:0)+(B.tugu_w?1:0);W<4?(At=`Seberangi Jembatan Waktu 2041 & selaraskan 4 Segel Mata Angin Tugu Jogja (${W}/4)`,N="Sorotkan senter fokus bersama-sama untuk membakar Void Hound yang mengejar!"):At="Segel Tugu terbuka! Ambil Volcanic Crystal di konsol utara Tugu & kembali ke GSP >>"}return{objective:At,subObjective:N,alertBanner:Rt,stormTimer:st,portalCharge:0}},onInteract(k,D,B,F,j,U){if(k.startsWith("log_")){F[`${k}_read`]=!0,U.collectLog(Number(k.replace("log_","")));return}if((k==="valve_w"||k==="valve_e")&&!F[k]){const J=k==="valve_w"?"valveW":"valveE";F[J]=!0,U.emitFx("puzzle_ok",[D.x,1,D.z]),F.valveW&&F.valveE?U.broadcastRadio("SISTEM","Jembatan tahun 2041 termaterialisasi! Cepat seberangi ke arah Tugu Jogja!",!0):U.broadcastRadio(D.name,"Satu katup waktu terbuka! Putar katup di sisi satunya!")}else if(k.startsWith("tugu_")&&!F[k]){F[k]=!0,U.emitFx("puzzle_ok",[D.x,1.5,D.z]);const J=(F.tugu_n?1:0)+(F.tugu_s?1:0)+(F.tugu_e?1:0)+(F.tugu_w?1:0);U.broadcastRadio(D.name,`Segel Poros Tugu aktif (${J}/4)!`)}else k==="take_crystal_and_rift"&&F.tugu_n&&F.tugu_s&&F.tugu_e&&F.tugu_w&&U.advanceToStage(5)}}}function E_(i,t,e){t.defaultSurface="concrete",er(t,48,52),Ci(i,ct({texture:"ashGround",tile:5,color:13154480}),420,420);const n=ct({texture:"paving",tile:3.2,color:14208198});Ci(i,n,42,34,0,.02,6),i.add(Nd(48,52),Od(48,52,8)),i.add(Di(al(48,52,40,33),{foliage:0,seed:5,shadows:!1})),i.add(Pa(900,47,51,(x,b)=>!(Math.abs(x)<22&&b>-22&&b<24),12098176));const s=Dd(8.6,91,(x,b)=>Math.abs(x)>3&&!(b>3&&Math.abs(x)<6),16734750);s.position.set(0,.03,4),i.add(s);const r=new St;for(const[x,b,_]of[[-20,-10,1],[20,-10,0],[-20,22,0],[20,22,1]])ds(r,x,b,_===1,_?0:.07);i.add(r.build()),Oe(i,16756839,18,15,-19.4,4,-10),Oe(i,16756839,18,15,19.4,4,22);const a=Oe(i,7327974,24,22,0,4,4),c=il();c.position.set(0,0,-32),i.add(c),t.addBox(0,-34.5,32,13,10),t.addFloor({minX:-7,maxX:7,minZ:-21.5,maxZ:-17.5,yStart:2,yEnd:0,rampAxis:"z",surface:"concrete"}),t.addFloor({minX:-19,maxX:19,minZ:-28,maxZ:-21.5,yStart:2,yEnd:2,surface:"concrete"}),t.addBox(0,-32,38,21,2);const o=Ld();o.group.position.set(0,0,4),i.add(o.group),t.addBox(0,4,3.6,3.6,4);const l=new ye({uniforms:{uOpacity:{value:0},uTime:Le.uTime,uColor:{value:new Mt(9430260)}},vertexShader:`varying vec2 vUv; varying float vF;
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
      }`,transparent:!0,depthWrite:!1,side:Me,blending:Jn}),u=new Pt(new Ze(3.2,1.7,90,32,1,!0),l);u.position.set(0,48,4),i.add(u);const h=[],d=Ii(16436245);d.group.position.set(0,0,8.8),i.add(d.group),h.push({id:"install_all_3",x:0,y:1.1,z:8.8,radius:3,kind:"hold",holdSeconds:2.8,fastRole:"engineer",isObjectiveTarget:!0,mesh:d.group,getPrompt:x=>x.siegeStarted?null:"[Tahan E] Pasang Ke-3 Komponen & Mulai Pengisian Portal 2345!"},{id:"final_decision_console",x:0,y:1.1,z:8.8,radius:3.2,kind:"modal",modalType:"ending",isObjectiveTarget:!0,mesh:d.group,getPrompt:x=>Number(x.portalCharge||0)>=100?"[E] Tentukan keputusan akhir di terminal portal":null});const f=[["pylon_a","Pilon Alpha (Barat)",-17,4],["pylon_b","Pilon Beta (Timur)",17,4],["pylon_c","Pilon Gamma (Selatan)",0,24]],p=[];for(const[x,b,_,T]of f){const S=Xd();S.group.position.set(_,0,T),i.add(S.group),t.addBox(_,T,1.3,1.3,3);const E=`${x}_fault`;p.push({faultKey:E,mat:S.coreMat}),h.push({id:x,x:_,y:1.4,z:T,radius:2.9,kind:"hold",holdSeconds:2.4,fastRole:"engineer",isObjectiveTarget:!0,mesh:S.group,getPrompt:A=>A[E]?`[Tahan E] Perbaiki Korsleting ${b}!`:null})}const v=bs(10215562);v.group.position.set(0,0,-17),i.add(v.group),h.push({id:"siege_charger",x:0,y:1.1,z:-17,radius:2.8,kind:"hold",holdSeconds:2.5,mesh:v.group,getPrompt:()=>"[Tahan E] Stasiun Pengisi Daya Darurat GSP (+60% Baterai)"});const g=nr(i,t,h,[],[{key:"bat_s5_1",x:-12,y:0,z:16},{key:"bat_s5_2",x:12,y:0,z:16}],[-4.5,0,11]),m=[Be("stalker_fin","stalker",[[-28,-14]]),Be("siren_fin","siren",[[28,-12],[26,24],[-26,24]])];return{stageIndex:5,ambientBright:(x,b)=>Number(b.portalCharge||0)>=100,spawnPoints:[[-2,0,14],[2,0,14],[-4,0,15],[4,0,15],[0,0,16]],interactables:h,initialMonsters:m,updateVisuals(x,b,_,T){const S=_.siegeStarted?3:0;o.update(x,S,T),l.uniforms.uOpacity.value=_.siegeStarted?.3+T/100*.7:0,a.intensity=24+T*.8;for(const E of p)E.mat.color.setHex(_[E.faultKey]?16732216:_.siegeStarted?10215562:6583435);for(const E of g)E.visible=!_[E.userData.hideFlag]},updateHostLogic(x,b,_,T,S,E){let A=Number(_.portalCharge||0),R="";if(_.siegeStarted&&A<100){const L=(_.pylon_a_fault?1:0)+(_.pylon_b_fault?1:0)+(_.pylon_c_fault?1:0),k=3-L;if(A=Math.min(100,A+k*.52*x),_.portalCharge=A,_.faultClock=Number(_.faultClock??14)-x,Number(_.faultClock)<=0&&A<96){_.faultClock=17;const D=["pylon_a_fault","pylon_b_fault","pylon_c_fault"].filter(B=>!_[B]);if(D.length>0){const B=D[Math.floor(Math.random()*D.length)];_[B]=!0,E.broadcastRadio("SISTEM","PERINGATAN: Salah satu Pilon Penstabil mengalami korsleting takion!",!0)}S.filter(B=>B.type==="hound").length<2&&S.push(Be(`hound_fin_${Date.now()}`,"hound",[[0,38]]))}L>0&&(R=`${L} pilon korslet. Perbaiki yang menyala merah supaya pengisian tidak melambat!`)}else A>=100&&(R="Daya portal 100%. Buka konsol tengah dan tentukan nasib kalian!");const y=_.siegeStarted?A<100?`Pertahankan 3 Pilon Penstabil sampai Daya Portal 100% (${Math.floor(A)}%)`:"PORTAL SIAP (100%)! Buka Konsol Portal Tengah untuk Keputusan Akhir!":"Pasang ke-3 Komponen Inti ke Konsol Portal di tengah Lapangan GSP",M=_.siegeStarted?"Jaga satu orang menyorot Chrono-Stalker sementara rekan lain memperbaiki Pilon merah!":"Siapkan baterai penuh di Stasiun Charger utara sebelum memulai pengepungan!";return{objective:y,subObjective:M,alertBanner:R,stormTimer:0,portalCharge:A}},onInteract(x,b,_,T,S,E){if(x==="siege_charger"){E.giveBattery(b.id,60),E.emitFx("weld",[0,1.2,-17]);return}x==="install_all_3"&&!T.siegeStarted?(T.siegeStarted=!0,T.portalCharge=2,T.faultClock=12,E.emitFx("puzzle_ok",[0,2,4]),E.broadcastRadio("SISTEM","Ke-3 komponen aktif! Gemuruh portal memancing seluruh anomali kampus—BERTAHAN!",!0)):(x==="pylon_a"||x==="pylon_b"||x==="pylon_c")&&T[`${x}_fault`]?(T[`${x}_fault`]=!1,E.emitFx("weld",[b.x,1.5,b.z]),E.broadcastRadio(b.name,`${x.toUpperCase()} berhasil diperbaiki!`)):x==="final_decision_console"&&Number(T.portalCharge||0)>=100&&(_==="ENDING_A"?E.triggerEnding("A"):_==="ENDING_B"?E.triggerEnding("B"):_==="23450"&&E.triggerEnding("C"))}}}class w_{keys=new Set;justPressed=new Set;yaw=0;pitch=0;uiBlocking=!1;sensitivity=1;wheelSteps=0;onLockLost=null;canvas;releasing=!1;retryTimer=0;constructor(t){this.canvas=t,window.addEventListener("keydown",e=>{if(e.code==="Escape"){e.repeat||this.justPressed.add("Escape");return}this.uiBlocking||(this.keys.has(e.code)||this.justPressed.add(e.code),this.keys.add(e.code),(e.code==="Tab"||e.code==="Space")&&e.preventDefault())}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("mousemove",e=>{if(this.uiBlocking||!this.locked)return;const n=.0022*this.sensitivity;this.yaw-=e.movementX*n,this.pitch=Math.max(-1.38,Math.min(1.38,this.pitch-e.movementY*n))}),window.addEventListener("mousedown",e=>{this.uiBlocking||(this.locked?e.button===0?this.justPressed.add("Mouse0"):e.button===1&&(e.preventDefault(),this.justPressed.add("KeyV")):this.requestPointerLock())}),window.addEventListener("wheel",e=>{!this.uiBlocking&&this.locked&&(this.wheelSteps+=Math.sign(e.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(this.locked)return;this.keys.clear();const e=this.releasing;this.releasing=!1,e||this.onLockLost?.()})}get locked(){return document.pointerLockElement===this.canvas}requestPointerLock(t=7){if(window.clearTimeout(this.retryTimer),this.uiBlocking||this.locked)return;const e=()=>{t>0&&(this.retryTimer=window.setTimeout(()=>this.requestPointerLock(t-1),260))};try{this.canvas.requestPointerLock?.()?.catch?.(e)}catch{e()}}releasePointerLock(){window.clearTimeout(this.retryTimer),this.locked&&(this.releasing=!0,document.exitPointerLock?.()),this.keys.clear()}isDown(t){return!this.uiBlocking&&this.keys.has(t)}consumePress(t){return this.justPressed.delete(t)}consumeWheel(){const t=this.wheelSteps;return this.wheelSteps=0,t}clearJustPressed(){this.justPressed.clear(),this.wheelSteps=0}}class C_{colliders=[];floors=[];covers=[];defaultSurface="dirt";boundsHalfX=58;boundsHalfZ=78;clear(){this.colliders=[],this.floors=[],this.covers=[]}addBox(t,e,n,s,r=5,a=0,c={}){const o={id:c.id,minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,minY:a,maxY:a+r,enabled:c.enabled??!0,blocksSight:c.blocksSight??!0};return this.colliders.push(o),o}addFloor(t){const e={...t,enabled:t.enabled??!0};return this.floors.push(e),e}addCover(t,e,n,s){this.covers.push({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2})}setColliderEnabled(t,e){for(const n of this.colliders)n.id===t&&(n.enabled=e)}setFloorEnabled(t,e){for(const n of this.floors)n.id===t&&(n.enabled=e)}getGroundInfo(t,e,n=1/0){let s=0,r=this.defaultSurface;for(const a of this.floors)if(a.enabled&&t>=a.minX&&t<=a.maxX&&e>=a.minZ&&e<=a.maxZ){let c=a.yStart;if(a.rampAxis==="z"){const o=(e-a.minZ)/Math.max(.01,a.maxZ-a.minZ);c=a.yStart+(a.yEnd-a.yStart)*o}else if(a.rampAxis==="x"){const o=(t-a.minX)/Math.max(.01,a.maxX-a.minX);c=a.yStart+(a.yEnd-a.yStart)*o}c>=s&&c<=n+.6&&(s=c,r=a.surface)}if(n!==1/0)for(const c of this.colliders)!c.enabled||c.maxY<=s||c.maxY>n+.36||t+.2>c.minX&&t-.2<c.maxX&&e+.2>c.minZ&&e-.2<c.maxZ&&(s=c.maxY,r="concrete");return{y:s,surface:r}}resolveMove(t,e,n,s,r,a=.38){let c=Math.max(-this.boundsHalfX,Math.min(this.boundsHalfX,n)),o=e;for(const l of this.colliders)l.enabled&&(r+1.5<=l.minY||r+.35>=l.maxY||o+a>l.minZ&&o-a<l.maxZ&&c+a>l.minX&&c-a<l.maxX&&(t<=l.minX?c=l.minX-a-.001:t>=l.maxX?c=l.maxX+a+.001:c=t));o=Math.max(-this.boundsHalfZ,Math.min(this.boundsHalfZ,s));for(const l of this.colliders)l.enabled&&(r+1.5<=l.minY||r+.35>=l.maxY||c+a>l.minX&&c-a<l.maxX&&o+a>l.minZ&&o-a<l.maxZ&&(e<=l.minZ?o=l.minZ-a-.001:e>=l.maxZ?o=l.maxZ+a+.001:o=e));return{x:c,z:o}}hasLineOfSight(t,e,n,s,r,a){const c=s-t,o=r-e,l=a-n;for(const u of this.colliders){if(!u.enabled||!u.blocksSight)continue;let h=0,d=1;const f=[[t,c,u.minX,u.maxX],[e,o,u.minY,u.maxY],[n,l,u.minZ,u.maxZ]];let p=!0;for(const[v,g,m,x]of f)if(Math.abs(g)<1e-6){if(v<m||v>x){p=!1;break}}else{let b=(m-v)/g,_=(x-v)/g;if(b>_){const T=b;b=_,_=T}if(h=Math.max(h,b),d=Math.min(d,_),h>d){p=!1;break}}if(p&&h<.98&&d>.02)return!1}return!0}findPath(t,e,n,s){const r=Math.ceil(this.boundsHalfX),a=Math.ceil(this.boundsHalfZ),c=r*2+1,o=a*2+1,l=(A,R)=>Math.min(o-1,Math.max(0,Math.round(R)+a))*c+Math.min(c-1,Math.max(0,Math.round(A)+r)),u=l(t,e),h=l(n,s),d=new Float32Array(c*o).fill(NaN),f=new Uint8Array(c*o),p=A=>{if(!Number.isNaN(d[A]))return;const R=A%c-r,y=Math.floor(A/c)-a,M=this.getGroundInfo(R,y).y;d[A]=M;for(const L of this.colliders)if(L.enabled&&L.maxY>M+.5&&L.minY<M+1.5&&R>L.minX-.4&&R<L.maxX+.4&&y>L.minZ-.4&&y<L.maxZ+.4){f[A]=1;break}},v=new Float32Array(c*o).fill(1/0),g=new Int32Array(c*o).fill(-1),m=[],x=(A,R)=>{m.push([A,R]);let y=m.length-1;for(;y>0;){const M=y-1>>1;if(m[M][0]<=m[y][0])break;[m[M],m[y]]=[m[y],m[M]],y=M}},b=()=>{const A=m[0][1],R=m.pop();if(m.length){m[0]=R;let y=0;for(;;){const M=y*2+1;if(M>=m.length)break;const L=M+1<m.length&&m[M+1][0]<m[M][0]?M+1:M;if(m[y][0]<=m[L][0])break;[m[y],m[L]]=[m[L],m[y]],y=L}}return A},_=h%c,T=Math.floor(h/c),S=A=>Math.hypot(A%c-_,Math.floor(A/c)-T);for(p(u),v[u]=0,x(S(u),u);m.length;){const A=b();if(A===h)break;const R=A%c,y=Math.floor(A/c);for(let M=-1;M<=1;M++)for(let L=-1;L<=1;L++){if(!L&&!M)continue;const k=R+L,D=y+M;if(k<0||D<0||k>=c||D>=o)continue;const B=D*c+k;if(p(B),f[B]&&S(B)>1.8||Math.abs(d[B]-d[A])>.75)continue;if(L&&M){const j=y*c+k,U=D*c+R;if(p(j),p(U),(f[j]||f[U])&&S(B)>1.8)continue}const F=v[A]+(L&&M?1.414:1);F<v[B]&&(v[B]=F,g[B]=A,x(F+S(B),B))}}if(h!==u&&g[h]<0)return[[t,e],[n,s]];const E=[[n,s]];for(let A=g[h];A>=0&&A!==u;A=g[A])E.push([A%c-r,Math.floor(A/c)-a]);return E.push([t,e]),E.reverse()}isInCover(t,e){for(const n of this.covers)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return!0;return!1}}const Ro=(i,t,e,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(e,Math.max(t,i)):n,tu="zp_ugm_2345_save_v1",Fr=["DR. ARIS","IR. MAYA","DR. SARI","RAKA","BIMA"];class Ke{static load(){try{const t=localStorage.getItem(tu);if(t){const e=JSON.parse(t);return{playerName:typeof e.playerName=="string"&&e.playerName.trim().length>0?e.playerName.trim().slice(0,14).toUpperCase():Fr[Math.floor(Math.random()*Fr.length)],highestStageUnlocked:Math.max(1,Math.min(5,Number(e.highestStageUnlocked)||1)),collectedLogs:Array.isArray(e.collectedLogs)?Array.from(new Set(e.collectedLogs.filter(n=>typeof n=="number"&&n>=1&&n<=10))):[],graphics:e.graphics==="high"||e.graphics==="light"?e.graphics:"auto",sensitivity:Ro(e.sensitivity,.2,3,1),volume:Ro(e.volume,0,1,.8),fov:Ro(e.fov,55,95,70)}}}catch{}return{playerName:Fr[Math.floor(Math.random()*Fr.length)],highestStageUnlocked:1,collectedLogs:[],graphics:"auto",sensitivity:1,volume:.8,fov:70}}static save(t){try{localStorage.setItem(tu,JSON.stringify(t))}catch{}}static setPlayerName(t){const e=this.load();return e.playerName=(t.trim()||"ILMUWAN").slice(0,14).toUpperCase(),this.save(e),e}static setSettings(t){const e={...this.load(),...t};return this.save(e),e}static unlockStage(t){const e=this.load();return t>e.highestStageUnlocked&&(e.highestStageUnlocked=Math.min(5,t),this.save(e)),e}static addCollectedLog(t){const e=this.load();return e.collectedLogs.includes(t)||(e.collectedLogs.push(t),e.collectedLogs.sort((n,s)=>n-s),this.save(e)),e}}const eu=21,nu=new Es(1,0),A_=kt(16762977,2.4,{depthTest:!1,transparent:!0,opacity:.85}),P_=kt(16732216,2.8,{depthTest:!1,transparent:!0,opacity:.85}),R_=15.5,k_=5.5,I_=4,L_={go:"#fbf1e2",item:"#a6e07c",mission:"#ffb066",danger:"#ff5a45"};class D_{view;input;audio;peer;physics;ui;save;scene=new Ys;atmosphere=null;fxGroup=new ne;localSpot;localSpotTarget;visorGlow;propLights=Array.from({length:3},()=>new da(16777215,0,15,1.4));phase="menu_bg";lobbyPlayers=[];selectedStage=1;pendingStageAfterPrologue=1;activeStage=null;remoteAvatars=new Map;monsterAvatars=new Map;propMeshes=new Map;pingMarkers=[];hostTick=0;hostPlayers=new Map;hostMonsters=[];hostFlags={};hostDecoys=[];hostDeploys=[];hostProjectiles=[];hostDrops=[];stageStartInv=new Map;uid=0;hostSnapshotAccum=0;wipeTriggered=!1;latestSnapshot={tick:0,stageIndex:1,players:[],monsters:[],flags:{},objectiveText:"",subObjectiveText:"",alertBanner:"",stormTimer:0,portalCharge:0,decoys:[],deploys:[],projectiles:[],drops:[]};localPos=new P(0,0,30);localFlashlight=!0;localStamina=100;localMaxStamina=100;skillCooldown=[0,0,0];tracks=new Map;trackFx=new Xh;trackPath=[];trackPathAge=0;trackCache=[];mapOpen=!1;velY=0;grounded=!0;coyote=0;jumpBuffer=0;moveSpeed=0;viewModel=null;selectedSlot=0;lastSlot=0;pendingUse=null;useLock=0;history=[];invCount=0;paused=!1;stepAccum=0;holdProgress=0;holdTargetId=null;damageFlash=0;scanPulse=0;scannerHighlightTimer=0;scanBeaconGroup=new ne;transientSpheres=[];lastFrameTime=performance.now();lastPing=0;rtt=0;rttClock=0;fps=60;constructor(t,e,n,s){this.save=Ke.load(),this.view=new Yx(t),this.input=new w_(t),this.audio=new Bv,this.applySettings(),this.input.onLockLost=()=>{this.phase==="playing"&&!this.ui.isModalOrChatOpen()&&this.openPause()},window.addEventListener("beforeunload",r=>{this.phase==="playing"&&r.preventDefault()}),this.peer=new Uh,this.physics=new C_,this.localSpot=new Hu(16771528,eu,34,Math.PI/5.6,.7,.8),this.localSpot.castShadow=!0,this.localSpot.shadow.mapSize.set(1024,1024),this.localSpot.shadow.camera.near=.3,this.localSpot.shadow.bias=-6e-4,this.localSpot.shadow.normalBias=.03,this.localSpotTarget=new _e,this.visorGlow=new da(16767408,.5,3.2),this.ui=new v_(e,n,s,{onNameChange:r=>{this.save=Ke.setPlayerName(r)},onSettings:r=>{this.save=Ke.setSettings(r),this.applySettings()},onResume:()=>this.closePause(),onHostCreate:()=>this.handleCreateHost(),onClientJoin:r=>this.handleJoinClient(r),onStartSolo:()=>this.handleStartSolo(),onSelectRole:(r,a)=>this.handleSelectRole(r,a),onHostChangeStage:r=>this.handleHostChangeStage(r),onHostLaunch:()=>this.handleHostLaunch(),onLeaveLobby:()=>this.returnToMainMenu(),onPrologueContinue:()=>this.enterPlayingStage(this.pendingStageAfterPrologue),onModalSubmit:(r,a)=>{this.audio.playPingBeep(!1),this.peer.sendToHost({type:"INTERACT_ACTION",targetId:r,actionKind:"modal_submit",value:a})},onCloseModal:()=>{this.input.uiBlocking=!1,this.phase==="playing"&&this.input.requestPointerLock()},onSendChat:r=>{this.peer.sendToHost({type:"RADIO_CHAT",senderName:this.save.playerName,text:r}),this.input.uiBlocking=!1,this.phase==="playing"&&this.input.requestPointerLock()},onRetryStage:()=>{this.isHostAuthority()&&this.hostStartStage(this.selectedStage,!1,"retry")},onReturnMainMenu:()=>this.returnToMainMenu()}),this.bindNetworkHandlers(),this.enterMenuScene(),this.input.uiBlocking=!0,this.ui.setArt(e_(this.view.renderer)),this.ui.showMainMenu(this.save),window.addEventListener("click",()=>this.audio.init(),{once:!0}),requestAnimationFrame(r=>this.loop(r))}applySettings(){this.input.sensitivity=this.save.sensitivity,this.audio.setVolume(this.save.volume),this.view.setQuality(this.save.graphics),this.view.setFov(this.save.fov)}openPause(){this.paused||this.phase!=="playing"||(this.paused=!0,this.input.releasePointerLock(),this.input.uiBlocking=!0,this.input.clearJustPressed(),this.pendingUse=null,this.holdProgress=0,this.ui.showPause(this.save,{solo:this.peer.mode==="solo",canRestart:this.isHostAuthority(),stage:this.selectedStage}))}closePause(){this.paused&&(this.paused=!1,this.ui.hidePause(),this.input.uiBlocking=!1,this.input.clearJustPressed(),this.phase==="playing"&&this.input.requestPointerLock())}isHostAuthority(){return this.peer.mode==="host"||this.peer.mode==="solo"}enterMenuScene(){this.clearScene(),this.phase="menu_bg",this.activeStage=null,this.localSpot.intensity=0,this.visorGlow.intensity=0,this.atmosphere=Jx(this.scene,this.view.renderer),this.view.setAtmosphere(this.atmosphere)}clearScene(){this.scene.remove(this.localSpot,this.localSpotTarget,this.visorGlow,...this.propLights);for(const t of this.propLights)t.intensity=0;this.scene.traverse(t=>{const e=t;(e.isMesh||t.isPoints)&&e.geometry.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.dispose()}),this.scene=new Ys,this.fxGroup=new ne,this.scanBeaconGroup=new ne,this.scene.add(this.fxGroup,this.scanBeaconGroup),this.scene.add(this.localSpot,this.localSpotTarget,this.visorGlow,...this.propLights),this.localSpot.target=this.localSpotTarget,this.remoteAvatars.clear(),this.monsterAvatars.clear(),this.propMeshes.clear(),this.viewModel=null,this.transientSpheres=[]}async handleCreateHost(){this.audio.init();try{const t=await this.peer.startHost();this.selectedStage=1,this.lobbyPlayers=[{id:this.peer.localId,name:this.save.playerName,role:"physicist",ready:!0,isHost:!0}],this.syncLobbyUIAndBroadcast()}catch(t){this.ui.showMainMenu(this.save,t.message)}}async handleJoinClient(t){this.audio.init();try{await this.peer.joinRoom(t,this.save.playerName,"engineer")}catch(e){this.ui.showMainMenu(this.save,e.message)}}handleStartSolo(){this.audio.init(),this.peer.startSolo(),this.selectedStage=1,this.lobbyPlayers=[{id:this.peer.localId,name:this.save.playerName,role:"physicist",ready:!0,isHost:!0}],this.syncLobbyUIAndBroadcast()}handleSelectRole(t,e){if(this.audio.playPingBeep(!1),this.isHostAuthority()){const n=this.lobbyPlayers.find(r=>r.id===this.peer.localId),s=this.lobbyPlayers.some(r=>r.id!==this.peer.localId&&r.role===t);n&&!s&&(n.role=t,n.ready=!0,this.syncLobbyUIAndBroadcast())}else this.peer.sendToHost({type:"UPDATE_LOBBY_CHOICE",role:t,ready:e})}handleHostChangeStage(t){this.isHostAuthority()&&(this.selectedStage=Math.max(1,Math.min(this.save.highestStageUnlocked,t)),this.syncLobbyUIAndBroadcast())}handleHostLaunch(){this.isHostAuthority()&&this.hostStartStage(this.selectedStage,this.selectedStage===1)}syncLobbyUIAndBroadcast(){this.ui.showLobby(this.peer.roomCode,this.peer.localId,this.isHostAuthority(),this.selectedStage,this.save.highestStageUnlocked,this.lobbyPlayers),this.peer.mode==="host"&&this.peer.broadcastFromHost({type:"LOBBY_STATE",roomCode:this.peer.roomCode,stageIndex:this.selectedStage,highestStage:this.save.highestStageUnlocked,players:this.lobbyPlayers,collectedLogs:this.save.collectedLogs})}returnToMainMenu(t=""){this.paused=!1,this.peer.shutdown(),this.input.releasePointerLock(),this.input.uiBlocking=!0,this.enterMenuScene(),this.save=Ke.load(),this.ui.showMainMenu(this.save,t)}bindNetworkHandlers(){this.peer.onClientDisconnect=t=>{this.lobbyPlayers=this.lobbyPlayers.filter(e=>e.id!==t),this.hostPlayers.delete(t),this.phase==="menu_bg"?this.syncLobbyUIAndBroadcast():this.hostBroadcastRadio("SISTEM","Sinyal seorang rekan ilmuwan terputus.",!0)},this.peer.onHostDisconnected=t=>{this.returnToMainMenu(t)},this.peer.onMessage=(t,e)=>{switch(e.type){case"JOIN_REQ":{if(!this.isHostAuthority())return;const n=Uh.pickFreeRole(this.lobbyPlayers,e.preferredRole),s=(e.name.trim()||"KRU").slice(0,14).toUpperCase();if(this.lobbyPlayers.push({id:t,name:s,role:n,ready:!1,isHost:!1}),this.phase==="playing"&&this.activeStage){const r=this.activeStage.spawnPoints[this.hostPlayers.size%this.activeStage.spawnPoints.length];this.hostPlayers.set(t,this.makePlayer(t,s,n,r,this.starterInventory(n))),this.peer.sendToClient(t,{type:"STAGE_TRANSITION",stageIndex:this.selectedStage,collectedLogs:this.save.collectedLogs})}else this.syncLobbyUIAndBroadcast();break}case"LOBBY_STATE":{this.lobbyPlayers=e.players,this.selectedStage=e.stageIndex;for(const n of e.collectedLogs)Ke.addCollectedLog(n);this.save=Ke.load(),this.ui.showLobby(e.roomCode,this.peer.localId,!1,e.stageIndex,e.highestStage,e.players);break}case"UPDATE_LOBBY_CHOICE":{if(!this.isHostAuthority())return;const n=this.lobbyPlayers.find(r=>r.id===t),s=this.lobbyPlayers.some(r=>r.id!==t&&r.role===e.role);n&&(s||(n.role=e.role),n.ready=e.ready,this.syncLobbyUIAndBroadcast());break}case"LAUNCH_EXPEDITION":{for(const n of e.collectedLogs)Ke.addCollectedLog(n);this.save=Ke.load(),this.selectedStage=e.stageIndex,this.pendingStageAfterPrologue=e.stageIndex,this.phase="prologue",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showPrologue();break}case"STAGE_TRANSITION":{for(const n of e.collectedLogs)Ke.addCollectedLog(n);Ke.unlockStage(e.stageIndex),this.save=Ke.load(),this.selectedStage=e.stageIndex,this.enterPlayingStage(e.stageIndex);break}case"CLIENT_INPUT":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&(n.x=e.x,n.y=e.y,n.z=e.z,n.yaw=e.yaw,n.pitch=e.pitch,n.flashlightOn=n.battery>0?e.flashlightOn:!1,n.crouching=e.crouching,n.sprinting=e.sprinting,n.noiseRadius=n.cloak>0?0:e.noiseRadius,n.held=e.held);break}case"WORLD_SNAPSHOT":{this.latestSnapshot=e.snapshot;break}case"INTERACT_ACTION":{if(!this.isHostAuthority()||!this.activeStage)return;const n=this.hostPlayers.get(t);if(!n||n.downed)return;const s=this.activeStage.interactables.find(r=>r.id===e.targetId);if(s?.pickup){this.hostTakePickup(n,s);return}if(e.targetId==="supply_crate"){this.hostOpenCrate(s);return}this.activeStage.onInteract(e.targetId,n,e.value,this.hostFlags,this.hostMonsters,this.makeHostHelpers());break}case"REVIVE_TICK":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(e.targetPlayerId);n&&n.downed&&(n.reviveProgress+=e.dt*(e.fastRevive?.9:.36),n.reviveProgress>=1&&(n.downed=!1,n.hp=48,n.downedTimer=45,n.reviveProgress=0,this.hostBroadcastRadio("SISTEM",`${n.name} berhasil dibangunkan kembali!`,!0)));break}case"SKILL_TRIGGER":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&!n.downed&&this.hostExecuteSkill(n,e.slot,e.origin,e.yaw,e.value);break}case"TEAM_TRACK":{this.beginTrack(e.role,e.senderId,e.senderName);break}case"USE_ITEM":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&!n.downed&&this.hostUseItem(n,e.slot,e.origin,e.dir);break}case"DROP_ITEM":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t),s=n?.inv[e.slot];if(n&&s){n.inv[e.slot]=null;const r=this.physics.resolveMove(n.x,n.z,n.x+e.dir[0]*1.3,n.z+e.dir[2]*1.3,n.y,.3);this.hostSpawnDrop(s.id,s.n,r.x,r.z,n.y)}break}case"TAKE_DROP":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t),s=this.hostDrops.findIndex(r=>r.id===e.dropId);if(n&&!n.downed&&s>=0){const r=this.hostDrops[s],a=Co(n.inv,r.item,r.n);a>0?r.n=a:this.hostDrops.splice(s,1)}break}case"PING_WORLD":{this.addPingMarker(e),this.peer.mode==="host"&&t!==this.peer.localId&&this.peer.broadcastFromHost(e);break}case"NET_PING":{if(this.peer.mode!=="host")return;const n=this.hostPlayers.get(t);n&&(n.ping=Math.round(e.rtt)),this.peer.sendToClient(t,{type:"NET_PONG",t:e.t});break}case"NET_PONG":{const n=performance.now()-e.t;this.rtt=this.rtt>0?this.rtt*.7+n*.3:n;break}case"RADIO_CHAT":{this.ui.pushRadioMessage(e.senderName,e.text,e.isMimic,e.isSystem),e.isMimic?this.audio.playSirenShriek():this.audio.playPingBeep(!1),this.peer.mode==="host"&&t!==this.peer.localId&&this.peer.broadcastFromHost(e);break}case"FX_EVENT":{this.playLocalFxEvent(e.fx,e.pos);break}case"STAGE_WIPE":{this.phase="wipe",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showStageWipe(this.isHostAuthority(),this.selectedStage);break}case"TRIGGER_ENDING":{this.phase="ending",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.audio.playPuzzleSuccess(),this.ui.showEnding(e.endingId,this.save.collectedLogs.length);break}}}}starterInventory(t){const e=Zx();for(const n of Ce[t].startItems)Co(e,n,fe[n].give);return e}makePlayer(t,e,n,s,r){const a=Ce[n];return{id:t,name:e,role:n,x:s[0],y:s[1],z:s[2],yaw:0,pitch:0,flashlightOn:!0,crouching:!1,sprinting:!1,noiseRadius:0,hp:100,battery:a.maxBattery,maxBattery:a.maxBattery,stability:100,downed:!1,downedTimer:45,reviveProgress:0,inv:r,held:null,cloak:0,shield:0,haste:0,ping:t===this.peer.localId?-1:0}}hostStartStage(t,e,n="fresh"){this.selectedStage=t,Ke.unlockStage(t),this.save=Ke.load(),this.hostFlags={},this.hostDecoys=[],this.hostDeploys=[],this.hostProjectiles=[],this.hostDrops=[],this.wipeTriggered=!1;const s=new Map(Array.from(this.hostPlayers.values(),r=>[r.id,r.inv]));this.hostPlayers.clear(),this.lobbyPlayers.forEach(r=>{const a=(n==="advance"?s.get(r.id):n==="retry"?this.stageStartInv.get(r.id):void 0)??this.starterInventory(r.role);this.stageStartInv.set(r.id,wo(a)),this.hostPlayers.set(r.id,this.makePlayer(r.id,r.name,r.role,[0,0,0],wo(a)))}),e?(this.pendingStageAfterPrologue=t,this.phase="prologue",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showPrologue(),this.peer.broadcastFromHost({type:"LAUNCH_EXPEDITION",stageIndex:t,collectedLogs:this.save.collectedLogs})):(this.enterPlayingStage(t),this.peer.broadcastFromHost({type:"STAGE_TRANSITION",stageIndex:t,collectedLogs:this.save.collectedLogs}))}enterPlayingStage(t){this.clearScene(),this.atmosphere=new kd(this.scene,Pc[t]??"senja",this.view.renderer),this.view.setAtmosphere(this.atmosphere),this.visorGlow.intensity=.5;const e=Math.max(1,this.lobbyPlayers.length);this.activeStage=y_(t,this.scene,this.physics,e,this.atmosphere);const n=Math.max(0,this.lobbyPlayers.findIndex(c=>c.id===this.peer.localId)),s=this.activeStage.spawnPoints[n%this.activeStage.spawnPoints.length];this.localPos.set(s[0],s[1],s[2]),this.input.yaw=0,this.input.pitch=0,this.localFlashlight=!0;const r=this.lobbyPlayers[n]?.role??"physicist";if(this.localMaxStamina=Ce[r].maxStamina,this.localStamina=this.localMaxStamina,this.skillCooldown=[0,0,0],this.velY=0,this.grounded=!0,this.selectedSlot=0,this.pendingUse=null,this.history=[],this.invCount=-1,this.paused=!1,this.viewModel=new r_(r),this.scene.add(this.viewModel.group),this.isHostAuthority()){this.hostMonsters=this.activeStage.initialMonsters.map(o=>Be(o.id,o.type,o.waypoints));let c=0;for(const o of this.hostPlayers.values()){const l=this.activeStage.spawnPoints[c%this.activeStage.spawnPoints.length];o.x=l[0],o.y=l[1],o.z=l[2],o.hp=100,o.battery=o.maxBattery,o.stability=100,o.downed=!1,o.downedTimer=45,o.reviveProgress=0,c++}}this.phase="playing",this.input.uiBlocking=!1,this.tracks.clear(),this.trackFx=new Xh,this.scene.add(this.trackFx.group),this.trackPath=[],this.trackCache=[],this.mapOpen=!1,this.ui.mountInGameHUD(t,this.peer.roomCode),this.ui.loadMap(t,this.physics);const a=ta[t];a&&this.ui.pushRadioMessage("VISOR 2345",a.introRadio,!1,!0),this.input.requestPointerLock()}makeHostHelpers(){return{playerCount:Math.max(1,this.hostPlayers.size),broadcastRadio:(t,e,n)=>this.hostBroadcastRadio(t,e,n),emitFx:(t,e)=>this.emitFxAll(t,e),collectLog:t=>{this.save=Ke.addCollectedLog(t)},advanceToStage:t=>{this.audio.playPuzzleSuccess(),this.hostStartStage(t,!1,"advance")},triggerEnding:t=>{this.peer.broadcastFromHost({type:"TRIGGER_ENDING",endingId:t}),this.peer.sendToHost({type:"TRIGGER_ENDING",endingId:t})},damagePlayer:(t,e,n,s)=>{const r=this.hostPlayers.get(t);if(!r||r.downed)return;if(r.shield>0){this.emitFxAll("hit",[r.x,r.y+1.2,r.z]);return}r.hp=Math.max(0,r.hp-e),r.battery=Math.max(0,r.battery-n);const a=r.role==="physicist"?.65:1;r.stability=Math.max(0,r.stability-s*a),r.hp<=0&&(r.downed=!0,r.downedTimer=45,r.reviveProgress=0,this.hostBroadcastRadio("DARURAT",`${r.name} TUMBANG! Dekati & tahan [E] untuk Revive!`,!0)),t===this.peer.localId&&(this.damageFlash=.85,this.audio.playDamageHit())},giveBattery:(t,e)=>{const n=this.hostPlayers.get(t);n&&(n.battery=Math.min(n.maxBattery,n.battery+e))}}}hostBroadcastRadio(t,e,n=!1,s=!1){const r={type:"RADIO_CHAT",senderName:t,text:e,isSystem:n,isMimic:s};this.ui.pushRadioMessage(t,e,s,n),s?this.audio.playSirenShriek():this.audio.playPingBeep(!1),this.peer.broadcastFromHost(r)}emitFxAll(t,e){this.playLocalFxEvent(t,e),this.peer.broadcastFromHost({type:"FX_EVENT",fx:t,pos:e})}beginTrack(t,e,n){const s=e===this.peer.localId;this.tracks.set(t,{left:Wd[t].seconds,own:s}),this.trackPathAge=99,this.audio.playTrack(Ce[t].skills[2].id),s?this.scanPulse=Math.max(this.scanPulse,.6):this.ui.toast(`${n} membagikan ${Ce[t].skills[2].name} ke petamu`)}updateTracking(t,e,n){const s=this.getMySnapshotPlayer();if(!s||!this.activeStage)return;const r=this.activeStage.interactables,a=new Map;let c=null,o=0,l=[];for(const[h,d]of this.tracks){if(d.left-=t,d.left<=0){this.tracks.delete(h);continue}const f=o_(h,r,n,s);for(const p of f)a.set(p.id,p);d.own&&(c=h,o=d.left,l=f)}if(this.trackPathAge+=t,c==="engineer"||c==="biochemist"){if(this.trackPathAge>.9){this.trackPathAge=0;const{x:h,z:d}=this.localPos,f=l.filter(p=>p.kind==="mission").sort((p,v)=>Math.hypot(p.x-h,p.z-d)-Math.hypot(v.x-h,v.z-d))[0];this.trackPath=f?this.physics.findPath(h,d,f.x,f.z):[],this.trackFx.setPath(this.trackPath,(p,v)=>this.physics.getGroundInfo(p,v).y)}}else this.trackPath=[];this.trackFx.update(c,l,e,o),this.trackCache=l;const u=r.filter(h=>h.pickup&&!n.flags[h.id]&&!a.has(h.id)&&Math.hypot(h.x-this.localPos.x,h.z-this.localPos.z)<13).map(h=>({x:h.x,z:h.z,css:fe[h.pickup].css}));for(const h of n.drops)!a.has(h.id)&&Math.hypot(h.x-this.localPos.x,h.z-this.localPos.z)<13&&u.push({x:h.x,z:h.z,css:fe[h.item].css});this.ui.updateMap({x:this.localPos.x,z:this.localPos.z,yaw:this.input.yaw,color:Ce[s.role].cssColor,mates:n.players.filter(h=>h.id!==s.id).map(h=>({x:h.x,z:h.z,yaw:h.yaw,color:Ce[h.role].cssColor,name:h.name,downed:h.downed})),targets:[...a.values()],nearby:u,pings:this.pingMarkers.map(h=>({x:h.x,z:h.z,css:L_[h.kind]})),path:this.trackPath},e,c?{name:Ce[c].skills[2].name,left:o}:null)}stunAround(t,e,n,s,r=0){for(const a of this.hostMonsters)Math.hypot(a.x-t,a.z-e)>n||(a.stunTimer=Math.max(a.stunTimer,s),r>0&&a.type==="stalker"&&this.knockBack(a,t,e,r))}knockBack(t,e,n,s){const r=Math.max(.1,Math.hypot(t.x-e,t.z-n)),a=(t.x-e)/r,c=(t.z-n)/r;for(let o=s;o>0;o-=.4){const l=this.physics.resolveMove(t.x,t.z,t.x+a*.4,t.z+c*.4,t.y,.42);t.x=l.x,t.z=l.z}}hostExecuteSkill(t,e,n,s,r=0){const a=Ce[t.role].skills[e];if(t.battery<a.batteryCost)return;t.battery=Math.max(0,t.battery-a.batteryCost);const c=h=>Array.from(this.hostPlayers.values()).filter(d=>Math.hypot(d.x-t.x,d.z-t.z)<h),[o,l,u]=n;switch(a.id){case"scan":this.emitFxAll("scan",n);break;case"blink":this.emitFxAll("blink",n);break;case"overcharge":this.emitFxAll("charge",n);for(const h of c(7))h.battery=Math.min(h.maxBattery,h.battery+28);break;case"tesla":{const h=this.physics.resolveMove(t.x,t.z,t.x-Math.sin(s)*1.5,t.z-Math.cos(s)*1.5,t.y,.3),d=this.physics.getGroundInfo(h.x,h.z,t.y).y;this.hostDeploys.push({id:`t${this.uid++}`,kind:"tesla",x:h.x,y:d,z:h.z,timer:15,tick:.5}),this.emitFxAll("weld",[h.x,d+1,h.z]);break}case"medmist":this.emitFxAll("spray",n),this.hostFlags.sporeNeutralTimer=12;for(const h of c(6.5))h.downed?(h.downed=!1,h.hp=45):h.hp=Math.min(100,h.hp+38);break;case"cloak":this.emitFxAll("cloak",n);for(const h of c(5))h.downed||(h.cloak=7);break;case"decoy":{const h=this.physics.resolveMove(t.x,t.z,t.x-Math.sin(s)*2,t.z-Math.cos(s)*2,t.y,.3);this.hostDecoys.push({kind:"holo",yaw:s,x:h.x,y:this.physics.getGroundInfo(h.x,h.z,t.y).y,z:h.z,timer:10}),this.emitFxAll("cloak",[h.x,l,h.z]);break}case"rewind":t.hp=Math.max(t.hp,Math.min(100,r)),this.emitFxAll("rewind",n);break;case"emp":this.emitFxAll("emp",n),this.stunAround(o,u,9.5,5,8);break;case"track_quantum":case"track_circuit":case"track_scent":case"track_archive":case"track_tactical":{const h={type:"TEAM_TRACK",role:t.role,senderId:t.id,senderName:t.name};this.beginTrack(h.role,h.senderId,h.senderName),this.peer.broadcastFromHost(h);break}case"shield":t.shield=5,this.emitFxAll("shield",n);break}}hostSpawnDrop(t,e,n,s,r){this.hostDrops.push({id:`d${this.uid++}`,item:t,n:e,x:n,y:this.physics.getGroundInfo(n,s,r).y,z:s})}hostTakePickup(t,e){if(this.hostFlags[e.id]||!kc(t.inv,e.pickup))return;this.hostFlags[e.id]=!0;const n=Co(t.inv,e.pickup,fe[e.pickup].give);n>0&&this.hostSpawnDrop(e.pickup,n,e.x,e.z,t.y)}hostOpenCrate(t){if(this.hostFlags.supply_crate)return;this.hostFlags.supply_crate=!0,this.emitFxAll("puzzle_ok",[t.x,1,t.z]);const e=3+Math.min(3,this.hostPlayers.size);for(let n=0;n<e;n++){const s=n/e*Math.PI*2+.4,r=this.physics.resolveMove(t.x,t.z+1.2,t.x+Math.cos(s)*1.7,t.z+1.2+Math.sin(s)*1.1,0,.3),a=t_();this.hostSpawnDrop(a,1,r.x,r.z,.2)}}hostUseItem(t,e,n,s){const r=t.inv[e];if(!r)return;const a=r.id;if(a==="crowbar"){let c=!1;const o=Math.max(.2,Math.hypot(s[0],s[2]));for(const l of this.hostMonsters){const u=l.x-t.x,h=l.z-t.z,d=Math.hypot(u,h);d>2.7||(u*s[0]+h*s[2])/Math.max(.1,d*o)<.45||(c=!0,this.knockBack(l,t.x,t.z,l.type==="stalker"?1.6:3),l.stunTimer=Math.max(l.stunTimer,l.type==="stalker"?.7:2),this.emitFxAll("hit",[l.x,l.y+1.1,l.z]))}c&&Vh(t.inv,e);return}switch(Vh(t.inv,e),a){case"battery":t.battery=Math.min(t.maxBattery,t.battery+38);break;case"medkit":t.hp=Math.min(100,t.hp+45);break;case"jamu":t.hp=Math.min(100,t.hp+20),t.stability=Math.min(100,t.stability+40);break;case"kopi":t.haste=12;break;case"crystal":t.stability=Math.min(100,t.stability+50);break;case"scanner":this.emitFxAll("scan",n);break;default:this.hostProjectiles.push({id:`p${this.uid++}`,item:a,x:n[0]+s[0]*.5,y:n[1]+s[1]*.5,z:n[2]+s[2]*.5,vx:s[0]*12.5,vy:s[1]*12.5+2.6,vz:s[2]*12.5,age:0,yaw:t.yaw})}}updateHostWorldItems(t){for(let e=this.hostProjectiles.length-1;e>=0;e--){const n=this.hostProjectiles[e];n.age+=t,n.vy-=13*t;const s=n.x+n.vx*t,r=n.z+n.vz*t,a=n.y+n.vy*t,c=!this.physics.hasLineOfSight(n.x,n.y,n.z,s+n.vx*.02,a,r+n.vz*.02),o=Math.abs(s)>this.physics.boundsHalfX||Math.abs(r)>this.physics.boundsHalfZ;c||o?(n.vx*=-.25,n.vz*=-.25):(n.x=s,n.z=r),n.y=a;const l=this.physics.getGroundInfo(n.x,n.z,n.y+.3).y,u=this.hostMonsters.some(d=>Math.hypot(d.x-n.x,d.z-n.z)<.8&&n.y<d.y+2.4);if(n.y>l+.05&&!u&&n.age<4)continue;this.hostProjectiles.splice(e,1);const h=[n.x,l+.1,n.z];n.item==="emp"?(this.emitFxAll("emp",h),this.stunAround(n.x,n.z,6.5,4,3)):n.item==="flare"?(this.emitFxAll("ignite",h),this.hostDeploys.push({id:`f${this.uid++}`,kind:"flare",x:n.x,y:l,z:n.z,timer:20,tick:0})):n.item==="petasan"&&(this.emitFxAll("bang",h),this.hostDecoys.push({kind:"petasan",yaw:0,x:n.x,y:l,z:n.z,timer:8}))}for(let e=this.hostDeploys.length-1;e>=0;e--){const n=this.hostDeploys[e];if(n.timer-=t,n.timer<=0){this.hostDeploys.splice(e,1);continue}if(n.kind!=="tesla"||(n.tick-=t,n.tick>0))continue;let s=null,r=7;for(const a of this.hostMonsters){const c=Math.hypot(a.x-n.x,a.z-n.z);c<r&&a.stunTimer<.4&&(s=a,r=c)}s&&(n.tick=1.5,s.stunTimer=Math.max(s.stunTimer,1.7),this.emitFxAll("zap",[s.x,s.y+1.2,s.z]))}for(const e of this.hostPlayers.values())if(e.cloak=Math.max(0,e.cloak-t),e.haste=Math.max(0,e.haste-t),!(e.shield<=0)){e.shield=Math.max(0,e.shield-t);for(const n of this.hostMonsters)n.stunTimer<=0&&Math.hypot(n.x-e.x,n.z-e.z)<1.9&&(this.knockBack(n,e.x,e.z,4),n.stunTimer=1.4,this.emitFxAll("hit",[n.x,n.y+1.2,n.z]))}}playLocalFxEvent(t,e){switch(t){case"scan":this.audio.playScannerPulse(),this.scanPulse=1,this.scannerHighlightTimer=5,this.spawnExpandSphere(e,9430256,18,.8);break;case"emp":this.audio.playEmpBlast(),this.spawnExpandSphere(e,6333946,9.5,.55);break;case"spray":this.audio.playBioSpray(),this.spawnExpandSphere(e,10215562,5.5,.7);break;case"weld":this.audio.playWelderSpark();break;case"shriek":this.audio.playSirenShriek(),this.spawnExpandSphere(e,16732216,7.5,.5);break;case"stalker_lock":this.audio.playStalkerFreezeThud();break;case"storm_horn":this.audio.playChronoStormHorn();break;case"storm_hit":this.audio.playEmpBlast();break;case"puzzle_ok":this.audio.playPuzzleSuccess();break;case"blink":this.audio.playBlink(),this.spawnExpandSphere(e,8373478,2.4,.4);break;case"charge":this.audio.playWelderSpark(),this.spawnExpandSphere(e,16753226,7,.7);break;case"cloak":this.audio.playCloak(),this.spawnExpandSphere(e,10215592,5,.9);break;case"rewind":this.audio.playRewind(),this.spawnExpandSphere(e,16765040,3,.6);break;case"shield":this.audio.playShield(),this.spawnExpandSphere(e,16747114,2.6,.5);break;case"zap":this.audio.playZap(),this.spawnExpandSphere(e,10475775,1.5,.25);break;case"hit":this.audio.playHit(),this.spawnExpandSphere(e,16763274,1.3,.22);break;case"bang":this.audio.playBang(),this.spawnExpandSphere(e,16756816,2.6,.5);break;case"ignite":this.audio.playIgnite();break;case"pickup":this.audio.playPickup();break}}spawnExpandSphere(t,e,n,s){const r=new Pt(new Ae(1,48,32),Aa(e,3.2,.02));r.position.set(t[0],t[1],t[2]),r.userData.maxRadius=n,r.userData.color=new Mt(e),this.fxGroup.add(r),this.transientSpheres.push({mesh:r,life:s,maxLife:s})}addPingMarker(t){this.audio.playPingBeep(t.kind==="danger"),this.pingMarkers=this.pingMarkers.filter(e=>e.senderName!==t.senderName),this.pingMarkers.push({id:`${Date.now()}-${Math.random()}`,senderName:t.senderName,x:t.x,y:t.y,z:t.z,label:t.label,kind:t.kind,expiresAt:performance.now()+8e3})}pingAtAim(t){if(performance.now()-this.lastPing<400)return;this.lastPing=performance.now();const e=this.view.camera.position,n=this.aimDir(),s=this.latestSnapshot;let r=null,a=0;const c=(o,l,u,h,d)=>{const f=o-e.x,p=l-e.y,v=u-e.z,g=Math.hypot(f,p,v);if(g<.5||g>60)return;const m=(f*n.x+p*n.y+v*n.z)/g;m<Math.cos(Math.min(.3,.9/g+.015))||m<=a||this.physics.hasLineOfSight(e.x,e.y,e.z,o,l,u)&&(a=m,r={x:o,y:l,z:u,label:h,kind:d})};for(const o of s.monsters)c(o.x,o.y+1.2,o.z,`Awas, ${$d[o.type]}!`,"danger");for(const o of this.activeStage?.interactables??[])o.pickup?s.flags[o.id]||c(o.x,o.y,o.z,fe[o.pickup].name,"item"):o.logId?s.flags[`log_${o.logId}_read`]||c(o.x,o.y,o.z,"Dokumen","item"):o.getPrompt(s.flags,t)&&c(o.x,o.y,o.z,o.id==="supply_crate"?"Peti darurat":"Kerjakan ini",o.id==="supply_crate"?"item":"mission");for(const o of s.drops)c(o.x,o.y+.5,o.z,fe[o.item].name,"item");if(!r){let o=e.x,l=e.y,u=e.z;for(let h=0;h<180;h++){const d=o+n.x*.3,f=l+n.y*.3,p=u+n.z*.3;if(Math.abs(d)>this.physics.boundsHalfX||Math.abs(p)>this.physics.boundsHalfZ||f<=this.physics.getGroundInfo(d,p,f+.3).y||!this.physics.hasLineOfSight(o,l,u,d,f,p))break;o=d,l=f,u=p}r={x:o,y:l+.3,z:u,label:"Ke sini",kind:"go"}}this.peer.sendToHost({type:"PING_WORLD",senderName:this.save.playerName,...r})}getMySnapshotPlayer(){return this.isHostAuthority()?this.hostPlayers.get(this.peer.localId):this.latestSnapshot.players.find(t=>t.id===this.peer.localId)}loop(t){requestAnimationFrame(o=>this.loop(o));const e=t-this.lastFrameTime;e>0&&(this.fps+=(1e3/e-this.fps)*.06);const n=Math.min(.06,e/1e3);this.rttClock+=e,this.peer.mode==="client"&&this.rttClock>1e3&&(this.rttClock=0,this.peer.sendToHost({type:"NET_PING",t:performance.now(),rtt:this.rtt})),this.lastFrameTime=t;const s=t/1e3;if(Le.uTime.value=s%3600,this.phase==="menu_bg"||this.phase==="prologue"||this.phase==="ending"){const o=this.view.camera;if(o.rotation.order="XYZ",this.phase==="ending"&&this.activeStage){const l=s*.05;o.position.set(Math.sin(l)*21,5.5,4+Math.cos(l)*21),o.lookAt(0,7,4)}else o.position.set(-1.4+Math.sin(s*.11)*.5,1.75+Math.sin(s*.17)*.08,27),o.lookAt(-1.2+Math.sin(s*.07)*.4,7,-30);this.atmosphere?.follow(new P(0,0,0)),this.view.render(this.scene,s,0,0,0);return}if(!this.activeStage)return;this.paused&&this.input.consumePress("Escape")&&this.ui.pauseAge()>250&&this.closePause();const r=this.paused&&this.peer.mode==="solo";this.phase==="playing"&&!r&&(this.updateLocalPlayerControls(n,s),this.isHostAuthority()&&this.updateHostSimulation(n,s),this.sync3DWorldFromSnapshot(n,s));const a=this.getMySnapshotPlayer(),c=a?Math.max(0,(62-a.stability)/62):0;this.damageFlash=Math.max(0,this.damageFlash-n*1.8),this.scanPulse=Math.max(0,this.scanPulse-n*1.3),this.atmosphere?.follow(this.localPos),this.view.render(this.scene,s,c,this.damageFlash,this.scanPulse)}updateLocalPlayerControls(t,e){const n=this.getMySnapshotPlayer();if(!n||!this.activeStage)return;if(!this.paused&&this.input.consumePress("Escape")){this.ui.isModalOrChatOpen()?(this.ui.toggleChatInput(!1),this.ui.closeModal()):this.openPause();return}if(this.input.uiBlocking=this.ui.isModalOrChatOpen(),!this.input.uiBlocking){if(this.input.consumePress("KeyF")&&!n.downed&&n.battery>.5&&(this.localFlashlight=!this.localFlashlight,this.audio.playFlashlight(this.localFlashlight)),this.input.consumePress("Tab")){this.input.releasePointerLock(),this.ui.openModal("archive",{me:n,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs});return}if(this.input.consumePress("KeyT")||this.input.consumePress("Enter")){this.input.releasePointerLock(),this.ui.toggleChatInput(!0);return}this.input.consumePress("KeyM")&&(this.mapOpen=!this.mapOpen,this.ui.setBigMap(this.mapOpen)),this.input.consumePress("KeyV")&&this.pingAtAim(n),n.downed||(this.input.consumePress("KeyQ")&&this.castSkill(0,n),this.input.consumePress("KeyR")&&this.castSkill(1,n),this.input.consumePress("KeyZ")&&this.castSkill(2,n),this.updateHotbar(n))}this.updatePendingUse(t,n),this.skillCooldown[0]=Math.max(0,this.skillCooldown[0]-t),this.skillCooldown[1]=Math.max(0,this.skillCooldown[1]-t),this.skillCooldown[2]=Math.max(0,this.skillCooldown[2]-t);let s=0,r=0;this.input.isDown("KeyW")&&(s+=1),this.input.isDown("KeyS")&&(s-=1),this.input.isDown("KeyD")&&(r+=1),this.input.isDown("KeyA")&&(r-=1);const a=!n.downed&&(this.input.isDown("ControlLeft")||this.input.isDown("KeyC")),o=!n.downed&&!a&&(this.input.isDown("ShiftLeft")||this.input.isDown("ShiftRight"))&&(s!==0||r!==0)&&this.localStamina>2;o&&n.haste<=0?this.localStamina=Math.max(0,this.localStamina-24*t):this.localStamina=Math.min(this.localMaxStamina,this.localStamina+17*t);const l=(n.downed?.55:o?5.65:a?1.65:3.35)*(n.haste>0&&!n.downed?1.18:1);let u=0,h=0;if(s!==0||r!==0){const S=Math.hypot(s,r),E=s/S,A=r/S,R=Math.sin(this.input.yaw),y=Math.cos(this.input.yaw),M=(-R*E+y*A)*l*t,L=(-y*E-R*A)*l*t,k=this.physics.resolveMove(this.localPos.x,this.localPos.z,this.localPos.x+M,this.localPos.z+L,this.localPos.y,.38);h=Math.hypot(k.x-this.localPos.x,k.z-this.localPos.z),this.localPos.x=k.x,this.localPos.z=k.z,u=o?15.5:a?1.5:6.2}const d=this.physics.getGroundInfo(this.localPos.x,this.localPos.z,this.localPos.y);d.surface==="metal"&&o&&this.grounded&&(u=24),this.coyote=this.grounded?.1:Math.max(0,this.coyote-t),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),!this.input.uiBlocking&&this.input.consumePress("Space")&&(this.jumpBuffer=.12);const f=n.haste>0?0:9;if(this.jumpBuffer>0&&this.coyote>0&&!n.downed&&this.localStamina>=f&&(this.velY=k_,this.grounded=!1,this.coyote=0,this.jumpBuffer=0,this.localStamina=Math.max(0,this.localStamina-f),this.audio.playJump()),this.grounded&&(this.localPos.y-d.y>.4?(this.grounded=!1,this.velY=0):this.localPos.y+=(d.y-this.localPos.y)*Math.min(1,t*14)),!this.grounded&&(this.velY-=R_*t,this.localPos.y+=this.velY*t,this.velY<=0&&this.localPos.y<=d.y)){const S=this.velY<-7;this.localPos.y=d.y,this.grounded=!0,this.viewModel?.land(-this.velY*.011),this.audio.playLand(S),u=Math.max(u,S?14:8),this.velY=0}for(this.moveSpeed+=((h>0?h/Math.max(t,.001):0)-this.moveSpeed)*Math.min(1,t*12),this.history.push({t:e,x:this.localPos.x,y:this.localPos.y,z:this.localPos.z,hp:n.hp});this.history.length>1&&e-this.history[1].t>I_;)this.history.shift();let p=0;if(h>.002&&!n.downed&&this.grounded){this.stepAccum+=h,p=Math.sin(this.stepAccum*3.4)*(o?.065:.035);const S=o?2.1:1.75;this.stepAccum>=S&&(this.stepAccum=0,this.audio.playFootstep(d.surface,o))}const v=n.downed?.62:a?1.08:1.72;this.view.camera.position.set(this.localPos.x,this.localPos.y+v+p,this.localPos.z),this.view.camera.rotation.order="YXZ",this.view.camera.rotation.y=this.input.yaw,this.view.camera.rotation.x=this.input.pitch,this.view.camera.rotation.z=n.downed?.25:0,n.battery<=.1&&(this.localFlashlight=!1);const g=this.localFlashlight&&n.battery>.1&&!n.downed,m=new P(0,0,-1).applyEuler(this.view.camera.rotation),x=new P(-.12,.12,0).applyEuler(this.view.camera.rotation);this.localSpot.position.copy(this.view.camera.position).add(x),this.localSpotTarget.position.copy(this.view.camera.position).addScaledVector(m,12),this.localSpot.intensity=g?eu:0,this.localSpot.shadow.autoUpdate=g,this.visorGlow.position.copy(this.view.camera.position),this.visorGlow.color.setHex(n.downed?16732216:16767408),this.viewModel?.setItem(this.heldItem(n)),this.viewModel?.setCarry(this.carriedPart(n)),this.viewModel?.update(t,this.view.camera,{yaw:this.input.yaw,pitch:this.input.pitch,speed:this.moveSpeed,airborne:!this.grounded,torchOn:g,hidden:n.downed});const{promptText:b,holdPct:_}=this.handleLocalInteraction(t,n,m);this.peer.sendToHost({type:"CLIENT_INPUT",x:this.localPos.x,y:this.localPos.y,z:this.localPos.z,yaw:this.input.yaw,pitch:this.input.pitch,flashlightOn:g,crouching:a,sprinting:o,noiseRadius:this.holdProgress>0?Math.max(u,9):u,held:this.heldItem(n)});const T=n.inv.reduce((S,E)=>S+(E?E.id==="crowbar"?1:E.n:0),0);this.invCount>=0&&T>this.invCount&&this.audio.playPickup(),this.invCount=T,this.ui.updateHUD({me:n,staminaPct:this.localStamina/this.localMaxStamina*100,skillCooldown:this.skillCooldown,selectedSlot:this.selectedSlot,snapshot:this.latestSnapshot,promptText:b,holdPct:_,fps:this.fps,rtt:this.peer.mode==="client"?this.rtt:null,needsClick:!this.input.locked&&!this.input.uiBlocking})}heldItem(t){return this.selectedSlot>0?t.inv[this.selectedSlot-1]?.id??null:null}carriedPart(t){const e=this.latestSnapshot.flags;return e.carrier!==t.id?null:e.coreTaken&&!e.coreInstalled?"core":e.coolantReady?"coolant":e.coilTaken?"coil":e.hasKeycard?"keycard":null}selectSlot(t){t===this.selectedSlot||this.pendingUse||(this.lastSlot=this.selectedSlot,this.selectedSlot=t,this.audio.playSwap())}updateHotbar(t){for(let s=0;s<=Ri;s++)this.input.consumePress(`Digit${s+1}`)&&this.selectSlot(s);const e=this.input.consumeWheel();if(e!==0){let s=this.selectedSlot;for(let r=0;r<=Ri&&(s=(s+Math.sign(e)+Ri+1)%(Ri+1),!(s===0||t.inv[s-1]));r++);this.selectSlot(s)}this.input.consumePress("KeyX")&&this.selectSlot(this.lastSlot);const n=this.heldItem(t);if(this.input.consumePress("KeyG")&&n&&!this.pendingUse){const s=this.aimDir();this.peer.sendToHost({type:"DROP_ITEM",slot:this.selectedSlot-1,dir:[s.x,s.y,s.z]}),this.audio.playThrow()}this.input.consumePress("Mouse0")&&(this.selectedSlot===0?t.battery>.5&&(this.localFlashlight=!this.localFlashlight,this.audio.playFlashlight(this.localFlashlight)):n&&!this.pendingUse&&this.useLock<=0&&!this.viewModel?.busy&&this.beginUse(n,t))}beginUse(t,e){if(t==="medkit"&&e.hp>=100||t==="battery"&&e.battery>=e.maxBattery-2){this.audio.playPingBeep(!0),this.ui.toast(t==="medkit"?"Nyawamu masih penuh":"Bateraimu masih penuh");return}const s=fe[t].style;this.pendingUse={slot:this.selectedSlot-1,id:t,t:Ic[s].hit},this.useLock=Ic[s].total,this.viewModel?.playUse(t),s==="drink"?this.audio.playDrink():s==="apply"?this.audio.playApply():this.audio.playThrow()}aimDir(){return new P(0,0,-1).applyEuler(this.view.camera.rotation)}updatePendingUse(t,e){this.useLock=Math.max(0,this.useLock-t);const n=this.pendingUse;if(!n)return;if(e.downed||e.inv[n.slot]?.id!==n.id){this.pendingUse=null;return}if(n.t-=t,n.t>0)return;this.pendingUse=null;const s=this.view.camera.position,r=this.aimDir();this.peer.sendToHost({type:"USE_ITEM",slot:n.slot,origin:[s.x,s.y-.1,s.z],dir:[r.x,r.y,r.z]}),n.id==="crystal"&&(this.skillCooldown=[0,0,0]),(n.id==="jamu"||n.id==="kopi")&&(this.localStamina=this.localMaxStamina)}castSkill(t,e){const n=Ce[e.role].skills[t];if(this.skillCooldown[t]>0)return;if(e.battery<n.batteryCost){this.audio.playPingBeep(!0),this.ui.toast("Baterai tidak cukup");return}this.skillCooldown[t]=n.cooldownSec,this.viewModel?.playSkill();const s=[this.localPos.x,this.localPos.y+1.2,this.localPos.z];let r;if(n.id==="blink"){const a=-Math.sin(this.input.yaw),c=-Math.cos(this.input.yaw);for(let o=0;o<20;o++){const l=this.physics.resolveMove(this.localPos.x,this.localPos.z,this.localPos.x+a*.4,this.localPos.z+c*.4,this.localPos.y,.38);this.localPos.x=l.x,this.localPos.z=l.z;const u=this.physics.getGroundInfo(l.x,l.z,this.localPos.y).y;u>this.localPos.y&&(this.localPos.y=u)}this.velY=Math.max(0,this.velY),this.scanPulse=Math.max(this.scanPulse,.55)}else if(n.id==="rewind"){const a=this.history[0];a&&(this.localPos.set(a.x,a.y,a.z),this.velY=0,r=a.hp,this.history=[]),this.scanPulse=Math.max(this.scanPulse,.7)}this.peer.sendToHost({type:"SKILL_TRIGGER",slot:t,origin:s,yaw:this.input.yaw,value:r})}handleLocalInteraction(t,e,n){if(e.downed||this.input.uiBlocking||!this.activeStage)return this.holdProgress=0,{promptText:e.downed?"TUMBANG! Tunggu rekan melakukan Revive...":null,holdPct:0};for(const u of this.latestSnapshot.players)if(u.id!==e.id&&u.downed&&Math.hypot(u.x-this.localPos.x,u.z-this.localPos.z)<2.6)return this.input.isDown("KeyE")&&this.peer.sendToHost({type:"REVIVE_TICK",targetPlayerId:u.id,dt:t,fastRevive:e.role==="biochemist"}),{promptText:`[Tahan E] Bangunkan ${u.name} (${Math.round(u.reviveProgress*100)}%)`,holdPct:u.reviveProgress};let s=null,r=.6;for(const u of this.latestSnapshot.drops){const h=new P(u.x,u.y+.4,u.z).sub(this.view.camera.position),d=h.length();if(d>2.6)continue;const f=h.dot(n)/Math.max(.01,d);f>r&&(r=f,s=u)}if(s){const u=fe[s.item];return kc(e.inv,s.item)?(this.input.consumePress("KeyE")&&this.peer.sendToHost({type:"TAKE_DROP",dropId:s.id}),{promptText:`[E] Ambil ${u.name}${s.n>1&&s.item!=="crowbar"?` (${s.n})`:""}`,holdPct:0}):{promptText:"[Terkunci — Tas penuh, jatuhkan item dengan G]",holdPct:0}}let a=null,c=null,o=1/0;for(const u of this.activeStage.interactables){const h=u.x-this.view.camera.position.x,d=u.y-this.view.camera.position.y,f=u.z-this.view.camera.position.z,p=Math.hypot(h,d,f);if(p>u.radius)continue;const v=(h*n.x+d*n.y+f*n.z)/Math.max(.01,p);if(v<.48)continue;const g=u.getPrompt(this.latestSnapshot.flags,e);if(!g)continue;const m=p-v*1.2;m<o&&(o=m,a=u,c=g)}if(!a||!c)return this.holdProgress=0,this.holdTargetId=null,{promptText:null,holdPct:0};const l=c.startsWith("[Terkunci")||c.startsWith("[Gerbang Terkunci");if(a.kind==="instant"&&!l)return this.input.consumePress("KeyE")&&(this.peer.sendToHost({type:"INTERACT_ACTION",targetId:a.id,actionKind:"instant"}),a.logId&&(this.save=Ke.addCollectedLog(a.logId),this.input.releasePointerLock(),this.ui.openModal("single_log",{logId:a.logId,me:e,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs}))),{promptText:c,holdPct:0};if(a.kind==="modal"&&!l)return this.input.consumePress("KeyE")&&a.modalType&&(this.input.releasePointerLock(),this.ui.openModal(a.modalType,{targetId:a.id,me:e,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs})),{promptText:c,holdPct:0};if(a.kind==="hold"&&!l){if(this.input.isDown("KeyE")){this.holdTargetId!==a.id&&(this.holdTargetId=a.id,this.holdProgress=0);const u=a.fastRole&&e.role===a.fastRole?2:1,h=a.holdSeconds??2.5;this.holdProgress+=t*u/h,this.holdProgress>=1&&(this.holdProgress=0,this.peer.sendToHost({type:"INTERACT_ACTION",targetId:a.id,actionKind:"complete_hold"}))}else this.holdProgress=0;return{promptText:c,holdPct:this.holdProgress}}return this.holdProgress=0,{promptText:c,holdPct:0}}updateHostSimulation(t,e){if(!this.activeStage)return;const n=Array.from(this.hostPlayers.values()),s=this.makeHostHelpers();for(const o of n){if(o.downed){o.flashlightOn=!1,o.downedTimer=Math.max(0,o.downedTimer-t);continue}o.flashlightOn&&(o.battery=Math.max(0,o.battery-.72*t),o.battery<=0&&(o.flashlightOn=!1));let l=n.length===1;for(const u of n)if(u.id!==o.id&&!u.downed&&Math.hypot(u.x-o.x,u.z-o.z)<18){l=!0;break}if(!l&&!o.flashlightOn){const u=o.role==="physicist"?.9:1.45;o.stability=Math.max(0,o.stability-u*t)}else l&&o.flashlightOn&&(o.stability=Math.min(100,o.stability+2.4*t))}for(let o=this.hostDecoys.length-1;o>=0;o--)this.hostDecoys[o].timer-=t,this.hostDecoys[o].timer<=0&&this.hostDecoys.splice(o,1);const r=this.activeStage.ambientBright(e,this.hostFlags);this.updateHostWorldItems(t);const a=this.hostDeploys.filter(o=>o.kind==="flare");Fv(t,this.hostMonsters,n,this.hostDecoys,this.physics,r,a,{onDamagePlayer:(o,l,u,h)=>s.damagePlayer(o,l,u,h),onFx:(o,l)=>s.emitFx(o,l),onMimicRadio:(o,l)=>this.hostBroadcastRadio(o,l,!1,!0)});const c=this.activeStage.updateHostLogic(t,e,this.hostFlags,n,this.hostMonsters,s);if(!this.wipeTriggered&&n.length>0&&n.every(o=>o.downed)&&(this.wipeTriggered=!0,this.peer.broadcastFromHost({type:"STAGE_WIPE"}),this.peer.sendToHost({type:"STAGE_WIPE"})),this.hostSnapshotAccum+=t,this.hostSnapshotAccum>=.05){this.hostSnapshotAccum=0,this.hostTick++;const o=this.hostMonsters.map(u=>({id:u.id,type:u.type,x:u.x,y:u.y,z:u.z,yaw:u.yaw,aiState:u.aiState,stunTimer:u.stunTimer})),l={tick:this.hostTick,stageIndex:this.selectedStage,players:n.map(u=>({...u,inv:wo(u.inv)})),monsters:o,flags:{...this.hostFlags},objectiveText:c.objective,subObjectiveText:c.subObjective,alertBanner:c.alertBanner,stormTimer:c.stormTimer,portalCharge:c.portalCharge,decoys:this.hostDecoys.map(u=>({...u})),deploys:this.hostDeploys.map(({id:u,kind:h,x:d,y:f,z:p,timer:v})=>({id:u,kind:h,x:d,y:f,z:p,timer:v})),projectiles:this.hostProjectiles.map(({id:u,item:h,x:d,y:f,z:p})=>({id:u,item:h,x:d,y:f,z:p})),drops:this.hostDrops.map(u=>({...u}))};this.latestSnapshot=l,this.peer.broadcastFromHost({type:"WORLD_SNAPSHOT",snapshot:l})}}sync3DWorldFromSnapshot(t,e){if(!this.activeStage)return;const n=this.latestSnapshot;this.activeStage.updateVisuals(e,t,n.flags,n.portalCharge);const s=new Set;for(const o of n.players){if(o.id===this.peer.localId)continue;s.add(o.id);let l=this.remoteAvatars.get(o.id);l||(l=sl(o.role),l.root.position.set(o.x,o.y,o.z),this.scene.add(l.root),this.remoteAvatars.set(o.id,l));const u=l.root.position.x,h=l.root.position.z;l.root.position.lerp(new P(o.x,o.y,o.z),Math.min(1,t*13));const d=Math.hypot(l.root.position.x-u,l.root.position.z-h)>.012;rl(l,t,d,o.crouching,o.downed,o.yaw,o.pitch,o.flashlightOn,o.battery/o.maxBattery*100),Lx(l,o.held),Dx(l,e,o.shield>0,o.cloak>0)}for(const[o,l]of this.remoteAvatars.entries())s.has(o)||(this.scene.remove(l.root),this.remoteAvatars.delete(o));const r=new Set;for(const o of n.monsters){r.add(o.id);let l=this.monsterAvatars.get(o.id);l||(l=Fx(o.type),l.root.position.set(o.x,o.y,o.z),this.scene.add(l.root),this.monsterAvatars.set(o.id,l)),l.root.position.lerp(new P(o.x,o.y,o.z),Math.min(1,t*15)),l.root.rotation.y=o.yaw,zx(l,e,o.aiState,o.stunTimer>0)}for(const[o,l]of this.monsterAvatars.entries())r.has(o)||(this.scene.remove(l.root),this.monsterAvatars.delete(o));const a=new Set,c=(o,l)=>{a.add(o);let u=this.propMeshes.get(o);return u||(u=l(),this.propMeshes.set(o,u),this.fxGroup.add(u)),u};for(const o of n.projectiles){const l=!this.propMeshes.has(o.id),u=c(o.id,()=>Cs(o.item));l&&u.position.set(o.x,o.y,o.z),u.position.lerp(new P(o.x,o.y,o.z),Math.min(1,t*18)),u.rotation.x+=t*13,u.rotation.z+=t*5}for(const o of n.drops){const l=c(o.id,()=>Fd(o.item,fe[o.item].css));l.position.set(o.x,o.y,o.z),zd(l,e)}for(const o of n.deploys){const l=c(o.id,()=>jh(o.kind));l.position.set(o.x,o.y,o.z),l.userData.update?.(e,o.timer)}this.propLights.forEach((o,l)=>{const u=n.deploys[l];if(!u){o.intensity=0;return}const h=u.kind==="flare";o.position.set(u.x,u.y+(h?.7:1.5),u.z),o.color.setHex(h?16730662:10473727),o.intensity=(h?46:14)*Math.min(1,u.timer/3)*(.86+.14*Math.sin(e*33+l))}),n.decoys.forEach(o=>{const l=c(`lure:${o.kind}:${o.x.toFixed(2)}:${o.z.toFixed(2)}`,()=>jh(o.kind));l.position.set(o.x,o.y,o.z),l.rotation.y=o.yaw,l.userData.update?.(e,o.timer)});for(const[o,l]of this.propMeshes)a.has(o)||(this.fxGroup.remove(l),l.traverse(u=>u.isMesh&&u.geometry.dispose()),this.propMeshes.delete(o));for(let o=this.transientSpheres.length-1;o>=0;o--){const l=this.transientSpheres[o];if(l.life-=t,l.life<=0)this.fxGroup.remove(l.mesh),this.transientSpheres.splice(o,1);else{const u=1-l.life/l.maxLife,h=.4+u*l.mesh.userData.maxRadius;l.mesh.scale.setScalar(h);const d=l.mesh.userData.color;l.mesh.material.uniforms.uColor.value.copy(d).multiplyScalar((1-u)*(1-u))}}this.scannerHighlightTimer>0?(this.scannerHighlightTimer-=t,this.rebuildScannerBeacons(n,e)):this.scanBeaconGroup.children.length>0&&this.scanBeaconGroup.clear(),this.updateTracking(t,e,n),this.updateFloatingDOMMarkers(n)}rebuildScannerBeacons(t,e){if(this.scanBeaconGroup.clear(),!this.activeStage)return;const n=this.getMySnapshotPlayer();if(n){for(const s of this.activeStage.interactables){if(!s.isObjectiveTarget&&!s.logId||Math.hypot(s.x-this.localPos.x,s.z-this.localPos.z)>28||!s.getPrompt(t.flags,n))continue;const r=new Pt(nu,A_);r.scale.set(.24,.36,.24),r.position.set(s.x,s.y+.8,s.z),r.rotation.y=e*3,this.scanBeaconGroup.add(r)}for(const s of t.monsters){if(Math.hypot(s.x-this.localPos.x,s.z-this.localPos.z)>30)continue;const r=new Pt(nu,P_);r.scale.set(.32,.5,.32),r.position.set(s.x,s.y+1.4,s.z),r.rotation.y=-e*4,this.scanBeaconGroup.add(r)}}}updateFloatingDOMMarkers(t){const e=document.getElementById("markers-layer");if(!e)return;const n=performance.now();this.pingMarkers=this.pingMarkers.filter(a=>a.expiresAt>n);let s="";for(const a of t.players){if(a.id===this.peer.localId)continue;const c=Math.hypot(a.x-this.localPos.x,a.z-this.localPos.z);if(!a.downed&&c>20)continue;const o=this.view.projectToScreen(new P(a.x,a.y+(a.downed?1:2.05),a.z));if(!o.visible)continue;const l=`style="left:${o.x}px;top:${o.y}px;"`;a.downed?s+=`<div class="world-marker downed" ${l}><b>${Ne(a.name)}</b><span>tumbang, ${Math.ceil(a.downedTimer)} dtk</span></div>`:s+=`<div class="world-marker" ${l}><b>${Ne(a.name)}</b><span>${Math.round(c)} m</span></div>`}const r=this.trackCache.map(a=>({t:a,dist:Math.hypot(a.x-this.localPos.x,a.z-this.localPos.z)})).sort((a,c)=>+(c.t.kind==="mission")-+(a.t.kind==="mission")||a.dist-c.dist).slice(0,9);for(const{t:a,dist:c}of r){if(c<1.6)continue;const o=this.view.projectToScreen(new P(a.x,a.y+(a.kind==="monster"?1.1:.55),a.z));o.visible&&(s+=`<div class="track ${a.kind}" style="left:${o.x}px;top:${o.y}px;--c:${a.css}">${this.ui.trackIcon(a)}<b>${a.kind==="mission"||c<14?`${a.label} `:""}${Math.round(c)} m</b></div>`)}for(const a of this.pingMarkers){const c=Math.hypot(a.x-this.localPos.x,a.z-this.localPos.z),o=this.view.projectToEdge(new P(a.x,a.y,a.z),64);s+=`<div class="world-marker ping ${a.kind} ${o.off?"off":""}" style="left:${o.x}px;top:${o.y}px;--a:${o.angle}rad"><b>${Ne(a.label)}</b><span>${Ne(a.senderName)}, ${Math.round(c)} m</span></div>`}e.innerHTML=s}}window.addEventListener("DOMContentLoaded",()=>{const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=document.getElementById("markers-layer"),n=document.getElementById("visor-cracks");new D_(i,t,e,n)});
