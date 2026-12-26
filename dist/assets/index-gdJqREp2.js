function od(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zo="169",cd=0,Uc=1,ld=2,fu=1,pu=2,Nn=3,Hn=0,He=1,Ce=2,Fn=0,xi=1,bi=2,Nc=3,Oc=4,ud=5,pi=100,hd=101,dd=102,fd=103,pd=104,md=200,gd=201,vd=202,_d=203,Qa=204,to=205,xd=206,yd=207,bd=208,Sd=209,Md=210,Td=211,Ed=212,Cd=213,Ad=214,eo=0,no=1,io=2,ns=3,so=4,ro=5,ao=6,oo=7,mu=0,wd=1,Rd=2,zn=0,Pd=1,Ld=2,Id=3,Dd=4,kd=5,Ud=6,Nd=7,gu=300,is=301,ss=302,co=303,lo=304,Kr=306,Nr=1e3,vi=1001,uo=1002,Je=1003,Od=1004,$s=1005,bn=1006,la=1007,_i=1008,Vn=1009,vu=1010,_u=1011,Ns=1012,Qo=1013,Si=1014,Cn=1015,An=1016,tc=1017,ec=1018,rs=1020,xu=35902,yu=1021,bu=1022,Mn=1023,Su=1024,Mu=1025,Zi=1026,as=1027,nc=1028,ic=1029,Tu=1030,sc=1031,rc=1033,Sr=33776,Mr=33777,Tr=33778,Er=33779,ho=35840,fo=35841,po=35842,mo=35843,go=36196,vo=37492,_o=37496,xo=37808,yo=37809,bo=37810,So=37811,Mo=37812,To=37813,Eo=37814,Co=37815,Ao=37816,wo=37817,Ro=37818,Po=37819,Lo=37820,Io=37821,Cr=36492,Do=36494,ko=36495,Eu=36283,Uo=36284,No=36285,Oo=36286,Bd=3200,Fd=3201,Cu=0,zd=1,Qn="",Ge="srgb",$n="srgb-linear",ac="display-p3",Yr="display-p3-linear",Or="linear",ue="srgb",Br="rec709",Fr="p3",Pi=7680,Bc=519,Gd=512,Hd=513,Vd=514,Au=515,Wd=516,$d=517,Xd=518,jd=519,Bo=35044,Fc="300 es",Bn=2e3,zr=2001;class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zc=1234567;const Is=Math.PI/180,os=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function Yd(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function Jd(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function Zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ef(i,t){return i+Math.random()*(t-i)}function nf(i){return i*(.5-Math.random())}function sf(i){i!==void 0&&(zc=i);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rf(i){return i*Is}function af(i){return i*os}function of(i){return(i&i-1)===0&&i!==0}function cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xs={DEG2RAD:Is,RAD2DEG:os,generateUUID:Gn,clamp:Ee,euclideanModulo:oc,mapLinear:qd,inverseLerp:Kd,lerp:Ds,damp:Yd,pingpong:Jd,smoothstep:Zd,smootherstep:Qd,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:sf,degToRad:rf,radToDeg:af,isPowerOfTwo:of,ceilPowerOfTwo:cf,floorPowerOfTwo:lf,setQuaternionFromProperEuler:uf,normalize:se,denormalize:Sn};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,s,r,a,o,c,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],y=s[4],b=s[7],A=s[2],C=s[5],E=s[8];return r[0]=a*v+o*_+c*A,r[3]=a*g+o*y+c*C,r[6]=a*m+o*b+c*E,r[1]=l*v+u*_+h*A,r[4]=l*g+u*y+h*C,r[7]=l*m+u*b+h*E,r[2]=f*v+d*_+p*A,r[5]=f*g+d*y+p*C,r[8]=f*m+d*b+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new Gt;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){const i=Gr("canvas");return i.style.display="block",i}const Gc={};function Ar(i){i in Gc||(Gc[i]=!0,console.warn(i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ff(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Hc=new Gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vc=new Gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gs={[$n]:{transfer:Or,primaries:Br,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Ge]:{transfer:ue,primaries:Br,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Yr]:{transfer:Or,primaries:Fr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Vc),fromReference:i=>i.applyMatrix3(Hc)},[ac]:{transfer:ue,primaries:Fr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vc),fromReference:i=>i.applyMatrix3(Hc).convertLinearToSRGB()}},mf=new Set([$n,Yr]),ne={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!mf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=gs[t].toReference,s=gs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return gs[i].primaries},getTransfer:function(i){return i===Qn?Or:gs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(gs[t].luminanceCoefficients)}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class gf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Gr("canvas")),Li.width=t.width,Li.height=t.height;const n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vf=0;class Ru{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(da(s[a].image)):r.push(da(s[a]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _f=0;class ke extends hs{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=vi,s=vi,r=bn,a=_i,o=Mn,c=Vn,l=ke.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Gn(),this.name="",this.source=new Ru(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=gu;ke.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(d+1)/2,A=(m+1)/2,C=(u+f)/4,E=(h+v)/4,P=(p+g)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=E/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=P/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xf extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ru(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends xf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pu extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yf extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==p){let g=1-o;const m=c*f+l*d+u*p+h*v,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),C=Math.atan2(A,m*_);g=Math.sin(g*C)/A,o=Math.sin(o*C)/A}const b=o*_;if(c=c*g+f*b,l=l*g+d*b,u=u*g+p*b,h=h*g+v*b,g===1-o){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-o*d,t[e+2]=l*p+u*d+o*f-c*h,t[e+3]=u*p-o*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new w,Wc=new Wn;class Ti{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),qs.subVectors(this.max,vs),Ii.subVectors(t.a,vs),Di.subVectors(t.b,vs),ki.subVectors(t.c,vs),jn.subVectors(Di,Ii),qn.subVectors(ki,Di),ri.subVectors(Ii,ki);let e=[0,-jn.z,jn.y,0,-qn.z,qn.y,0,-ri.z,ri.y,jn.z,0,-jn.x,qn.z,0,-qn.x,ri.z,0,-ri.x,-jn.y,jn.x,0,-qn.y,qn.x,0,-ri.y,ri.x,0];return!pa(e,Ii,Di,ki,qs)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,Ii,Di,ki,qs))?!1:(Ks.crossVectors(jn,qn),e=[Ks.x,Ks.y,Ks.z],pa(e,Ii,Di,ki,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new w,new w,new w,new w,new w,new w,new w,new w],_n=new w,js=new Ti,Ii=new w,Di=new w,ki=new w,jn=new w,qn=new w,ri=new w,vs=new w,qs=new w,Ks=new w,ai=new w;function pa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);const o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const bf=new Ti,_s=new w,ma=new w;class ds{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(ma)),this.expandByPoint(_s.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new w,ga=new w,Ys=new w,Kn=new w,va=new w,Js=new w,_a=new w;class Lu{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ga.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(ga);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ys),o=Kn.dot(this.direction),c=-Kn.dot(Ys),l=Kn.lengthSq(),u=Math.abs(1-a*a);let h,f,d,p;if(u>0)if(h=a*c-o,f=a*o-c,p=r*u,h>=0)if(f>=-p)if(f<=p){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ga).addScaledVector(Ys,f),d}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){va.subVectors(e,t),Js.subVectors(n,t),_a.crossVectors(va,Js);let a=this.direction.dot(_a),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const c=o*this.direction.dot(Js.crossVectors(Kn,Js));if(c<0)return null;const l=o*this.direction.dot(va.cross(Kn));if(l<0||c+l>a)return null;const u=-o*Kn.dot(_a);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,s,r,a,o,c,l,u,h,f,d,p,v,g){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,h,f,d,p,v,g)}set(t,e,n,s,r,a,o,c,l,u,h,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,p=o*u,v=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,p=l*u,v=l*h;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,p=l*u,v=l*h;e[0]=f-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,d=a*h,p=o*u,v=o*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*c,d=a*l,p=o*c,v=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,Mf)}lookAt(t,e,n){const s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Yn.crossVectors(n,tn),Yn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Yn.crossVectors(n,tn)),Yn.normalize(),Zs.crossVectors(tn,Yn),s[0]=Yn.x,s[4]=Zs.x,s[8]=tn.x,s[1]=Yn.y,s[5]=Zs.y,s[9]=tn.y,s[2]=Yn.z,s[6]=Zs.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],y=n[7],b=n[11],A=n[15],C=s[0],E=s[4],P=s[8],I=s[12],x=s[1],S=s[5],k=s[9],R=s[13],U=s[2],G=s[6],B=s[10],j=s[14],N=s[3],Q=s[7],nt=s[11],st=s[15];return r[0]=a*C+o*x+c*U+l*N,r[4]=a*E+o*S+c*G+l*Q,r[8]=a*P+o*k+c*B+l*nt,r[12]=a*I+o*R+c*j+l*st,r[1]=u*C+h*x+f*U+d*N,r[5]=u*E+h*S+f*G+d*Q,r[9]=u*P+h*k+f*B+d*nt,r[13]=u*I+h*R+f*j+d*st,r[2]=p*C+v*x+g*U+m*N,r[6]=p*E+v*S+g*G+m*Q,r[10]=p*P+v*k+g*B+m*nt,r[14]=p*I+v*R+g*j+m*st,r[3]=_*C+y*x+b*U+A*N,r[7]=_*E+y*S+b*G+A*Q,r[11]=_*P+y*k+b*B+A*nt,r[15]=_*I+y*R+b*j+A*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*u-r*c*u)+g*(+e*l*h-e*o*d-r*a*h+n*a*d+r*o*u-n*l*u)+m*(-s*o*u-e*c*h+e*o*f+s*a*h-n*a*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=h*g*l-v*f*l+v*c*d-o*g*d-h*c*m+o*f*m,y=p*f*l-u*g*l-p*c*d+a*g*d+u*c*m-a*f*m,b=u*v*l-p*h*l+p*o*d-a*v*d-u*o*m+a*h*m,A=p*h*c-u*v*c-p*o*f+a*v*f+u*o*g-a*h*g,C=e*_+n*y+s*b+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return t[0]=_*E,t[1]=(v*f*r-h*g*r-v*s*d+n*g*d+h*s*m-n*f*m)*E,t[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*m+n*c*m)*E,t[3]=(h*c*r-o*f*r-h*s*l+n*f*l+o*s*d-n*c*d)*E,t[4]=y*E,t[5]=(u*g*r-p*f*r+p*s*d-e*g*d-u*s*m+e*f*m)*E,t[6]=(p*c*r-a*g*r-p*s*l+e*g*l+a*s*m-e*c*m)*E,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*d+e*c*d)*E,t[8]=b*E,t[9]=(p*h*r-u*v*r-p*n*d+e*v*d+u*n*m-e*h*m)*E,t[10]=(a*v*r-p*o*r+p*n*l-e*v*l-a*n*m+e*o*m)*E,t[11]=(u*o*r-a*h*r-u*n*l+e*h*l+a*n*d-e*o*d)*E,t[12]=A*E,t[13]=(u*v*s-p*h*s+p*n*f-e*v*f-u*n*g+e*h*g)*E,t[14]=(p*o*s-a*v*s-p*n*c+e*v*c+a*n*g-e*o*g)*E,t[15]=(a*h*s-u*o*s+u*n*c-e*h*c-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,p=r*h,v=a*u,g=a*h,m=o*h,_=c*l,y=c*u,b=c*h,A=n.x,C=n.y,E=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+b)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(d-b)*C,s[5]=(1-(f+m))*C,s[6]=(g+_)*C,s[7]=0,s[8]=(p+y)*E,s[9]=(g-_)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ui.set(s[0],s[1],s[2]).length();const a=Ui.set(s[4],s[5],s[6]).length(),o=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const l=1/r,u=1/a,h=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bn){const c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let d,p;if(o===Bn)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===zr)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn){const c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(a-r),f=(e+t)*l,d=(n+s)*u;let p,v;if(o===Bn)p=(a+r)*h,v=-2*h;else if(o===zr)p=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new w,xn=new Zt,Sf=new w(0,0,0),Mf=new w(1,1,1),Yn=new w,Zs=new w,tn=new w,$c=new Zt,Xc=new Wn;class pn{constructor(t=0,e=0,n=0,s=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class Iu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tf=0;const jc=new w,Ni=new Wn,In=new Zt,Qs=new w,xs=new w,Ef=new w,Cf=new Wn,qc=new w(1,0,0),Kc=new w(0,1,0),Yc=new w(0,0,1),Jc={type:"added"},Af={type:"removed"},Oi={type:"childadded",child:null},xa={type:"childremoved",child:null};class de extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new w,e=new pn,n=new Wn,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Gt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(xs,Qs,this.up):In.lookAt(Qs,xs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(In),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af),xa.child=t,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}de.DEFAULT_UP=new w(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new w,Dn=new w,ya=new w,kn=new w,Bi=new w,Fi=new w,Zc=new w,ba=new w,Sa=new w,Ma=new w,Ta=new re,Ea=new re,Ca=new re;class dn{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Dn.subVectors(n,e),ya.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(Dn),c=yn.dot(ya),l=Dn.dot(Dn),u=Dn.dot(ya),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ta.setScalar(0),Ea.setScalar(0),Ca.setScalar(0),Ta.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ta,r.x),a.addScaledVector(Ea,r.y),a.addScaledVector(Ca,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Dn.subVectors(t,e),yn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),yn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,n),Fi.subVectors(r,n),ba.subVectors(t,n);const c=Bi.dot(ba),l=Fi.dot(ba);if(c<=0&&l<=0)return e.copy(n);Sa.subVectors(t,s);const u=Bi.dot(Sa),h=Fi.dot(Sa);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Bi,a);Ma.subVectors(t,r);const d=Bi.dot(Ma),p=Fi.dot(Ma);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Fi,o);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Zc.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Zc,o);const m=1/(g+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(Bi,a).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=oc(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Aa(a,r,t+1/3),this.g=Aa(a,r,t),this.b=Aa(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ne.fromWorkingColorSpace(Le.copy(this),t),Math.round(Ee(Le.r*255,0,255))*65536+Math.round(Ee(Le.g*255,0,255))*256+Math.round(Ee(Le.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ge){ne.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(tr);const n=Ds(Jn.h,tr.h,e),s=Ds(Jn.s,tr.s,e),r=Ds(Jn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new At;At.NAMES=Du;let wf=0;class Ei extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=xi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=to,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jr extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new w,er=new rt;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bo,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bo&&(t.usage=this.usage),t}}class ku extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uu extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rf=0;const ln=new Zt,wa=new de,zi=new w,en=new Ti,ys=new Ti,Te=new w;class fe extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Uu:ku)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Vt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(en.min,ys.min),en.expandByPoint(Te),Te.addVectors(en.max,ys.max),en.expandByPoint(Te)):(en.expandByPoint(ys.min),en.expandByPoint(ys.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Te.fromBufferAttribute(o,l),c&&(zi.fromBufferAttribute(t,l),Te.add(zi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new w,c[P]=new w;const l=new w,u=new w,h=new w,f=new rt,d=new rt,p=new rt,v=new w,g=new w;function m(P,I,x){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,x),u.sub(l),h.sub(l),d.sub(f),p.sub(f);const S=1/(d.x*p.y-p.x*d.y);isFinite(S)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(S),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(S),o[P].add(v),o[I].add(v),o[x].add(v),c[P].add(g),c[I].add(g),c[x].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,I=_.length;P<I;++P){const x=_[P],S=x.start,k=x.count;for(let R=S,U=S+k;R<U;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const y=new w,b=new w,A=new w,C=new w;function E(P){A.fromBufferAttribute(s,P),C.copy(A);const I=o[P];y.copy(I),y.sub(A.multiplyScalar(A.dot(I))).normalize(),b.crossVectors(C,I);const S=b.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,S)}for(let P=0,I=_.length;P<I;++P){const x=_[P],S=x.start,k=x.count;for(let R=S,U=S+k;R<U;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new w,r=new w,a=new w,o=new w,c=new w,l=new w,u=new w,h=new w;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new Ve(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new Zt,oi=new Lu,nr=new ds,tl=new w,ir=new w,sr=new w,rr=new w,Ra=new w,ar=new w,el=new w,or=new w;class Ht extends de{constructor(t=new fe,e=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Ra.fromBufferAttribute(h,t),a?ar.addScaledVector(Ra,u):ar.addScaledVector(Ra.sub(e),u))}e.add(ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(nr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(nr,tl)===null||oi.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,A=y;b<A;b+=3){const C=o.getX(b),E=o.getX(b+1),P=o.getX(b+2);s=cr(this,m,t,n,l,u,h,C,E,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);s=cr(this,a,t,n,l,u,h,_,y,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,A=y;b<A;b+=3){const C=b,E=b+1,P=b+2;s=cr(this,m,t,n,l,u,h,C,E,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=g,y=g+1,b=g+2;s=cr(this,a,t,n,l,u,h,_,y,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Pf(i,t,e,n,s,r,a,o){let c;if(t.side===He?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Hn,o),c===null)return null;or.copy(o),or.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(or);return l<e.near||l>e.far?null:{distance:l,point:or.clone(),object:i}}function cr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ir),i.getVertexPosition(c,sr),i.getVertexPosition(l,rr);const u=Pf(i,t,e,n,ir,sr,rr,el);if(u){const h=new w;dn.getBarycoord(el,ir,sr,rr,h),s&&(u.uv=dn.getInterpolatedAttribute(s,o,c,l,h,new rt)),r&&(u.uv1=dn.getInterpolatedAttribute(r,o,c,l,h,new rt)),a&&(u.normal=dn.getInterpolatedAttribute(a,o,c,l,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new w,materialIndex:0};dn.getNormal(ir,sr,rr,f.normal),u.face=f,u.barycoord=h}return u}class on extends fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2));function p(v,g,m,_,y,b,A,C,E,P,I){const x=b/E,S=A/P,k=b/2,R=A/2,U=C/2,G=E+1,B=P+1;let j=0,N=0;const Q=new w;for(let nt=0;nt<B;nt++){const st=nt*S-R;for(let Rt=0;Rt<G;Rt++){const Et=Rt*x-k;Q[v]=Et*_,Q[g]=st*y,Q[m]=U,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=C>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Rt/E),h.push(1-nt/P),j+=1}}for(let nt=0;nt<P;nt++)for(let st=0;st<E;st++){const Rt=f+st+G*nt,Et=f+st+G*(nt+1),D=f+(st+1)+G*(nt+1),$=f+(st+1)+G*nt;c.push(Rt,Et,$),c.push(Et,D,$),N+=6}o.addGroup(d,N,I),d+=N,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=cs(i[e]);for(const s in n)t[s]=n[s]}return t}function Lf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Hr={clone:cs,merge:ze};var If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ou extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new w,nl=new rt,il=new rt;class Ye extends Ou{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Hi=1;class kf extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(Gi,Hi,t,e);s.layers=this.layers,this.add(s);const r=new Ye(Gi,Hi,t,e);r.layers=this.layers,this.add(r);const a=new Ye(Gi,Hi,t,e);a.layers=this.layers,this.add(a);const o=new Ye(Gi,Hi,t,e);o.layers=this.layers,this.add(o);const c=new Ye(Gi,Hi,t,e);c.layers=this.layers,this.add(c);const l=new Ye(Gi,Hi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Bu extends ke{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uf extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Fn});r.uniforms.tEquirect.value=e;const a=new Ht(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=bn),new kf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Pa=new w,Nf=new w,Of=new Gt;class di{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Pa.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Of.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new ds,lr=new w;class cc{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],p=s[9],v=s[10],g=s[11],m=s[12],_=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,g-d,b-m).normalize(),n[1].setComponents(c+r,f+l,g+d,b+m).normalize(),n[2].setComponents(c+a,f+u,g+p,b+_).normalize(),n[3].setComponents(c-a,f-u,g-p,b-_).normalize(),n[4].setComponents(c-o,f-h,g-v,b-y).normalize(),e===Bn)n[5].setComponents(c+o,f+h,g+v,b+y).normalize();else if(e===zr)n[5].setComponents(o,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bf(i){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class an extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=t/o,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const _=m*f-a;for(let y=0;y<l;y++){const b=y*h-r;p.push(b,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){const y=_+l*m,b=_+l*(m+1),A=_+1+l*(m+1),C=_+1+l*m;d.push(y,b,C),d.push(b,A,C)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`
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
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,h0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Ff,alphahash_pars_fragment:zf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:$f,aomap_pars_fragment:Xf,batching_pars_vertex:jf,batching_vertex:qf,begin_vertex:Kf,beginnormal_vertex:Yf,bsdfs:Jf,iridescence_fragment:Zf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:cp,cube_uv_reflection_fragment:lp,defaultnormal_vertex:up,displacementmap_pars_vertex:hp,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:_p,envmap_pars_fragment:xp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Lp,envmap_vertex:bp,fog_vertex:Sp,fog_pars_vertex:Mp,fog_fragment:Tp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Ap,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Pp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:kp,lights_phong_pars_fragment:Up,lights_physical_fragment:Np,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:Fp,lights_fragment_end:zp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Wp,map_fragment:$p,map_pars_fragment:Xp,map_particle_fragment:jp,map_particle_pars_fragment:qp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Jp,morphcolor_vertex:Zp,morphnormal_vertex:Qp,morphtarget_pars_vertex:tm,morphtarget_vertex:em,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:um,iridescence_pars_fragment:hm,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:vm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:bm,shadowmap_vertex:Sm,shadowmask_pars_fragment:Mm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:Cm,skinnormal_vertex:Am,specularmap_fragment:wm,specularmap_pars_fragment:Rm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Im,transmission_pars_fragment:Dm,uv_pars_fragment:km,uv_pars_vertex:Um,uv_vertex:Nm,worldpos_vertex:Om,background_vert:Bm,background_frag:Fm,backgroundCube_vert:zm,backgroundCube_frag:Gm,cube_vert:Hm,cube_frag:Vm,depth_vert:Wm,depth_frag:$m,distanceRGBA_vert:Xm,distanceRGBA_frag:jm,equirect_vert:qm,equirect_frag:Km,linedashed_vert:Ym,linedashed_frag:Jm,meshbasic_vert:Zm,meshbasic_frag:Qm,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:c0,meshphysical_frag:l0,meshtoon_vert:u0,meshtoon_frag:h0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:v0},ct={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},En={basic:{uniforms:ze([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ze([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new At(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ze([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ze([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ze([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new At(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ze([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ze([ct.points,ct.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ze([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ze([ct.common,ct.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ze([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ze([ct.sprite,ct.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:ze([ct.common,ct.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:ze([ct.lights,ct.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};En.physical={uniforms:ze([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const ur={r:0,b:0,g:0},li=new pn,_0=new Zt;function x0(i,t,e,n,s,r,a){const o=new At(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const b=p(_);b===null?m(o,c):b&&b.isColor&&(m(b,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){const b=p(y);b&&(b.isCubeTexture||b.mapping===Kr)?(u===void 0&&(u=new Ht(new on(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:cs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),li.copy(y.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(li)),u.material.toneMapped=ne.getTransfer(b.colorSpace)!==ue,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ht(new an(2,2),new ve({name:"BackgroundMaterial",uniforms:cs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(ur,Nu(i)),n.buffers.color.setClear(ur.r,ur.g,ur.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(o,c)},render:v,addToRenderList:g}}function y0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,S,k,R,U){let G=!1;const B=h(R,k,S);r!==B&&(r=B,l(r.object)),G=d(x,R,k,U),G&&p(x,R,k,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(x,S,k,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,S,k){const R=k.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let G=U[S.id];G===void 0&&(G={},U[S.id]=G);let B=G[R];return B===void 0&&(B=f(c()),G[R]=B),B}function f(x){const S=[],k=[],R=[];for(let U=0;U<e;U++)S[U]=0,k[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:k,attributeDivisors:R,object:x,attributes:{},index:null}}function d(x,S,k,R){const U=r.attributes,G=S.attributes;let B=0;const j=k.getAttributes();for(const N in j)if(j[N].location>=0){const nt=U[N];let st=G[N];if(st===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(st=x.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function p(x,S,k,R){const U={},G=S.attributes;let B=0;const j=k.getAttributes();for(const N in j)if(j[N].location>=0){let nt=G[N];nt===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor));const st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),U[N]=st,B++}r.attributes=U,r.attributesNum=B,r.index=R}function v(){const x=r.newAttributes;for(let S=0,k=x.length;S<k;S++)x[S]=0}function g(x){m(x,0)}function m(x,S){const k=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;k[x]=1,R[x]===0&&(i.enableVertexAttribArray(x),R[x]=1),U[x]!==S&&(i.vertexAttribDivisor(x,S),U[x]=S)}function _(){const x=r.newAttributes,S=r.enabledAttributes;for(let k=0,R=S.length;k<R;k++)S[k]!==x[k]&&(i.disableVertexAttribArray(k),S[k]=0)}function y(x,S,k,R,U,G,B){B===!0?i.vertexAttribIPointer(x,S,k,U,G):i.vertexAttribPointer(x,S,k,R,U,G)}function b(x,S,k,R){v();const U=R.attributes,G=k.getAttributes(),B=S.defaultAttributeValues;for(const j in G){const N=G[j];if(N.location>=0){let Q=U[j];if(Q===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const nt=Q.normalized,st=Q.itemSize,Rt=t.get(Q);if(Rt===void 0)continue;const Et=Rt.buffer,D=Rt.type,$=Rt.bytesPerElement,K=D===i.INT||D===i.UNSIGNED_INT||Q.gpuType===Qo;if(Q.isInterleavedBufferAttribute){const tt=Q.data,yt=tt.stride,lt=Q.offset;if(tt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<N.locationSize;Ot++)m(N.location+Ot,tt.meshPerAttribute);x.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ot=0;Ot<N.locationSize;Ot++)g(N.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Ot=0;Ot<N.locationSize;Ot++)y(N.location+Ot,st/N.locationSize,D,nt,yt*$,(lt+st/N.locationSize*Ot)*$,K)}else{if(Q.isInstancedBufferAttribute){for(let tt=0;tt<N.locationSize;tt++)m(N.location+tt,Q.meshPerAttribute);x.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let tt=0;tt<N.locationSize;tt++)g(N.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let tt=0;tt<N.locationSize;tt++)y(N.location+tt,st/N.locationSize,D,nt,st*$,st/N.locationSize*tt*$,K)}}else if(B!==void 0){const nt=B[j];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(N.location,nt);break;case 3:i.vertexAttrib3fv(N.location,nt);break;case 4:i.vertexAttrib4fv(N.location,nt);break;default:i.vertexAttrib1fv(N.location,nt)}}}}_()}function A(){P();for(const x in n){const S=n[x];for(const k in S){const R=S[k];for(const U in R)u(R[U].object),delete R[U];delete S[k]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const S=n[x.id];for(const k in S){const R=S[k];for(const U in R)u(R[U].object),delete R[U];delete S[k]}delete n[x.id]}function E(x){for(const S in n){const k=n[S];if(k[x.id]===void 0)continue;const R=k[x.id];for(const U in R)u(R[U].object),delete R[U];delete k[x.id]}}function P(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function b0(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v];for(let v=0;v<f.length;v++)e.update(p,n,f[v])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function S0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const P=E===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!P)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:C}}function M0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new di,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{const _=r?0:n,y=_*4;let b=m.clippingState||null;c.value=b,b=u(p,f,y,d);for(let A=0;A!==y;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=d;y!==v;++y,b+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function T0(i){let t=new WeakMap;function e(a,o){return o===co?a.mapping=is:o===lo&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===co||o===lo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Uf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class lc extends Ou{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ji=4,sl=[.125,.215,.35,.446,.526,.582],mi=20,La=new lc,rl=new At;let Ia=null,Da=0,ka=0,Ua=!1;const fi=(1+Math.sqrt(5))/2,Vi=1/fi,al=[new w(-fi,Vi,0),new w(fi,Vi,0),new w(-Vi,0,fi),new w(Vi,0,fi),new w(0,fi,-Vi),new w(0,fi,Vi),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class Fo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Da,ka),this._renderer.xr.enabled=Ua,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:An,format:Mn,colorSpace:$n,depthBuffer:!1},s=ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,s){const o=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(rl),u.toneMapping=zn,u.autoClear=!1;const d=new Jr({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),p=new Ht(new on,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(rl),v=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):_===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const y=this._cubeSize;hr(s,_*y,m>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(p,o),u.render(t,o)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,La)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=al[(s-r-1)%al.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mi-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):mi;g>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mi}`);const m=[];let _=0;for(let E=0;E<mi;++E){const P=E/v,I=Math.exp(-P*P/2);m.push(I),E===0?_+=I:E<g&&(_+=2*I)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const b=this._sizeLods[s],A=3*b*(s>y-Ji?s-y+Ji:0),C=4*(this._cubeSize-b);hr(e,A,C,3*b,2*b),c.setRenderTarget(e),c.render(h,La)}}function E0(i){const t=[],e=[],n=[];let s=i;const r=i-Ji+1+sl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ji?c=sl[a-i+Ji-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),y=new Float32Array(g*p*d),b=new Float32Array(m*p*d);for(let C=0;C<d;C++){const E=C%3*2/3-1,P=C>2?0:-1,I=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];_.set(I,v*p*C),y.set(f,g*p*C);const x=[C,C,C,C,C,C];b.set(x,m*p*C)}const A=new fe;A.setAttribute("position",new Ve(_,v)),A.setAttribute("uv",new Ve(y,g)),A.setAttribute("faceIndex",new Ve(b,m)),t.push(A),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ol(i,t,e){const n=new fn(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){const n=new Float32Array(mi),s=new w(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function cl(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ll(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function A0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===co||c===lo,u=c===is||c===ss;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Fo(i)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Fo(i)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function w0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R0(i,t,e,n){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER);const d=h.morphAttributes;for(const p in d){const v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,b=_.length;y<b;y+=3){const A=_[y+0],C=_[y+1],E=_[y+2];f.push(A,C,C,E,E,A)}}else if(p!==void 0){const _=p.array;v=p.version;for(let y=0,b=_.length/3-1;y<b;y+=3){const A=y+0,C=y+1,E=y+2;f.push(A,C,C,E,E,A)}}else return;const g=new(wu(f)?Uu:ku)(f,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function P0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_];for(let _=0;_<v.length;_++)e.update(m,n,v[_])}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function L0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I0(i,t,e){const n=new WeakMap,s=new re;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let A=o.attributes.position.count*b,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*C*4*h),P=new Pu(E,A,C,h);P.type=Cn,P.needsUpdate=!0;const I=b*4;for(let S=0;S<h;S++){const k=m[S],R=_[S],U=y[S],G=A*C*4*S;for(let B=0;B<k.count;B++){const j=B*I;p===!0&&(s.fromBufferAttribute(k,B),E[G+j+0]=s.x,E[G+j+1]=s.y,E[G+j+2]=s.z,E[G+j+3]=0),v===!0&&(s.fromBufferAttribute(R,B),E[G+j+4]=s.x,E[G+j+5]=s.y,E[G+j+6]=s.z,E[G+j+7]=0),g===!0&&(s.fromBufferAttribute(U,B),E[G+j+8]=s.x,E[G+j+9]=s.y,E[G+j+10]=s.z,E[G+j+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new rt(A,C)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function D0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class zu extends ke{constructor(t,e,n,s,r,a,o,c,l,u=Zi){if(u!==Zi&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zi&&(n=Si),n===void 0&&u===as&&(n=rs),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=c!==void 0?c:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gu=new ke,ul=new zu(1,1),Hu=new Pu,Vu=new yf,Wu=new Bu,hl=[],dl=[],fl=new Float32Array(16),pl=new Float32Array(9),ml=new Float32Array(4);function fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=hl[s];if(r===void 0&&(r=new Float32Array(s),hl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zr(i,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function B0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(Se(e,n))return;ml.set(n),i.uniformMatrix2fv(this.addr,!1,ml),Me(e,n)}}function F0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(Se(e,n))return;pl.set(n),i.uniformMatrix3fv(this.addr,!1,pl),Me(e,n)}}function z0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(Se(e,n))return;fl.set(n),i.uniformMatrix4fv(this.addr,!1,fl),Me(e,n)}}function G0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function $0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function K0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=Au,r=ul):r=Gu,e.setTexture2D(t||r,s)}function Y0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function J0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wu,s)}function Z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function Q0(i){switch(i){case 5126:return k0;case 35664:return U0;case 35665:return N0;case 35666:return O0;case 35674:return B0;case 35675:return F0;case 35676:return z0;case 5124:case 35670:return G0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return $0;case 36294:return X0;case 36295:return j0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return Z0}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){const e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){const e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){const e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){const e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){const e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){const e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function cg(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function ug(i,t){i.uniform4iv(this.addr,t)}function hg(i,t){i.uniform1uiv(this.addr,t)}function dg(i,t){i.uniform2uiv(this.addr,t)}function fg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gu,r[a])}function gg(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vu,r[a])}function vg(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wu,r[a])}function _g(i,t,e){const n=this.cache,s=t.length,r=Zr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function xg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return ug;case 5125:return hg;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return _g}}class yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q0(e.type)}}class bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}}class Sg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function gl(i,t){i.seq.push(t),i.map[t.id]=t}function Mg(i,t,e){const n=i.name,s=n.length;for(Na.lastIndex=0;;){const r=Na.exec(n),a=Na.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gl(e,l===void 0?new yg(o,i,t):new bg(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Sg(o),gl(e,h)),e=h}}}class wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Mg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tg=37297;let Eg=0;function Cg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ag(i){const t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(i);let n;switch(t===e?n="":t===Fr&&e===Br?n="LinearDisplayP3ToLinearSRGB":t===Br&&e===Fr&&(n="LinearSRGBToLinearDisplayP3"),i){case $n:case Yr:return[n,"LinearTransferOETF"];case Ge:case ac:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _l(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cg(i.getShaderSource(t),a)}else return s}function wg(i,t){const e=Ag(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Rg(i,t){let e;switch(t){case Pd:e="Linear";break;case Ld:e="Reinhard";break;case Id:e="Cineon";break;case Dd:e="ACESFilmic";break;case Ud:e="AgX";break;case Nd:e="Neutral";break;case kd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dr=new w;function Pg(){ne.getLuminanceCoefficients(dr);const i=dr.x.toFixed(4),t=dr.y.toFixed(4),e=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function Ig(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ps(i){return i!==""}function xl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(i){return i.replace(kg,Ng)}const Ug=new Map;function Ng(i,t){let e=zt[t];if(e===void 0){const n=Ug.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zo(e)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(i){return i.replace(Og,Bg)}function Bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mu:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Fg(e),l=zg(e),u=Gg(e),h=Hg(e),f=Vg(e),d=Lg(e),p=Ig(r),v=s.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ps).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ps).join(`
`),m.length>0&&(m+=`
`)):(g=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),m=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?zt.tonemapping_pars_fragment:"",e.toneMapping!==zn?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=zo(a),a=xl(a,e),a=yl(a,e),o=zo(o),o=xl(o,e),o=yl(o,e),a=bl(a),o=bl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+g+a,b=_+m+o,A=vl(s,s.VERTEX_SHADER,y),C=vl(s,s.FRAGMENT_SHADER,b);s.attachShader(v,A),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(S){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(A).trim(),U=s.getShaderInfoLog(C).trim();let G=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,C);else{const j=_l(s,A,"vertex"),N=_l(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+j+`
`+N)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(R===""||U==="")&&(B=!1);B&&(S.diagnostics={runnable:G,programLog:k,vertexShader:{log:R,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(A),s.deleteShader(C),P=new wr(s,v),I=Dg(s,v)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let I;this.getAttributes=function(){return I===void 0&&E(this),I};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Tg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}let $g=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jg(t),e.set(t,n)),n}}class jg{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}}function qg(i,t,e,n,s,r,a){const o=new Iu,c=new Xg,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,k,R,U){const G=R.fog,B=U.geometry,j=x.isMeshStandardMaterial?R.environment:null,N=(x.isMeshStandardMaterial?e:t).get(x.envMap||j),Q=N&&N.mapping===Kr?N.image.height:null,nt=v[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Rt=st!==void 0?st.length:0;let Et=0;B.morphAttributes.position!==void 0&&(Et=1),B.morphAttributes.normal!==void 0&&(Et=2),B.morphAttributes.color!==void 0&&(Et=3);let D,$,K,tt;if(nt){const je=En[nt];D=je.vertexShader,$=je.fragmentShader}else D=x.vertexShader,$=x.fragmentShader,c.update(x),K=c.getVertexShaderID(x),tt=c.getFragmentShaderID(x);const yt=i.getRenderTarget(),lt=U.isInstancedMesh===!0,Ot=U.isBatchedMesh===!0,Wt=!!x.map,Ft=!!x.matcap,O=!!N,Ne=!!x.aoMap,Xt=!!x.lightMap,Yt=!!x.bumpMap,Dt=!!x.normalMap,ce=!!x.displacementMap,Nt=!!x.emissiveMap,L=!!x.metalnessMap,M=!!x.roughnessMap,V=x.anisotropy>0,Z=x.clearcoat>0,it=x.dispersion>0,J=x.iridescence>0,Mt=x.sheen>0,ut=x.transmission>0,gt=V&&!!x.anisotropyMap,Jt=Z&&!!x.clearcoatMap,at=Z&&!!x.clearcoatNormalMap,vt=Z&&!!x.clearcoatRoughnessMap,kt=J&&!!x.iridescenceMap,Ut=J&&!!x.iridescenceThicknessMap,_t=Mt&&!!x.sheenColorMap,jt=Mt&&!!x.sheenRoughnessMap,Bt=!!x.specularMap,oe=!!x.specularColorMap,F=!!x.specularIntensityMap,pt=ut&&!!x.transmissionMap,q=ut&&!!x.thicknessMap,et=!!x.gradientMap,ht=!!x.alphaMap,mt=x.alphaTest>0,qt=!!x.alphaHash,xe=!!x.extensions;let Xe=zn;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const Qt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:D,fragmentShader:$,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&U._colorsTexture!==null,instancing:lt,instancingColor:lt&&U.instanceColor!==null,instancingMorph:lt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:$n,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:Ft,envMap:O,envMapMode:O&&N.mapping,envMapCubeUVHeight:Q,aoMap:Ne,lightMap:Xt,bumpMap:Yt,normalMap:Dt,displacementMap:d&&ce,emissiveMap:Nt,normalMapObjectSpace:Dt&&x.normalMapType===zd,normalMapTangentSpace:Dt&&x.normalMapType===Cu,metalnessMap:L,roughnessMap:M,anisotropy:V,anisotropyMap:gt,clearcoat:Z,clearcoatMap:Jt,clearcoatNormalMap:at,clearcoatRoughnessMap:vt,dispersion:it,iridescence:J,iridescenceMap:kt,iridescenceThicknessMap:Ut,sheen:Mt,sheenColorMap:_t,sheenRoughnessMap:jt,specularMap:Bt,specularColorMap:oe,specularIntensityMap:F,transmission:ut,transmissionMap:pt,thicknessMap:q,gradientMap:et,opaque:x.transparent===!1&&x.blending===xi&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:qt,combine:x.combine,mapUv:Wt&&g(x.map.channel),aoMapUv:Ne&&g(x.aoMap.channel),lightMapUv:Xt&&g(x.lightMap.channel),bumpMapUv:Yt&&g(x.bumpMap.channel),normalMapUv:Dt&&g(x.normalMap.channel),displacementMapUv:ce&&g(x.displacementMap.channel),emissiveMapUv:Nt&&g(x.emissiveMap.channel),metalnessMapUv:L&&g(x.metalnessMap.channel),roughnessMapUv:M&&g(x.roughnessMap.channel),anisotropyMapUv:gt&&g(x.anisotropyMap.channel),clearcoatMapUv:Jt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:jt&&g(x.sheenRoughnessMap.channel),specularMapUv:Bt&&g(x.specularMap.channel),specularColorMapUv:oe&&g(x.specularColorMap.channel),specularIntensityMapUv:F&&g(x.specularIntensityMap.channel),transmissionMapUv:pt&&g(x.transmissionMap.channel),thicknessMapUv:q&&g(x.thicknessMap.channel),alphaMapUv:ht&&g(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Dt||V),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Wt||ht),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===He,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const k in x.defines)S.push(k),S.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(y(S,x),b(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function y(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function b(x,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),x.push(o.mask)}function A(x){const S=v[x.type];let k;if(S){const R=En[S];k=Hr.clone(R.uniforms)}else k=x.uniforms;return k}function C(x,S){let k;for(let R=0,U=u.length;R<U;R++){const G=u[R];if(G.cacheKey===S){k=G,++k.usedTimes;break}}return k===void 0&&(k=new Wg(i,S,x,r),u.push(k)),k}function E(x){if(--x.usedTimes===0){const S=u.indexOf(x);u[S]=u[u.length-1],u.pop(),x.destroy()}}function P(x){c.remove(x)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:A,acquireProgram:C,releaseProgram:E,releaseShaderCache:P,programs:u,dispose:I}}function Kg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ml(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function o(h,f,d,p,v,g){const m=a(h,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,f,d,p,v,g){const m=a(h,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||Yg),n.length>1&&n.sort(f||Ml),s.length>1&&s.sort(f||Ml)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Jg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tl,i.set(n,[a])):s>=r.length?(a=new Tl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new At};break;case"SpotLight":e={position:new w,direction:new w,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function Qg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){const t=new Zg,e=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);const s=new w,r=new Zt,a=new Zt;function o(l){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,y=0,b=0,A=0,C=0,E=0;l.sort(ev);for(let I=0,x=l.length;I<x;I++){const S=l[I],k=S.color,R=S.intensity,U=S.distance,G=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=k.r*R,h+=k.g*R,f+=k.b*R;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],R);E++}else if(S.isDirectionalLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const j=S.shadow,N=e.get(S);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=S.shadow.matrix,_++}n.directional[d]=B,d++}else if(S.isSpotLight){const B=t.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(k).multiplyScalar(R),B.distance=U,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[v]=B;const j=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,j.updateMatrices(S),S.castShadow&&C++),n.spotLightMatrix[v]=j.matrix,S.castShadow){const N=e.get(S);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=G,b++}v++}else if(S.isRectAreaLight){const B=t.get(S);B.color.copy(k).multiplyScalar(R),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=B,g++}else if(S.isPointLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){const j=S.shadow,N=e.get(S);N.shadowIntensity=j.intensity,N.shadowBias=j.bias,N.shadowNormalBias=j.normalBias,N.shadowRadius=j.radius,N.shadowMapSize=j.mapSize,N.shadowCameraNear=j.camera.near,N.shadowCameraFar=j.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=S.shadow.matrix,y++}n.point[p]=B,p++}else if(S.isHemisphereLight){const B=t.get(S);B.skyColor.copy(S.color).multiplyScalar(R),B.groundColor.copy(S.groundColor).multiplyScalar(R),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==b||P.numSpotMaps!==A||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,P.directionalLength=d,P.pointLength=p,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=b,P.numSpotMaps=A,P.numLightProbes=E,n.version=tv++)}function c(l,u){let h=0,f=0,d=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const y=l[m];if(y.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(y.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const b=n.rectArea[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function El(i){const t=new nv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function iv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new El(i),t.set(s,[o])):r>=a.length?(o=new El(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class sv extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rv extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`;function cv(i,t,e){let n=new cc;const s=new rt,r=new rt,a=new re,o=new sv({depthPacking:Fd}),c=new rv,l={},u=e.maxTextureSize,h={[Hn]:He,[He]:Hn,[Ce]:Ce},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:av,fragmentShader:ov}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new fe;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ht(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let m=this.type;this.render=function(C,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const I=i.getRenderTarget(),x=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Fn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const R=m!==Nn&&this.type===Nn,U=m===Nn&&this.type!==Nn;for(let G=0,B=C.length;G<B;G++){const j=C[G],N=j.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const Q=N.getFrameExtents();if(s.multiply(Q),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y)),N.map===null||R===!0||U===!0){const st=this.type!==Nn?{minFilter:Je,magFilter:Je}:{};N.map!==null&&N.map.dispose(),N.map=new fn(s.x,s.y,st),N.map.texture.name=j.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const nt=N.getViewportCount();for(let st=0;st<nt;st++){const Rt=N.getViewport(st);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),k.viewport(a),N.updateMatrices(j,st),n=N.getFrustum(),b(E,P,N.camera,j,this.type)}N.isPointLightShadow!==!0&&this.type===Nn&&_(N,P),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,x,S)};function _(C,E){const P=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,P,d,v,null)}function y(C,E,P,I){let x=null;const S=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)x=S;else if(x=P.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const k=x.uuid,R=E.uuid;let U=l[k];U===void 0&&(U={},l[k]=U);let G=U[R];G===void 0&&(G=x.clone(),U[R]=G,E.addEventListener("dispose",A)),x=G}if(x.visible=E.visible,x.wireframe=E.wireframe,I===Nn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:h[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=i.properties.get(x);k.light=P}return x}function b(C,E,P,I,x){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Nn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const R=t.update(C),U=C.material;if(Array.isArray(U)){const G=R.groups;for(let B=0,j=G.length;B<j;B++){const N=G[B],Q=U[N.materialIndex];if(Q&&Q.visible){const nt=y(C,Q,I,x);C.onBeforeShadow(i,C,E,P,R,nt,N),i.renderBufferDirect(P,null,R,nt,C,N),C.onAfterShadow(i,C,E,P,R,nt,N)}}}else if(U.visible){const G=y(C,U,I,x);C.onBeforeShadow(i,C,E,P,R,G,null),i.renderBufferDirect(P,null,R,G,C,null),C.onAfterShadow(i,C,E,P,R,G,null)}}const k=C.children;for(let R=0,U=k.length;R<U;R++)b(k[R],E,P,I,x)}function A(C){C.target.removeEventListener("dispose",A);for(const P in l){const I=l[P],x=C.target.uuid;x in I&&(I[x].dispose(),delete I[x])}}}const lv={[eo]:no,[io]:ao,[so]:oo,[ns]:ro,[no]:eo,[ao]:io,[oo]:so,[ro]:ns};function uv(i){function t(){let F=!1;const pt=new re;let q=null;const et=new re(0,0,0,0);return{setMask:function(ht){q!==ht&&!F&&(i.colorMask(ht,ht,ht,ht),q=ht)},setLocked:function(ht){F=ht},setClear:function(ht,mt,qt,xe,Xe){Xe===!0&&(ht*=xe,mt*=xe,qt*=xe),pt.set(ht,mt,qt,xe),et.equals(pt)===!1&&(i.clearColor(ht,mt,qt,xe),et.copy(pt))},reset:function(){F=!1,q=null,et.set(-1,0,0,0)}}}function e(){let F=!1,pt=!1,q=null,et=null,ht=null;return{setReversed:function(mt){pt=mt},setTest:function(mt){mt?K(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(mt){q!==mt&&!F&&(i.depthMask(mt),q=mt)},setFunc:function(mt){if(pt&&(mt=lv[mt]),et!==mt){switch(mt){case eo:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){F=mt},setClear:function(mt){ht!==mt&&(i.clearDepth(mt),ht=mt)},reset:function(){F=!1,q=null,et=null,ht=null}}}function n(){let F=!1,pt=null,q=null,et=null,ht=null,mt=null,qt=null,xe=null,Xe=null;return{setTest:function(Qt){F||(Qt?K(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Qt){pt!==Qt&&!F&&(i.stencilMask(Qt),pt=Qt)},setFunc:function(Qt,je,Rn){(q!==Qt||et!==je||ht!==Rn)&&(i.stencilFunc(Qt,je,Rn),q=Qt,et=je,ht=Rn)},setOp:function(Qt,je,Rn){(mt!==Qt||qt!==je||xe!==Rn)&&(i.stencilOp(Qt,je,Rn),mt=Qt,qt=je,xe=Rn)},setLocked:function(Qt){F=Qt},setClear:function(Qt){Xe!==Qt&&(i.clearStencil(Qt),Xe=Qt)},reset:function(){F=!1,pt=null,q=null,et=null,ht=null,mt=null,qt=null,xe=null,Xe=null}}}const s=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap;let l={},u={},h=new WeakMap,f=[],d=null,p=!1,v=null,g=null,m=null,_=null,y=null,b=null,A=null,C=new At(0,0,0),E=0,P=!1,I=null,x=null,S=null,k=null,R=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,B=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=B>=1):j.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=B>=2);let N=null,Q={};const nt=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),Rt=new re().fromArray(nt),Et=new re().fromArray(st);function D(F,pt,q,et){const ht=new Uint8Array(4),mt=i.createTexture();i.bindTexture(F,mt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<q;qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(pt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return mt}const $={};$[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),K(i.DEPTH_TEST),r.setFunc(ns),Xt(!1),Yt(Uc),K(i.CULL_FACE),O(Fn);function K(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function tt(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function yt(F,pt){return u[F]!==pt?(i.bindFramebuffer(F,pt),u[F]=pt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function lt(F,pt){let q=f,et=!1;if(F){q=h.get(pt),q===void 0&&(q=[],h.set(pt,q));const ht=F.textures;if(q.length!==ht.length||q[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,qt=ht.length;mt<qt;mt++)q[mt]=i.COLOR_ATTACHMENT0+mt;q.length=ht.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function Ot(F){return d!==F?(i.useProgram(F),d=F,!0):!1}const Wt={[pi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Wt[fd]=i.MIN,Wt[pd]=i.MAX;const Ft={[md]:i.ZERO,[gd]:i.ONE,[vd]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[xd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[to]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function O(F,pt,q,et,ht,mt,qt,xe,Xe,Qt){if(F===Fn){p===!0&&(tt(i.BLEND),p=!1);return}if(p===!1&&(K(i.BLEND),p=!0),F!==ud){if(F!==v||Qt!==P){if((g!==pi||y!==pi)&&(i.blendEquation(i.FUNC_ADD),g=pi,y=pi),Qt)switch(F){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,_=null,b=null,A=null,C.set(0,0,0),E=0,v=F,P=Qt}return}ht=ht||pt,mt=mt||q,qt=qt||et,(pt!==g||ht!==y)&&(i.blendEquationSeparate(Wt[pt],Wt[ht]),g=pt,y=ht),(q!==m||et!==_||mt!==b||qt!==A)&&(i.blendFuncSeparate(Ft[q],Ft[et],Ft[mt],Ft[qt]),m=q,_=et,b=mt,A=qt),(xe.equals(C)===!1||Xe!==E)&&(i.blendColor(xe.r,xe.g,xe.b,Xe),C.copy(xe),E=Xe),v=F,P=!1}function Ne(F,pt){F.side===Ce?tt(i.CULL_FACE):K(i.CULL_FACE);let q=F.side===He;pt&&(q=!q),Xt(q),F.blending===xi&&F.transparent===!1?O(Fn):O(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Yt(F){F!==cd?(K(i.CULL_FACE),F!==x&&(F===Uc?i.cullFace(i.BACK):F===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),x=F}function Dt(F){F!==S&&(G&&i.lineWidth(F),S=F)}function ce(F,pt,q){F?(K(i.POLYGON_OFFSET_FILL),(k!==pt||R!==q)&&(i.polygonOffset(pt,q),k=pt,R=q)):tt(i.POLYGON_OFFSET_FILL)}function Nt(F){F?K(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function L(F){F===void 0&&(F=i.TEXTURE0+U-1),N!==F&&(i.activeTexture(F),N=F)}function M(F,pt,q){q===void 0&&(N===null?q=i.TEXTURE0+U-1:q=N);let et=Q[q];et===void 0&&(et={type:void 0,texture:void 0},Q[q]=et),(et.type!==F||et.texture!==pt)&&(N!==q&&(i.activeTexture(q),N=q),i.bindTexture(F,pt||$[F]),et.type=F,et.texture=pt)}function V(){const F=Q[N];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){Rt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Rt.copy(F))}function _t(F){Et.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Et.copy(F))}function jt(F,pt){let q=c.get(pt);q===void 0&&(q=new WeakMap,c.set(pt,q));let et=q.get(F);et===void 0&&(et=i.getUniformBlockIndex(pt,F.name),q.set(F,et))}function Bt(F,pt){const et=c.get(pt).get(F);o.get(pt)!==et&&(i.uniformBlockBinding(pt,et,F.__bindingPointIndex),o.set(pt,et))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},N=null,Q={},u={},h=new WeakMap,f=[],d=null,p=!1,v=null,g=null,m=null,_=null,y=null,b=null,A=null,C=new At(0,0,0),E=0,P=!1,I=null,x=null,S=null,k=null,R=null,Rt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:K,disable:tt,bindFramebuffer:yt,drawBuffers:lt,useProgram:Ot,setBlending:O,setMaterial:Ne,setFlipSided:Xt,setCullFace:Yt,setLineWidth:Dt,setPolygonOffset:ce,setScissorTest:Nt,activeTexture:L,bindTexture:M,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:it,texImage2D:vt,texImage3D:kt,updateUBOMapping:jt,uniformBlockBinding:Bt,texStorage2D:Jt,texStorage3D:at,texSubImage2D:J,texSubImage3D:Mt,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Ut,viewport:_t,reset:oe}}function Cl(i,t,e,n){const s=hv(n);switch(e){case yu:return i*t;case Su:return i*t;case Mu:return i*t*2;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Tu:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case Sr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(t,8)/4;case ho:case po:return Math.max(i,8)*Math.max(t,8)/2;case go:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cr:case Do:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eu:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hv(i){switch(i){case Vn:case vu:return{byteLength:1,components:1};case Ns:case _u:case An:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Si:case Qo:case Cn:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,M){return d?new OffscreenCanvas(L,M):Gr("canvas")}function v(L,M,V){let Z=1;const it=Nt(L);if((it.width>V||it.height>V)&&(Z=V/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(Z*it.width),Mt=Math.floor(Z*it.height);h===void 0&&(h=p(J,Mt));const ut=M?p(J,Mt):h;return ut.width=J,ut.height=Mt,ut.getContext("2d").drawImage(L,0,0,J,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Mt+")."),ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function g(L){return L.generateMipmaps&&L.minFilter!==Je&&L.minFilter!==bn}function m(L){i.generateMipmap(L)}function _(L,M,V,Z,it=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=M;if(M===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),M===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),M===i.RGBA){const Mt=it?Or:ne.getTransfer(Z);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Mt===ue?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(L,M){let V;return L?M===null||M===Si||M===rs?V=i.DEPTH24_STENCIL8:M===Cn?V=i.DEPTH32F_STENCIL8:M===Ns&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Si||M===rs?V=i.DEPTH_COMPONENT24:M===Cn?V=i.DEPTH_COMPONENT32F:M===Ns&&(V=i.DEPTH_COMPONENT16),V}function b(L,M){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Je&&L.minFilter!==bn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function A(L){const M=L.target;M.removeEventListener("dispose",A),E(M),M.isVideoTexture&&u.delete(M)}function C(L){const M=L.target;M.removeEventListener("dispose",C),I(M)}function E(L){const M=n.get(L);if(M.__webglInit===void 0)return;const V=L.source,Z=f.get(V);if(Z){const it=Z[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&P(L),Object.keys(Z).length===0&&f.delete(V)}n.remove(L)}function P(L){const M=n.get(L);i.deleteTexture(M.__webglTexture);const V=L.source,Z=f.get(V);delete Z[M.__cacheKey],a.memory.textures--}function I(L){const M=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let it=0;it<M.__webglFramebuffer[Z].length;it++)i.deleteFramebuffer(M.__webglFramebuffer[Z][it]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=L.textures;for(let Z=0,it=V.length;Z<it;Z++){const J=n.get(V[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(L)}let x=0;function S(){x=0}function k(){const L=x;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),x+=1,L}function R(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function U(L,M){const V=n.get(L);if(L.isVideoTexture&&Dt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(V,L,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function G(L,M){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Et(V,L,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function B(L,M){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Et(V,L,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function j(L,M){const V=n.get(L);if(L.version>0&&V.__version!==L.version){D(V,L,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const N={[Nr]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Q={[Je]:i.NEAREST,[Od]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},nt={[Gd]:i.NEVER,[jd]:i.ALWAYS,[Hd]:i.LESS,[Au]:i.LEQUAL,[Vd]:i.EQUAL,[Xd]:i.GEQUAL,[Wd]:i.GREATER,[$d]:i.NOTEQUAL};function st(L,M){if(M.type===Cn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===bn||M.magFilter===la||M.magFilter===$s||M.magFilter===_i||M.minFilter===bn||M.minFilter===la||M.minFilter===$s||M.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,N[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,N[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,N[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Q[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,nt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Je||M.minFilter!==$s&&M.minFilter!==_i||M.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(L,M){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",A));const Z=M.source;let it=f.get(Z);it===void 0&&(it={},f.set(Z,it));const J=R(M);if(J!==L.__cacheKey){it[J]===void 0&&(it[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[J].usedTimes++;const Mt=it[L.__cacheKey];Mt!==void 0&&(it[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&P(M)),L.__cacheKey=J,L.__webglTexture=it[J].texture}return V}function Et(L,M,V){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);const it=Rt(L,M),J=M.source;e.bindTexture(Z,L.__webglTexture,i.TEXTURE0+V);const Mt=n.get(J);if(J.version!==Mt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const ut=ne.getPrimaries(ne.workingColorSpace),gt=M.colorSpace===Qn?null:ne.getPrimaries(M.colorSpace),Jt=M.colorSpace===Qn||ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let at=v(M.image,!1,s.maxTextureSize);at=ce(M,at);const vt=r.convert(M.format,M.colorSpace),kt=r.convert(M.type);let Ut=_(M.internalFormat,vt,kt,M.colorSpace,M.isVideoTexture);st(Z,M);let _t;const jt=M.mipmaps,Bt=M.isVideoTexture!==!0,oe=Mt.__version===void 0||it===!0,F=J.dataReady,pt=b(M,at);if(M.isDepthTexture)Ut=y(M.format===as,M.type),oe&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ut,at.width,at.height,0,vt,kt,null));else if(M.isDataTexture)if(jt.length>0){Bt&&oe&&e.texStorage2D(i.TEXTURE_2D,pt,Ut,jt[0].width,jt[0].height);for(let q=0,et=jt.length;q<et;q++)_t=jt[q],Bt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,kt,_t.data):e.texImage2D(i.TEXTURE_2D,q,Ut,_t.width,_t.height,0,vt,kt,_t.data);M.generateMipmaps=!1}else Bt?(oe&&e.texStorage2D(i.TEXTURE_2D,pt,Ut,at.width,at.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,vt,kt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,at.width,at.height,0,vt,kt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Bt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ut,jt[0].width,jt[0].height,at.depth);for(let q=0,et=jt.length;q<et;q++)if(_t=jt[q],M.format!==Mn)if(vt!==null)if(Bt){if(F)if(M.layerUpdates.size>0){const ht=Cl(_t.width,_t.height,M.format,M.type);for(const mt of M.layerUpdates){const qt=_t.data.subarray(mt*ht/_t.data.BYTES_PER_ELEMENT,(mt+1)*ht/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,mt,_t.width,_t.height,1,vt,qt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,at.depth,vt,_t.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ut,_t.width,_t.height,at.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,at.depth,vt,kt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Ut,_t.width,_t.height,at.depth,0,vt,kt,_t.data)}else{Bt&&oe&&e.texStorage2D(i.TEXTURE_2D,pt,Ut,jt[0].width,jt[0].height);for(let q=0,et=jt.length;q<et;q++)_t=jt[q],M.format!==Mn?vt!==null?Bt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,kt,_t.data):e.texImage2D(i.TEXTURE_2D,q,Ut,_t.width,_t.height,0,vt,kt,_t.data)}else if(M.isDataArrayTexture)if(Bt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ut,at.width,at.height,at.depth),F)if(M.layerUpdates.size>0){const q=Cl(at.width,at.height,M.format,M.type);for(const et of M.layerUpdates){const ht=at.data.subarray(et*q/at.data.BYTES_PER_ELEMENT,(et+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,vt,kt,ht)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,vt,kt,at.data);else if(M.isData3DTexture)Bt?(oe&&e.texStorage3D(i.TEXTURE_3D,pt,Ut,at.width,at.height,at.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,vt,kt,at.data);else if(M.isFramebufferTexture){if(oe)if(Bt)e.texStorage2D(i.TEXTURE_2D,pt,Ut,at.width,at.height);else{let q=at.width,et=at.height;for(let ht=0;ht<pt;ht++)e.texImage2D(i.TEXTURE_2D,ht,Ut,q,et,0,vt,kt,null),q>>=1,et>>=1}}else if(jt.length>0){if(Bt&&oe){const q=Nt(jt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ut,q.width,q.height)}for(let q=0,et=jt.length;q<et;q++)_t=jt[q],Bt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt,kt,_t):e.texImage2D(i.TEXTURE_2D,q,Ut,vt,kt,_t);M.generateMipmaps=!1}else if(Bt){if(oe){const q=Nt(at);e.texStorage2D(i.TEXTURE_2D,pt,Ut,q.width,q.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ut,vt,kt,at);g(M)&&m(Z),Mt.__version=J.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function D(L,M,V){if(M.image.length!==6)return;const Z=Rt(L,M),it=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const J=n.get(it);if(it.version!==J.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);const Mt=ne.getPrimaries(ne.workingColorSpace),ut=M.colorSpace===Qn?null:ne.getPrimaries(M.colorSpace),gt=M.colorSpace===Qn||Mt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,vt=[];for(let et=0;et<6;et++)!Jt&&!at?vt[et]=v(M.image[et],!0,s.maxCubemapSize):vt[et]=at?M.image[et].image:M.image[et],vt[et]=ce(M,vt[et]);const kt=vt[0],Ut=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),jt=_(M.internalFormat,Ut,_t,M.colorSpace),Bt=M.isVideoTexture!==!0,oe=J.__version===void 0||Z===!0,F=it.dataReady;let pt=b(M,kt);st(i.TEXTURE_CUBE_MAP,M);let q;if(Jt){Bt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,jt,kt.width,kt.height);for(let et=0;et<6;et++){q=vt[et].mipmaps;for(let ht=0;ht<q.length;ht++){const mt=q[ht];M.format!==Mn?Ut!==null?Bt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,0,0,mt.width,mt.height,Ut,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,0,0,mt.width,mt.height,Ut,_t,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,jt,mt.width,mt.height,0,Ut,_t,mt.data)}}}else{if(q=M.mipmaps,Bt&&oe){q.length>0&&pt++;const et=Nt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,jt,et.width,et.height)}for(let et=0;et<6;et++)if(at){Bt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,vt[et].width,vt[et].height,Ut,_t,vt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,vt[et].width,vt[et].height,0,Ut,_t,vt[et].data);for(let ht=0;ht<q.length;ht++){const qt=q[ht].image[et].image;Bt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,0,0,qt.width,qt.height,Ut,_t,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,jt,qt.width,qt.height,0,Ut,_t,qt.data)}}else{Bt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,_t,vt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Ut,_t,vt[et]);for(let ht=0;ht<q.length;ht++){const mt=q[ht];Bt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,0,0,Ut,_t,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,jt,Ut,_t,mt.image[et])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),J.__version=it.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function $(L,M,V,Z,it,J){const Mt=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),gt=_(V.internalFormat,Mt,ut,V.colorSpace);if(!n.get(M).__hasExternalTextures){const at=Math.max(1,M.width>>J),vt=Math.max(1,M.height>>J);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,J,gt,at,vt,M.depth,0,Mt,ut,null):e.texImage2D(it,J,gt,at,vt,0,Mt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,it,n.get(V).__webglTexture,0,Xt(M)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,it,n.get(V).__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(L,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){const Z=M.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,J=y(M.stencilBuffer,it),Mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Xt(M);Yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,J,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,L)}else{const Z=M.textures;for(let it=0;it<Z.length;it++){const J=Z[it],Mt=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),gt=_(J.internalFormat,Mt,ut,J.colorSpace),Jt=Xt(M);V&&Yt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,gt,M.width,M.height):Yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,gt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);const Z=n.get(M.depthTexture).__webglTexture,it=Xt(M);if(M.depthTexture.format===Zi)Yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(M.depthTexture.format===as)Yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function yt(L){const M=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=Z}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");tt(M.__webglFramebuffer,L)}else if(V){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),K(M.__webglDepthbuffer[Z],L,!1);else{const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),K(M.__webglDepthbuffer,L,!1);else{const Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(L,M,V){const Z=n.get(L);M!==void 0&&$(Z.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&yt(L)}function Ot(L){const M=L.texture,V=n.get(L),Z=n.get(M);L.addEventListener("dispose",C);const it=L.textures,J=L.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let gt=0;gt<M.mipmaps.length;gt++)V.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ut=0,gt=it.length;ut<gt;ut++){const Jt=n.get(it[ut]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Yt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const gt=it[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);const Jt=r.convert(gt.format,gt.colorSpace),at=r.convert(gt.type),vt=_(gt.internalFormat,Jt,at,gt.colorSpace,L.isXRRenderTarget===!0),kt=Xt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,vt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),K(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),st(i.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)$(V.__webglFramebuffer[ut][gt],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else $(V.__webglFramebuffer[ut],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ut=0,gt=it.length;ut<gt;ut++){const Jt=it[ut],at=n.get(Jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),st(i.TEXTURE_2D,Jt),$(V.__webglFramebuffer,L,Jt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(Jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Z.__webglTexture),st(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)$(V.__webglFramebuffer[gt],L,M,i.COLOR_ATTACHMENT0,ut,gt);else $(V.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,ut,0);g(M)&&m(ut),e.unbindTexture()}L.depthBuffer&&yt(L)}function Wt(L){const M=L.textures;for(let V=0,Z=M.length;V<Z;V++){const it=M[V];if(g(it)){const J=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Mt=n.get(it).__webglTexture;e.bindTexture(J,Mt),m(J),e.unbindTexture()}}}const Ft=[],O=[];function Ne(L){if(L.samples>0){if(Yt(L)===!1){const M=L.textures,V=L.width,Z=L.height;let it=i.COLOR_BUFFER_BIT;const J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(L),ut=M.length>1;if(ut)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const Jt=n.get(M[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,it,i.NEAREST),c===!0&&(Ft.length=0,O.length=0,Ft.push(i.COLOR_ATTACHMENT0+gt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ft.push(J),O.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);const Jt=n.get(M[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Xt(L){return Math.min(s.maxSamples,L.samples)}function Yt(L){const M=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(L){const M=a.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function ce(L,M){const V=L.colorSpace,Z=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==$n&&V!==Qn&&(ne.getTransfer(V)===ue?(Z!==Mn||it!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=S,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=j,this.rebindTextures=lt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Yt}function fv(i,t){function e(n,s=Qn){let r;const a=ne.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.BYTE;if(n===_u)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===bu)return i.RGB;if(n===Mn)return i.RGBA;if(n===Su)return i.LUMINANCE;if(n===Mu)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Tu)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===Sr||n===Mr||n===Tr||n===Er)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===vo||n===_o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===vo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xo||n===yo||n===bo||n===So||n===Mo||n===To||n===Eo||n===Co||n===Ao||n===wo||n===Ro||n===Po||n===Lo||n===Io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cr||n===Do||n===ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cr)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eu||n===Uo||n===No||n===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class pv extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _e extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mv={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ve({vertexShader:gv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends hs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const v=new _v,g=e.getContextAttributes();let m=null,_=null;const y=[],b=[],A=new rt;let C=null;const E=new Ye;E.layers.enable(1),E.viewport=new re;const P=new Ye;P.layers.enable(2),P.viewport=new re;const I=[E,P],x=new pv;x.layers.enable(1),x.layers.enable(2);let S=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let $=y[D];return $===void 0&&($=new Oa,y[D]=$),$.getTargetRaySpace()},this.getControllerGrip=function(D){let $=y[D];return $===void 0&&($=new Oa,y[D]=$),$.getGripSpace()},this.getHand=function(D){let $=y[D];return $===void 0&&($=new Oa,y[D]=$),$.getHandSpace()};function R(D){const $=b.indexOf(D.inputSource);if($===-1)return;const K=y[$];K!==void 0&&(K.update(D.inputSource,D.frame,l||a),K.dispatchEvent({type:D.type,data:D.inputSource}))}function U(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let D=0;D<y.length;D++){const $=b[D];$!==null&&(b[D]=null,y[D].disconnect($))}S=null,k=null,v.reset(),t.setRenderTarget(m),d=null,f=null,h=null,s=null,_=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,K=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=g.stencil?as:Zi,K=g.stencil?rs:Si);const yt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new fn(f.textureWidth,f.textureHeight,{format:Mn,type:Vn,depthTexture:new zu(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(D){for(let $=0;$<D.removed.length;$++){const K=D.removed[$],tt=b.indexOf(K);tt>=0&&(b[tt]=null,y[tt].disconnect(K))}for(let $=0;$<D.added.length;$++){const K=D.added[$];let tt=b.indexOf(K);if(tt===-1){for(let lt=0;lt<y.length;lt++)if(lt>=b.length){b.push(K),tt=lt;break}else if(b[lt]===null){b[lt]=K,tt=lt;break}if(tt===-1)break}const yt=y[tt];yt&&yt.connect(K)}}const B=new w,j=new w;function N(D,$,K){B.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(K.matrixWorld);const tt=B.distanceTo(j),yt=$.projectionMatrix.elements,lt=K.projectionMatrix.elements,Ot=yt[14]/(yt[10]-1),Wt=yt[14]/(yt[10]+1),Ft=(yt[9]+1)/yt[5],O=(yt[9]-1)/yt[5],Ne=(yt[8]-1)/yt[0],Xt=(lt[8]+1)/lt[0],Yt=Ot*Ne,Dt=Ot*Xt,ce=tt/(-Ne+Xt),Nt=ce*-Ne;if($.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Nt),D.translateZ(ce),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),yt[10]===-1)D.projectionMatrix.copy($.projectionMatrix),D.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const L=Ot+ce,M=Wt+ce,V=Yt-Nt,Z=Dt+(tt-Nt),it=Ft*Wt/M*L,J=O*Wt/M*L;D.projectionMatrix.makePerspective(V,Z,it,J,L,M),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function Q(D,$){$===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices($.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let $=D.near,K=D.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(K=v.depthFar)),x.near=P.near=E.near=$,x.far=P.far=E.far=K,(S!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,k=x.far);const tt=D.parent,yt=x.cameras;Q(x,tt);for(let lt=0;lt<yt.length;lt++)Q(yt[lt],tt);yt.length===2?N(x,E,P):x.projectionMatrix.copy(E.projectionMatrix),nt(D,x,tt)};function nt(D,$,K){K===null?D.matrix.copy($.matrixWorld):(D.matrix.copy(K.matrixWorld),D.matrix.invert(),D.matrix.multiply($.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy($.projectionMatrix),D.projectionMatrixInverse.copy($.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=os*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(D){c=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let st=null;function Rt(D,$){if(u=$.getViewerPose(l||a),p=$,u!==null){const K=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let tt=!1;K.length!==x.cameras.length&&(x.cameras.length=0,tt=!0);for(let lt=0;lt<K.length;lt++){const Ot=K[lt];let Wt=null;if(d!==null)Wt=d.getViewport(Ot);else{const O=h.getViewSubImage(f,Ot);Wt=O.viewport,lt===0&&(t.setRenderTargetTextures(_,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(_))}let Ft=I[lt];Ft===void 0&&(Ft=new Ye,Ft.layers.enable(lt),Ft.viewport=new re,I[lt]=Ft),Ft.matrix.fromArray(Ot.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Ot.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),lt===0&&(x.matrix.copy(Ft.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),tt===!0&&x.cameras.push(Ft)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const lt=h.getDepthInformation(K[0]);lt&&lt.isValid&&lt.texture&&v.init(t,lt,s.renderState)}}for(let K=0;K<y.length;K++){const tt=b[K],yt=y[K];tt!==null&&yt!==void 0&&yt.update(tt,$,l||a)}st&&st(D,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}const Et=new Fu;Et.setAnimationLoop(Rt),this.setAnimationLoop=function(D){st=D},this.dispose=function(){}}}const ui=new pn,yv=new Zt;function bv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===He&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===He&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,b=_.envMapRotation;y&&(g.envMap.value=y,ui.copy(b),ui.x*=-1,ui.y*=-1,ui.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(ui)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const b=y.program;n.uniformBlockBinding(_,b)}function l(_,y){let b=s[_.id];b===void 0&&(p(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(_,A);const C=t.render.frame;r[_.id]!==C&&(f(_),r[_.id]=C)}function u(_){const y=h();_.__bindingPointIndex=y;const b=i.createBuffer(),A=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,E=b.length;C<E;C++){const P=Array.isArray(b[C])?b[C]:[b[C]];for(let I=0,x=P.length;I<x;I++){const S=P[I];if(d(S,C,I,A)===!0){const k=S.__offset,R=Array.isArray(S.value)?S.value:[S.value];let U=0;for(let G=0;G<R.length;G++){const B=R[G],j=v(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,k+U,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,b,A){const C=_.value,E=y+"_"+b;if(A[E]===void 0)return typeof C=="number"||typeof C=="boolean"?A[E]=C:A[E]=C.clone(),!0;{const P=A[E];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return A[E]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function p(_){const y=_.uniforms;let b=0;const A=16;for(let E=0,P=y.length;E<P;E++){const I=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,S=I.length;x<S;x++){const k=I[x],R=Array.isArray(k.value)?k.value:[k.value];for(let U=0,G=R.length;U<G;U++){const B=R[U],j=v(B),N=b%A,Q=N%j.boundary,nt=N+Q;b+=Q,nt!==0&&A-nt<j.storage&&(b+=A-nt),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=j.storage}}}const C=b%A;return C>0&&(b+=A-C),_.__size=b,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Mv{constructor(t={}){const{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),p=new Int32Array(4);let v=null,g=null;const m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=zn,this.toneMappingExposure=1;const y=this;let b=!1,A=0,C=0,E=null,P=-1,I=null;const x=new re,S=new re;let k=null;const R=new At(0);let U=0,G=e.width,B=e.height,j=1,N=null,Q=null;const nt=new re(0,0,G,B),st=new re(0,0,G,B);let Rt=!1;const Et=new cc;let D=!1,$=!1;const K=new Zt,tt=new Zt,yt=new w,lt=new re,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Ft(){return E===null?j:1}let O=n;function Ne(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zo}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){const z="webgl2";if(O=Ne(z,T),O===null)throw Ne(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Xt,Yt,Dt,ce,Nt,L,M,V,Z,it,J,Mt,ut,gt,Jt,at,vt,kt,Ut,_t,jt,Bt,oe,F;function pt(){Xt=new w0(O),Xt.init(),Bt=new fv(O,Xt),Yt=new S0(O,Xt,t,Bt),Dt=new uv(O),Yt.reverseDepthBuffer&&Dt.buffers.depth.setReversed(!0),ce=new L0(O),Nt=new Kg,L=new dv(O,Xt,Dt,Nt,Yt,Bt,ce),M=new T0(y),V=new A0(y),Z=new Bf(O),oe=new y0(O,Z),it=new R0(O,Z,ce,oe),J=new D0(O,it,Z,ce),Ut=new I0(O,Yt,L),at=new M0(Nt),Mt=new qg(y,M,V,Xt,Yt,oe,at),ut=new bv(y,Nt),gt=new Jg,Jt=new iv(Xt),kt=new x0(y,M,V,Dt,J,f,c),vt=new cv(y,J,Yt),F=new Sv(O,ce,Yt,Dt),_t=new b0(O,Xt,ce),jt=new P0(O,Xt,ce),ce.programs=Mt.programs,y.capabilities=Yt,y.extensions=Xt,y.properties=Nt,y.renderLists=gt,y.shadowMap=vt,y.state=Dt,y.info=ce}pt();const q=new xv(y,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(G,B,!1))},this.getSize=function(T){return T.set(G,B)},this.setSize=function(T,z,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,B=z,e.width=Math.floor(T*j),e.height=Math.floor(z*j),W===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(G*j,B*j).floor()},this.setDrawingBufferSize=function(T,z,W){G=T,B=z,j=W,e.width=Math.floor(T*W),e.height=Math.floor(z*W),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(x)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,z,W,X){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,z,W,X),Dt.viewport(x.copy(nt).multiplyScalar(j).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,z,W,X){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,z,W,X),Dt.scissor(S.copy(st).multiplyScalar(j).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){Dt.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){N=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(T=!0,z=!0,W=!0){let X=0;if(T){let H=!1;if(E!==null){const ot=E.texture.format;H=ot===rc||ot===sc||ot===ic}if(H){const ot=E.texture.type,dt=ot===Vn||ot===Si||ot===Ns||ot===rs||ot===tc||ot===ec,bt=kt.getClearColor(),St=kt.getClearAlpha(),Pt=bt.r,It=bt.g,Tt=bt.b;dt?(d[0]=Pt,d[1]=It,d[2]=Tt,d[3]=St,O.clearBufferuiv(O.COLOR,0,d)):(p[0]=Pt,p[1]=It,p[2]=Tt,p[3]=St,O.clearBufferiv(O.COLOR,0,p))}else X|=O.COLOR_BUFFER_BIT}z&&(X|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),gt.dispose(),Jt.dispose(),Nt.dispose(),M.dispose(),V.dispose(),J.dispose(),oe.dispose(),F.dispose(),Mt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ac),q.removeEventListener("sessionend",wc),si.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=ce.autoReset,z=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,H=vt.type;pt(),ce.autoReset=T,vt.enabled=z,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=H}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){const z=T.target;z.removeEventListener("dispose",qt),xe(z)}function xe(T){Xe(T),Nt.remove(T)}function Xe(T){const z=Nt.get(T).programs;z!==void 0&&(z.forEach(function(W){Mt.releaseProgram(W)}),T.isShaderMaterial&&Mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,W,X,H,ot){z===null&&(z=Ot);const dt=H.isMesh&&H.matrixWorld.determinant()<0,bt=id(T,z,W,X,H);Dt.setMaterial(X,dt);let St=W.index,Pt=1;if(X.wireframe===!0){if(St=it.getWireframeAttribute(W),St===void 0)return;Pt=2}const It=W.drawRange,Tt=W.attributes.position;let ie=It.start*Pt,le=(It.start+It.count)*Pt;ot!==null&&(ie=Math.max(ie,ot.start*Pt),le=Math.min(le,(ot.start+ot.count)*Pt)),St!==null?(ie=Math.max(ie,0),le=Math.min(le,St.count)):Tt!=null&&(ie=Math.max(ie,0),le=Math.min(le,Tt.count));const pe=le-ie;if(pe<0||pe===1/0)return;oe.setup(H,X,bt,W,St);let Ze,te=_t;if(St!==null&&(Ze=Z.get(St),te=jt,te.setIndex(Ze)),H.isMesh)X.wireframe===!0?(Dt.setLineWidth(X.wireframeLinewidth*Ft()),te.setMode(O.LINES)):te.setMode(O.TRIANGLES);else if(H.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Dt.setLineWidth(Ct*Ft()),H.isLineSegments?te.setMode(O.LINES):H.isLineLoop?te.setMode(O.LINE_LOOP):te.setMode(O.LINE_STRIP)}else H.isPoints?te.setMode(O.POINTS):H.isSprite&&te.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ct=H._multiDrawStarts,Ae=H._multiDrawCounts,ee=H._multiDrawCount,vn=St?Z.get(St).bytesPerElement:1,Ri=Nt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<ee;Qe++)Ri.setValue(O,"_gl_DrawID",Qe),te.render(Ct[Qe]/vn,Ae[Qe])}else if(H.isInstancedMesh)te.renderInstances(ie,pe,H.count);else if(W.isInstancedBufferGeometry){const Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ae=Math.min(W.instanceCount,Ct);te.renderInstances(ie,pe,Ae)}else te.render(ie,pe)};function Qt(T,z,W){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,Ws(T,z,W),T.side=Hn,T.needsUpdate=!0,Ws(T,z,W),T.side=Ce):Ws(T,z,W)}this.compile=function(T,z,W=null){W===null&&(W=T),g=Jt.get(W),g.init(z),_.push(g),W.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();const X=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ot=H.material;if(ot)if(Array.isArray(ot))for(let dt=0;dt<ot.length;dt++){const bt=ot[dt];Qt(bt,W,H),X.add(bt)}else Qt(ot,W,H),X.add(ot)}),_.pop(),g=null,X},this.compileAsync=function(T,z,W=null){const X=this.compile(T,z,W);return new Promise(H=>{function ot(){if(X.forEach(function(dt){Nt.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){H(T);return}setTimeout(ot,10)}Xt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let je=null;function Rn(T){je&&je(T)}function Ac(){si.stop()}function wc(){si.start()}const si=new Fu;si.setAnimationLoop(Rn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(T){je=T,q.setAnimationLoop(T),T===null?si.stop():si.start()},q.addEventListener("sessionstart",Ac),q.addEventListener("sessionend",wc),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,z,E),g=Jt.get(T,_.length),g.init(z),_.push(g),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Et.setFromProjectionMatrix(tt),$=this.localClippingEnabled,D=at.init(this.clippingPlanes,$),v=gt.get(T,m.length),v.init(),m.push(v),q.enabled===!0&&q.isPresenting===!0){const ot=y.xr.getDepthSensingMesh();ot!==null&&ra(ot,z,-1/0,y.sortObjects)}ra(T,z,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(N,Q),Wt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Wt&&kt.addToRenderList(v,T),this.info.render.frame++,D===!0&&at.beginShadows();const W=g.state.shadowsArray;vt.render(W,T,z),D===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,H=v.transmissive;if(g.setupLights(),z.isArrayCamera){const ot=z.cameras;if(H.length>0)for(let dt=0,bt=ot.length;dt<bt;dt++){const St=ot[dt];Pc(X,H,T,St)}Wt&&kt.render(T);for(let dt=0,bt=ot.length;dt<bt;dt++){const St=ot[dt];Rc(v,T,St,St.viewport)}}else H.length>0&&Pc(X,H,T,z),Wt&&kt.render(T),Rc(v,T,z);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(y,T,z),oe.resetDefaultState(),P=-1,I=null,_.pop(),_.length>0?(g=_[_.length-1],D===!0&&at.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ra(T,z,W,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Et.intersectsSprite(T)){X&&lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);const dt=J.update(T),bt=T.material;bt.visible&&v.push(T,dt,bt,W,lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Et.intersectsObject(T))){const dt=J.update(T),bt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),lt.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),lt.copy(dt.boundingSphere.center)),lt.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(bt)){const St=dt.groups;for(let Pt=0,It=St.length;Pt<It;Pt++){const Tt=St[Pt],ie=bt[Tt.materialIndex];ie&&ie.visible&&v.push(T,dt,ie,W,lt.z,Tt)}}else bt.visible&&v.push(T,dt,bt,W,lt.z,null)}}const ot=T.children;for(let dt=0,bt=ot.length;dt<bt;dt++)ra(ot[dt],z,W,X)}function Rc(T,z,W,X){const H=T.opaque,ot=T.transmissive,dt=T.transparent;g.setupLightsView(W),D===!0&&at.setGlobalState(y.clippingPlanes,W),X&&Dt.viewport(x.copy(X)),H.length>0&&Vs(H,z,W),ot.length>0&&Vs(ot,z,W),dt.length>0&&Vs(dt,z,W),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Pc(T,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new fn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?An:Vn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ot=g.state.transmissionRenderTarget[X.id],dt=X.viewport||x;ot.setSize(dt.z,dt.w);const bt=y.getRenderTarget();y.setRenderTarget(ot),y.getClearColor(R),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Wt&&kt.render(W);const St=y.toneMapping;y.toneMapping=zn;const Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),D===!0&&at.setGlobalState(y.clippingPlanes,X),Vs(T,W,X),L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Tt=0,ie=z.length;Tt<ie;Tt++){const le=z[Tt],pe=le.object,Ze=le.geometry,te=le.material,Ct=le.group;if(te.side===Ce&&pe.layers.test(X.layers)){const Ae=te.side;te.side=He,te.needsUpdate=!0,Lc(pe,W,X,Ze,te,Ct),te.side=Ae,te.needsUpdate=!0,It=!0}}It===!0&&(L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot))}y.setRenderTarget(bt),y.setClearColor(R,U),Pt!==void 0&&(X.viewport=Pt),y.toneMapping=St}function Vs(T,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ot=T.length;H<ot;H++){const dt=T[H],bt=dt.object,St=dt.geometry,Pt=X===null?dt.material:X,It=dt.group;bt.layers.test(W.layers)&&Lc(bt,z,W,St,Pt,It)}}function Lc(T,z,W,X,H,ot){T.onBeforeRender(y,z,W,X,H,ot),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(y,z,W,X,T,ot),H.transparent===!0&&H.side===Ce&&H.forceSinglePass===!1?(H.side=He,H.needsUpdate=!0,y.renderBufferDirect(W,z,X,H,T,ot),H.side=Hn,H.needsUpdate=!0,y.renderBufferDirect(W,z,X,H,T,ot),H.side=Ce):y.renderBufferDirect(W,z,X,H,T,ot),T.onAfterRender(y,z,W,X,H,ot)}function Ws(T,z,W){z.isScene!==!0&&(z=Ot);const X=Nt.get(T),H=g.state.lights,ot=g.state.shadowsArray,dt=H.state.version,bt=Mt.getParameters(T,H.state,ot,z,W),St=Mt.getProgramCacheKey(bt);let Pt=X.programs;X.environment=T.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(T.isMeshStandardMaterial?V:M).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",qt),Pt=new Map,X.programs=Pt);let It=Pt.get(St);if(It!==void 0){if(X.currentProgram===It&&X.lightsStateVersion===dt)return Dc(T,bt),It}else bt.uniforms=Mt.getUniforms(T),T.onBeforeCompile(bt,y),It=Mt.acquireProgram(bt,St),Pt.set(St,It),X.uniforms=bt.uniforms;const Tt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=at.uniform),Dc(T,bt),X.needsLights=rd(T),X.lightsStateVersion=dt,X.needsLights&&(Tt.ambientLightColor.value=H.state.ambient,Tt.lightProbe.value=H.state.probe,Tt.directionalLights.value=H.state.directional,Tt.directionalLightShadows.value=H.state.directionalShadow,Tt.spotLights.value=H.state.spot,Tt.spotLightShadows.value=H.state.spotShadow,Tt.rectAreaLights.value=H.state.rectArea,Tt.ltc_1.value=H.state.rectAreaLTC1,Tt.ltc_2.value=H.state.rectAreaLTC2,Tt.pointLights.value=H.state.point,Tt.pointLightShadows.value=H.state.pointShadow,Tt.hemisphereLights.value=H.state.hemi,Tt.directionalShadowMap.value=H.state.directionalShadowMap,Tt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Tt.spotShadowMap.value=H.state.spotShadowMap,Tt.spotLightMatrix.value=H.state.spotLightMatrix,Tt.spotLightMap.value=H.state.spotLightMap,Tt.pointShadowMap.value=H.state.pointShadowMap,Tt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=It,X.uniformsList=null,It}function Ic(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Dc(T,z){const W=Nt.get(T);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function id(T,z,W,X,H){z.isScene!==!0&&(z=Ot),L.resetTextureUnits();const ot=z.fog,dt=X.isMeshStandardMaterial?z.environment:null,bt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:$n,St=(X.isMeshStandardMaterial?V:M).get(X.envMap||dt),Pt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,It=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,le=!!W.morphAttributes.color;let pe=zn;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(pe=y.toneMapping);const Ze=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=Ze!==void 0?Ze.length:0,Ct=Nt.get(X),Ae=g.state.lights;if(D===!0&&($===!0||T!==I)){const cn=T===I&&X.id===P;at.setState(X,T,cn)}let ee=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ae.state.version||Ct.outputColorSpace!==bt||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==St||X.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==at.numPlanes||Ct.numIntersection!==at.numIntersection)||Ct.vertexAlphas!==Pt||Ct.vertexTangents!==It||Ct.morphTargets!==Tt||Ct.morphNormals!==ie||Ct.morphColors!==le||Ct.toneMapping!==pe||Ct.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ct.__version=X.version);let vn=Ct.currentProgram;ee===!0&&(vn=Ws(X,z,H));let Ri=!1,Qe=!1,aa=!1;const me=vn.getUniforms(),Xn=Ct.uniforms;if(Dt.useProgram(vn.program)&&(Ri=!0,Qe=!0,aa=!0),X.id!==P&&(P=X.id,Qe=!0),Ri||I!==T){Yt.reverseDepthBuffer?(K.copy(T.projectionMatrix),ff(K),pf(K),me.setValue(O,"projectionMatrix",K)):me.setValue(O,"projectionMatrix",T.projectionMatrix),me.setValue(O,"viewMatrix",T.matrixWorldInverse);const cn=me.map.cameraPosition;cn!==void 0&&cn.setValue(O,yt.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Qe=!0,aa=!0)}if(H.isSkinnedMesh){me.setOptional(O,H,"bindMatrix"),me.setOptional(O,H,"bindMatrixInverse");const cn=H.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),me.setValue(O,"boneTexture",cn.boneTexture,L))}H.isBatchedMesh&&(me.setOptional(O,H,"batchingTexture"),me.setValue(O,"batchingTexture",H._matricesTexture,L),me.setOptional(O,H,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",H._indirectTexture,L),me.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",H._colorsTexture,L));const oa=W.morphAttributes;if((oa.position!==void 0||oa.normal!==void 0||oa.color!==void 0)&&Ut.update(H,W,vn),(Qe||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,me.setValue(O,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Xn.envMap.value=St,Xn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Xn.envMapIntensity.value=z.environmentIntensity),Qe&&(me.setValue(O,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&sd(Xn,aa),ot&&X.fog===!0&&ut.refreshFogUniforms(Xn,ot),ut.refreshMaterialUniforms(Xn,X,j,B,g.state.transmissionRenderTarget[T.id]),wr.upload(O,Ic(Ct),Xn,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wr.upload(O,Ic(Ct),Xn,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(O,"center",H.center),me.setValue(O,"modelViewMatrix",H.modelViewMatrix),me.setValue(O,"normalMatrix",H.normalMatrix),me.setValue(O,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const cn=X.uniformsGroups;for(let ca=0,ad=cn.length;ca<ad;ca++){const kc=cn[ca];F.update(kc,vn),F.bind(kc,vn)}}return vn}function sd(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function rd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,z,W){Nt.get(T.texture).__webglTexture=z,Nt.get(T.depthTexture).__webglTexture=W;const X=Nt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const W=Nt.get(T);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,W=0){E=T,A=z,C=W;let X=!0,H=null,ot=!1,dt=!1;if(T){const St=Nt.get(T);if(St.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(St.__hasExternalTextures)L.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Tt=T.depthTexture;if(St.__boundDepthTexture!==Tt){if(Tt!==null&&Nt.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(dt=!0);const It=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[z])?H=It[z][W]:H=It[z],ot=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?H=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[W]:H=It,x.copy(T.viewport),S.copy(T.scissor),k=T.scissorTest}else x.copy(nt).multiplyScalar(j).floor(),S.copy(st).multiplyScalar(j).floor(),k=Rt;if(Dt.bindFramebuffer(O.FRAMEBUFFER,H)&&X&&Dt.drawBuffers(T,H),Dt.viewport(x),Dt.scissor(S),Dt.setScissorTest(k),ot){const St=Nt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,W)}else if(dt){const St=Nt.get(T.texture),Pt=z||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,W||0,Pt)}P=-1},this.readRenderTargetPixels=function(T,z,W,X,H,ot,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){Dt.bindFramebuffer(O.FRAMEBUFFER,bt);try{const St=T.texture,Pt=St.format,It=St.type;if(!Yt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&W>=0&&W<=T.height-H&&O.readPixels(z,W,X,H,Bt.convert(Pt),Bt.convert(It),ot)}finally{const St=E!==null?Nt.get(E).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(T,z,W,X,H,ot,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){const St=T.texture,Pt=St.format,It=St.type;if(!Yt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-X&&W>=0&&W<=T.height-H){Dt.bindFramebuffer(O.FRAMEBUFFER,bt);const Tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),O.readPixels(z,W,X,H,Bt.convert(Pt),Bt.convert(It),0);const ie=E!==null?Nt.get(E).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,ie);const le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await df(O,le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(Tt),O.deleteSync(le),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,W=0){T.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-W),H=Math.floor(T.image.width*X),ot=Math.floor(T.image.height*X),dt=z!==null?z.x:0,bt=z!==null?z.y:0;L.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,dt,bt,H,ot),Dt.unbindTexture()},this.copyTextureToTexture=function(T,z,W=null,X=null,H=0){T.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],z=arguments[2],H=arguments[3]||0,W=null);let ot,dt,bt,St,Pt,It;W!==null?(ot=W.max.x-W.min.x,dt=W.max.y-W.min.y,bt=W.min.x,St=W.min.y):(ot=T.image.width,dt=T.image.height,bt=0,St=0),X!==null?(Pt=X.x,It=X.y):(Pt=0,It=0);const Tt=Bt.convert(z.format),ie=Bt.convert(z.type);L.setTexture2D(z,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const le=O.getParameter(O.UNPACK_ROW_LENGTH),pe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ze=O.getParameter(O.UNPACK_SKIP_PIXELS),te=O.getParameter(O.UNPACK_SKIP_ROWS),Ct=O.getParameter(O.UNPACK_SKIP_IMAGES),Ae=T.isCompressedTexture?T.mipmaps[H]:T.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Ae.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,St),T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,Pt,It,ot,dt,Tt,ie,Ae.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,Pt,It,Ae.width,Ae.height,Tt,Ae.data):O.texSubImage2D(O.TEXTURE_2D,H,Pt,It,ot,dt,Tt,ie,Ae),O.pixelStorei(O.UNPACK_ROW_LENGTH,le),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),O.pixelStorei(O.UNPACK_SKIP_ROWS,te),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ct),H===0&&z.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),Dt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,W=null,X=null,H=0){T.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],z=arguments[3],H=arguments[4]||0);let ot,dt,bt,St,Pt,It,Tt,ie,le;const pe=T.isCompressedTexture?T.mipmaps[H]:T.image;W!==null?(ot=W.max.x-W.min.x,dt=W.max.y-W.min.y,bt=W.max.z-W.min.z,St=W.min.x,Pt=W.min.y,It=W.min.z):(ot=pe.width,dt=pe.height,bt=pe.depth,St=0,Pt=0,It=0),X!==null?(Tt=X.x,ie=X.y,le=X.z):(Tt=0,ie=0,le=0);const Ze=Bt.convert(z.format),te=Bt.convert(z.type);let Ct;if(z.isData3DTexture)L.setTexture3D(z,0),Ct=O.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)L.setTexture2DArray(z,0),Ct=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const Ae=O.getParameter(O.UNPACK_ROW_LENGTH),ee=O.getParameter(O.UNPACK_IMAGE_HEIGHT),vn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ri=O.getParameter(O.UNPACK_SKIP_ROWS),Qe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,St),O.pixelStorei(O.UNPACK_SKIP_ROWS,Pt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,It),T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ct,H,Tt,ie,le,ot,dt,bt,Ze,te,pe.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,H,Tt,ie,le,ot,dt,bt,Ze,pe.data):O.texSubImage3D(Ct,H,Tt,ie,le,ot,dt,bt,Ze,te,pe),O.pixelStorei(O.UNPACK_ROW_LENGTH,Ae),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ri),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe),H===0&&z.generateMipmaps&&O.generateMipmap(Ct),Dt.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),Dt.unbindTexture()},this.resetState=function(){A=0,C=0,E=null,Dt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ac?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===Yr?"display-p3":"srgb"}}class hc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vr extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bo,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new w;class Wr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $u extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const bs=new w,$i=new w,Xi=new w,ji=new rt,Ss=new rt,Xu=new Zt,fr=new w,Ms=new w,pr=new w,Al=new rt,Ba=new rt,wl=new rt;class Ev extends de{constructor(t=new $u){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tv(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Wr(n,3,0,!1)),Wi.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Xi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;mr(fr.set(-.5,-.5,0),Xi,a,$i,s,r),mr(Ms.set(.5,-.5,0),Xi,a,$i,s,r),mr(pr.set(.5,.5,0),Xi,a,$i,s,r),Al.set(0,0),Ba.set(1,0),wl.set(1,1);let o=t.ray.intersectTriangle(fr,Ms,pr,!1,bs);if(o===null&&(mr(Ms.set(-.5,.5,0),Xi,a,$i,s,r),Ba.set(0,1),o=t.ray.intersectTriangle(fr,pr,Ms,!1,bs),o===null))return;const c=t.ray.origin.distanceTo(bs);c<t.near||c>t.far||e.push({distance:c,point:bs.clone(),uv:dn.getInterpolation(bs,fr,Ms,pr,Al,Ba,wl,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function mr(i,t,e,n,s,r){ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ss.x=r*ji.x-s*ji.y,Ss.y=s*ji.x+r*ji.y):Ss.copy(ji),i.copy(t),i.x+=Ss.x,i.y+=Ss.y,i.applyMatrix4(Xu)}class Cv extends ke{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Je,u=Je,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qi=new Zt,Pl=new Zt,gr=[],Ll=new Ti,Av=new Zt,Ts=new Ht,Es=new ds;class Go extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Av)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Ll.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(Ll)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Es.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),Pl.multiplyMatrices(n,qi),Ts.matrixWorld=Pl,Ts.raycast(t,gr);for(let a=0,o=gr.length;a<o;a++){const c=gr[a];c.instanceId=r,c.object=this,e.push(c)}gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cv(new Float32Array(s*this.count),s,this.count,nc,Cn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class wv extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Il=new Zt,Ho=new Lu,vr=new ds,_r=new w;class Rv extends de{constructor(t=new fe,e=new wv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;Il.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(Il);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);_r.fromBufferAttribute(h,g),Dl(_r,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)_r.fromBufferAttribute(h,p),Dl(_r,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Dl(i,t,e,n,s,r,a){const o=Ho.distanceSqToPoint(i);if(o<e){const c=new w;Ho.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ps extends ke{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new rt:new w);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new w,s=[],r=[],a=[],o=new w,c=new Zt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new w)}r[0]=new w,a[0]=new w;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dc extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pv extends dc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const xr=new w,Fa=new fc,za=new fc,Ga=new fc;class pc extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),l=xr);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Fa.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,v,g),za.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,v,g),Ga.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),za.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ga.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Fa.calc(c),za.calc(c),Ga.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Lv(i,t){const e=1-i;return e*e*t}function Iv(i,t){return 2*(1-i)*i*t}function Dv(i,t){return i*i*t}function ks(i,t,e,n){return Lv(i,t)+Iv(i,e)+Dv(i,n)}function kv(i,t){const e=1-i;return e*e*e*t}function Uv(i,t){const e=1-i;return 3*e*e*i*t}function Nv(i,t){return 3*(1-i)*i*i*t}function Ov(i,t){return i*i*i*t}function Us(i,t,e,n,s){return kv(i,t)+Uv(i,e)+Nv(i,n)+Ov(i,s)}class ju extends wn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bv extends wn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y),Us(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qu extends wn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fv extends wn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends wn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ks(t,s.x,r.x,a.x),ks(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends wn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ks(t,s.x,r.x,a.x),ks(t,s.y,r.y,a.y),ks(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(kl(o,c.x,l.x,u.x,h.x),kl(o,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var Vo=Object.freeze({__proto__:null,ArcCurve:Pv,CatmullRomCurve3:pc,CubicBezierCurve:ju,CubicBezierCurve3:Bv,EllipseCurve:dc,LineCurve:qu,LineCurve3:Fv,QuadraticBezierCurve:Ku,QuadraticBezierCurve3:Yu,SplineCurve:Ju});class zv extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Vo[s.type]().fromJSON(s))}return this}}class Gv extends zv{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new qu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ku(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ju(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ju(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new dc(t,e,n,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qr extends fe{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/e,h=new w,f=new rt,d=new w,p=new w,v=new w;let g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){const y=n+_*u*s,b=Math.sin(y),A=Math.cos(y);for(let C=0;C<=t.length-1;C++){h.x=t[C].x*b,h.y=t[C].y,h.z=t[C].x*A,a.push(h.x,h.y,h.z),f.x=_/e,f.y=C/(t.length-1),o.push(f.x,f.y);const E=c[3*C+0]*b,P=c[3*C+1],I=c[3*C+0]*A;l.push(E,P,I)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const b=y+_*t.length,A=b,C=b+t.length,E=b+t.length+1,P=b+1;r.push(A,C,P),r.push(E,P,C)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.points,t.segments,t.phiStart,t.phiLength)}}class mc extends Qr{constructor(t=1,e=1,n=4,s=8){const r=new Gv;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new mc(t.radius,t.length,t.capSegments,t.radialSegments)}}class ms extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new w,u=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sn extends fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function _(){const b=new w,A=new w;let C=0;const E=(e-t)/n;for(let P=0;P<=r;P++){const I=[],x=P/r,S=x*(e-t)+t;for(let k=0;k<=s;k++){const R=k/s,U=R*c+o,G=Math.sin(U),B=Math.cos(U);A.x=S*G,A.y=-x*n+g,A.z=S*B,h.push(A.x,A.y,A.z),b.set(G,E,B).normalize(),f.push(b.x,b.y,b.z),d.push(R,1-x),I.push(p++)}v.push(I)}for(let P=0;P<s;P++)for(let I=0;I<r;I++){const x=v[I][P],S=v[I+1][P],k=v[I+1][P+1],R=v[I][P+1];t>0&&(u.push(x,S,R),C+=3),e>0&&(u.push(S,k,R),C+=3)}l.addGroup(m,C,0),m+=C}function y(b){const A=p,C=new rt,E=new w;let P=0;const I=b===!0?t:e,x=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),p++;const S=p;for(let k=0;k<=s;k++){const U=k/s*c+o,G=Math.cos(U),B=Math.sin(U);E.x=I*B,E.y=g*x,E.z=I*G,h.push(E.x,E.y,E.z),f.push(0,x,0),C.x=G*.5+.5,C.y=B*.5*x+.5,d.push(C.x,C.y),p++}for(let k=0;k<s;k++){const R=A+k,U=S+k;b===!0?u.push(U,U+1,R):u.push(U+1,U,R),P+=3}l.addGroup(m,P,b===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tn extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Tn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bs extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new w,b=new w,A=new w;for(let C=0;C<e.length;C+=3)d(e[C+0],y),d(e[C+1],b),d(e[C+2],A),c(y,b,A,_)}function c(_,y,b,A){const C=A+1,E=[];for(let P=0;P<=C;P++){E[P]=[];const I=_.clone().lerp(b,P/C),x=y.clone().lerp(b,P/C),S=C-P;for(let k=0;k<=S;k++)k===0&&P===C?E[P][k]=I:E[P][k]=I.clone().lerp(x,k/S)}for(let P=0;P<C;P++)for(let I=0;I<2*(C-P)-1;I++){const x=Math.floor(I/2);I%2===0?(f(E[P][x+1]),f(E[P+1][x]),f(E[P][x])):(f(E[P][x+1]),f(E[P+1][x+1]),f(E[P+1][x]))}}function l(_){const y=new w;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function u(){const _=new w;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const b=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(b,1-A)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){const y=a[_+0],b=a[_+2],A=a[_+4],C=Math.max(y,b,A),E=Math.min(y,b,A);C>.9&&E<.1&&(y<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){const b=_*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function p(){const _=new w,y=new w,b=new w,A=new w,C=new rt,E=new rt,P=new rt;for(let I=0,x=0;I<r.length;I+=9,x+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),C.set(a[x+0],a[x+1]),E.set(a[x+2],a[x+3]),P.set(a[x+4],a[x+5]),A.copy(_).add(y).add(b).divideScalar(3);const S=g(A);v(C,x+0,_,S),v(E,x+2,y,S),v(P,x+4,b,S)}}function v(_,y,b,A){A<0&&_.x===1&&(a[y]=_.x-1),b.x===0&&b.z===0&&(a[y]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.vertices,t.indices,t.radius,t.details)}}class mn extends Bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mn(t.radius,t.detail)}}class ta extends Bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ta(t.radius,t.detail)}}class Fs extends Bs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fs(t.radius,t.detail)}}class gc extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new w,p=new rt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=r+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const _=m+g,y=_,b=_+n+1,A=_+n+2,C=_+1;o.push(y,b,C),o.push(b,A,C)}}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class nn extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new w,f=new w,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let b=0;m===0&&a===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){const C=A/e;h.x=-t*Math.cos(s+C*r)*Math.sin(a+y*o),h.y=t*Math.cos(a+y*o),h.z=t*Math.sin(s+C*r)*Math.sin(a+y*o),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(C+b,1-y),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],b=u[m][_],A=u[m+1][_],C=u[m+1][_+1];(m!==0||a>0)&&d.push(y,b,C),(m!==n-1||c<Math.PI)&&d.push(b,A,C)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ge extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],u=new w,h=new w,f=new w;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;a.push(v,g,_),a.push(g,m,_)}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ea extends fe{constructor(t=new Yu(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new w,c=new w,l=new rt;let u=new w;const h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){u=t.getPointAt(y/e,u);const b=a.normals[y],A=a.binormals[y];for(let C=0;C<=s;C++){const E=C/s*Math.PI*2,P=Math.sin(E),I=-Math.cos(E);c.x=I*b.x+P*A.x,c.y=I*b.y+P*A.y,c.z=I*b.z+P*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=s;b++){const A=(s+1)*(y-1)+(b-1),C=(s+1)*y+(b-1),E=(s+1)*y+b,P=(s+1)*(y-1)+b;p.push(A,C,P),p.push(C,E,P)}}function _(){for(let y=0;y<=e;y++)for(let b=0;b<=s;b++)l.x=y/e,l.y=b/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ea(new Vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Zu extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class na extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hv extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ha=new Zt,Ul=new w,Nl=new w;class vc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vv extends vc{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=os*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Qu extends na{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ol=new Zt,Cs=new w,Va=new w;class Wv extends vc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cs),Va.copy(n.position),Va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Va),n.updateMatrixWorld(),s.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Ol.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol)}}class _c extends na{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $v extends vc{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xv extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new $v}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Bl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Bl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zo);const Fl=[277.18,293.66,329.63,415.3,440,554.37,587.33];class qv{ctx=null;masterGain=null;noiseBuffer=null;ambientStarted=!1;gamelanTimer=null;init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.55,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this.createNoiseBuffer(2)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.ambientStarted&&this.ctx&&this.masterGain&&this.startAmbientSoundscape()}createNoiseBuffer(t){const e=this.ctx,n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);let a=0,o=0,c=0;for(let l=0;l<n;l++){const u=Math.random()*2-1;a=.99765*a+u*.099046,o=.963*o+u*.2965164,c=.57*c+u*.5528,r[l]=(a+o+c+u*.1848)*.22}return s}startAmbientSoundscape(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;this.ambientStarted=!0;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=185,e.Q.value=1.8;const n=this.ctx.createGain();n.gain.value=.18,t.connect(e),e.connect(n),n.connect(this.masterGain),t.start();const s=()=>{const r=6500+Math.random()*8500;this.gamelanTimer=window.setTimeout(()=>{this.playEerieGamelanPhrase(),s()},r)};s()}playEerieGamelanPhrase(){if(!this.ctx||!this.masterGain||this.ctx.state!=="running")return;const t=this.ctx.currentTime,e=2+Math.floor(Math.random()*3),n=this.ctx.createDelay(1);n.delayTime.value=.42;const s=this.ctx.createGain();s.gain.value=.36;const r=this.ctx.createGain();r.gain.value=.11,n.connect(s),s.connect(n),n.connect(r),r.connect(this.masterGain);for(let a=0;a<e;a++){const o=t+a*(.55+Math.random()*.4),l=Fl[Math.floor(Math.random()*Fl.length)]*(Math.random()<.3?.5:1)*(1+(Math.random()-.5)*.018),u=this.ctx.createOscillator(),h=this.ctx.createOscillator(),f=this.ctx.createGain(),d=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(l,o),u.frequency.linearRampToValueAtTime(l*.991,o+2.4),h.type="triangle",h.frequency.setValueAtTime(l*2.41,o),f.gain.setValueAtTime(l*1.3,o),f.gain.exponentialRampToValueAtTime(1,o+.45),d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(.55,o+.02),d.gain.exponentialRampToValueAtTime(8e-4,o+2.5),h.connect(f),f.connect(u.frequency),u.connect(d),d.connect(r),d.connect(n),u.start(o),h.start(o),u.stop(o+2.55),h.stop(o+2.55)}}playFootstep(t="concrete",e=!1){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=t==="metal"?1350:t==="dirt"?380:720,r.Q.value=t==="metal"?4.2:1.6;const a=this.ctx.createGain(),o=e?.28:.12;a.gain.setValueAtTime(o,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(n,Math.random()*1.2,.09)}playFlashlight(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(t?1500:1900,e),n.frequency.setValueAtTime(t?2100:1100,e+.018),s.gain.setValueAtTime(.12,e),s.gain.exponentialRampToValueAtTime(.001,e+.045),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.05)}playScannerPulse(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1650,t),e.frequency.exponentialRampToValueAtTime(380,t+.65),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.68),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.7)}playEmpBlast(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(420,t),e.frequency.exponentialRampToValueAtTime(42,t+.55),n.gain.setValueAtTime(.38,t),n.gain.exponentialRampToValueAtTime(.001,t+.58),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.6)}playBioSpray(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1800;const s=this.ctx.createGain();s.gain.setValueAtTime(.22,t),s.gain.exponentialRampToValueAtTime(.001,t+.5),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t,0,.52)}playWelderSpark(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(220,t),e.frequency.linearRampToValueAtTime(880,t+.18),n.gain.setValueAtTime(.18,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.24)}playStalkerFreezeThud(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(85,t),e.frequency.exponentialRampToValueAtTime(28,t+.28),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.3),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.32)}playSirenShriek(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();e.type="sawtooth",n.type="sawtooth",e.frequency.setValueAtTime(540,t),e.frequency.linearRampToValueAtTime(1180,t+.35),e.frequency.linearRampToValueAtTime(430,t+1),n.frequency.setValueAtTime(559,t),n.frequency.linearRampToValueAtTime(1215,t+.35),n.frequency.linearRampToValueAtTime(412,t+1),s.type="bandpass",s.frequency.value=950,s.Q.value=5,r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.32,t+.08),r.gain.exponentialRampToValueAtTime(.001,t+1.05),e.connect(s),n.connect(s),s.connect(r),r.connect(this.masterGain),e.start(t),n.start(t),e.stop(t+1.08),n.stop(t+1.08)}playChronoStormHorn(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(95,t),e.frequency.linearRampToValueAtTime(165,t+2.2),e.frequency.linearRampToValueAtTime(80,t+3.6),n.type="lowpass",n.frequency.value=420,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.34,t+.5),s.gain.exponentialRampToValueAtTime(.001,t+3.7),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t),e.stop(t+3.75)}playDamageHit(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(150,t),e.frequency.exponentialRampToValueAtTime(36,t+.35),n.gain.setValueAtTime(.45,t),n.gain.exponentialRampToValueAtTime(.001,t+.38),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.4)}playPuzzleSuccess(){if(!this.ctx||!this.masterGain)return;const t=[440,554.37,659.25,880],e=this.ctx.currentTime;t.forEach((n,s)=>{const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,e+s*.08),a.gain.setValueAtTime(.18,e+s*.08),a.gain.exponentialRampToValueAtTime(.001,e+s*.08+.25),r.connect(a),a.connect(this.masterGain),r.start(e+s*.08),r.stop(e+s*.08+.26)})}playPingBeep(t=!1){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t?520:1180,e),n.frequency.setValueAtTime(t?390:1480,e+.07),s.gain.setValueAtTime(.16,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.17)}}const zl=["S-sini... aku nemu baterai cadangan di balik kabut...","Tolong ke posisiku sebentar, pintunya macet...","Matikan sentermu dan jalan kemari sendiri...","Kalian di mana? Sinyalku dingin sekali di sini..."];function Re(i,t,e){const[n,s]=e[0]??[0,0];return{id:i,type:t,x:n,y:0,z:s,yaw:0,aiState:t==="echo"?"LOOPING":t==="stalker"?"UNOBSERVED_SPRINT":"PATROL",stunTimer:0,waypoints:e,wpIndex:0,exposureSec:0,attackCooldown:0,mimicCooldown:14+Math.random()*10,investigateTarget:null,investigateTimer:0}}function Kv(i,t,e,n,s,r,a){const o=e.filter(c=>!c.downed);for(let c=t.length-1;c>=0;c--){const l=t[c];if(l.y=s.getGroundInfo(l.x,l.z).y,l.attackCooldown>0&&(l.attackCooldown-=i),l.stunTimer>0){l.stunTimer-=i,l.aiState="STUNNED";continue}let u=0,h=!1;for(const f of o){const d=l.x-f.x,p=l.y+1.2-(f.y+(f.crouching?1:1.6)),v=l.z-f.z,g=Math.hypot(d,p,v);if(g<.01||g>25.5)continue;const m=-Math.sin(f.yaw)*Math.cos(f.pitch),_=Math.sin(f.pitch),y=-Math.cos(f.yaw)*Math.cos(f.pitch),b=(d*m+p*_+v*y)/g;b>.71&&(f.flashlightOn||r)&&s.hasLineOfSight(f.x,f.y+(f.crouching?1:1.55),f.z,l.x,l.y+1.2,l.z)&&(h=!0,f.flashlightOn&&b>.86&&g<17&&u++)}if(l.type==="echo"){const f=l.waypoints[l.wpIndex]??[l.x,l.z],d=f[0]-l.x,p=f[1]-l.z,v=Math.hypot(d,p);v<.6?l.wpIndex=(l.wpIndex+1)%Math.max(1,l.waypoints.length):(l.yaw=Math.atan2(-d,-p),l.x+=d/v*1.45*i,l.z+=p/v*1.45*i);let g=null;for(const m of o)if(Math.hypot(m.x-l.x,m.z-l.z)<1.45){g=m;break}if(u>0?l.exposureSec+=i:l.exposureSec=Math.max(0,l.exposureSec-i*.8),l.aiState=l.exposureSec>.7?"SHRIEK":"LOOPING",(g||l.exposureSec>1.75)&&l.attackCooldown<=0){l.attackCooldown=4.5,l.exposureSec=0,a.onFx("shriek",[l.x,l.y+1.4,l.z]);for(const m of o)Math.hypot(m.x-l.x,m.z-l.z)<7.5&&a.onDamagePlayer(m.id,18,12,24);for(const m of t)m.type==="siren"&&(m.investigateTarget=[l.x,l.z],m.investigateTimer=7)}continue}if(l.type==="siren"){if(l.mimicCooldown-=i,l.mimicCooldown<=0&&o.length>0){l.mimicCooldown=19+Math.random()*11;const _=e[Math.floor(Math.random()*e.length)],y=zl[Math.floor(Math.random()*zl.length)];a.onMimicRadio(_.name,y)}let f=null,d=null;if(n.length>0){const _=n[0];Math.hypot(_.x-l.x,_.z-l.z)<35&&(f=[_.x,_.z],l.aiState="INVESTIGATE")}if(!f){let _=1/0;for(const y of o){const b=Math.hypot(y.x-l.x,y.z-l.z);b<Math.max(2.1,y.noiseRadius)&&b<_&&(_=b,d=y)}d?(f=[d.x,d.z],l.investigateTarget=[d.x,d.z],l.investigateTimer=5.5,l.aiState="HUNT"):l.investigateTarget&&l.investigateTimer>0?(l.investigateTimer-=i,f=l.investigateTarget,l.aiState="INVESTIGATE"):(l.aiState="PATROL",f=l.waypoints[l.wpIndex]??[l.x,l.z])}const p=l.aiState==="HUNT"?4.65:l.aiState==="INVESTIGATE"?3.2:1.9,v=f[0]-l.x,g=f[1]-l.z,m=Math.hypot(v,g);if(m<.8&&l.aiState==="PATROL")l.wpIndex=(l.wpIndex+1)%Math.max(1,l.waypoints.length);else if(m>.2){l.yaw=Math.atan2(-v,-g);const _=s.resolveMove(l.x,l.z,l.x+v/m*p*i,l.z+g/m*p*i,l.y,.42);l.x=_.x,l.z=_.z}if(l.attackCooldown<=0){for(const _ of o)if(Math.hypot(_.x-l.x,_.z-l.z)<1.55){l.attackCooldown=2.4,a.onDamagePlayer(_.id,38,0,20);break}}continue}if(l.type==="stalker"){if(h){l.aiState!=="QUANTUM_LOCKED"&&(l.aiState="QUANTUM_LOCKED",a.onFx("stalker_lock",[l.x,l.y+1.2,l.z]));continue}l.aiState="UNOBSERVED_SPRINT";let f=null,d=1/0;for(const p of o){const v=Math.hypot(p.x-l.x,p.z-l.z);v<d&&(d=v,f=p)}if(f&&d>.2){const p=f.x-l.x,v=f.z-l.z;l.yaw=Math.atan2(-p,-v);const g=6.8,m=s.resolveMove(l.x,l.z,l.x+p/d*g*i,l.z+v/d*g*i,l.y,.42);if(l.x=m.x,l.z=m.z,d<1.45&&l.attackCooldown<=0){l.attackCooldown=2.6,a.onDamagePlayer(f.id,48,8,28);const _=Math.random()*Math.PI*2,y=s.resolveMove(l.x,l.z,l.x+Math.cos(_)*9,l.z+Math.sin(_)*9,l.y,.42);l.x=y.x,l.z=y.z}}continue}if(l.type==="hound"){if(u>0&&(l.exposureSec+=i*u,l.exposureSec>=1.65)){t.splice(c,1);continue}l.aiState="HUNT";let f=null,d=1/0;for(const p of o){const v=Math.hypot(p.x-l.x,p.z-l.z);v<d&&(d=v,f=p)}if(f&&d>.2){const p=f.x-l.x,v=f.z-l.z;l.yaw=Math.atan2(-p,-v);const g=u>0?2.1:5.1,m=s.resolveMove(l.x,l.z,l.x+p/d*g*i,l.z+v/d*g*i,l.y,.35);l.x=m.x,l.z=m.z,d<1.35&&l.attackCooldown<=0&&(l.attackCooldown=1.9,a.onDamagePlayer(f.id,22,4,12))}}}}class Yv{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return Jv(t).buffer}}function Jv(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function th(i){return new Zv(i).unpack()}function eh(i){const t=new Qv,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class Zv{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,a;for(;n<t;)r=e[n],r<160?(a=r,n++):(r^192)<32?(a=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(a=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(a=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(a);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*a}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Qv{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),a=2**32,o=e<<31|n+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const a=e[r];if(t.hasOwnProperty(a)){this.pack(a);const o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Yv,this._textEncoder=new TextEncoder}}let nh=!0,ih=!0;function Ls(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Ci(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){xc("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);const l=u=>{const h=e(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};const a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function t_(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(nh=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function e_(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(ih=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function xc(){if(typeof window=="object"){if(nh)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yc(i,t){ih&&console.warn(i+" is deprecated, please use "+t+" instead.")}function n_(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Ls(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Ls(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Ls(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=Ls(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Gl(i){return Object.prototype.toString.call(i)==="[object Object]"}function sh(i){return Gl(i)?Object.keys(i).reduce(function(t,e){const n=Gl(i[e]),s=n?sh(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function Wo(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?Wo(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{Wo(i,i.get(s),e)})}))}function Hl(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{i.forEach(o=>{o.type===n&&o.trackId===a.id&&Wo(i,o,s)})}),s}const Vl=xc;function rh(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;const c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const u=typeof o[l]=="object"?o[l]:{ideal:o[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){const l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=n(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const u=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return e.mediaDevices.enumerateDevices().then(f=>{f=f.filter(p=>p.kind==="videoinput");let d=f.find(p=>h.some(v=>p.label.toLowerCase().includes(v)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(o.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),o.video=n(o.video),Vl("chrome: "+JSON.stringify(o)),c(o)})}o.video=n(o.video)}return Vl("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,u=>{e.webkitGetUserMedia(u,c,h=>{l&&l(r(h))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){const o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function ah(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function oh(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};const o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;i.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};const o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Ci(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function ch(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);const c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(a=>{const o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function lh(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const a=n.apply(this,[]);return a.forEach(o=>o._pc=this),a});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const a=s.apply(this,arguments);return a._pc=this,a}),i.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(o=>Hl(o,a.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Ci(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>Hl(a,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function uh(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const o=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{const c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function hh(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return uh(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const u=e.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const h=new i.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}n.apply(this,[u])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const p=this._streams[h.id];if(p)p.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const v=new i.MediaStream([u]);this._streams[h.id]=v,this._reverseStreams[v.id]=h,this.addStream(v)}return this.getSenders().find(v=>v.track===u)};function r(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],p=l._streams[d.id];h=h.replace(new RegExp(p.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{const d=l._reverseStreams[f],p=l._streams[d.id];h=h.replace(new RegExp(d.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){const u=i.RTCPeerConnection.prototype[l],h={[l](){const f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[p=>{const v=r(this,p);f[0].apply(null,[v])},p=>{f[1]&&f[1].apply(null,p)},arguments[2]]):u.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[l]=h[l]});const o=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>u.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $o(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function dh(i,t){t.version>102||Ci(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const Wl=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:dh,shimAddTrackRemoveTrack:hh,shimAddTrackRemoveTrackWithNative:uh,shimGetSendersWithDtmf:ch,shimGetUserMedia:rh,shimMediaStream:ah,shimOnTrack:oh,shimPeerConnection:$o,shimSenderReceiverGetStats:lh},Symbol.toStringTag,{value:"Module"}));function fh(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,a){yc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},n&&n.prototype.getSettings){const a=n.prototype.getSettings;n.prototype.getSettings=function(){const o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(n&&n.prototype.applyConstraints){const a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function i_(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function ph(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Xo(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function mh(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:e[u.type]||u.type}))})}return c}).then(a,o)}}function gh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function vh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ci(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function _h(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){yc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function xh(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function yh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=e.apply(this,arguments);if(r){const{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function bh(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Sh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function Mh(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const $l=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:yh,shimCreateAnswer:Mh,shimCreateOffer:Sh,shimGetDisplayMedia:i_,shimGetParameters:bh,shimGetStats:mh,shimGetUserMedia:fh,shimOnTrack:ph,shimPeerConnection:Xo,shimRTCDataChannel:xh,shimReceiverGetStats:vh,shimRemoveStream:_h,shimSenderGetStats:gh},Symbol.toStringTag,{value:"Module"}));function Th(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Eh(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,n.dispatchEvent(a)})}),t.apply(n,arguments)}}}function Ch(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,u){const h=arguments.length>=2?arguments[2]:arguments[0],f=e.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},t.createAnswer=function(l,u){const h=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let o=function(c,l,u){const h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};t.setLocalDescription=o,o=function(c,l,u){const h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},t.setRemoteDescription=o,o=function(c,l,u){const h=a.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},t.addIceCandidate=o}function Ah(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(wh(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function wh(i){return i&&i.video!==void 0?Object.assign({},i,{video:sh(i.video)}):i}function Rh(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let a=0;a<n.iceServers.length;a++){let o=n.iceServers[a];o.urls===void 0&&o.url?(yc("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(n.iceServers[a])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Ph(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Lh(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function Ih(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Xl=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Ih,shimCallbacksAPI:Ch,shimConstraints:wh,shimCreateOfferLegacy:Lh,shimGetUserMedia:Ah,shimLocalStreamsAPI:Th,shimRTCIceServerUrls:Rh,shimRemoteStreamsAPI:Eh,shimTrackEventTransceiver:Ph},Symbol.toStringTag,{value:"Module"}));function s_(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Dh={exports:{}};(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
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
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let o=3;o<r.length;o++){const c=r[o],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const u=t.parseRtpMap(l),h=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(u.parameters=h.length?t.parseFmtp(h[0]):{},u.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),n.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(u.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(o=>{n.headerExtensions.push(t.parseExtmap(o))});const a=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(o=>{a.forEach(c=>{o.rtcpFeedback.find(u=>u.type===c.type&&u.parameter===c.parameter)||o.rtcpFeedback.push(c)})}),n},t.writeRtpDescription=function(e,n){let s="";s+="m="+e+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(a=>{s+=t.writeRtpMap(a),s+=t.writeFmtp(a),s+=t.writeRtcpFb(a)});let r=0;return n.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(a=>{s+=t.writeExtmap(a)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,a=s.fecMechanisms.indexOf("ULPFEC")!==-1,o=t.matchPrefix(e,"a=ssrc:").map(f=>t.parseSsrcMedia(f)).filter(f=>f.attribute==="cname"),c=o.length>0&&o[0].ssrc;let l;const u=t.matchPrefix(e,"a=ssrc-group:FID").map(f=>f.substring(17).split(" ").map(p=>parseInt(p,10)));u.length>0&&u[0].length>1&&u[0][0]===c&&(l=u[0][1]),s.codecs.forEach(f=>{if(f.name.toUpperCase()==="RTX"&&f.parameters.apt){let d={ssrc:c,codecPayloadType:parseInt(f.parameters.apt,10)};c&&l&&(d.rtx={ssrc:l}),n.push(d),r&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:c,mechanism:a?"red+ulpfec":"red"},n.push(d))}}),n.length===0&&c&&n.push({ssrc:c});let h=t.matchPrefix(e,"b=");return h.length&&(h[0].indexOf("b=TIAS:")===0?h=parseInt(h[0].substring(7),10):h[0].indexOf("b=AS:")===0?h=parseInt(h[0].substring(5),10)*1e3*.95-50*40*8:h=void 0,n.forEach(f=>{f.maxBitrate=h})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(o=>t.parseSsrcMedia(o)).filter(o=>o.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const a=t.matchPrefix(e,"a=rtcp-mux");return n.mux=a.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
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
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(Dh);var kh=Dh.exports;const ts=s_(kh),r_=od({__proto__:null,default:ts},[kh]);function Rr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=ts.parseCandidate(n.candidate);for(const a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Ci(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function jo(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ci(i,"icecandidate",t=>{if(t.candidate){const e=ts.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Pr(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(o){if(!o||!o.sdp)return!1;const c=ts.splitSections(o.sdp);return c.shift(),c.some(l=>{const u=ts.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(o){const c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const u=ts.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=s(c),u=r(arguments[0],c);let h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);const f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return a.apply(this,arguments)}}function Lr(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const a=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Ci(i,"datachannel",s=>(e(s.channel,s.target),s))}function qo(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Ko(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Ir(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Dr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}const a_=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Ko,shimAddIceCandidateNullOrEmpty:Ir,shimConnectionState:qo,shimMaxMessageSize:Pr,shimParameterlessSetLocalDescription:Dr,shimRTCIceCandidate:Rr,shimRTCIceCandidateRelayProtocol:jo,shimSendThrowTypeError:Lr},Symbol.toStringTag,{value:"Module"}));function o_({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=xc,n=n_(i),s={browserDetails:n,commonShim:a_,extractVersion:Ls,disableLog:t_,disableWarnings:e_,sdp:r_};switch(n.browser){case"chrome":if(!Wl||!$o||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Wl,Ir(i,n),Dr(i),rh(i,n),ah(i),$o(i,n),oh(i,n),hh(i,n),ch(i),lh(i,n),dh(i,n),Rr(i),jo(i),qo(i),Pr(i,n),Lr(i,n),Ko(i,n);break;case"firefox":if(!$l||!Xo||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=$l,Ir(i,n),Dr(i),fh(i,n),Xo(i,n),mh(i,n),ph(i),_h(i),gh(i),vh(i),xh(i),yh(i,n),bh(i,n),Sh(i,n),Mh(i,n),Rr(i),qo(i),Pr(i,n),Lr(i,n);break;case"safari":if(!Xl||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Xl,Ir(i,n),Dr(i),Rh(i),Lh(i),Ch(i),Th(i),Eh(i),Ph(i),Ah(i),Ih(i),Rr(i),jo(i),Pr(i,n),Lr(i,n),Ko(i,n);break;default:e("Unsupported browser!");break}return s}const jl=o_({window:typeof window>"u"?void 0:window});function Ai(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Uh{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,a=0;for(;a<n;){const o=Math.min(n,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),a=o,r++}return this._dataCount++,e}}}function c_(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const Wa=jl.default||jl,As=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Wa.browserDetails.browser}getVersion(){return Wa.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=Wa.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},l_=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Nh=()=>Math.random().toString(36).slice(2),ql={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class u_ extends Uh{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=ql,this.browser=As.getBrowser(),this.browserVersion=As.getVersion(),this.pack=eh,this.unpack=th,this.supports=function(){const e={browser:As.isBrowserSupported(),webRTC:As.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(ql),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!As.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e}(),this.validateId=l_,this.randomToken=Nh}}const qe=new u_,h_="PeerJS: ";class d_{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[h_,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var xt=new d_,bc={},f_=Object.prototype.hasOwnProperty,We="~";function Os(){}Object.create&&(Os.prototype=Object.create(null),new Os().__proto__||(We=!1));function p_(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Oh(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new p_(e,n||i,s),a=We?We+t:t;return i._events[a]?i._events[a].fn?i._events[a]=[i._events[a],r]:i._events[a].push(r):(i._events[a]=r,i._eventsCount++),i}function kr(i,t){--i._eventsCount===0?i._events=new Os:delete i._events[t]}function Ue(){this._events=new Os,this._eventsCount=0}Ue.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)f_.call(e,n)&&t.push(We?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Ue.prototype.listeners=function(t){var e=We?We+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,a=new Array(r);s<r;s++)a[s]=n[s].fn;return a};Ue.prototype.listenerCount=function(t){var e=We?We+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Ue.prototype.emit=function(t,e,n,s,r,a){var o=We?We+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,a),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,d;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(t,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,e);break;case 3:c[h].fn.call(c[h].context,e,n);break;case 4:c[h].fn.call(c[h].context,e,n,s);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c[h].fn.apply(c[h].context,u)}}return!0};Ue.prototype.on=function(t,e,n){return Oh(this,t,e,n,!1)};Ue.prototype.once=function(t,e,n){return Oh(this,t,e,n,!0)};Ue.prototype.removeListener=function(t,e,n,s){var r=We?We+t:t;if(!this._events[r])return this;if(!e)return kr(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!s||a.once)&&(!n||a.context===n)&&kr(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||s&&!a[o].once||n&&a[o].context!==n)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:kr(this,r)}return this};Ue.prototype.removeAllListeners=function(t){var e;return t?(e=We?We+t:t,this._events[e]&&kr(this,e)):(this._events=new Os,this._eventsCount=0),this};Ue.prototype.off=Ue.prototype.removeListener;Ue.prototype.addListener=Ue.prototype.on;Ue.prefixed=We;Ue.EventEmitter=Ue;bc=Ue;var wi={};Ai(wi,"ConnectionType",()=>ei);Ai(wi,"PeerErrorType",()=>be);Ai(wi,"BaseConnectionErrorType",()=>Yo);Ai(wi,"DataConnectionErrorType",()=>Sc);Ai(wi,"SerializationType",()=>ia);Ai(wi,"SocketEventType",()=>ti);Ai(wi,"ServerMessageType",()=>De);var ei=function(i){return i.Data="data",i.Media="media",i}({}),be=function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i}({}),Yo=function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i}({}),Sc=function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i}({}),ia=function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i}({}),ti=function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i}({}),De=function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i}({});const Bh="1.5.5";class m_ extends bc.EventEmitter{constructor(t,e,n,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const o=t?"wss://":"ws://";this._baseUrl=o+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Bh),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),xt.log("Server message received:",r)}catch{xt.log("Invalid server message",s.data);return}this.emit(ti.Message,r)},this._socket.onclose=s=>{this._disconnected||(xt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ti.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),xt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){xt.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:De.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(ti.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Fh{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===ei.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){xt.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;xt.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(xt.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:De.Candidate,payload:{candidate:a.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":xt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Yo.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":xt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Yo.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":xt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},xt.log("Listening for data channel"),t.ondatachannel=a=>{xt.log("Received data channel");const o=a.channel;r.getConnection(e,n)._initializeDataChannel(o)},xt.log("Listening for remote stream"),t.ontrack=a=>{xt.log("Received remote stream");const o=a.streams[0],c=r.getConnection(e,n);if(c.type===ei.Media){const l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){xt.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);xt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),xt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ei.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:De.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(be.WebRTC,s),xt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(be.WebRTC,n),xt.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();xt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),xt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:De.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(be.WebRTC,s),xt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(be.WebRTC,n),xt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;xt.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),xt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(be.WebRTC,a),xt.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){xt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),xt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(be.WebRTC,e),xt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(xt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return xt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){xt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class zh extends bc.EventEmitter{emitError(t,e){xt.error("Error:",e),this.emit("error",new g_(`${t}`,e))}}class g_ extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Gh extends zh{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}class $r extends Gh{static#t=this.ID_PREFIX="mc_";get type(){return ei.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||$r.ID_PREFIX+qe.randomToken(),this._negotiator=new Fh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{xt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{xt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){xt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case De.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case De.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:xt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){xt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class v_{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:a}=this._options,o=new URL(`${e}://${n}:${s}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",Bh),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){xt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==qe.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===qe.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw xt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}class Xr extends Gh{static#t=this.ID_PREFIX="dc_";static#e=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ei.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||Xr.ID_PREFIX+Nh(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Fh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{xt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{xt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{xt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Sc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case De.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case De.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:xt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}}class Mc extends Xr{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Xr.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return xt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class $a extends Mc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Uh,this.serialization=ia.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=th(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=c_(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=eh(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);xt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class __ extends Mc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=ia.None}}class x_ extends Mc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=qe.chunkedMTU){this.emitError(Sc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=ia.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Tc extends zh{static#t=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:__,json:x_,binary:$a,"binary-utf8":$a,default:$a},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:qe.CLOUD_HOST,port:qe.CLOUD_PORT,path:"/",key:Tc.DEFAULT_KEY,token:qe.randomToken(),config:qe.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==qe.CLOUD_HOST?this._options.secure=qe.isSecure():this._options.host==qe.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&xt.setLogFunction(this._options.logFunction),xt.logLevel=this._options.debug||0,this._api=new v_(e),this._socket=this._createServerConnection(),!qe.supports.audioVideo&&!qe.supports.data){this._delayedAbort(be.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!qe.validateId(n)){this._delayedAbort(be.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(be.ServerError,s))}_createServerConnection(){const t=new m_(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(ti.Message,e=>{this._handleMessage(e)}),t.on(ti.Error,e=>{this._abort(be.SocketError,e)}),t.on(ti.Disconnected,()=>{this.disconnected||(this.emitError(be.Network,"Lost connection to server."),this.disconnect())}),t.on(ti.Close,()=>{this.disconnected||this._abort(be.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case De.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case De.Error:this._abort(be.ServerError,n.msg);break;case De.IdTaken:this._abort(be.UnavailableID,`ID "${this.id}" is taken`);break;case De.InvalidKey:this._abort(be.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case De.Leave:xt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case De.Expire:this.emitError(be.PeerUnavailable,`Could not connect to peer ${s}`);break;case De.Offer:{const r=n.connectionId;let a=this.getConnection(s,r);if(a&&(a.close(),xt.warn(`Offer received for existing Connection ID:${r}`)),n.type===ei.Media){const c=new $r(s,this,{connectionId:r,_payload:n,metadata:n.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(n.type===ei.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{xt.warn(`Received malformed connection type:${n.type}`);return}const o=this._getMessages(r);for(const c of o)a.handleMessage(c);break}default:{if(!n){xt.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):xt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){xt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(be.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){xt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(be.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){xt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new $r(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){xt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){xt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(xt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;xt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)xt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)xt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(be.ServerError,e))}}var Kl=Tc;const hn={physicist:{id:"physicist",codeName:"DR. ARIS",title:"Quantum Physicist",colorHex:8373478,cssColor:"#7fc4e6",gadgetName:"Chrono-Scanner",gadgetDesc:"Pulsa sonar 24m menandai komponen portal, log & monster menembus kabut (4.5 dtk).",passiveDesc:"Efek distorsi Time-Slip berkurang 35%.",batteryCost:8,cooldownSec:5,maxBattery:100,maxStamina:100},engineer:{id:"engineer",codeName:"IR. MAYA",title:"Field Engineer",colorHex:15763786,cssColor:"#f0894a",gadgetName:"Plasma Overcharger",gadgetDesc:"Isi baterai rekan terdekat (+22%) & percepat reparasi generator/pilon 2x lipat.",passiveDesc:"Kapasitas baterai kostum ekstra besar (125%).",batteryCost:6,cooldownSec:6,maxBattery:125,maxStamina:100},biochemist:{id:"biochemist",codeName:"DR. SARI",title:"Bio-Chemist",colorHex:9423226,cssColor:"#8fc97a",gadgetName:"Bio-Neutralizer & MedMist",gadgetDesc:"Pulihkan +38 HP tim sekitar, netralkan spora racun (10 dtk) & revive cepat.",passiveDesc:"Kebal racun spora Lembah/Rumah Kaca.",batteryCost:12,cooldownSec:9,maxBattery:100,maxStamina:105},archivist:{id:"archivist",codeName:"RAKA",title:"Archivist & Decoder",colorHex:15252564,cssColor:"#e8bc54",gadgetName:"Holo-Decoder & Decoy",gadgetDesc:"Pasang suar suara (Audio Decoy) pengecoh Siren & tampilkan kode hint puzzle.",passiveDesc:"Membaca kode terenkripsi & meretas panel 2x lebih cepat.",batteryCost:10,cooldownSec:10,maxBattery:100,maxStamina:100},security:{id:"security",codeName:"BIMA",title:"Security & Recon",colorHex:14836812,cssColor:"#e2644c",gadgetName:"Flash-EMP Emitter",gadgetDesc:"Ledakan EMP radius 9m melumpuhkan Siren/Hound (5 dtk) & memukul mundur Stalker.",passiveDesc:"Stamina sprint +30% lebih tahan lama.",batteryCost:18,cooldownSec:13,maxBattery:100,maxStamina:130}},Hh=["physicist","engineer","biochemist","archivist","security"],Yl="zp-bulaksumur-2345-room-",Jl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";class Zl{mode="none";localId="local-host";roomCode="SOLO";peer=null;hostConn=null;clientConns=new Map;onMessage=null;onClientDisconnect=null;onHostDisconnected=null;randomCode(){let t="";for(let e=0;e<4;e++)t+=Jl[Math.floor(Math.random()*Jl.length)];return t}getIceConfig(){return{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}}startSolo(){this.shutdown(),this.mode="solo",this.localId="solo-host",this.roomCode="SOLO"}async startHost(){return this.shutdown(),this.mode="host",new Promise((t,e)=>{let n=0;const s=()=>{n++;const r=this.randomCode(),a=Yl+r,o=new Kl(a,{debug:0,config:this.getIceConfig()});o.on("open",()=>{this.peer=o,this.localId="host",this.roomCode=`UGM-${r}`,this.bindHostEvents(o),t(this.roomCode)}),o.on("error",c=>{c.type==="unavailable-id"&&n<5?(o.destroy(),s()):this.peer||(o.destroy(),e(new Error(`Gagal membuka sinyal PeerJS: ${c.type}`)))})};s()})}bindHostEvents(t){t.on("connection",e=>{const n=e.peer;e.on("open",()=>{if(this.clientConns.size>=4){e.send({type:"JOIN_REJECT",reason:"Room ekspedisi penuh (Maksimal 5 Ilmuwan)."}),setTimeout(()=>e.close(),250);return}this.clientConns.set(n,e)}),e.on("data",s=>{s&&typeof s=="object"&&"type"in s&&this.onMessage?.(n,s)}),e.on("close",()=>{this.clientConns.has(n)&&(this.clientConns.delete(n),this.onClientDisconnect?.(n))}),e.on("error",()=>{this.clientConns.has(n)&&(this.clientConns.delete(n),this.onClientDisconnect?.(n))})})}async joinRoom(t,e,n){this.shutdown(),this.mode="client";const s=t.toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^UGM/,"");if(s.length!==4)throw new Error("Kode room harus 4 karakter (contoh: UGM-K7M9 atau K7M9).");const r=Yl+s;return this.roomCode=`UGM-${s}`,new Promise((a,o)=>{let c=!1;const l=new Kl({debug:0,config:this.getIceConfig()}),u=window.setTimeout(()=>{c||(c=!0,this.shutdown(),o(new Error("Waktu koneksi habis. Pastikan kode UGM-XXXX benar dan Host sedang membuka lobby.")))},1e4);l.on("open",h=>{this.peer=l,this.localId=h;const f=l.connect(r,{reliable:!0});f.on("open",()=>{this.hostConn=f,f.send({type:"JOIN_REQ",name:e,preferredRole:n})}),f.on("data",d=>{if(!d||typeof d!="object"||!("type"in d))return;const p=d;if(p.type==="JOIN_REJECT"){c||(c=!0,clearTimeout(u),this.shutdown(),o(new Error(p.reason)));return}p.type==="LOBBY_STATE"&&!c&&(c=!0,clearTimeout(u),a()),this.onMessage?.("host",p)}),f.on("close",()=>{this.mode==="client"&&this.onHostDisconnected?.("Sinyal Host terputus.")})}),l.on("error",h=>{c||(c=!0,clearTimeout(u),this.shutdown(),o(new Error(`Koneksi gagal (${h.type}). Cek kode room Host.`)))})})}sendToHost(t){this.mode==="host"||this.mode==="solo"?this.onMessage?.(this.localId,t):this.mode==="client"&&this.hostConn?.open&&this.hostConn.send(t)}broadcastFromHost(t){if(this.mode==="host")for(const e of this.clientConns.values())e.open&&e.send(t)}sendToClient(t,e){const n=this.clientConns.get(t);n?.open&&n.send(e)}static pickFreeRole(t,e){const n=new Set(t.map(s=>s.role));if(!n.has(e))return e;for(const s of Hh)if(!n.has(s))return s;return e}shutdown(){for(const t of this.clientConns.values())try{t.close()}catch{}if(this.clientConns.clear(),this.hostConn){try{this.hostConn.close()}catch{}this.hostConn=null}if(this.peer){try{this.peer.destroy()}catch{}this.peer=null}this.mode="none"}}function jr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new fe;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Ql(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);const p=Ql(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Ql(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new Ve(a,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){const v=u.getComponent(f,p);o.setComponent(f+h,p,v)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const ws=new w;function un(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ws.copy(t),ws[n]=0,ws.normalize();const l=.5*a/(a+o),u=1-ws.angleTo(i)/c;return Math.sign(ws[e])===1?u*l:o/(a+o)+l+l*(1-u)}class y_ extends on{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new w,c=new w,l=new w(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,p=new w,v=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(o.fromArray(u,g),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=l.x*Math.sign(o.x)+c.x*r,u[g+1]=l.y*Math.sign(o.y)+c.y*r,u[g+2]=l.z*Math.sign(o.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=un(p,c,"z","y",r,n),f[m+1]=1-un(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-un(p,c,"z","y",r,n),f[m+1]=1-un(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-un(p,c,"x","z",r,t),f[m+1]=un(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-un(p,c,"x","z",r,t),f[m+1]=1-un(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-un(p,c,"x","y",r,t),f[m+1]=1-un(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=un(p,c,"x","y",r,t),f[m+1]=1-un(p,c,"y","x",r,e);break}}}const qr={senja:{indoor:!1,zenith:2835560,mid:9075348,horizon:15769706,glow:16747068,glowStrength:1.5,sunDir:[-.86,.2,.34],sunColor:16754275,sunIntensity:4.6,sunDisc:1,hemiSky:9413580,hemiGround:7031866,hemiIntensity:.75,envIntensity:.6,fogColor:11569792,fogSun:16754278,fogDensity:.0088,fogHeight:.045,stars:.03,lava:.7,cloudCover:.5,merapiAzimuth:-.6,merapiHeight:.27,ash:.55,ashTint:10129288,exposure:.92,shadowTint:2375786,highlightTint:16767400,saturation:1.08,embers:0,godrays:.5},jamBiru:{indoor:!1,zenith:1321290,mid:4155015,horizon:13215118,glow:16750176,glowStrength:.8,sunDir:[-.8,.3,-.42],sunColor:11127026,sunIntensity:2.3,sunDisc:0,hemiSky:8366276,hemiGround:5925456,hemiIntensity:1.5,envIntensity:.8,fogColor:5929092,fogSun:12757912,fogDensity:.0165,fogHeight:.11,stars:.35,lava:.8,cloudCover:.42,merapiAzimuth:.35,merapiHeight:.26,ash:.22,ashTint:8359050,exposure:.98,shadowTint:1194572,highlightTint:15134940,saturation:1.05,embers:0,godrays:.25},basement:{indoor:!0,zenith:2106926,mid:2765114,horizon:3815992,glow:16756838,glowStrength:.2,sunDir:[.2,.9,.2],sunColor:16777215,sunIntensity:0,sunDisc:0,hemiSky:8098728,hemiGround:3879722,hemiIntensity:.85,envIntensity:.55,fogColor:1448736,fogSun:1448736,fogDensity:.017,fogHeight:0,stars:0,lava:0,cloudCover:0,merapiAzimuth:0,merapiHeight:0,ash:.12,ashTint:7301730,exposure:1.08,shadowTint:1388608,highlightTint:16769716,saturation:1,embers:0,godrays:0},malamTugu:{indoor:!1,zenith:1318206,mid:4998248,horizon:14715e3,glow:16743004,glowStrength:1,sunDir:[-.72,.42,.5],sunColor:12763364,sunIntensity:1.7,sunDisc:0,hemiSky:9212076,hemiGround:6048324,hemiIntensity:1,envIntensity:.35,fogColor:6048866,fogSun:11826798,fogDensity:.0085,fogHeight:.05,stars:1,lava:1.2,cloudCover:.4,merapiAzimuth:0,merapiHeight:.25,ash:.4,ashTint:9207952,exposure:1.02,shadowTint:1714764,highlightTint:16769216,saturation:1,embers:.15,godrays:0},erupsi:{indoor:!1,zenith:1708054,mid:4992560,horizon:13593148,glow:16734754,glowStrength:.95,sunDir:[-.5,.42,-.74],sunColor:16751202,sunIntensity:2.6,sunDisc:0,hemiSky:9998478,hemiGround:5126708,hemiIntensity:.85,envIntensity:.3,fogColor:6044726,fogSun:11558972,fogDensity:.0105,fogHeight:.04,stars:0,lava:3,cloudCover:.72,merapiAzimuth:-.62,merapiHeight:.33,ash:.7,ashTint:7299678,exposure:1,shadowTint:1977408,highlightTint:16763024,saturation:.98,embers:1,godrays:0}},Jo={1:"senja",2:"jamBiru",3:"basement",4:"malamTugu",5:"erupsi"},Ke={uSunDir:{value:new w(0,1,0)},uFogSun:{value:new At},uFogHeight:{value:0},uAsh:{value:0},uAshTint:{value:new At},uTime:{value:0}},b_=`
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
`,S_=`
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
`,M_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.1, r) * vA * uOpacity);
  }
`;function Xa(i,t,e,n,s,r,a){const o=new Float32Array(i*3),c=new Float32Array(i);for(let h=0;h<i;h++)o[h*3]=Math.random(),o[h*3+1]=Math.random(),o[h*3+2]=Math.random(),c[h]=Math.random();const l=new fe;l.setAttribute("position",new Ve(o,3)),l.setAttribute("aSeed",new Ve(c,1));const u=new Rv(l,new ve({uniforms:{uTime:Ke.uTime,uPx:{value:720},uFall:{value:s},uSize:{value:n},uBox:{value:t},uColor:{value:e},uOpacity:{value:r}},vertexShader:S_,fragmentShader:M_,transparent:!0,depthWrite:!1,blending:a?bi:xi}));return u.frustumCulled=!1,u.onBeforeRender=h=>{const f=h.getDrawingBufferSize(new rt);u.material.uniforms.uPx.value=f.y},u}const ja=new Map,qa=46;class Vh{mood;hemi;sun;sky;skyUniforms;constructor(t,e,n,s={}){const r={...qr[e],...s};this.mood=r;const a=new w(...r.sunDir).normalize(),o=l=>({value:new At(l)});if(this.skyUniforms={uZenith:o(r.zenith),uMid:o(r.mid),uHorizon:o(r.horizon),uGlow:o(r.glow),uSun:o(r.sunColor),uFog:o(r.fogColor),uSunDir:{value:a},uGlowStrength:{value:r.glowStrength},uSunDisc:{value:r.sunDisc},uStars:{value:r.stars},uLava:{value:r.lava},uCover:{value:r.cloudCover},uMerapiAz:{value:r.merapiAzimuth},uMerapiH:{value:r.merapiHeight},uIndoor:{value:r.indoor?1:0},uTime:Ke.uTime},this.sky=new Ht(new nn(1,48,32),new ve({uniforms:this.skyUniforms,vertexShader:`varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
            gl_Position = p.xyww;
          }`,fragmentShader:b_,side:He,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,!ja.has(e)){const l=new Vr;l.add(this.sky);const u=new Fo(n);ja.set(e,u.fromScene(l,.02).texture),u.dispose()}t.environment=ja.get(e),t.environmentIntensity=r.envIntensity,t.add(this.sky),this.sky.visible=!r.indoor,t.fog=new hc(r.fogColor,r.fogDensity),Ke.uSunDir.value.copy(a),Ke.uFogSun.value.setHex(r.fogSun),Ke.uFogHeight.value=r.fogHeight,Ke.uAsh.value=r.ash,Ke.uAshTint.value.setHex(r.ashTint),this.hemi=new Hv(r.hemiSky,r.hemiGround,r.hemiIntensity),this.sun=new Xv(r.sunColor,r.sunIntensity),this.sun.visible=r.sunIntensity>0,this.sun.castShadow=r.sunIntensity>0,this.sun.shadow.mapSize.set(2048,2048);const c=this.sun.shadow.camera;c.left=c.bottom=-qa,c.right=c.top=qa,c.near=1,c.far=220,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,t.add(this.hemi,this.sun,this.sun.target),r.indoor?t.add(Xa(260,new w(18,5,18),new At(.5,.48,.42),.018,.05,.35,!1)):t.add(Xa(700,new w(46,22,46),new At(r.ashTint).multiplyScalar(1.15),.05,.55,.55,!1)),r.embers>0&&t.add(Xa(Math.round(420*r.embers),new w(50,24,50),new At(6,1.9,.45),.045,-.7,.95,!0)),this.follow(new w)}follow(t){const e=qa*2/2048,n=Ke.uSunDir.value,s=new w().crossVectors(new w(0,1,0),n).normalize(),r=new w().crossVectors(n,s),a=Math.round(t.dot(s)/e)*e,o=Math.round(t.dot(r)/e)*e,c=s.multiplyScalar(a).addScaledVector(r,o).addScaledVector(n,t.dot(n));this.sun.target.position.copy(c),this.sun.position.copy(c).addScaledVector(n,110)}}const he=512,tu=new Map;function Kt(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function T_(i,t,e,n,s){const r=Math.floor(i),a=Math.floor(t),o=i-r,c=t-a,l=o*o*(3-2*o),u=c*c*(3-2*c),h=(r%e+e)%e,f=(h+1)%e,d=(a%n+n)%n,p=(d+1)%n,v=Kt(h,d,s),g=Kt(f,d,s),m=Kt(h,p,s),_=Kt(f,p,s);return v+(g-v)*l+(m-v)*u+(v-g-m+_)*l*u}const eu=new Map;function Ki(i,t,e,n){const s=`${i}:${t}:${e}:${n}`,r=eu.get(s);if(r)return r;const a=new Float32Array(he*he);let o=.5,c=0;for(let l=0;l<e;l++){const u=i<<l,h=t<<l;for(let f=0;f<he;f++)for(let d=0;d<he;d++)a[f*he+d]+=o*T_(d/he*u,f/he*h,u,h,n+l*17);c+=o,o*=.5}for(let l=0;l<a.length;l++)a[l]/=c;return eu.set(s,a),a}const Wh=i=>i<0?0:i>1?1:i,$t=(i,t,e)=>{const n=Wh((e-i)/(t-i));return n*n*(3-2*n)},On=(i,t,e)=>i+(t-i)*e,Lt=(i,t,e)=>[On(i[0],t[0],e),On(i[1],t[1],e),On(i[2],t[2],e)];function Un(i,t,e,n,s=0){const r=Math.floor(t/n),a=(i+r%2*s*e)%he,o=Math.floor(a/e),c=a-o*e,l=t-r*n;return{ix:o,iy:r,edge:Math.min(c,e-c,l,n-l),u:c/e,v:l/n}}function E_(i){const t=Ki(4,4,5,3),e=Ki(3,3,5,91),n=Ki(48,48,3,21),s=Ki(40,3,4,55),r=(a,o=.012)=>{const c=Math.abs(e[a]-.5);return(1-$t(0,o,c))*$t(.5,.62,t[a])};switch(i){case"concrete":return{bump:2.2,paint:(a,o,c)=>{const l=Un(a,o,256,256),u=1-$t(1.5,4,l.edge),h=[32,224].some(g=>Math.hypot(a%256-g,o%256-128)<6)?1:0,f=r(c),d=$t(.5,.75,s[c])*.55;let p=Lt([142,137,130],[176,170,160],t[c]*1.3-.2);p=Lt(p,[84,78,74],d*.6),p=Lt(p,[52,47,44],Math.max(u*.6,f*.85,h*.6));const v=.92+n[c]*.16;return{c:[p[0]*v,p[1]*v,p[2]*v],h:.6+n[c]*.12+t[c]*.15-u*.35-f*.4-h*.4,r:.82+n[c]*.14}}};case"plaster":return{bump:2,paint:(a,o,c)=>{const l=$t(.7,.722,e[c]*.7+n[c]*.12+t[c]*.24),u=Un(a,o,64,25.6,.5),h=1-$t(1,2.6,u.edge),f=Kt(u.ix,u.iy,7),d=Lt(Lt([146,100,78],[168,124,98],f),[158,146,130],h);let p=Lt([224,214,196],[202,188,166],t[c]);p=Lt(p,[128,112,96],$t(.52,.8,s[c])*.5),p=Lt(p,d,l);const v=r(c,.007)*(1-l);return p=Lt(p,[92,80,70],v*.8),{c:p,h:On(.75+n[c]*.05,.45-h*.15,l)-v*.25,r:.86+l*.08}}};case"stone":return{bump:2.4,paint:(a,o,c)=>{const l=Un(a,o,256,128,.5),u=1-$t(1,4,l.edge),h=Kt(l.ix,l.iy,13);let f=Lt([196,188,174],[222,214,198],h*.7+t[c]*.3);return f=Lt(f,[140,128,112],$t(.5,.8,s[c])*.45),f=Lt(f,[96,88,78],u*.75),{c:f,h:.65+h*.06+n[c]*.08-u*.4,r:.7+n[c]*.2}}};case"paving":return{bump:3,paint:(a,o,c)=>{const l=Un(a,o,64,64,.5),u=1-$t(1.5,5,l.edge+n[c]*3-1.5),h=Kt(l.ix,l.iy,29),f=h>.93?1:0;let d=Lt([132,122,114],[168,154,140],h);d=Lt(d,[104,78,62],Kt(l.ix,l.iy,5)>.8?.45:0),d=Lt(d,[74,72,52],Math.max(u,f*.8));const p=.86+t[c]*.28;return{c:[d[0]*p,d[1]*p,d[2]*p],h:.6+h*.12-u*.4-f*.3+n[c]*.08,r:.8+n[c]*.16}}};case"genteng":return{bump:5,paint:(a,o,c)=>{const h=Math.floor(o/64),f=(a+h%2*(64/2))%he,d=Math.floor(f/64),p=f%64/64,v=o%64/64,g=Kt(d,h,41),m=Math.sin(p*Math.PI);let _=Lt([142,70,48],[186,102,68],g*.75+t[c]*.25);_=Lt(_,[70,54,48],$t(.52,.76,e[c])*.65);const y=(.5+.5*$t(0,.22,v))*(.62+.38*$t(0,.3,m));return{c:[_[0]*y,_[1]*y,_[2]*y],h:m*.45+v*.45,r:.78+n[c]*.18}}};case"metal":return{bump:1.6,paint:(a,o,c)=>{const l=Un(a,o,256,256),u=1-$t(1.5,4,l.edge),h=Math.min(l.u,1-l.u)*256,f=Math.min(l.v,1-l.v)*256,d=Math.hypot(h-16,f%56-16)<5||Math.hypot(f-16,h%56-16)<5?1:0,p=$t(.54,.64,t[c]*.75+n[c]*.16+u*.12+s[c]*.12);let v=Lt([150,152,150],[172,172,166],e[c]);return v=Lt(v,Lt([108,58,34],[150,88,48],n[c]),p*.9),v=Lt(v,[36,34,34],u*.8),{c:v,h:.55+d*.3-u*.4+p*n[c]*.16,r:On(.42+n[c]*.12,.92,p)}}};case"forestFloor":return{bump:3,paint:(a,o,c)=>{const l=Un(a,o,16,16),u=Kt(l.ix,l.iy,77),h=u*6.28,f=(l.u-.5)*Math.cos(h)+(l.v-.5)*Math.sin(h),d=-(l.u-.5)*Math.sin(h)+(l.v-.5)*Math.cos(h),p=u>.45&&Math.abs(f)/.44+Math.abs(d)/.2<1?1:0,v=$t(.46,.6,t[c]+(n[c]-.5)*.25);let g=Lt([104,86,66],[134,114,86],e[c]);return g=Lt(g,Lt([84,106,60],[126,146,84],n[c]),v),g=Lt(g,Lt([164,122,72],[128,108,66],Kt(l.ix,l.iy,8)),p*(1-v*.6)),{c:g,h:.4+p*.09+v*.18+n[c]*.3,r:.94}}};case"ashGround":return{bump:2.6,paint:(a,o,c)=>{const l=Un(a,o,32,32),u=Kt(l.ix,l.iy,61),h=.3+.4*Kt(l.ix,l.iy,62),f=.3+.4*Kt(l.ix,l.iy,63),d=.08+u*.16,p=u>.74?1-$t(d*.6,d,Math.hypot(l.u-h,l.v-f)):0,v=$t(.5,.66,t[c]+(n[c]-.5)*.3);let g=Lt([126,114,102],[152,140,126],e[c]);g=Lt(g,Lt([112,104,62],[142,126,76],n[c]),v*.8),g=Lt(g,[150,144,138],p*.7);const m=.88+n[c]*.24;return{c:[g[0]*m,g[1]*m,g[2]*m],h:.35+n[c]*.3+p*.22+t[c]*.15,r:.95}}};case"asphalt":return{bump:1.8,paint:(a,o,c)=>{const l=r(c,.01),u=$t(.6,.615,e[c]);let h=Lt([78,77,80],[102,100,100],n[c]*.8+t[c]*.2);return h=Lt(h,[58,57,60],u*.7),h=Lt(h,[30,28,28],l*.9),{c:h,h:.5+n[c]*.35-l*.6+u*.08,r:On(.86,.5,u*.6)}}};case"labTile":return{bump:1.4,paint:(a,o,c)=>{const l=Un(a,o,128,128),u=1-$t(1,3,l.edge),h=Kt(l.ix,l.iy,19),f=h>.93?$t(.5,.52,n[c]*.4+e[c]*.6):0;let d=Lt([176,182,176],[198,202,192],h);return d=Lt(d,[112,104,88],$t(.5,.72,t[c])*.55),d=Lt(d,[70,66,60],Math.max(u*.85,f*.8)),{c:d,h:.7-u*.4-f*.35,r:On(.24+$t(.45,.72,t[c])*.5,.9,Math.max(u,f))}}};case"wood":{const a=Ki(4,64,4,71);return{bump:2,paint:(o,c,l)=>{const u=Un(o,c,512,85.34),h=1-$t(1,4,Math.min(u.v,1-u.v)*85.34),f=Kt(0,u.iy,33);let d=Lt([112,82,56],[152,118,84],a[l]*.8+f*.35-.1);return d=Lt(d,[120,114,104],$t(.45,.7,t[l])*.5),d=Lt(d,[26,20,16],h),{c:d,h:.55+a[l]*.3+f*.08-h*.6,r:.82+a[l]*.1}}}}case"hazard":return{bump:1.2,paint:(a,o,c)=>{const l=(a+o)%128/128,u=$t(0,.015,l)*(1-$t(.5,.515,l)),h=$t(.55,.62,t[c]*.7+n[c]*.3);let f=Lt([46,44,44],[214,152,48],u);return f=Lt(f,Lt([104,74,54],[130,122,114],e[c]),h*.85),{c:f,h:.6-h*.14+n[c]*.05,r:On(.5,.86,h)}}};case"bark":{const a=Ki(16,3,5,83);return{bump:4,paint:(o,c,l)=>{const u=Math.abs(a[l]-.5)*2,h=1-$t(0,.22,u);let f=Lt([96,78,64],[134,114,94],n[l]*.5+u*.6);return f=Lt(f,[84,98,62],$t(.52,.7,t[l])*.55),f=Lt(f,[40,31,26],h*.8),{c:f,h:.7-h*.55+n[l]*.1,r:.94}}}}case"batik":return{bump:1.6,paint:(a,o,c)=>{const u=a%128/128-.5,h=o%128/128-.5,f=(A,C,E)=>{const P=u-A,I=h-C,x=P*Math.cos(E)+I*Math.sin(E),S=-P*Math.sin(E)+I*Math.cos(E);return Math.hypot(x/.3,S/.155)},d=Math.PI/4,p=Math.min(f(-.25,-.25,d),f(.25,.25,d),f(.25,-.25,-d),f(-.25,.25,-d)),v=1-$t(.86,.94,p),g=(1-$t(.36,.44,p))*$t(.1,.2,p),m=1-$t(.03,.045,Math.hypot(u,h)),_=Math.max(v-g,m),y=$t(.6,.72,t[c]);let b=Lt([74,44,30],[214,164,92],_);return b=Lt(b,[120,100,82],y*.6),{c:b,h:.4+_*.4,r:On(.78,.46,_*(1-y))}}}}}function Ka(i,t){const e=new ps(i);return e.wrapS=e.wrapT=Nr,e.anisotropy=8,t&&(e.colorSpace=Ge),e}function C_(i){const t=tu.get(i);if(t)return t;const{paint:e,bump:n}=E_(i),s=()=>{const u=document.createElement("canvas");u.width=u.height=he;const h=u.getContext("2d");return{c:u,ctx:h,img:h.createImageData(he,he)}},r=s(),a=s(),o=s(),c=new Float32Array(he*he);for(let u=0;u<he;u++)for(let h=0;h<he;h++){const f=u*he+h,d=e(h,u,f);c[f]=d.h;const p=f*4;r.img.data[p]=d.c[0],r.img.data[p+1]=d.c[1],r.img.data[p+2]=d.c[2],r.img.data[p+3]=255;const v=Wh(d.r)*255;o.img.data[p]=255,o.img.data[p+1]=v,o.img.data[p+2]=0,o.img.data[p+3]=255}for(let u=0;u<he;u++)for(let h=0;h<he;h++){const f=(m,_)=>c[(u+_+he)%he*he+(h+m+he)%he],d=(f(-1,0)-f(1,0))*n,p=(f(0,1)-f(0,-1))*n,v=1/Math.hypot(d,p,1),g=(u*he+h)*4;a.img.data[g]=(d*v*.5+.5)*255,a.img.data[g+1]=(p*v*.5+.5)*255,a.img.data[g+2]=(v*.5+.5)*255,a.img.data[g+3]=255}for(const u of[r,a,o])u.ctx.putImageData(u.img,0,0);const l={map:Ka(r.c,!0),normalMap:Ka(a.c,!1),roughnessMap:Ka(o.c,!1)};return tu.set(i,l),l}let Yi=null;function A_(){if(Yi)return Yi;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="rgba(92,112,58,0)",t.fillRect(0,0,256,256);for(let e=0;e<95;e++){const n=Kt(e,1,5)*Math.PI*2,s=Math.sqrt(Kt(e,2,5))*100,r=128+Math.cos(n)*s,a=128+Math.sin(n)*s,o=15+Kt(e,3,5)*12,c=Kt(e,4,5);t.save(),t.translate(r,a),t.rotate(n+(Kt(e,6,5)-.5)*2),t.fillStyle=`rgb(${88+c*74},${108+c*58},${54+c*30})`,t.beginPath(),t.moveTo(-o,0),t.quadraticCurveTo(0,-o*.6,o,0),t.quadraticCurveTo(0,o*.6,-o,0),t.fill(),t.restore()}return Yi=new ps(i),Yi.colorSpace=Ge,Yi.anisotropy=4,Yi}let Rs=null;function w_(){if(Rs)return Rs;const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");for(let e=0;e<46;e++){const n=18+Kt(e,1,9)*220,s=46+Kt(e,2,9)*76,r=(Kt(e,3,9)-.5)*56,a=2.4+Kt(e,4,9)*2.6,o=Kt(e,5,9);t.fillStyle=`rgb(${132+o*64},${124+o*46},${72+o*34})`,t.beginPath(),t.moveTo(n-a,128),t.quadraticCurveTo(n+r*.3,128-s*.6,n+r,128-s),t.quadraticCurveTo(n+r*.3+a,128-s*.6,n+a,128),t.fill()}return Rs=new ps(i),Rs.colorSpace=Ge,Rs}const nu=new Map;function R_(i,t="",e={}){const{bg:n="#1f3b4d",fg:s="#f6ecdc",accent:r="#f0b46c",aspect:a=4}=e,o=[i,t,n,s,r,a].join("|"),c=nu.get(o);if(c)return c;const l=document.createElement("canvas");l.width=1024,l.height=Math.round(1024/a);const u=l.getContext("2d"),h=l.height,f=()=>{u.fillStyle=n,u.fillRect(0,0,1024,h),u.fillStyle=r,u.fillRect(0,h-h*.045,1024,h*.045),u.textBaseline="middle",u.textAlign="left";const p=(v,g,m)=>{let _=m;do u.font=`${g} ${_}px 'Archivo Variable', 'Helvetica Neue', Arial, sans-serif`,_-=2;while(u.measureText(v).width>920&&_>12)};u.fillStyle=s,p(i,700,h*.36),u.fillText(i,52,t?h*.38:h*.5),t&&(u.fillStyle=r,p(t,500,h*.2),u.fillText(t,52,h*.7));for(let v=0;v<260;v++){const g=Kt(v,1,3);u.fillStyle=g>.8?"rgba(120,72,44,0.5)":"rgba(30,24,20,0.10)";const m=Kt(v,2,3),_=g>.8?m>.5?1024-Math.pow(Kt(v,5,3),3)*90:Math.pow(Kt(v,5,3),3)*90:m*1024;u.beginPath(),u.ellipse(_,Kt(v,3,3)*h,2+Kt(v,4,3)*10,2+Kt(v,6,3)*6,g*6,0,7),u.fill()}};f();const d=new ps(l);return d.colorSpace=Ge,d.anisotropy=8,document.fonts?.load("700 40px 'Archivo Variable'").then(()=>{f(),d.needsUpdate=!0}),nu.set(o,d),d}const Ya=new Map;function ft(i={}){const t=i.map?"":JSON.stringify(i);if(t&&Ya.has(t))return Ya.get(t);const e=new Zu({color:i.color??16777215,roughness:i.roughness??(i.texture?1:.8),metalness:i.metalness??0,side:i.side??Hn,transparent:i.transparent??!1,opacity:i.opacity??1,alphaTest:i.alphaTest??0});if(i.emissive!==void 0&&(e.emissive.setHex(i.emissive),e.emissiveIntensity=i.emissiveIntensity??1),i.map&&(e.map=i.map),i.texture){const n=C_(i.texture);e.map=n.map,e.normalMap=n.normalMap,e.roughnessMap=n.roughnessMap;const s=i.bump??1;e.normalScale.set(s,s)}return e.userData.tile=i.tile??3,P_(e,i.weather??1,i.wind??0),t&&Ya.set(t,e),e}function P_(i,t,e){i.onBeforeCompile=n=>{Object.assign(n.uniforms,Ke),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        #endif`)},i.customProgramCacheKey=()=>`surface-${t}-${e}`}function ae(i,t=2.6,e={}){const n=new Jr({color:i,...e});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= ${t.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`glow-${t}`,n}function $h(i,t=2.2,e=.08){return new ve({uniforms:{uColor:{value:new At(i)},uTime:Ke.uTime,uPower:{value:t},uFill:{value:e}},vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Ce,blending:bi})}class wt{parts=new Map;add(t,e,n=0,s=0,r=0,a={}){const o=a.s===void 0?[1,1,1]:typeof a.s=="number"?[a.s,a.s,a.s]:a.s,c=L_(t,e.userData.tile??1,o);c.applyMatrix4(new Zt().compose(new w(n,s,r),new Wn().setFromEuler(new pn(a.rx??0,a.ry??0,a.rz??0)),new w(o[0],o[1],o[2])));const l=this.parts.get(e);return l?l.push(c):this.parts.set(e,[c]),this}box(t,e,n,s,r=0,a=0,o=0,c){return this.add(new on(t,e,n),s,r,a,o,c)}rbox(t,e,n,s,r,a=0,o=0,c=0,l){return this.add(new y_(t,e,n,2,Math.min(s,t/2.01,e/2.01,n/2.01)),r,a,o,c,l)}cyl(t,e,n,s,r=0,a=0,o=0,c,l=16){return this.add(new sn(t,e,n,l),s,r,a,o,c)}sphere(t,e,n=0,s=0,r=0,a,o=18){return this.add(new nn(t,o,Math.round(o*.7)),e,n,s,r,a)}lathe(t,e,n=0,s=0,r=0,a,o=20){return this.add(new Qr(t.map(([c,l])=>new rt(c,l)),o),e,n,s,r,a)}limb(t,e,n,s,r,a=10){const o=new w(...t),c=new w(...e),l=c.clone().sub(o),u=l.length(),h=new Wn().setFromUnitVectors(new w(0,1,0),l.normalize()),f=new pn().setFromQuaternion(h),d=o.add(c).multiplyScalar(.5);return this.add(new sn(s,n,u,a),r,d.x,d.y,d.z,{rx:f.x,ry:f.y,rz:f.z})}tube(t,e,n,s=24){const r=new pc(t.map(a=>new w(...a)));return this.add(new ea(r,s,e,6),n)}hip(t,e,n,s,r,a,o=0,c=0,l=0,u){return this.add(I_(t,e,n,s,r),a,o,c,l,u)}build(t=!0){const e=new _e;for(const[n,s]of this.parts){const r=new Ht(jr(s,!1),n);r.castShadow=t&&!n.isMeshBasicMaterial,r.receiveShadow=t,e.add(r);for(const a of s)a.dispose()}return this.parts.clear(),e}}function L_(i,t,e){const n=i.index?i.toNonIndexed():i.clone();for(const c of Object.keys(n.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&n.deleteAttribute(c);n.clearGroups?.();const s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=i.type;if(i.userData.metricUV)for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)/t,a.getY(c)/t);else if(o==="CylinderGeometry"||o==="LatheGeometry"||o==="SphereGeometry"||o==="TubeGeometry"||o==="TorusGeometry"||o==="ConeGeometry"||o==="CapsuleGeometry"){i.computeBoundingBox();const c=i.boundingBox.getSize(new w);let l=Math.PI*Math.max(c.x,c.z)*e[0],u=Math.max(c.y*e[1],.2);if(o==="TubeGeometry"||o==="TorusGeometry"){const d=i.parameters;l=d.path?d.path.getLength():d.radius*Math.PI*2,u=Math.PI*2*(d.tube??d.radius)}const h=Math.max(1,Math.round(l/t)),f=u/t;for(let d=0;d<a.count;d++)a.setXY(d,a.getX(d)*h,a.getY(d)*f)}else for(let c=0;c<s.count;c++){const l=s.getX(c)*e[0],u=s.getY(c)*e[1],h=s.getZ(c)*e[2],f=Math.abs(r.getX(c)),d=Math.abs(r.getY(c)),p=Math.abs(r.getZ(c));d>=f&&d>=p?a.setXY(c,l/t,-h/t):f>=p?a.setXY(c,h/t,u/t):a.setXY(c,l/t,u/t)}return n}function I_(i,t,e,n,s){const r=[[-i/2,0,t/2],[i/2,0,t/2],[i/2,0,-t/2],[-i/2,0,-t/2]],a=[[-e/2,s,n/2],[e/2,s,n/2],[e/2,s,-n/2],[-e/2,s,-n/2]],o=[],c=[],l=(d,p,v,g,m,_,y)=>{o.push(...d,...p,...v,...d,...v,...g),c.push(-m/2,0,m/2,0,_/2,y,-m/2,0,_/2,y,-_/2,y)},u=Math.hypot(s,(t-n)/2),h=Math.hypot(s,(i-e)/2);l(r[0],r[1],a[1],a[0],i,e,u),l(r[1],r[2],a[2],a[1],t,n,h),l(r[2],r[3],a[3],a[2],i,e,u),l(r[3],r[0],a[0],a[3],t,n,h),o.push(...a[0],...a[1],...a[2],...a[0],...a[2],...a[3]),c.push(0,0,e,0,e,n,0,0,e,n,0,n),o.push(...r[0],...r[3],...r[2],...r[0],...r[2],...r[1]),c.push(0,0,0,t,i,t,0,0,i,t,i,0);const f=new fe;return f.setAttribute("position",new Vt(o,3)),f.setAttribute("uv",new Vt(c,2)),f.computeVertexNormals(),f.userData.metricUV=!0,f}function $e(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gn(i,t,e=1){const n=i.attributes.position;for(let s=0;s<n.count;s++){const r=n.getX(s),a=n.getY(s),o=n.getZ(s),l=1+(Math.sin(r*5.1+e)*Math.cos(a*4.7+e*2.3)+Math.sin(o*6.3+e*1.7)*.7)*t;n.setXYZ(s,r*l,a*l,o*l)}return i.computeVertexNormals(),i}const iu=new Map;function D_(i,t){const e=`${i}:${t}`,n=iu.get(e);if(n)return n;const s=$e(i*977+13),r=[],a=[],o=new w(0,1,0),c=(u,h,f,d,p)=>{const v=u.clone().addScaledVector(h,f*.5).add(new w((s()-.5)*f*.18,0,(s()-.5)*f*.18)),g=u.clone().addScaledVector(h,f),m=new pc([u,v,g]),_=p===0?7:4,y=new ea(m,_,1,p===0?11:6),b=y.attributes.position,A=p===0?11:6;for(let I=0;I<=_;I++){const x=m.getPointAt(I/_),S=p===0?1+.9*Math.pow(1-I/_,7):1;for(let k=0;k<=A;k++){const R=I*(A+1)+k,U=p===0?1+.22*Math.sin(k*2.9+i)*Math.pow(1-I/_,3):1,G=d*(1-.42*(I/_))*S*U;b.setXYZ(R,x.x+(b.getX(R)-x.x)*G,x.y+(b.getY(R)-x.y)*G,x.z+(b.getZ(R)-x.z)*G)}}y.computeVertexNormals();const C=y.attributes.uv;for(let I=0;I<C.count;I++)C.setXY(I,C.getY(I)*Math.max(1,Math.round(d*6)),C.getX(I)*f/1.6);if(r.push(y.toNonIndexed()),p>=2){if(t>0){const I=Math.round(9*t);for(let x=0;x<I;x++){const S=1.25+s()*.95,k=new an(S,S);k.rotateX((s()-.5)*2.2),k.rotateY(s()*Math.PI*2);const R=g.x+(s()-.5)*2.4,U=g.y+(s()-.35)*1.1,G=g.z+(s()-.5)*2.4;k.translate(R,U,G);const B=new w(R*.35,1.4+(U-5.6)*.5,G*.35).normalize(),j=k.attributes.normal;for(let N=0;N<j.count;N++)j.setXYZ(N,B.x,B.y,B.z);a.push(k.toNonIndexed())}}return}const E=p===0?5:3,P=s()*6.28;for(let I=0;I<E;I++){const x=P+I/E*Math.PI*2+(s()-.5)*.7,S=p===0?.95+s()*.35:.75+s()*.5,k=h.clone().multiplyScalar(.55).add(new w(Math.cos(x)*S,.45+s()*.3,Math.sin(x)*S)).normalize();c(g,k,f*(p===0?.66:.62)*(.85+s()*.3),d*(p===0?.46:.5),p+1)}};c(new w(0,-.15,0),o.clone().add(new w((s()-.5)*.16,0,(s()-.5)*.16)).normalize(),3.5,.34,0);const l={wood:jr(r),leaves:a.length?jr(a):new fe};return iu.set(e,l),l}const k_=()=>ft({texture:"bark",tile:1,color:14208192,weather:.5});let Ja=null;function U_(i){Ja??=new Map;let t=Ja.get(i);return t||(t=ft({map:A_(),color:i,alphaTest:.42,side:Ce,roughness:.85,weather:0,wind:.05}),Ja.set(i,t)),t}function Mi(i,t={}){const{tint:e=16777215,foliage:n=1,seed:s=1,shadows:r=!0}=t,a=new _e,o=3,c=$e(s*31+7);for(let l=0;l<o;l++){const u=i.filter((d,p)=>p%o===l);if(!u.length)continue;const h=D_(l+1,n),f=[new Go(h.wood,k_(),u.length)];n>0&&f.push(new Go(h.leaves,U_(e),u.length)),u.forEach((d,p)=>{const v=(d.scale??1)*(.9+c()*.25),g=new Zt().compose(new w(d.x,d.y??0,d.z),new Wn().setFromAxisAngle(new w(0,1,0),c()*Math.PI*2),new w(v,v*(.92+c()*.2),v));for(const m of f)m.setMatrixAt(p,g)});for(const d of f)d.castShadow=r,d.receiveShadow=!0,d.frustumCulled=!1,a.add(d)}return a}let Za=null;function sa(i,t,e,n,s=16777215,r=.55){Za??=new Map;let a=Za.get(s);a||(a=ft({map:w_(),color:s,alphaTest:.35,side:Ce,roughness:.95,weather:0,wind:.07}),Za.set(s,a));const o=[];for(let v=0;v<3;v++){const g=new an(r*2,r);g.translate(0,r/2-.02,0),g.rotateY(v/3*Math.PI);const m=g.attributes.normal;for(let _=0;_<m.count;_++)m.setXYZ(_,0,1,0);o.push(g)}const c=jr(o),l=$e(i+Math.round(t*7)),u=new Go(c,a,i),h=new Zt,f=new Wn,d=new w(0,1,0);let p=0;for(let v=0;p<i&&v<i*6;v++){const g=(l()*2-1)*t,m=(l()*2-1)*e;if(Math.sin(g*.21)*Math.cos(m*.17)+Math.sin(g*.07+m*.11)<l()*1.4-.7||!n(g,m))continue;const y=.6+l()*.8;h.compose(new w(g,0,m),f.setFromAxisAngle(d,l()*6.28),new w(y,y*(.7+l()*.6),y)),u.setMatrixAt(p++,h)}return u.count=p,u.receiveShadow=!0,u.frustumCulled=!1,u}function ni(i,t,e,n){const s=new wt;i(s);const r=s.build();return r.position.set(t,e,n),r}function Xh(i){const t=new _e,e=ft({color:14275268,roughness:.82,weather:.25}),n=ft({color:hn[i].colorHex,roughness:.6,weather:.25}),s=ft({color:3421242,roughness:.75,weather:.2}),r=ft({color:9409690,roughness:.4,metalness:.7,weather:.2}),a=ft({color:2759698,roughness:.08,metalness:.9,emissive:16752714,emissiveIntensity:.18,weather:0}),o=(P,I)=>new mc(P,I,5,12),c=P=>ni(I=>{I.add(o(.095,.24),e,0,-.18,0),I.rbox(.17,.12,.12,.04,n,0,-.38,-.05),I.add(o(.082,.22),e,0,-.55,.01),I.rbox(.17,.14,.29,.05,s,0,-.77,-.04)},P*.12,.84,0),l=P=>ni(I=>{I.sphere(.115,n,0,0,0),I.add(o(.072,.2),e,P*.03,-.16,0),I.add(o(.064,.2),e,P*.045,-.4,-.05,{rx:.25}),I.rbox(.13,.08,.13,.03,n,P*.05,-.49,-.08),I.sphere(.075,s,P*.05,-.58,-.1)},P*.29,1.3,0),u=c(-1),h=c(1),f=l(-1),d=l(1),p=new wt;p.lathe([[0,0],[.19,.02],[.2,.12],[.17,.22],[.22,.42],[.225,.52],[.13,.62],[0,.64]],e,0,.78,0,{s:[1.05,1,.78]}),p.rbox(.4,.09,.3,.03,s,0,.9,0),p.rbox(.28,.2,.08,.03,n,0,1.18,-.16),p.rbox(.12,.08,.05,.02,r,.05,1.19,-.21),p.add(new ge(.15,.035,8,24),r,0,1.4,0,{rx:Math.PI/2}),p.rbox(.36,.5,.17,.05,s,0,1.12,.22);for(const P of[-1,1])p.add(o(.065,.3),r,P*.1,1.14,.33),p.tube([[P*.13,1.36,.28],[P*.24,1.45,.12],[P*.13,1.42,-.08]],.018,s,12),p.rbox(.05,.42,.02,.01,n,P*.12,1.2,-.185);t.add(p.build(),u,h,f,d);const v=ae(9426580,2.4),g=new Ht(new on(.05,.26,.02),v);g.position.set(0,1.14,.41),t.add(g);const m=new _e;m.position.set(0,1.54,0);const _=new wt;_.sphere(.195,e,0,.02,0,{s:[1,1.05,1.05]},24),_.sphere(.165,a,0,.02,-.062,{s:[1,.78,.98]},24),_.add(new ge(.15,.02,8,28),n,0,.02,-.115,{s:[1.06,.82,1]}),_.rbox(.07,.07,.15,.02,r,.19,.08,-.06),_.cyl(.006,.006,.22,r,-.17,.22,.05),m.add(_.build());const y=new Ht(new ms(.028,12),ae(16770749,5));y.position.set(.19,.08,-.137),y.rotation.y=Math.PI,m.add(y);const b=new Qu(16771528,18,27,Math.PI/6,.65,.9);b.position.set(.19,.08,-.15);const A=new de;A.position.set(.16,.05,-10),m.add(b,A),b.target=A;const C=new Tn(2.6,8,32,1,!0);C.rotateX(Math.PI/2),C.translate(.19,.08,-4.12);const E=new Ht(C,new ve({vertexShader:`varying float vD; varying float vF;
        void main() {
          vD = clamp(-position.z / 8.0, 0.0, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vF = abs(dot(n, normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`varying float vD; varying float vF;
        void main() { float a = pow(1.0 - vD, 2.2) * vF * vF * 0.2; gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a, a); }`,transparent:!0,side:Ce,depthWrite:!1,blending:bi}));return m.add(E),t.add(m),{root:t,headGroup:m,leftArm:f,rightArm:d,leftLeg:u,rightLeg:h,spotLight:b,spotTarget:A,beamCone:E,batteryMat:v,walkPhase:0}}function jh(i,t,e,n,s,r,a,o,c){i.root.rotation.y=r,i.headGroup.rotation.x=a,s?(i.root.rotation.z=1.35,i.spotLight.color.setHex(16734780),i.spotLight.intensity=5+4*Math.sin(performance.now()*.006),i.beamCone.visible=!1):(i.root.rotation.z=0,i.spotLight.color.setHex(16771528),i.spotLight.intensity=o?18:0,i.beamCone.visible=o),i.root.scale.y=n&&!s?.74:1,e&&!s?i.walkPhase+=t*9.5:i.walkPhase=0;const l=Math.sin(i.walkPhase)*.55;i.leftLeg.rotation.x=l,i.rightLeg.rotation.x=-l,i.leftArm.rotation.x=.12-l*.8,i.rightArm.rotation.x=.12+l*.8,i.batteryMat.color.setHex(c>55?9426580:c>25?16757575:16732216)}function N_(i){const t=$h(10475752,1.7,.1);i.ghostMat=t;const e=new wt;e.lathe([[0,0],[.15,.02],[.17,.14],[.13,.28],[.19,.5],[.17,.58],[.06,.64],[.055,.7]],t,0,.86,0,{s:[1.1,1,.75]}),e.sphere(.115,t,0,1.68,-.02,{s:[.92,1.15,1]}),e.rbox(.28,.24,.1,.04,t,.2,.92,.1);const n=e.build(!1),s=c=>ni(l=>{l.limb([0,0,0],[0,-.42,-.03],.085,.065,t),l.limb([0,-.42,-.03],[0,-.84,.04],.062,.045,t)},c*.09,.88,0),r=c=>ni(l=>{l.limb([0,0,0],[c*.05,-.28,.02],.05,.042,t),l.limb([c*.05,-.28,.02],[c*.03,-.54,-.1],.04,.03,t)},c*.2,1.38,0),a=s(-1),o=s(1);i.leftLimb=r(-1),i.rightLimb=r(1),i.legs=[a,o],i.body.add(n,a,o,i.leftLimb,i.rightLimb)}function O_(i){const t=ft({texture:"bark",tile:.7,color:10259066,weather:.2}),e=ft({color:5905436,roughness:.5,weather:0}),n=ft({color:5904928,roughness:.5,side:Ce,weather:0,emissive:2753542,emissiveIntensity:.8}),s=ae(12724254,3);i.coreMat=s;const r=new wt;r.limb([0,1.15,.05],[.03,1.55,.12],.13,.1,t),r.limb([.03,1.55,.12],[0,2.08,.02],.09,.1,t);for(let l=0;l<6;l++){const u=1.46+l*.1,h=.2+Math.sin(l/5*Math.PI)*.1;for(const f of[-1,1])r.tube([[0,u+.05,.13],[f*h,u+.03,.04],[f*h*.75,u-.05,-.17],[f*.05,u-.07,-.2]],.02,t,10)}r.sphere(.11,s,0,1.72,-.03,{s:[.8,1.3,.8]}),r.limb([-.4,2,0],[.4,2,0],.07,.07,t),r.limb([0,2.05,.02],[0,2.36,-.1],.07,.055,t);for(let l=0;l<6;l++){const u=l*1.1;r.tube([[Math.cos(u)*.05,2.1,Math.sin(u)*.05],[Math.cos(u)*.12,1.7,.12+Math.sin(u)*.08],[Math.cos(u)*.2,1.05,.12+Math.sin(u)*.14]],.014,t,12)}const a=[0,2.42,-.14];r.sphere(.1,e,...a),r.sphere(.065,s,0,2.42,-.22);for(const[l,u,h,f]of[[6,.44,.95,0],[6,.32,.5,.52]])for(let d=0;d<l;d++){const p=new nn(1,10,8);p.scale(u*.24,u*.5,.022);const v=p.attributes.position;for(let g=0;g<v.count;g++){const m=v.getY(g)/u+.5;v.setX(g,v.getX(g)*(1.25-m*m*.95)),v.setZ(g,v.getZ(g)+m*m*u*.24)}p.computeVertexNormals(),p.translate(0,u*.5,0),p.rotateX(-Math.PI/2+h),p.rotateZ(d/l*Math.PI*2+f),r.add(p,n,...a)}const o=l=>ni(u=>{u.limb([0,0,0],[l*.14,-.66,.08],.062,.045,t),u.limb([l*.14,-.66,.08],[l*.06,-1.42,-.16],.045,.03,t);for(let h=-1;h<=1;h++)u.tube([[l*.06,-1.4,-.16],[l*.06+h*.06,-1.6,-.24],[l*.05+h*.09,-1.86,-.2]],.014,t,8)},l*.4,2.02,0),c=l=>ni(u=>{u.limb([0,0,0],[l*.08,-.58,-.16],.09,.055,t),u.limb([l*.08,-.58,-.16],[l*.05,-1.14,.06],.055,.04,t);for(let h=-1;h<=1;h++)u.limb([l*.05,-1.12,.06],[l*.05+h*.12,-1.19,-.16],.035,.012,t,6)},l*.13,1.2,.04);i.leftLimb=o(-1),i.rightLimb=o(1),i.legs=[c(-1),c(1)],i.body.add(r.build(),i.leftLimb,i.rightLimb,...i.legs)}function B_(i){const t=ft({texture:"concrete",tile:1.5,color:6580074,bump:1.8,weather:.6}),e=ae(13660415,3.4);i.coreMat=e;const n=new wt;n.lathe([[0,0],[.42,0],[.44,.08],[.36,.14],[.31,.5],[.34,.86],[.29,1.02],[0,1.04]],t,0,0,0,{s:[1.05,1,.85]},22);for(let r=0;r<9;r++)n.limb([-.2+r*.05,.98,-.27],[-.26+r*.065,.1,-.34],.022,.03,t,6);n.add(new ge(.3,.055,8,24),t,0,1,0,{rx:Math.PI/2,s:[1,.85,1]}),n.rbox(.18,.55,.08,.03,t,0,.75,-.31),n.add(gn(new nn(.36,20,14),.02,2),t,0,1.36,0,{s:[1.05,1.05,.78]}),n.add(new ge(.21,.04,8,24),t,0,1.6,-.06,{rx:1.25});for(const r of[-1,1])n.sphere(.17,t,r*.42,1.58,0),n.add(new Tn(.1,.24,8),t,r*.5,1.74,0,{rz:-r*.5});n.sphere(.21,t,0,1.9,-.02,{s:[1,1.08,.95]}),n.rbox(.3,.05,.1,.02,t,0,1.99,-.18),n.rbox(.09,.09,.09,.03,t,0,1.89,-.23),n.rbox(.2,.05,.08,.02,t,0,1.79,-.2);for(const r of[-1,1])n.sphere(.062,t,r*.082,1.93,-.185),n.sphere(.03,e,r*.082,1.93,-.235),n.add(new Tn(.018,.08,6),t,r*.07,1.8,-.25,{rx:.1}),n.rbox(.06,.26,.1,.03,t,r*.23,1.86,.02);n.lathe([[.23,0],[.25,.05],[.21,.09],[.2,.16],[.22,.19],[.15,.23],[.14,.31],[.16,.34],[.09,.38],[.07,.5],[.03,.6],[0,.62]],t,0,2.03,0),n.tube([[.12,1.62,-.24],[.04,1.5,-.3],[.1,1.38,-.3],[-.03,1.26,-.29],[.02,1.14,-.27]],.012,e,20),n.tube([[.04,1.5,-.3],[-.12,1.44,-.27],[-.2,1.33,-.24]],.008,e,12);const s=r=>ni(a=>{a.limb([0,0,0],[r*.1,-.36,-.06],.13,.105,t,12),a.add(new ge(.12,.028,6,16),t,r*.06,-.2,-.03,{rx:Math.PI/2}),a.limb([r*.1,-.36,-.06],[r*.04,-.52,-.48],.1,.08,t,12),a.sphere(.1,t,r*.04,-.52,-.52);for(let o=-1;o<=2;o++)a.add(new Tn(.03,.26,6),t,r*.04+(o-.5)*.055,-.5,-.7,{rx:-Math.PI/2-.15})},r*.45,1.55,0);i.leftLimb=s(-1),i.rightLimb=s(1),i.body.add(n.build(),i.leftLimb,i.rightLimb)}function F_(i){const t=ft({color:2826281,roughness:.55,weather:0}),e=ft({color:9075314,roughness:.7,weather:0}),n=ae(16738890,3);i.coreMat=n;const s=new wt;s.add(new nn(.25,18,12),t,0,.74,-.24,{s:[.86,1.08,1.3]}),s.add(new nn(.18,16,10),t,0,.76,.18,{s:[.75,.9,1.5]}),s.add(new nn(.2,16,10),t,0,.76,.46,{s:[.85,1,1]});for(let a=0;a<5;a++)for(const o of[-1,1])s.tube([[0,.94,-.3+a*.12],[o*.21,.78,-.32+a*.12],[o*.1,.55,-.34+a*.1]],.012,e,8);s.limb([0,.86,-.44],[0,1,-.72],.14,.1,t),s.add(new nn(.13,14,10),t,0,1.02,-.78,{s:[.95,.9,1.15]}),s.limb([0,1.01,-.84],[0,.95,-1.14],.085,.045,t),s.limb([0,.93,-.82],[0,.82,-1.06],.055,.03,t);for(const a of[-1,1]){s.add(new Tn(.045,.2,5),t,a*.08,1.17,-.7,{rx:.4,rz:-a*.25}),s.sphere(.022,n,a*.062,1.05,-.89);for(let o=0;o<4;o++)s.add(new Tn(.01,.055,5),e,a*.035,.91,-.94-o*.055,{rx:Math.PI})}for(let a=0;a<9;a++){const o=-.5+a*.13,c=.12+Math.sin(a/8*Math.PI)*.17;s.add(new Tn(.026,c,4),a%2?n:t,0,.96+c*.35-Math.abs(a-3)*.012,o,{rx:.55})}s.tube([[0,.82,.62],[0,.78,.9],[0,.55,1.12],[0,.6,1.3]],.024,t,14);const r=(a,o,c)=>ni(l=>{const u=c?1:-1;l.limb([0,0,0],[0,-.28,-.06*u],.09,.05,t),l.limb([0,-.28,-.06*u],[0,-.5,.09*u],.046,.03,t),l.limb([0,-.5,.09*u],[0,-.7,0],.03,.03,t),l.rbox(.09,.05,.15,.02,t,0,-.7,-.04)},a,.73,o);i.legs=[r(-.15,-.34,!1),r(.15,-.34,!1),r(-.14,.46,!0),r(.14,.46,!0)],i.body.add(s.build(),...i.legs)}function z_(i){const t=new _e,e=new _e;t.add(e);const n={root:t,body:e,coreMat:null,ghostMat:null,legs:[],kind:i};return i==="echo"?N_(n):i==="siren"?O_(n):i==="stalker"?B_(n):F_(n),n}function G_(i,t,e,n){const s=a=>{i.coreMat?.color.setHex(a),i.ghostMat?.uniforms.uColor.value.setHex(a)};if(n){s(9422591),i.body.rotation.z=Math.sin(t*28)*.07;return}i.body.rotation.z=0;const r=(a,o)=>{const c=Math.sin(t*a)*o;return i.legs.forEach((l,u)=>l.rotation.x=u%2?-c:c),c};if(i.kind==="echo"){const a=e==="SHRIEK";s(a?16734792:10475752),i.body.position.y=.06+Math.sin(t*2)*.03;const o=r(4.5,.45);i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=a?2.6:-o,i.rightLimb.rotation.x=a?2.6:o)}else if(i.kind==="siren"){const a=e==="HUNT";s(a?16726562:10231832);const o=r(a?9:3,a?.6:.26);i.body.rotation.x=a?-.24:-.06,i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=(a?1.1:.1)-o,i.rightLimb.rotation.x=(a?1.1:.1)+o)}else if(i.kind==="stalker"){const a=e==="QUANTUM_LOCKED";s(a?3809862:13660415),a||(i.body.rotation.x=-.2,i.leftLimb&&i.rightLimb&&(i.leftLimb.rotation.x=.75+Math.sin(t*13)*.35,i.rightLimb.rotation.x=.75-Math.sin(t*13)*.35))}else{const a=Math.sin(t*13);i.legs.forEach((o,c)=>o.rotation.x=(c<2?a:-a)*.7+c%2*.18),i.body.position.y=Math.abs(a)*.06,i.body.rotation.x=a*.05}}const qh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const H_=new lc(-1,1,1,-1,0,1);class V_ extends fe{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const W_=new V_;class Kh{constructor(t){this._mesh=new Ht(W_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,H_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Yh extends zs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hr.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Kh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class su extends zs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class $_ extends zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class X_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yh(qh),this.copyPass.material.blending=Fn,this.clock=new jv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}su!==void 0&&(a instanceof su?n=!0:a instanceof $_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class j_ extends zs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const q_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ls extends zs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new fn(r,a,{type:An});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new fn(r,a,{type:An});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=q_;this.highPassUniforms=Hr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=qh;this.copyUniforms=Hr.clone(u.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:bi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new Jr,this.fsQuad=new Kh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ls.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ls.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ls.BlurDirectionX=new rt(1,0);ls.BlurDirectionY=new rt(0,1);const ru=[1.5,1.25,1,.8,.62,.5],K_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uInstability:{value:0},uDamage:{value:0},uScan:{value:0},uExposure:{value:1},uShadowTint:{value:new At},uHighlightTint:{value:new At},uSaturation:{value:1},uSunScreen:{value:new w(.5,.5,0)},uAspect:{value:16/9}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
  `};class Y_{renderer;camera;composer;scenePass;bloom;final;atmosphere=null;quality="auto";autoStep=1;frameAvg=16;sampleTime=0;lastFrame=0;constructor(t){this.renderer=new Mv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pu,this.renderer.toneMapping=zn,this.camera=new Ye(68,window.innerWidth/window.innerHeight,.08,420);const e=new fn(4,4,{type:An,samples:4});this.composer=new X_(this.renderer,e),this.scenePass=new j_(new Vr,this.camera),this.bloom=new ls(new rt(4,4),.42,.72,1.05),this.final=new Yh(K_),this.composer.addPass(this.scenePass),this.composer.addPass(this.bloom),this.composer.addPass(this.final),window.addEventListener("resize",()=>this.applySize()),this.applySize()}setQuality(t){this.quality=t,this.applySize()}setAtmosphere(t){this.atmosphere=t}renderScale(){const t=window.devicePixelRatio||1;return this.quality==="high"?Math.min(2,Math.max(1,t)):this.quality==="light"?.7:Math.min(ru[this.autoStep],Math.max(1,t))}applySize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=this.renderScale();this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}tuneAuto(t){const e=t-this.lastFrame;this.lastFrame=t,!(this.quality!=="auto"||e>400||e<=0)&&(this.frameAvg+=(e-this.frameAvg)*.05,this.sampleTime+=e,!(this.sampleTime<2500)&&(this.sampleTime=0,this.frameAvg>25&&this.autoStep<ru.length-1&&(this.autoStep++,this.applySize())))}render(t,e,n,s,r){this.tuneAuto(performance.now());const a=this.atmosphere?.mood??qr.senja,o=this.final.uniforms;o.uTime.value=e%1e3,o.uInstability.value=Xs.clamp(n,0,1),o.uDamage.value=Xs.clamp(s,0,1),o.uScan.value=Xs.clamp(r,0,1),o.uExposure.value=a.exposure,o.uSaturation.value=a.saturation,o.uShadowTint.value.setHex(a.shadowTint),o.uHighlightTint.value.setHex(a.highlightTint,$n),o.uAspect.value=this.camera.aspect,this.camera.updateMatrixWorld();const c=o.uSunScreen.value;if(c.z=0,a.godrays>0&&this.quality!=="light"){const l=new w(...a.sunDir).normalize(),u=l.dot(this.camera.getWorldDirection(new w));if(u>.1){const h=l.multiplyScalar(100).add(this.camera.position).project(this.camera);c.set(h.x*.5+.5,h.y*.5+.5,a.godrays*Xs.smoothstep(u,.1,.6))}}this.scenePass.scene=t,this.composer.render()}projectToScreen(t){const e=t.clone().project(this.camera);return{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight,visible:e.z>=-1&&e.z<=1}}}const Y={plaster:()=>ft({texture:"plaster",tile:7}),plasterTint:i=>ft({texture:"plaster",tile:7,color:i}),stone:()=>ft({texture:"stone",tile:3}),concrete:()=>ft({texture:"concrete",tile:5}),darkConcrete:()=>ft({texture:"concrete",tile:5,color:9077888}),genteng:()=>ft({texture:"genteng",tile:2.2}),metal:()=>ft({texture:"metal",tile:2.2,metalness:.55,color:10133154}),darkMetal:()=>ft({texture:"metal",tile:1.6,metalness:.6,color:5001300}),iron:()=>ft({color:2894636,roughness:.62,metalness:.6,weather:.3}),wood:()=>ft({texture:"wood",tile:1.8}),darkWood:()=>ft({texture:"wood",tile:2.4,color:8018500}),gold:()=>ft({color:14262858,roughness:.34,metalness:.85,weather:.35}),batik:()=>ft({texture:"batik",tile:1.1,metalness:.15}),glass:()=>ft({color:1713196,roughness:.12,metalness:.4,weather:.25}),litWindow:()=>ft({color:3810838,roughness:.4,emissive:16747064,emissiveIntensity:.8,weather:0}),white:()=>ft({color:15985369,roughness:.72,weather:.8}),hazard:()=>ft({texture:"hazard",tile:1.2,metalness:.2})};function rn(i,t,e,n,s={},r=.42){const a=new _e,o=R_(i,t,{aspect:e/n,...s}),c=new Zu({map:o,emissiveMap:o,emissive:16777215,emissiveIntensity:r,roughness:.45}),l=new Ht(new an(e,n),c);return l.position.z=.055,l.receiveShadow=!0,a.add(l,new wt().rbox(e+.14,n+.14,.1,.03,Y.iron()).build()),a}function Ec(){const i=new wt,t=Y.plaster(),e=Y.stone(),n=Y.genteng(),s=Y.darkWood(),r=Y.glass(),a=Y.litWindow(),o=Y.batik(),c=Y.gold(),l=$e(12);i.box(38.4,.5,22.4,e,0,.25,0),i.box(37.6,1.3,21.6,t,0,1.1,0),i.box(38.2,.26,22.2,e,0,1.87,0);for(let d=0;d<10;d++)i.box(14,.2*(d+1),.42,e,0,.1*(d+1),14.3-d*.4);for(const d of[-1,1])i.box(1.1,2.35,3.2,e,d*7.6,1.17,12.2),i.box(1.35,.2,3.45,e,d*7.6,2.42,12.2),i.box(1.1,1.1,1.3,e,d*7.6,.55,14.4),i.box(1.35,.18,1.55,e,d*7.6,1.18,14.4),i.lathe([[0,0],[.38,.02],[.3,.18],[.5,.55],[.56,.8],[.46,.84],[0,.8]],e,d*7.6,2.5,12.6);i.box(32,9.2,13,t,0,6.6,-2.5),i.box(32.5,.9,13.5,e,0,2.45,-2.5),i.box(32.4,1.1,13.4,o,0,9.7,-2.5),i.box(32.7,.22,13.7,e,0,10.35,-2.5),i.box(32.7,.18,13.7,e,0,9.05,-2.5);for(const d of[-12,-6,0,6,12]){const p=Math.abs(d)<7,v=p?5.6:4.4,g=p?2+v/2:3.5+v/2;i.box(3.7,v+.35,.34,e,d,g+.1,4.1),i.box(3.2,v,.2,d===-6||d===12?a:r,d,g,4.22);for(const m of[-1.6,-.55,.55,1.6])i.box(.14,v,.16,s,d+m,g,4.34);for(let m=0;m<=4;m++)i.box(3.3,.12,.16,s,d,g-v/2+m/4*v,4.34)}for(const d of[-1,1])for(const p of[-6.5,-2.5,1.5]){i.box(.3,4.6,2.5,e,d*16.05,5.6,p),i.box(.2,4.2,2.1,r,d*16.15,5.6,p);for(const v of[-.7,0,.7])i.box(.16,4.2,.12,s,d*16.24,5.6,p+v)}for(let d=-15;d<=15;d+=6){const p=d===15,v=p?3.7:8.1;i.box(1.7,.3,1.7,e,d,2.15,8.2),i.box(1.42,.45,1.42,e,d,2.5,8.2),i.rbox(1.02,v,1.02,.09,t,d,2.7+v/2,8.2,p?{rz:-.07}:{}),p?(i.add(gn(new mn(.62,1),.14,3),t,d+.05,2.7+v,8.2),i.rbox(1,1.7,1,.1,t,d+2.1,2.4,9.3,{rz:1.2,ry:.5})):(i.box(1.34,.26,1.34,o,d,10.45,8.2),i.box(1.66,.3,1.66,e,d,10.72,8.2))}i.box(32.6,1.15,1.5,t,-.6,11.4,8.2),i.box(33,.2,1.8,e,-.6,12,8.2),i.box(32,.35,5.6,s,-.4,11.75,5.4);const u=(d,p,v,g,m,_,y,b=0)=>{i.hip(d,p,v,g,m,n,y,_,-.6,{rz:b}),i.box(d-.1,.06,p-.1,s,y,_-.03,-.6,{rz:b}),i.box(d+.1,.34,.22,s,y,_+.02,-.6+p/2,{rz:b}),i.box(d+.1,.34,.22,s,y,_+.02,-.6-p/2,{rz:b}),i.box(.22,.34,p,s,y-d/2,_+.02-Math.sin(b)*(d/2),-.6),i.box(.22,.34,p,s,y+d/2,_+.02+Math.sin(b)*(d/2),-.6);for(const A of[-1,1])for(const C of[-1,1])i.limb([y+A*d/2,_+.06,-.6+C*p/2],[y+A*v/2,_+m+.05,-.6+C*g/2],.2,.17,n,6)};u(42,26,24,11,3.4,11.95,0),i.box(23.4,1.5,10.4,s,0,15.7,-.6);for(let d=-11;d<=11;d+=1.1)i.box(.5,.9,10.55,r,d,15.75,-.6);u(29,15.6,14.4,5.4,3.6,16.25,-.1),i.box(13.8,1.1,4.9,s,-.15,20.2,-.6),u(18.4,9.2,8.2,.4,4.4,20.6,-.3,.035),i.limb([-4.6,24.9,-.6],[4.1,25.2,-.6],.26,.26,n,8);for(const d of[-4.6,4.1])i.lathe([[0,0],[.4,.05],[.26,.3],[.48,.62],[.2,1],[.1,1.5],[0,1.9]],c,d,25,-.6);for(let d=0;d<46;d++){const p=(l()-.5)*38;Math.abs(p)<9||i.add(gn(new mn(.12+l()*.38,0),.2,d),l()>.5?n:t,p,.08,11.6+l()*3.4,{ry:l()*6})}const h=i.build(),f=rn("GRHA SABHA PRAMANA","Universitas Gadjah Mada",9.8,1.55,{bg:"#3a2417",fg:"#f7e6c8",accent:"#e8b25e"});return f.position.set(-.6,11.42,9.02),h.add(f),h}function J_(){const i=new wt,t=Y.stone(),e=Y.plaster(),n=Y.genteng(),s=Y.darkWood(),r=Y.glass(),a=Y.litWindow(),o=Y.batik(),c=ft({texture:"paving",tile:3.2});i.box(33,.08,32,c,0,.04,0),i.box(36,6.8,1.2,e,0,3.4,-16),i.box(36.4,.9,1.5,t,0,.45,-16),i.box(31,5.4,5,e,0,9.4,-17.6),i.box(31.5,.7,5.4,o,0,11.6,-17.6),i.box(36.6,.3,6.4,t,0,6.9,-16.4);for(let h=-3;h<=3;h++){const f=h*4.6;i.box(2.7,4.2,.3,t,f,2.1,-15.35),i.add(new sn(1.35,1.35,.3,24,1,!1,-Math.PI/2,Math.PI),t,f,4.2,-15.35,{rx:-Math.PI/2}),i.box(2.1,4.1,.2,s,f,2.05,-15.24),i.add(new sn(1.05,1.05,.2,24,1,!1,-Math.PI/2,Math.PI),h===0?a:r,f,4.15,-15.24,{rx:-Math.PI/2}),i.box(.1,4,.12,Y.iron(),f,2,-15.1),i.box(1.9,2.7,.3,t,f,9.4,-15.1),i.box(1.5,2.3,.2,h===-2?a:s,f,9.4,-14.98);for(let d=0;d<8;d++)i.box(1.4,.08,.1,s,f,8.45+d*.27,-14.86,{rx:.5})}i.hip(38,11,26,1,4.2,n,0,12,-17.4),i.box(38.2,.3,.22,s,0,12.02,-11.9),i.box(34,1.5,1.4,e,0,7.6,-13.1),i.box(34.5,.25,2,t,0,8.45,-13.1),i.box(34.2,.35,1.5,o,0,7.02,-13.1);for(const h of[-1,1]){for(let f=-12;f<=12;f+=6){const d=h===1&&f===0,p=d?2.5:5.7;if(i.box(1.5,.45,1.5,t,h*13,.22,f),i.box(1.25,.3,1.25,t,h*13,.6,f),i.rbox(.92,p,.92,.1,e,h*13,.7+p/2,f),d){i.add(gn(new mn(.55,1),.15,9),e,13,.7+p,f),i.rbox(.9,3.1,.9,.1,e,10.4,.5,f+.9,{rz:Math.PI/2+.06,ry:.25});for(let v=0;v<9;v++)i.add(gn(new mn(.14+v%4*.09,0),.2,v),e,11.4+Math.sin(v*2.2)*1.4,.12,f+1+Math.cos(v*1.7)*1.5)}else i.box(1.2,.2,1.2,o,h*13,6.32,f),i.box(1.5,.24,1.5,t,h*13,6.5,f)}i.box(1.3,.7,28,e,h*13,6.95,0),i.hip(5.4,30,.6,25,1.9,n,h*13,7.25,0)}const l=i.build(),u=rn("BALAIRUNG UGM","Gedung Pusat, Bulaksumur",7.6,1.2,{bg:"#24404a",fg:"#f7ecd8",accent:"#e8b25e"});return u.position.set(0,7.68,-12.3),l.add(u),l}function Jh(){const i=new _e,t=Y.metal(),e=Y.darkMetal(),n=Y.concrete(),s=new wt;s.cyl(4.5,4.9,.24,n,0,.12,0,{},48),s.cyl(3.9,4.1,.2,e,0,.32,0,{},48),s.add(new ge(4,.1,8,64),Y.hazard(),0,.36,0,{rx:Math.PI/2});for(const m of[-1,1])s.limb([m*3.5,.3,.9],[m*2.85,2.5,0],.24,.16,t,8),s.limb([m*3.5,.3,-.9],[m*2.85,2.5,0],.24,.16,t,8),s.rbox(.9,1,1,.08,e,m*2.9,1,0,{rz:m*.5}),s.tube([[m*3.5,.3,.6],[m*4.6,.35,1.6],[m*5.4,.08,.6],[m*7.2,.06,1.8]],.075,Y.iron()),s.tube([[m*3.4,.4,-.5],[m*4.8,.3,-1.4],[m*6,.08,-2.4],[m*6.6,.05,-4.2]],.06,Y.iron());const r=[],a=[];[-Math.PI/3,0,Math.PI/3].forEach(m=>{const _=Math.sin(m)*3.4,y=Math.cos(m)*3.4;s.lathe([[.42,0],[.42,.12],[.26,.24],[.22,.85],[.36,1],[.36,1.08],[0,1.08]],t,_,.36,y);const b=ae(3817544,2.4),A=new Ht(new ta(.2,0),b);A.position.set(_,1.72,y),i.add(A),r.push(b),a.push(A)}),i.add(s.build());const o=new wt;o.add(new ge(3.1,.26,14,80),e),o.add(new ge(3.38,.07,8,80),t,0,0,.12),o.add(new ge(3.38,.07,8,80),t,0,0,-.12);for(let m=0;m<16;m++){const _=m/16*Math.PI*2,y=m%4===0;o.rbox(y?.95:.5,y?.85:.66,y?.86:.7,.06,t,Math.cos(_)*3.14,Math.sin(_)*3.14,0,{rz:_+Math.PI/2})}const c=o.build(),l=ae(8378598,2.2);c.add(new Ht(new ge(2.8,.045,8,96),l)),c.position.y=3.72,c.rotation.z=.14,i.add(c);const u=new _e;u.position.y=3.72;const h=new on(.05,.22,.05);for(let m=0;m<36;m++){const _=m/36*Math.PI*2,y=new Ht(h,l);y.position.set(Math.cos(_)*2.58,Math.sin(_)*2.58,0),y.rotation.z=_+Math.PI/2,m%3===0&&(y.scale.y=1.7),u.add(y)}i.add(u);const f=new ve({uniforms:{uTime:Ke.uTime,uPower:{value:.2},uA:{value:new At(2789304)},uB:{value:new At(14220287)}},vertexShader:"varying vec2 vP; void main() { vP = position.xy / 2.75; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`,transparent:!0,depthWrite:!1,side:Ce}),d=new Ht(new ms(2.75,64),f);d.position.y=3.72,i.add(d);const p=new At(2789304),v=new At(14715434),g=[7332078,13214463,16762977];return{group:i,update(m,_,y){const b=y/100;u.rotation.z=m*(.25+_*.25+b*2.2),f.uniforms.uPower.value=.16+_*.13+b*.6,f.uniforms.uA.value.copy(y>=100?v:p),l.color.setHex(y>=100?16762977:_>0?8378598:3037539),r.forEach((A,C)=>{A.color.setHex(C<_?g[C]:2764598),a[C].rotation.y=m*1.4,a[C].position.y=1.72+Math.sin(m*1.6+C)*.04})}}}function Zh(i,t,e,n=16742960){const s=new wt,r=$e(t),a=Y.darkConcrete(),o=ft({texture:"concrete",tile:2,color:7234138}),c=90;for(let h=0;h<c;h++){const f=r()*Math.PI*2,d=i*(.72+r()*.5),p=Math.cos(f)*d,v=Math.sin(f)*d;e(p,v)&&(r()>.72?s.box(.9+r()*1.5,.16,.7+r()*1.1,a,p,.12+r()*.16,v,{ry:-f+r()*.6,rz:.18+r()*.4,rx:(r()-.5)*.3}):s.add(gn(new mn(.12+r()*r()*.6,1),.16,h),o,p,.05,v,{ry:r()*6,rx:r()*6}))}const l=s.build(),u=new Ht(new ms(i*1.5,64),new ve({uniforms:{uGlow:{value:new At(n)},uTime:Ke.uTime},vertexShader:`varying vec2 vP; void main() { vP = position.xy / ${(i*1.5).toFixed(2)}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
        }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return u.rotation.x=-Math.PI/2,u.position.y=.015,l.add(u),l}function Qh(){const i=new wt,t=Y.white(),e=Y.gold(),n=Y.stone();i.box(5.6,.26,5.6,n,0,.13,0),i.box(4.9,.28,4.9,n,0,.4,0),i.box(4.2,.34,4.2,t,0,.71,0),i.box(3.5,.34,3.5,t,0,1.05,0);const s=(d,p,v)=>{i.box(d,p,d,t,0,v+p/2,0);for(let g=0;g<4;g++){const m=g*Math.PI/2,_=(E,P,I,x,S,k)=>i.box(E,P,S,k,Math.sin(m)*(d/2)+Math.cos(m)*I,v+x,Math.cos(m)*(d/2)-Math.sin(m)*I,{ry:m}),y=d*.68,b=p*.72;_(y,.07,0,p/2+b/2,.08,e),_(y,.07,0,p/2-b/2,.08,e),_(.07,b,y/2,p/2,.08,e),_(.07,b,-y/2,p/2,.08,e);const A=Math.sin(m)*(d/2+.03),C=Math.cos(m)*(d/2+.03);i.add(new sn(y*.2,y*.2,.08,8).rotateX(Math.PI/2),e,A,v+p/2,C,{ry:m})}},r=(d,p)=>{i.box(d+.5,.14,d+.5,t,0,p+.07,0),i.box(d+.74,.12,d+.74,e,0,p+.2,0),i.box(d+.4,.16,d+.4,t,0,p+.34,0)};s(2.7,2.1,1.22),r(2.7,3.32),s(2.2,2.6,3.74),r(2.2,6.34),s(1.75,1.7,6.76),r(1.75,8.46);for(const[d,p]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.add(new Tn(.2,.7,4),e,d*.95,9.2,p*.95,{ry:Math.PI/4}),i.add(new Tn(.16,.5,4),e,d*1.2,7,p*1.2,{ry:Math.PI/4});i.cyl(.75,.95,.4,t,0,9.05,0,{},8),i.add(gn(new sn(.62,.74,.4,14,2),.09,4),t,0,9.4,0);const a=i.build(),o=new wt,c=new sn(.16,.86,3,48,60),l=c.attributes.position;for(let d=0;d<l.count;d++){const p=l.getX(d),v=l.getZ(d),g=l.getY(d),m=Math.atan2(v,p),_=1+.13*Math.pow(Math.abs(Math.sin(m*2+g*2.8)),.7);l.setX(d,p*_),l.setZ(d,v*_)}c.computeVertexNormals(),o.add(c,t),o.cyl(1.02,.7,.28,e,0,-1.6,0,{},24),o.add(gn(new mn(.62,2),.12,6),t,0,-1.85,0,{s:[1,.55,1]}),o.cyl(.26,.2,.14,e,0,1.55,0),o.sphere(.27,e,0,1.82,0),o.cyl(.015,.06,.6,e,0,2.3,0);const u=o.build();u.position.y=12.8;const h=new Ht(new Fs(.42,0),ae(16753980,3.4));h.scale.y=1.6,h.position.y=10.4;const f=rn("TUGU PAL PUTIH","Poros Sumbu Filosofis",1.7,.46,{bg:"#2d1d12",fg:"#f7e6c8",accent:"#e8b25e"});return f.position.set(0,1.62,1.42),a.add(u,h,f),{group:a,floatingSpire:u,crystal:h}}function td(i,t){const e=new wt,n=Y.plaster(),s=Y.stone(),r=Y.iron(),a=$e(5),o=(c,l,u)=>{const h=Math.round(c/6),f=c/h;for(let d=0;d<=h;d++){const[p,v]=l(-c/2+d*f);if(e.box(.8,2.5,.8,n,p,1.25,v,{ry:u}),e.box(1.05,.2,1.05,s,p,2.6,v,{ry:u}),d===h)break;const[g,m]=l(-c/2+(d+.5)*f);if(e.box(f-.8,.95,.42,n,g,.47,m,{ry:u}),e.box(f-.8,.12,.56,s,g,1,m,{ry:u}),a()>.86)continue;const _=a()>.85?.16:0;for(const y of[1.25,2.15])e.box(f-.8,.06,.05,r,g,y,m,{ry:u,rx:_});for(let y=1;y<16;y++){const[b,A]=l(-c/2+(d+y/16)*f);e.box(.035,1.35,.035,r,b,1.72,A,{ry:u})}}};return o(i*2,c=>[c,-t],0),o(i*2,c=>[c,t],0),o(t*2,c=>[-i,c],Math.PI/2),o(t*2,c=>[i,c],Math.PI/2),e.build()}function ed(i,t,e=3){const n=new wt,s=$e(e),r=Y.plaster(),a=Y.genteng(),o=Y.glass(),c=Y.litWindow(),l=(u,h,f)=>{const d=18+s()*18,p=10+s()*6,v=2+Math.floor(s()*3),g=v*3.8,m=Math.cos(f),_=Math.sin(f),y=(b,A)=>[u+b*m+A*_,h-b*_+A*m];n.box(d,g,p,r,u,g/2,h,{ry:f}),n.hip(d+3,p+3,d*.62,.6,4.4,a,u,g,h,{ry:f});for(let b=0;b<v;b++)for(let A=-d/2+2;A<d/2-1;A+=3){const[C,E]=y(A,p/2+.03);n.box(1.7,1.9,.1,s()>.94?c:o,C,b*3.8+2.1,E,{ry:f})}};for(let u=0;u<4;u++)l(-i-24-s()*22,-t+14+u*((t*2-10)/3),Math.PI/2);for(let u=0;u<4;u++)l(i+24+s()*22,-t+14+u*((t*2-10)/3),-Math.PI/2);for(const u of[-.8,.7])l(u*i,-t-30-s()*14,0);return n.build(!1)}function es(i,t,e,n,s=0){const r=ft({color:2376764,roughness:.5,metalness:.5,weather:.3}),a=Y.gold(),o={rz:s};i.lathe([[.22,0],[.22,.16],[.12,.2],[.13,.7],[.16,.74],[.075,.9],[.07,4.1],[.12,4.2],[.05,4.35]],r,t,0,e,o,10);for(const c of[-1,1])i.tube([[t-s*4,4,e],[t-s*4+c*.45,4.42,e],[t-s*4+c*.85,4.15,e]],.035,r,10),i.lathe([[.05,.62],[.24,.5],[.2,.44]],a,t-s*4+c*.85,3.62,e,{},6),i.lathe([[.1,0],[.2,.44]],n?Z_:Y.glass(),t-s*4+c*.85,3.62,e,{},6)}const Z_=ae(16761466,3.2);function Q_(i){const t=new wt,e=$e(i*71),n=ft({texture:"metal",tile:3.4,color:6266762,metalness:.3}),s=ft({texture:"metal",tile:3,color:14921804,metalness:.3}),r=Y.iron(),a=Y.glass(),o=ft({color:1841947,roughness:.95}),c=3.1,l=8.6;t.rbox(c,1.25,l,.14,n,0,1.02,0),t.box(c+.03,.26,l-.3,s,0,1.34,0),t.rbox(c,.42,l,.18,n,0,3,0),t.box(c-.24,1.3,l-.24,a,0,2.2,0);for(let d=0;d<=6;d++){const p=-l/2+.16+d/6*(l-.32);for(const v of[-1,1])t.box(.12,1.3,.2,n,v*(c/2-.07),2.2,p)}for(const d of[-1,1]){t.box(.14,1.3,.16,n,d*(c/2-.1),2.2,l/2-.08);for(const p of[-2.7,2.5])t.cyl(.52,.52,.34,o,d*(c/2-.16),.5,p,{rz:Math.PI/2},20),t.cyl(.24,.24,.36,Y.metal(),d*(c/2-.15),.5,p,{rz:Math.PI/2},12);t.cyl(.13,.13,.06,a,d*1.1,.95,l/2+.01,{rx:Math.PI/2})}t.box(c-.5,.24,.16,r,0,.52,l/2+.03),t.box(1.5,.1,2.4,n,.2,3.28,-1),t.box(.08,2.1,.9,r,c/2+.03,1.7,1.1,{ry:.25});for(let d=0;d<5;d++)t.box(.4+e()*.7,.05,.3+e()*.5,e()>.5?n:r,-c/2-.5-e()*.9,.05,(e()-.5)*l,{ry:e()*6,rz:e()*.15});const u=new _e,h=t.build();h.rotation.z=(e()-.5)*.07,h.rotation.x=(e()-.5)*.03,u.add(h);const f=rn("TRANS JOGJA","Koridor Malioboro – Tugu",2,.34,{bg:"#141414",fg:"#ffb648",accent:"#ff9a3c"},.7);return f.position.set(0,3,l/2+.03),h.add(f),u}function yr(i,t,e,n,s){const r=new wt,a=$e(s),o=[16774368,13623508,15781304,15257496,12569302,15130064],c=Y.stone(),l=Y.genteng(),u=Y.darkWood(),h=Y.glass(),f=Y.litWindow(),d=ft({texture:"metal",tile:2,color:9146256,metalness:.35}),p=[["BATIK SEKAR JAGAD","Grosir & Eceran"],["GUDEG BU MARNI","Buka 24 Jam"],["BAKPIA 2041","Oleh-oleh Khas Jogja"],["ANGKRINGAN LIK DAR","Kopi Joss"],["TOKO BUKU SUDIRMAN","Kitab & Alat Tulis"],["BENGKEL SEPEDA ONTHEL","Servis & Onderdil"],["FOTO KOPI CERIA","Jilid, Cetak, Laminasi"]],v=new _e;let g=t,m=Math.floor(a()*p.length);for(;g<e-3;){const _=Math.min(5.5+a()*4,e-g),y=2+(a()>.55?1:0),b=.6+y*3.5,A=g+_/2,C=Y.plasterTint(o[Math.floor(a()*o.length)]),E=8,P=U=>i+n*U;r.box(E,b,_-.06,C,P(-E/2),b/2,A),r.box(E+.2,.6,_,c,P(-E/2+.1),.3,A),r.box(.16,2.7,_-1.6,d,P(.02),1.95,A);for(let U=0;U<12;U++)r.box(.05,.05,_-1.7,u,P(.12),.75+U*.22,A);r.box(1.7,.12,_-.7,l,P(.75),3.62,A,{rz:-n*.24});for(const U of[-1,1])r.limb([P(.05),2.9,A+U*(_/2-.6)],[P(1.4),3.42,A+U*(_/2-.6)],.035,.035,u,6);const I=Math.max(2,Math.round(_/2.4));for(let U=1;U<y;U++){const G=.6+U*3.5+1.75;r.box(.24,.18,_,c,P(.06),G-1.7,A);for(let B=0;B<I;B++){const j=A+((B+.5)/I-.5)*(_-.6);r.box(.16,2,1.2,c,P(.02),G,j),r.box(.14,1.7,.92,a()>.86?f:h,P(.06),G,j);const N=a()>.4?.5:0;for(const Q of[-1,1])r.box(.06,1.75,.46,u,P(.14+N*.2),G,j+Q*(.24+N*.42),{ry:Q*N*n})}}a()>.45?r.hip(E+1.4,_+.9,.5,Math.max(.6,_-5),2.4,l,P(-E/2+.2),b,A):(r.box(.4,1.1,_,C,P(-.2),b+.5,A),r.box(.6,.18,_+.1,c,P(-.2),b+1.1,A),r.box(.44,.9,_*.4,C,P(-.2),b+1.5,A));const[x,S]=p[m++%p.length],k=Math.min(_-1.4,4.6),R=rn(x,S,k,.95,{bg:["#6e2a20","#1f3b4d","#2f4a34","#4a2f52"][m%4]},.22);R.position.set(P(.2),4.35,A),R.rotation.y=n*Math.PI/2,v.add(R),g+=_}return v.add(r.build()),v}function tx(i,t){const e=new wt,n=Y.concrete(),s=Y.iron();return t.forEach((r,a)=>{e.cyl(.12,.19,8.6,n,i,4.3,r,{rz:a%2?.02:-.03},10),e.box(1.9,.12,.12,s,i,7.9,r),e.box(1.4,.1,.1,s,i,7.3,r);const o=t[a+1];if(o!==void 0)for(const[c,l,u]of[[-.85,7.95,.9],[0,7.95,1.1],[.85,7.95,.8],[-.6,7.35,1.4],[.6,7.35,1.6]])e.tube([[i+c,l,r],[i+c,l-u,(r+o)/2],[i+c,l,o]],.022,s,14)}),e.build()}function ex(i,t){const e=new wt,n=Y.wood(),s=ft({color:9071690,roughness:.95,weather:.3}),r=$e(44);for(let a=-i;a<i;a+=.34)r()>.94||e.box(.27,.07,t-r()*.3,n,a+.16,-.035+(r()-.5)*.025,(r()-.5)*.14,{ry:(r()-.5)*.05,rx:(r()-.5)*.02});for(const a of[-1,1]){const o=a*t/2;e.limb([-i,-.12,o*.8],[i,-.12,o*.8],.07,.07,s,6);for(const c of[-i,i])e.cyl(.16,.2,2.6,n,c,1.2,o,{},10),e.cyl(.21,.21,.12,s,c,1.75,o,{},10),e.limb([c,2.2,o],[c+Math.sign(c)*2.6,0,o*1.25],.04,.04,s,6);for(const[c,l]of[[1.95,.85],[1.2,.55]]){const u=[];for(let h=0;h<=10;h++){const f=h/10;u.push([-i+f*i*2,c-l*4*f*(1-f),o])}e.tube(u,.04,s,40)}for(let c=1;c<14;c++){const l=c/14,u=-i+l*i*2;e.limb([u,-.1,o],[u,1.95-.85*4*l*(1-l),o],.018,.018,s,5)}}return e.build()}function nx(){const i=new wt,t=ft({texture:"metal",tile:1.6,color:14673628,metalness:.35}),e=ft({color:12576470,roughness:.12,metalness:.1,transparent:!0,opacity:.2,side:Ce,weather:0}),n=ft({color:5073466,roughness:.9,weather:.2}),s=$e(8),r=12,a=9.1,o=(p,v,g)=>[Math.cos(p)*v,g,Math.sin(p)*v],c=[[a,0],[a,3.2],[7.4,5.4],[4.2,7],[1.1,7.7]],l=[];for(let p=0;p<r;p++){const v=p/r*Math.PI*2,g=(p+1)/r*Math.PI*2;for(let m=0;m<c.length;m++){const[_,y]=c[m];if(m>0&&i.limb(o(v,_,y),o(g,_,y),.055,.055,t,6),m<c.length-1){const[b,A]=c[m+1];if(i.limb(o(v,_,y),o(v,b,A),.075,.075,t,6),m>0&&s()>.22){const C=[o(v,_,y),o(g,_,y),o(g,b,A),o(v,b,A)];l.push(...C[0],...C[1],...C[2],...C[0],...C[2],...C[3])}}}if(s()>.35){const m=[];for(let _=0;_<=8;_++)m.push(o(v+Math.sin(_*1.4+p)*.05,a+.05-Math.max(0,_-4)*.42,_*.78*(_>4?.94:.95)));i.tube(m,.045,n,26)}}i.lathe([[0,0],[1.2,0],[.9,.35],[.3,.6],[.08,1.4],[0,1.5]],t,0,7.65,0,{},12);const u=ft({texture:"labTile",tile:2.4,color:15133920});i.cyl(a+.25,a+.4,.12,u,0,0,0,{},r);const h=ft({texture:"forestFloor",tile:1.5});for(let p=0;p<6;p++){const v=(p+.5)/6*Math.PI*2;i.box(3,.55,.9,Y.wood(),Math.cos(v)*6.9,.28,Math.sin(v)*6.9,{ry:-v+Math.PI/2}),i.box(2.8,.1,.72,h,Math.cos(v)*6.9,.56,Math.sin(v)*6.9,{ry:-v+Math.PI/2})}const f=i.build(),d=new fe;return d.setAttribute("position",new Vt(l,3)),d.setAttribute("uv",new Vt(new Float32Array(l.length/3*2),2)),d.computeVertexNormals(),f.add(new Ht(d,e)),f}function ix(i,t){const e=new Vh(i,"senja",t,{sunDir:[-.5,.17,-.7],merapiAzimuth:-.17,merapiHeight:.36,sunIntensity:5,fogDensity:.0075,hemiIntensity:.95,godrays:.75}),n=new wt().add(new an(420,420).rotateX(-Math.PI/2),ft({texture:"ashGround",tile:5})).add(new an(7,120).rotateX(-Math.PI/2),ft({texture:"paving",tile:3.2}),2.5,.02,-20).build();n.children.forEach(c=>c.castShadow=!1),i.add(n);const s=Ec();s.position.set(27,0,-38),s.rotation.y=-.42;const r=Qh();r.group.position.set(2.5,0,-14),i.add(s,r.group);const a=new wt;es(a,-1.6,8,!1,.05),es(a,6.6,-2,!0),es(a,-1.6,-26,!0),i.add(a.build());for(const[c,l]of[[6.6,-2],[-1.6,-26]]){const u=new _c(16756839,20,14,1.6);u.position.set(c,4,l),i.add(u)}i.add(Mi([{x:-17,z:2,scale:1.5},{x:19,z:6,scale:1.5},{x:-28,z:-20,scale:1.5},{x:-38,z:-46,scale:1.3},{x:48,z:-12,scale:1.4},{x:-16,z:-64,scale:1.2},{x:8,z:-72,scale:1.1},{x:-52,z:-70,scale:1.4}],{tint:14727304,foliage:.8,seed:3}),sa(2200,46,44,(c,l)=>Math.abs(c-2.5)>4&&!(c>6&&l<-24),15126428,.65));const o=[{role:"physicist",x:1,z:18.6,yaw:.12,torch:!0},{role:"engineer",x:2.6,z:17.2,yaw:-.2,torch:!0},{role:"archivist",x:4,z:19,yaw:.28,torch:!1}];for(const c of o){const l=Xh(c.role);l.root.position.set(c.x,0,c.z),jh(l,0,!1,!1,!1,c.yaw,.06,c.torch,100),i.add(l.root)}return e}const au=[{id:1,stage:1,title:"Selebaran Darurat Rektorat",authorDate:"Rektorat UGM, 13 Nov 2041, 22:15 WIB",content:"Diberitahukan kepada seluruh mahasiswa yang masih berada di area GSP dan Perpustakaan: segera tinggalkan area kampus sebelum pukul 23:00 WIB. Getaran tremor dari arah utara bukan gempa tektonik biasa. Seluruh daya listrik gedung pusat dialihkan sementara ke fasilitas bawah tanah FMIPA."},{id:2,stage:1,title:"Catatan Saku Satpam Balairung",authorDate:"Pos Keamanan Bulaksumur, Jam Berhenti 23:45",content:"Jam tangan saya mati tepat pukul 23:45, tapi rasanya malam penuh abu ini sudah berlangsung berhari-hari. Tadi saya melihat siluet mahasiswa berlari di sela pilar Balairung. Waktu saya sorot senter terlalu lama, tubuhnya pecah seperti layar televisi rusak lalu menjerit memekakkan telinga. Jangan dekati bayangan itu!"},{id:3,stage:2,title:"Rekaman Suara Mahasiswi Biologi",authorDate:"Taman Kebijaksanaan Lembah UGM, Siklus Tak Dikenal",content:"Kalau ada yang menemukan alat perekam ini... jangan berlari di jembatan kayu Lembah! Sesuatu di bawah pohon-pohon itu tumbuh menyatu dengan spora radiasi. Dia tidak punya mata, cahaya senter tidak mempengaruhinya, tapi telinganya luar biasa tajam. Tadi dia memanggil namaku melalui radio dengan suara persis rekan satu timku..."},{id:4,stage:2,title:"Memo Sintesis Cryo-Flora",authorDate:"Lab Rumah Kaca Biologi, Dr. Ratna",content:"Eksperimen pendinginan isotop berhasil. Campuran berurutan ekstraksi [1: SIAN-LUMUT], [2: SULFUR-MERAPI], dan [3: ISOTOP-UNGU] mampu menyerap panas reaktor kuantum hingga mendekati nol mutlak. Saya simpan unit ekstraktornya di meja Kubah Utama Rumah Kaca. Nyalakan dulu kipas ventilasi luar agar sporanya menipis!"},{id:5,stage:3,title:"Transkrip Proyek Sumbu Nol",authorDate:"Arsip Rahasia Teknik-MIPA, Oktober 2040",content:"Garis imajiner Gunung Merapi – Tugu Pal Putih – Bulaksumur ternyata bukan sekadar simbol filosofis leluhur. Pengukuran interferometer kami membuktikan adanya jalur resonansi gravitasi mikro di sepanjang poros tersebut. Jika kita membuka jembatan Einstein-Rosen di titik ini, energi vakum yang dipanen tak terbatas—atau justru merobek waktu lokal."},{id:6,stage:3,title:"Protokol Pengamat Kuantum",authorDate:"Divisi Keamanan Bawah Tanah FMIPA, DARURAT",content:"PERINGATAN KERAS: Entitas padat di Sektor Fisika bersifat Observer-Locked (Terikat-Pengamat). Fungsi gelombangnya runtuh menjadi patung batu tak bergerak SELAMA foton cahaya senter dan mata manusia menatapnya secara langsung. Jangan berpaling bersama-sama, gunakan operator Ruang CCTV untuk menutup pintu sekat!"},{id:7,stage:3,title:"Cetak Biru Reaktor Cincin MK-I",authorDate:"Lab Fisika Kuantum, Prof. Wijaya (13 Nov 2041)",content:'Skema Kumparan Superkonduktor Ganda. Catatan Akhir: Reaktor bawah tanah kami gagal distabilkan malam ini. Desain ini saya enkripsi dengan penanda digital "NEO-2345" dan saya pancarkan lewat gelombang takion ke masa depan, berharap ilmuwan tiga abad mendatang datang kemari untuk memutus paradoks ini.'},{id:8,stage:4,title:"Kotak Hitam Helm Neo-Nusantara",authorDate:"Bunderan UGM, Stempel Waktu: 2345 (Korosi Berat)",content:"LOG AUDIO KRU 2345 — SIKLUS KE-4: Ini rekaman suara kalian sendiri! Dengarkan! Helm berkarat di Bunderan ini milik kita dari percobaan sebelumnya! Setiap kali kita hanya kabur pulang ke 2345 tanpa menyelaraskan kunci poros di Tugu Jogja, lingkaran waktu ini melempar kita kembali ke kawah GSP. Cari 5 digit Kode Harmonik di dasar Tugu!"},{id:9,stage:4,title:"Jurnal Badai Poros Tugu",authorDate:"Pos Pengamatan Jalan Jend. Sudirman",content:"Gelombang kejut Chrono-Wave memancar dari puncak Tugu tepat setiap 30 detik. Berlindunglah di balik bangkai bus atau tembok beton tebal saat sirene rendah berbunyi! Untuk menyeberangi jembatan sungai yang runtuh, putar kedua Katup Jangkar Tachyon agar jembatan memantul kembali ke wujud utuhnya di tahun 2041."},{id:10,stage:4,title:"Prasasti Harmonik Sumbu Filosofis",authorDate:"Pelataran Tugu Pal Putih Yogyakarta",content:"Lima angka penyatu ruang dan waktu yang terbelah: Dua sisi gunung dan samudra (2), Tiga poros kehidupan (3), Empat penjuru mata angin Tugu (4), Lima jiwa penjaga ilmu (5), kembali ke Titik Nol (0). Masukkan kode harmonik [ 2 3 4 5 0 ] pada terminal akhir portal di GSP untuk menyelamatkan kedua zaman!"}],hi={place:"Stasiun Riset Orbital Neo-Nusantara",time:"26 Desember 2345, pukul 23.44 WIB",lines:["Uji coba Portal Einstein-Rosen MK-IV berjalan sempurna sampai angka 99%.","Lalu sesuatu di seberang sana menjawab. Resonansi asing membajak koordinat dan menarik kalian ke sinyal tua di permukaan Bumi:","Cincin portal meledak. Kalian jatuh menembus lipatan waktu."],coords:"7°46′14″ LS, 110°22′40″ BT",zone:"Bulaksumur, Yogyakarta. Zona mati sejak 2041."},Ur={1:{name:"Kawah GSP & Balairung",subtitle:"Grha Sabha Pramana, kampus UGM yang membeku di senja abu",introRadio:"Visor aktif! Portal kita hancur di tengah lapangan GSP. Cari rangka inti di tangga gedung, nyalakan 3 kapasitor, dan sinkronkan radar!"},2:{name:"Hutan Spora Lembah",subtitle:"Jembatan Lembah UGM & Kompleks Rumah Kaca Bermutasi",introRadio:"Jangan lari di jembatan kayu! Ada Siren Lembah buta yang memburu suara—dan hati-hati kalau ada pesan radio aneh yang meniru nama kita."},3:{name:"Basement Teknik & FMIPA",subtitle:"Lorong Utilitas Bawah Tanah, Ruang CCTV & Lab Gravitasi Kuantum",introRadio:"Gelap gulita... Ingat protokol: patung Chrono-Stalker membeku HANYA saat disorot senter dan ditatap. Gunakan Ruang Kontrol CCTV untuk buka sekat!"},4:{name:"Bunderan UGM ke Tugu Jogja",subtitle:"Poros Sumbu Filosofis di Pusat Badai Gelombang Waktu",introRadio:"Puncak Tugu Jogja memancarkan gelombang kejut tiap 30 detik! Berlindung di balik bangkai bus saat sirene berbunyi, dan aktifkan katup waktu jembatan!"},5:{name:"Badai Merapi di GSP",subtitle:"Pertahanan Pilon Portal & Keputusan Akhir Paradoks 2345",introRadio:"Semua komponen siap! Pasang ke inti Portal GSP dan jaga ke-3 Pilon Penstabil dari serbuan anomali sampai daya mencapai 100%!"}},sx={A:{title:"Pulang ke Tahun 2345",subtitle:"Selamat dari Reruntuhan, Namun Lingkaran Waktu Tetap Terbuka",body:`Tim ilmuwan melompat menembus gerbang biru tepat sebelum gelombang kegelapan Merapi menelan Lapangan GSP.

Kalian terbangun di lantai metalik Laboratorium Orbital Neo-Nusantara tahun 2345. Kalian selamat.
Namun di luar jendela observasi Bumi, kawah gelap di pulau Jawa bagian selatan masih tercatat sebagai Zona Mati sejak abad ke-21.

Lebih mengerikan lagi... di indikator kotak hitam helm kalian, sebuah sinyal SOS baru saja masuk dari koordinat 7°46'14" LS — dengan tanda suara milik kalian sendiri. Lingkaran waktu belum sepenuhnya terputus.`},B:{title:"Penjaga Sumbu Abadi",subtitle:"Pengorbanan Heroik Menyegel Retakan Kuantum Yogyakarta",body:`Alih-alih melarikan diri ke tahun 2345, kalian membalikkan polaritas cincin portal di tengah kepungan makhluk anomali.

Cahaya putih menyilaukan menyapu dari Lapangan GSP, melewati Bunderan, hingga menyatukan kembali puncak Tugu Pal Putih. Badai abu berhenti. Monster dan distorsi waktu lenyap selamanya.

Saat fajar menyingsing pertama kalinya di atas atap Joglo GSP dan pilar Balairung, jalan pulang ke tahun 2345 telah tertutup. Kalian tertinggal di abad ke-21 sebagai pahlawan tanpa nama yang menyelamatkan Yogyakarta dari kehancuran abadi.`},C:{title:"Paradoks Terpecahkan",subtitle:"Harmoni Sumbu Filosofis — Dua Zaman Terselamatkan",body:`Kode Harmonik [ 2 - 3 - 4 - 5 - 0 ] dari prasasti Tugu Jogja dikunci ke konsol utama Portal GSP!

Nada resonansi gamelan murni menggema dari kawah Bulaksumur hingga puncak Gunung Merapi. Gelombang takion menyegel retakan reaktor bawah tanah tahun 2041 tanpa merusak jembatan ruang-waktu menuju masa depan.

Ketika tim kalian melangkah keluar dari cahaya portal di tahun 2345, alarm darurat stasiun telah tiada. Kalian menatap layar hologram Bumi tahun 2345: Yogyakarta masih berdiri utuh, hijau, dan hidup—dengan Gedung Balairung dan Tugu Pal Putih yang tetap abadi melintasi tiga abad sejarah.`}};function Ie(i){return i.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`)}const ou={auto:"Otomatis",high:"Tinggi",light:"Ringan"},cu={none:"",mini_emp:"Mini-EMP",portable_scanner:"Mini-Scanner",med_spray:"Med-Spray"},lu={CYAN:"Sian-Lumut",SULFUR:"Sulfur-Merapi",VIOLET:"Isotop-Ungu"},Be=i=>`<kbd>${i}</kbd>`;function rx(i){const t=i.replace(/\s*>>\s*$/,""),e=/^\[(Tahan )?E\]\s*(.*)$/.exec(t);if(e)return{cap:"E",hold:!!e[1],locked:!1,text:e[2]};const n=/^\[(?:Gerbang )?Terkunci(?:\s*—\s*([^\]]*))?\]\s*(.*)$/.exec(t);return n?{cap:"",hold:!1,locked:!0,text:(n[1]||n[2]||"").trim()}:{cap:"",hold:!1,locked:!1,text:t}}class ax{root;markersLayer;cracksOverlay;cb;activeScreen="menu";activeModal=null;chatOpen=!1;radioHistory=[];lastHtml={};latestFlags=null;merapiDeg=0;merapiVisible=!0;hudEls={};cctvCanvas=null;constructor(t,e,n,s){this.root=t,this.markersLayer=e,this.cracksOverlay=n,this.cb=s}isModalOrChatOpen(){return this.activeScreen!=="hud"||this.activeModal!==null||this.chatOpen}showMainMenu(t,e=""){this.activeScreen="menu",this.activeModal=null,this.chatOpen=!1,this.markersLayer.innerHTML="",this.cracksOverlay.classList.add("hidden"),this.root.innerHTML=`
      <main class="screen title-screen">
        <header class="title-block">
          <h1 class="game-title">Lost<br />Scientist</h1>
          <p class="game-sub">Bulaksumur 2345</p>
        </header>

        ${e?`<p class="notice" role="alert">${Ie(e)}</p>`:""}

        <nav class="title-menu" aria-label="Menu utama">
          <button id="btn-solo" class="menu-item"><span>Main sendiri</span></button>
          <button id="btn-host" class="menu-item"><span>Buat ekspedisi</span><small>Co-op 2–5 pemain</small></button>
          <form id="join-form" class="menu-join">
            <label for="inp-code">Gabung dengan kode</label>
            <div class="field-row">
              <input id="inp-code" class="field" placeholder="UGM-XXXX" maxlength="8" autocomplete="off" spellcheck="false" />
              <button id="btn-join" class="btn" type="submit">Gabung</button>
            </div>
          </form>
          <button id="btn-logs" class="menu-item minor"><span>Arsip</span><small>${t.collectedLogs.length} dari 10</small></button>
          <button id="btn-controls" class="menu-item minor"><span>Kontrol</span></button>
          <button id="btn-graphics" class="menu-item minor"><span>Grafik</span><small id="txt-graphics">${ou[t.graphics]}</small></button>
        </nav>

        <div class="title-foot">
          <label for="inp-name">Namamu di radio</label>
          <input id="inp-name" class="field" maxlength="14" value="${Ie(t.playerName)}" autocomplete="off" spellcheck="false" />
        </div>
      </main>
    `;const n=document.getElementById("inp-name");n.addEventListener("change",()=>this.cb.onNameChange(n.value)),document.getElementById("btn-host").addEventListener("click",()=>{this.cb.onNameChange(n.value),this.cb.onHostCreate()}),document.getElementById("join-form").addEventListener("submit",r=>{r.preventDefault(),this.cb.onNameChange(n.value);const a=document.getElementById("inp-code").value;this.cb.onClientJoin(a)}),document.getElementById("btn-solo").addEventListener("click",()=>{this.cb.onNameChange(n.value),this.cb.onStartSolo()}),document.getElementById("btn-logs").addEventListener("click",()=>{this.showMenuSheet(t,"Arsip UGM",`${t.collectedLogs.length} dari 10 dokumen ditemukan`,this.archiveList(t.collectedLogs))}),document.getElementById("btn-controls").addEventListener("click",()=>{this.showMenuSheet(t,"Kontrol","",this.controlsList())});let s=t.graphics;document.getElementById("btn-graphics").addEventListener("click",()=>{const r=["auto","high","light"];s=r[(r.indexOf(s)+1)%r.length],t.graphics=s,document.getElementById("txt-graphics").textContent=ou[s],this.cb.onGraphicsChange(s)})}controlsList(){return`<dl class="controls">${[[["W","A","S","D"].map(Be).join(""),"Jalan"],[Be("Shift"),"Lari. Berisik, dan memakai stamina"],[`${Be("Ctrl")}${Be("C")}`,"Mengendap, hampir tanpa suara"],[Be("E"),"Ambil, tahan untuk memperbaiki atau membangunkan rekan"],[Be("F"),"Senter"],[Be("Q"),"Gadget kelasmu"],[Be("R"),"Alat cadangan"],[Be("V"),"Tandai titik untuk tim"],[Be("T"),"Pesan radio"],[Be("Tab"),"Arsip"]].map(([e,n])=>`<div><dt>${e}</dt><dd>${n}</dd></div>`).join("")}</dl>`}archiveList(t){return`<ol class="archive">${au.map(e=>t.includes(e.id)?`<li><h3>${e.title}</h3><p class="meta">${e.authorDate}</p><p>${e.content}</p></li>`:`<li class="missing"><h3>Dokumen ${e.id} belum ditemukan</h3><p class="meta">Cari di stage ${e.stage}</p></li>`).join("")}</ol>`}showMenuSheet(t,e,n,s){this.root.innerHTML=`
      <main class="screen sheet-screen">
        <section class="sheet">
          <header class="sheet-head">
            <div><h2>${e}</h2>${n?`<p class="meta">${n}</p>`:""}</div>
            <button id="btn-back-menu" class="btn">Kembali</button>
          </header>
          <div class="sheet-body">${s}</div>
        </section>
      </main>
    `,document.getElementById("btn-back-menu").addEventListener("click",()=>this.showMainMenu(t))}showLobby(t,e,n,s,r,a){this.activeScreen="lobby";const o=a.find(d=>d.id===e)??a[0],c=new Set(a.filter(d=>d.id!==e).map(d=>d.role)),l=t==="SOLO",u=Array.from({length:l?1:5},(d,p)=>{const v=a[p];if(!v)return'<li class="empty">Menunggu kru</li>';const g=v.isHost?"Ketua tim":v.ready?"Siap":"Memilih";return`
        <li style="--role:${hn[v.role].cssColor}">
          <span class="dot"></span>
          <b>${Ie(v.name)}</b>
          <span class="meta">${hn[v.role].title}</span>
          <span class="state ${v.ready||v.isHost?"ok":""}">${g}</span>
        </li>`}).join(""),h=Hh.map(d=>{const p=hn[d],v=o?.role===d,g=c.has(d);return`
        <button class="role ${v?"selected":""}" data-role="${d}" style="--role:${p.cssColor}" aria-pressed="${v}" ${g?"disabled":""}>
          <span class="role-name"><b>${p.title}</b><small>${g?"Dipakai rekan":p.codeName}</small></span>
          <span class="role-gadget">${p.gadgetName}</span>
          <span class="role-desc">${p.gadgetDesc} ${p.passiveDesc}</span>
        </button>`}).join(""),f=Ur[s]??Ur[1];this.root.innerHTML=`
      <main class="screen lobby-screen">
        <section class="lobby-side">
          <div class="stage-pick">
            <p class="meta">Stage ${s} dari 5</p>
            <h2>${f.name}</h2>
            <p>${f.subtitle}</p>
            ${n&&r>1?`<div class="field-row">
                    <button id="btn-prev-st" class="btn" ${s<=1?"disabled":""}>Sebelumnya</button>
                    <button id="btn-next-st" class="btn" ${s>=r?"disabled":""}>Berikutnya</button>
                   </div>`:""}
          </div>
          ${l?"":`<div class="room">
                  <p class="meta">Kode ruang untuk temanmu</p>
                  <div class="field-row"><output class="room-code">${Ie(t)}</output><button id="btn-copy-code" class="btn">Salin</button></div>
                </div>`}
          <div>
            <p class="meta">${l?"Kru":`Kru, ${a.length} dari 5`}</p>
            <ul class="roster">${u}</ul>
          </div>
          <div class="lobby-actions">
            ${n?'<button id="btn-launch" class="btn primary">Mulai ekspedisi</button>':`<button id="btn-ready" class="btn primary">${o?.ready?"Batal siap":"Aku siap"}</button>`}
            <button id="btn-leave-lobby" class="btn quiet">Keluar</button>
          </div>
        </section>
        <section class="lobby-roles">
          <h2>Pilih keahlianmu</h2>
          ${h}
        </section>
      </main>
    `,document.getElementById("btn-copy-code")?.addEventListener("click",()=>{navigator.clipboard?.writeText(t).catch(()=>{}),document.getElementById("btn-copy-code").textContent="Tersalin"}),document.querySelectorAll(".role").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.role;!c.has(p)&&o&&this.cb.onSelectRole(p,o.ready)})}),document.getElementById("btn-leave-lobby").addEventListener("click",()=>this.cb.onLeaveLobby()),n?(document.getElementById("btn-prev-st")?.addEventListener("click",()=>this.cb.onHostChangeStage(s-1)),document.getElementById("btn-next-st")?.addEventListener("click",()=>this.cb.onHostChangeStage(s+1)),document.getElementById("btn-launch").addEventListener("click",()=>this.cb.onHostLaunch())):document.getElementById("btn-ready").addEventListener("click",()=>{o&&this.cb.onSelectRole(o.role,!o.ready)})}showPrologue(){this.activeScreen="cutscene",this.markersLayer.innerHTML="",this.root.innerHTML=`
      <main class="screen story-screen">
        <article class="story">
          <p class="meta">${hi.place}<br />${hi.time}</p>
          <p class="d1">${hi.lines[0]}</p>
          <p class="d2">${hi.lines[1]}</p>
          <p class="coords d3"><b>${hi.coords}</b>${hi.zone}</p>
          <p class="d4">${hi.lines[2]}</p>
          <button id="btn-prologue-go" class="btn primary">Buka visor</button>
        </article>
      </main>
    `,document.getElementById("btn-prologue-go").addEventListener("click",()=>this.cb.onPrologueContinue())}showEnding(t,e){this.activeScreen="cutscene",this.activeModal=null,this.markersLayer.innerHTML="",this.cracksOverlay.classList.add("hidden");const n=sx[t];this.root.innerHTML=`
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
    `,document.getElementById("btn-end-menu").addEventListener("click",()=>this.cb.onReturnMainMenu())}showStageWipe(t,e){this.activeScreen="wipe",this.activeModal=null,this.markersLayer.innerHTML="",this.root.innerHTML=`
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
    `,document.getElementById("btn-retry-stage")?.addEventListener("click",()=>this.cb.onRetryStage()),document.getElementById("btn-wipe-menu").addEventListener("click",()=>this.cb.onReturnMainMenu())}mountInGameHUD(t,e){this.activeScreen="hud",this.activeModal=null,this.chatOpen=!1,this.lastHtml={};const n=Ur[t]?.name??`Stage ${t}`;this.merapiDeg=qr[Jo[t]??"senja"].merapiAzimuth*180/Math.PI,this.merapiVisible=!qr[Jo[t]??"senja"].indoor;const s=(c,l)=>`
      <div class="vital ${c}" id="vital-${c}">
        <span>${l}</span>
        <div class="track"><i id="bar-${c}"></i></div>
        <b id="txt-${c}"></b>
      </div>`;this.root.innerHTML=`
      <div class="hud">
        <div class="hud-objective">
          <p class="meta">${n}${e==="SOLO"?"":`, ruang ${Ie(e)}`}</p>
          <p id="hud-obj" class="obj"></p>
          <p id="hud-sub" class="obj-sub"></p>
        </div>

        <canvas id="hud-compass" class="hud-compass" width="720" height="72" aria-hidden="true"></canvas>
        <div id="hud-alert" class="hud-alert hidden" role="alert"></div>

        <div id="hud-team" class="hud-team"></div>

        <div class="hud-center">
          <div class="reticle"></div>
          <svg class="hold-ring hidden" id="hud-hold-wrap" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" /><circle id="hud-hold-fill" cx="24" cy="24" r="20" pathLength="100" /></svg>
          <div id="hud-prompt" class="hud-prompt hidden"></div>
        </div>

        <div class="hud-left">
          <div id="hud-radio" class="radio"></div>
          <div id="hud-chat-bar" class="chat-bar hidden">
            <input id="hud-chat-inp" class="field" maxlength="80" placeholder="Pesan radio" autocomplete="off" />
            <button id="hud-chat-send" class="btn">Kirim</button>
          </div>
          <div class="vitals">
            ${s("hp","Nyawa")}${s("bat","Baterai")}${s("stab","Stabilitas")}${s("stam","Stamina")}
          </div>
        </div>

        <div class="hud-tools">
          <div id="hud-gadget" class="tool"></div>
          <div id="hud-backup" class="tool"></div>
          <div id="hud-flashlight" class="tool"></div>
        </div>
      </div>
      <div id="modal-slot"></div>
    `;const r=c=>document.getElementById(c);this.hudEls={obj:r("hud-obj"),sub:r("hud-sub"),compass:r("hud-compass"),alert:r("hud-alert"),prompt:r("hud-prompt"),holdWrap:r("hud-hold-wrap"),holdFill:r("hud-hold-fill"),radio:r("hud-radio"),barHp:r("bar-hp"),txtHp:r("txt-hp"),vitalHp:r("vital-hp"),barBat:r("bar-bat"),txtBat:r("txt-bat"),vitalBat:r("vital-bat"),barStab:r("bar-stab"),txtStab:r("txt-stab"),vitalStab:r("vital-stab"),barStam:r("bar-stam"),vitalStam:r("vital-stam"),team:r("hud-team"),flashlight:r("hud-flashlight"),gadget:r("hud-gadget"),backup:r("hud-backup"),chatBar:r("hud-chat-bar"),modalSlot:r("modal-slot")};const a=document.getElementById("hud-chat-inp"),o=()=>{const c=a.value.trim();c&&this.cb.onSendChat(c),a.value="",this.toggleChatInput(!1)};document.getElementById("hud-chat-send").addEventListener("click",o),a.addEventListener("keydown",c=>{c.stopPropagation(),c.key==="Enter"&&o(),c.key==="Escape"&&this.toggleChatInput(!1)}),this.renderRadioFeed()}toggleChatInput(t){if(this.activeScreen==="hud"&&(this.chatOpen=t,!!this.hudEls.chatBar))if(t){this.hudEls.chatBar.classList.remove("hidden");const e=document.getElementById("hud-chat-inp");setTimeout(()=>e?.focus(),20)}else this.hudEls.chatBar.classList.add("hidden")}pushRadioMessage(t,e,n=!1,s=!1){this.radioHistory.push({sender:t,text:e,isMimic:n,isSystem:s,at:performance.now()}),this.radioHistory.length>4&&this.radioHistory.shift(),this.renderRadioFeed()}renderRadioFeed(){this.hudEls.radio&&(this.hudEls.radio.innerHTML=this.radioHistory.map(t=>{const e=t.isMimic?"mimic":t.isSystem?"system":"",n=((performance.now()-t.at)/1e3).toFixed(1);return`<p class="${e}" style="animation-delay:-${n}s"><b>${Ie(t.sender)}</b> ${Ie(t.text)}</p>`}).join(""))}setHtml(t,e){this.lastHtml[t]!==e&&(this.lastHtml[t]=e,this.hudEls[t].innerHTML=e)}updateHUD(t,e,n,s,r,a,o){if(this.activeScreen!=="hud"||!this.hudEls.obj)return;const c=this.hudEls;this.setHtml("obj",Ie(r.objectiveText.replace(/\s*>>\s*$/,""))),this.setHtml("sub",Ie(r.subObjectiveText)),this.setHtml("alert",Ie(r.alertBanner)),c.alert.classList.toggle("hidden",!r.alertBanner),this.drawCompass(c.compass,-t.yaw*180/Math.PI);const l=Math.max(0,Math.round(t.hp)),u=Math.min(100,Math.round(t.battery/t.maxBattery*100)),h=Math.max(0,Math.round(t.stability)),f=Math.max(0,Math.min(100,e));if(c.barHp.style.transform=`scaleX(${l/100})`,c.barBat.style.transform=`scaleX(${u/100})`,c.barStab.style.transform=`scaleX(${h/100})`,c.barStam.style.transform=`scaleX(${f/100})`,this.setHtml("txtHp",t.downed?"Tumbang":`${l}`),this.setHtml("txtBat",`${Math.round(t.battery)}`),this.setHtml("txtStab",`${h}`),c.vitalHp.classList.toggle("low",l<38),c.vitalBat.classList.toggle("low",u<25),c.vitalStab.classList.toggle("low",h<40),c.vitalStam.classList.toggle("idle",f>99),this.cracksOverlay.classList.toggle("hidden",!(t.hp<38||t.downed)),a){const g=rx(a);this.setHtml("prompt",`${g.cap?Be(g.cap):""}${g.hold?"<em>Tahan</em>":""}${g.locked?"<em>Terkunci</em>":""}<span>${Ie(g.text)}</span>`),c.prompt.classList.toggle("locked",g.locked)}c.prompt.classList.toggle("hidden",!a),c.holdWrap.classList.toggle("hidden",o<=.01),c.holdFill.style.strokeDashoffset=`${100-Math.min(100,o*100)}`;const d=r.players.filter(g=>g.id!==t.id);this.setHtml("team",d.map(g=>`
          <div class="mate ${g.downed?"down":""}" style="--role:${hn[g.role].cssColor}">
            <b>${Ie(g.name)}</b>
            ${g.downed?`<span>Butuh bantuan, ${Math.ceil(g.downedTimer)} dtk</span>`:`<div class="track"><i style="transform:scaleX(${Math.round(g.hp)/100})"></i></div>`}
          </div>`).join(""));const p=hn[t.role],v=(g,m,_)=>`<div><b>${m}</b><span>${_}</span></div>${Be(g)}`;this.setHtml("gadget",v("Q",p.gadgetName,n>0?`${n.toFixed(1)} dtk`:`Pakai ${p.batteryCost} baterai`)),c.gadget.classList.toggle("wait",n>0||t.battery<p.batteryCost),this.setHtml("flashlight",v("F","Senter",t.flashlightOn?"Menyala":"Mati")),c.flashlight.classList.toggle("wait",!t.flashlightOn),t.backupTool!=="none"&&(this.setHtml("backup",v("R",cu[t.backupTool],s>0?`${s.toFixed(1)} dtk`:"Siap")),c.backup.classList.toggle("wait",s>0)),c.backup.classList.toggle("hidden",t.backupTool==="none"),this.activeModal?.kind==="cctv"&&this.cctvCanvas&&this.drawCCTVRadar(this.cctvCanvas,r)}drawCompass(t,e){const n=t.getContext("2d"),s=t.width,r=t.height;n.clearRect(0,0,s,r);const a=120,o=h=>{const f=(h-e+540)%360-180;return Math.abs(f)>a/2?null:s/2+f/a*s},c=h=>Math.min(1,(s/2-Math.abs(h-s/2))/110),l={0:"U",45:"TL",90:"T",135:"TG",180:"S",225:"BD",270:"B",315:"BL"};n.textAlign="center",n.fillStyle="#fbf1e2",n.shadowColor="rgba(20,12,8,0.7)",n.shadowBlur=8;for(let h=0;h<360;h+=15){const f=o(h);f!==null&&(n.globalAlpha=Math.max(0,c(f))*(l[h]?1:.55),l[h]?(n.font=`${h%90===0?700:500} ${h%90===0?28:22}px 'Archivo Variable', sans-serif`,n.fillText(l[h],f,52)):n.fillRect(f-1,34,2,14))}const u=this.merapiVisible?o((this.merapiDeg+360)%360):null;u!==null&&(n.globalAlpha=Math.max(0,c(u)),n.fillStyle="#ffb066",n.beginPath(),n.moveTo(u-20,24),n.quadraticCurveTo(u-6,20,u-3,6),n.lineTo(u+3,6),n.quadraticCurveTo(u+6,20,u+20,24),n.fill()),n.globalAlpha=1,n.fillStyle="#ffb066",n.fillRect(s/2-1.5,60,3,12)}openModal(t,e){if(this.activeScreen!=="hud"||!this.hudEls.modalSlot)return;this.activeModal={kind:t,targetId:e.targetId,logId:e.logId},this.cctvCanvas=null;const n=(s,r,a,o="")=>`
      <div class="modal">
        <section class="sheet ${o}" role="dialog" aria-label="${s}">
          <header class="sheet-head">
            <div><h2>${s}</h2>${r?`<p class="meta">${r}</p>`:""}</div>
            <button id="modal-close" class="btn">Tutup ${Be("Esc")}</button>
          </header>
          <div class="sheet-body">${a}</div>
        </section>
      </div>`;if(t==="single_log"&&e.logId){const s=au.find(r=>r.id===e.logId);this.hudEls.modalSlot.innerHTML=n(s.title,s.authorDate,`<p>${s.content}</p>`,"paper")}else if(t==="archive")this.hudEls.modalSlot.innerHTML=n("Arsip UGM",`${e.collectedLogs.length} dari 10 dokumen ditemukan`,this.archiveList(e.collectedLogs));else if(t==="crate"){const s=[["portable_scanner","Menandai komponen dan monster di dekatmu"],["mini_emp","Mengejutkan monster dalam jarak 6,5 m"],["med_spray","Memulihkan 28 nyawa dan menahan spora"]];this.hudEls.modalSlot.innerHTML=n("Peti darurat",`Pilih satu alat untuk tombol ${Be("R")}`,`<div class="choices">${s.map(([r,a])=>`<button class="choice" data-tool="${r}" aria-pressed="${e.me.backupTool===r}"><b>${cu[r]}</b><span>${a}</span></button>`).join("")}</div>`,"narrow"),this.hudEls.modalSlot.querySelectorAll("[data-tool]").forEach(r=>{r.addEventListener("click",()=>{this.cb.onSelectBackupTool(r.dataset.tool),this.closeModal()})})}else if(t==="reagent"){const s=e.me.role==="archivist";this.hudEls.modalSlot.innerHTML=n("Meja sintesis bio-coolant","Urutan tiga reagen tertulis di papan tulis dekat rumah kaca",`${s?'<p class="notice">Holo-Decoder membaca urutannya: Sian, Sulfur, Ungu.</p>':""}
        <ol id="reagent-seq" class="slots"><li></li><li></li><li></li></ol>
        <div class="reagents">
          ${Object.entries(lu).map(([c,l])=>`<button class="reagent ${c.toLowerCase()}" data-rg="${c}"><i></i>${l}</button>`).join("")}
        </div>
        <div class="field-row end">
          <button id="rg-reset" class="btn quiet">Kosongkan</button>
          <button id="rg-submit" class="btn primary">Sintesis</button>
        </div>`,"narrow");const r=[],a=document.querySelectorAll("#reagent-seq li"),o=()=>a.forEach((c,l)=>{c.className=r[l]?r[l].toLowerCase():"",c.textContent=r[l]?lu[r[l]]:""});this.hudEls.modalSlot.querySelectorAll("[data-rg]").forEach(c=>{c.addEventListener("click",()=>{r.length<3&&(r.push(c.dataset.rg),o())})}),document.getElementById("rg-reset").addEventListener("click",()=>{r.length=0,o()}),document.getElementById("rg-submit").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,r.join("-")),this.closeModal()})}else if(t==="cctv"){const s=this.latestFlags??e.snapshot.flags,r=(a,o,c)=>{const l=!!s[`door${a}_open`];return`<button class="door ${l?"open":""}" data-door="TOGGLE_${a}" aria-pressed="${l}"><b>${o}</b><span>${c}</span><em>${l?"Terbuka":"Terkunci"}</em></button>`};this.hudEls.modalSlot.innerHTML=n("Ruang kontrol CCTV",'<span class="legend crew">Kru</span><span class="legend threat">Anomali</span>',`<div class="cctv">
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
        </div>`),document.getElementById("end-a").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,"ENDING_A"),this.closeModal()}),document.getElementById("end-b").addEventListener("click",()=>{this.cb.onModalSubmit(e.targetId,"ENDING_B"),this.closeModal()}),document.getElementById("end-c-form").addEventListener("submit",a=>{a.preventDefault(),document.getElementById("inp-harmonic").value.trim()==="23450"?(this.cb.onModalSubmit(e.targetId,"23450"),this.closeModal()):document.getElementById("end-c-err").textContent="Kode tidak cocok. Baca lagi arsip Prasasti Harmonik."})}document.getElementById("modal-close")?.addEventListener("click",()=>this.closeModal())}closeModal(){this.activeModal=null,this.cctvCanvas=null,this.hudEls.modalSlot&&(this.hudEls.modalSlot.innerHTML=""),this.cb.onCloseModal()}drawCCTVRadar(t,e){this.latestFlags=e.flags;const n=t.getContext("2d"),s=t.width,r=t.height,a=u=>s/2+u/43*(s/2-14),o=u=>r/2+u/43*(r/2-14),c=(u,h,f,d)=>n.fillRect(a(u-f/2),o(h-d/2),a(u+f/2)-a(u-f/2),o(h+d/2)-o(h-d/2));n.fillStyle="#1b1613",n.fillRect(0,0,s,r),n.fillStyle="#2a221d",c(0,0,84,84),n.fillStyle="#8f7c68";for(const[u,h,f,d]of[[-9,0,1.4,16],[9,0,1.4,16],[0,-8,18,1.4],[-25,-8,18,1.4],[-18,14,1.4,22],[25,8,18,1.4],[18,-14,1.4,22]])c(u,h,f,d);n.font="600 17px 'Archivo Variable', sans-serif",n.textAlign="center";for(const[u,h,f,d]of[["A",-12.6,-8,7.2],["B",12.6,8,7.2],["C",0,-26,8.5]]){const p=!!e.flags[`door${u}_open`];n.fillStyle=p?"rgba(155,224,138,0.35)":"#e8a24a",c(h,f,d,1.6),n.fillStyle=p?"#9be08a":"#ffcf8f",n.fillText(u,a(h),o(f)-11)}n.fillStyle="rgba(243,230,212,0.62)",n.font="500 15px 'Archivo Variable', sans-serif",n.fillText("Keluar",a(0),o(-37)),n.fillText("Teknik",a(-30),o(-27)),n.fillText("Lab Kuantum",a(30),o(-27)),n.fillText("CCTV",a(0),o(1));for(const u of e.players)n.fillStyle=hn[u.role].cssColor,n.beginPath(),n.arc(a(u.x),o(u.z),7,0,Math.PI*2),n.fill();const l=.5+.5*Math.sin(performance.now()*.005);for(const u of e.monsters)n.fillStyle="#ff5a3c",n.beginPath(),n.arc(a(u.x),o(u.z),6,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,90,60,${.7*(1-l)})`,n.lineWidth=2,n.beginPath(),n.arc(a(u.x),o(u.z),8+l*14,0,Math.PI*2),n.stroke()}}function ii(i,t,e,n,s,r=0){const a=new Ht(i,t);return a.position.set(e,n,s),a.rotation.x=r,a}function us(i=16756768){const t=new wt,e=Y.metal(),n=Y.darkMetal();t.rbox(1,.16,.8,.03,Y.concrete(),0,.08,0),t.rbox(.74,1.1,.5,.05,e,0,.7,0),t.rbox(.56,.62,.05,.02,n,0,.78,.26);for(const a of[-.2,0,.2]){t.cyl(.07,.07,.22,n,a,1.35,0,{},14);for(let o=0;o<3;o++)t.cyl(.095,.095,.025,Y.stone(),a,1.29+o*.06,0,{},14)}t.rbox(.05,.24,.07,.015,Y.hazard(),.17,.66,.31,{rx:.35}),t.tube([[.34,.4,0],[.62,.3,.1],[.7,.04,.3],[1.2,.03,.4]],.04,Y.iron(),14);const s=t.build(),r=ae(i,3);return s.add(ii(new nn(.09,16,12),r,0,1.56,0),ii(new on(.4,.06,.02),r,0,.98,.29)),{group:s,bulbMat:r}}function yi(i=3733736){const t=new wt,e=Y.metal(),n=Y.darkMetal();t.rbox(1.15,.12,.85,.03,n,0,.06,0),t.rbox(.72,.8,.44,.05,e,0,.5,-.04),t.rbox(1.12,.1,.62,.03,e,0,.96,.08,{rx:.3}),t.rbox(1,.62,.09,.03,n,0,1.4,-.12,{rx:-.2});for(let c=0;c<3;c++)for(let l=0;l<9;l++)t.rbox(.07,.03,.07,.01,n,-.36+l*.09,1.01-c*.03,.02+c*.1,{rx:.3});for(const c of[-1,1])t.rbox(.05,.9,.3,.02,e,c*.53,1.18,-.1,{rx:-.2});const s=t.build(),r=ae(i,.9),a=document.createElement("canvas");a.width=256,a.height=144;const o=a.getContext("2d");o.fillStyle="#2a2a2a",o.fillRect(0,0,256,144),o.strokeStyle="rgba(255,255,255,0.18)";for(let c=16;c<256;c+=24)o.strokeRect(c,14,.5,116);o.strokeStyle="#fff",o.lineWidth=3,o.beginPath();for(let c=12;c<170;c++)o.lineTo(c,84-Math.sin(c*.09)*26*Math.sin(c*.021)-Math.sin(c*.31)*6);return o.stroke(),o.fillStyle="#fff",[92,60,78,40,70].forEach((c,l)=>o.fillRect(184+l*12,128-c,7,c)),r.map=new ps(a),r.map.colorSpace=Ge,s.add(ii(new an(.88,.5),r,0,1.41,-.07,-.2)),{group:s,screenMat:r}}function ox(){const i=new wt;i.lathe([[0,0],[.24,0],[.24,.05],[.07,.12],[.055,.78],[.12,.84],[0,.85]],Y.darkMetal(),0,0,0,{},16),i.rbox(.46,.035,.34,.015,Y.darkWood(),0,.92,0,{rx:.42});const t=ft({color:15917760,roughness:.9,emissive:16763008,emissiveIntensity:.35,weather:0});i.box(.34,.01,.25,t,0,.945,0,{rx:.42,ry:.06});const e=i.build(),n=ae(16758620,2.6);return e.add(ii(new ms(.028,16),n,.1,.925,.09,-Math.PI/2+.42)),e}function cx(){const i=new wt,t=Y.metal();i.rbox(.42,.1,.3,.03,Y.darkMetal(),0,.05,0);for(const s of[-.1,.1])i.cyl(.085,.085,.08,t,s,.14,0,{},16),i.cyl(.085,.085,.08,t,s,.44,0,{},16),i.cyl(.035,.035,.04,t,s,.5,0,{},12);i.tube([[-.16,.46,0],[-.14,.6,0],[.14,.6,0],[.16,.46,0]],.014,Y.iron(),14);const e=i.build(),n=ae(10215562,2);for(const s of[-.1,.1])e.add(ii(new sn(.07,.07,.24,16),n,s,.29,0));return e}function lx(){const i=new wt,t=ft({texture:"metal",tile:1.4,color:7305818,metalness:.3});i.rbox(1.3,.56,.8,.05,t,0,.32,0),i.rbox(1.34,.18,.84,.05,t,0,.69,0);for(const n of[-.45,.45])i.rbox(.12,.8,.87,.03,Y.darkMetal(),n,.4,0),i.rbox(.14,.13,.05,.02,Y.metal(),n,.6,.45);i.box(.66,.16,.02,Y.hazard(),0,.32,.405);for(const n of[-1,1])i.tube([[n*.65,.5,-.16],[n*.76,.45,-.12],[n*.76,.45,.12],[n*.65,.5,.16]],.02,Y.iron(),10);const e=i.build();return e.add(ii(new on(.3,.025,.02),ae(16758620,2.6),0,.6,.425)),e}function nd(){const i=new wt,t=Y.metal(),e=Y.darkMetal();i.cyl(.85,.98,.22,Y.concrete(),0,.11,0,{},8),i.cyl(.3,.42,2,e,0,1.2,0,{},12);for(let a=0;a<3;a++){const o=a/3*Math.PI*2+.3;i.limb([Math.cos(o)*.78,.2,Math.sin(o)*.78],[Math.cos(o)*.36,2.3,Math.sin(o)*.36],.09,.055,t,8),i.limb([Math.cos(o)*.36,2.3,Math.sin(o)*.36],[Math.cos(o)*.5,3.35,Math.sin(o)*.5],.055,.03,t,8)}for(const a of[.8,1.35,1.9])i.add(new ge(.4,.05,8,28),t,0,a,0,{rx:Math.PI/2});const n=i.build(),s=ae(8378598,2.8),r=ii(new Fs(.26,0),s,0,2.9,0);return r.scale.y=1.7,n.add(r,ii(new sn(.31,.33,.05,24),s,0,1.62,0)),{group:n,coreMat:s}}function Gs(i,t,e){i.boundsHalfX=t-1.2,i.boundsHalfZ=e-1.2}function gi(i,t,e,n,s=0,r=0,a=0){const o=new wt().add(new an(e,n).rotateX(-Math.PI/2),t,s,r,a).build();o.children.forEach(c=>c.castShadow=!1),i.add(o)}function Cc(i,t,e,n,s=5,r=16){const a=$e(n),o=[];for(let c=0;c<e;c++){const l=a()*2-1,u=s+a()*r,h=Math.floor(a()*4),f=h<2?l*(i+10):(h===2?-1:1)*(i+u),d=h<2?(h===0?-1:1)*(t+u):l*(t+10);o.push({x:f,z:d,scale:.9+a()*.6})}return o}function we(i,t,e,n,s,r,a){const o=new _c(t,e,n,1.6);return o.position.set(s,r,a),i.add(o),o}function Hs(i,t,e,n,s,r){const a=[];for(const o of e){const c=ox();c.position.set(o.x,o.y,o.z),i.add(c),t.push({id:`log_${o.id}`,x:o.x,y:o.y+.8,z:o.z,radius:2.3,kind:"instant",logId:o.id,mesh:c,getPrompt:l=>l[`log_${o.id}_read`]?"[E] Baca Ulang Arsip UGM":`[E] Ambil Dokumen Arsip #0${o.id}`})}for(const o of n){const c=cx();c.position.set(o.x,o.y,o.z),i.add(c),a.push({flag:o.key,mesh:c}),t.push({id:o.key,x:o.x,y:o.y+.4,z:o.z,radius:2.1,kind:"instant",mesh:c,getPrompt:l=>l[o.key]?null:"[E] Ambil Sel Baterai (+38%)"})}if(r<=3){const o=lx();o.position.set(s[0],s[1],s[2]),i.add(o),t.push({id:"backup_crate",x:s[0],y:s[1]+.5,z:s[2],radius:2.5,kind:"modal",modalType:"crate",mesh:o,getPrompt:()=>"[E] Peti Darurat Tim Kecil (Pilih Backup Tool [R])"})}return a.map(o=>(o.mesh.userData.hideFlag=o.flag,o.mesh))}function ux(i,t,e,n,s){return e.clear(),i===1?hx(t,e,n):i===2?dx(t,e,n):i===3?fx(t,e,n,s):i===4?px(t,e,n):mx(t,e,n)}function hx(i,t,e){t.defaultSurface="dirt",Gs(t,52,74),gi(i,ft({texture:"ashGround",tile:5}),420,420);const n=ft({texture:"paving",tile:3.2});gi(i,n,9,62,0,.02,18.5),gi(i,n,40,7,23,.018,12),gi(i,n,7,50,-22.5,.018,-28),gi(i,n,38,7,-7,.022,-39.5),i.add(td(52,74),ed(52,74)),i.add(Mi(Cc(52,74,46,21),{tint:14727304,foliage:.7,seed:4,shadows:!1}));const s=(I,x)=>Math.abs(I)<5&&x>-13&&x<50||I>2&&Math.abs(x-12)<4||Math.hypot(I,x-22)<11||Math.abs(I)<20&&x<-11&&x>-74||Math.abs(I+22.5)<4;i.add(sa(2600,51,73,(I,x)=>!s(I,x),15126428));const r=new wt;for(const[I,x,S]of[[-6,4,1],[6,4,0],[-6,40,0],[6,40,1],[24,8,0],[38,8,1],[-18.6,-34,1]])es(r,I,x,S===1,S?0:.05);i.add(r.build()),we(i,16756839,14,13,-6,4,4),we(i,16756839,14,13,38,4,8);const a=Jh();a.group.position.set(0,0,22),i.add(a.group),t.addBox(0,22,3.6,3.6,4);const o=Zh(7.2,17,(I,x)=>!(Math.abs(I)<5.4&&x>2)&&Math.hypot(I,x)>5.2&&!(I>2&&x>0));o.position.set(0,.025,22),i.add(o),we(i,7327974,22,16,0,3.4,22);const c=Ec();c.position.set(0,0,-24),i.add(c),t.addBox(0,-26.5,32,13,10),t.addFloor({minX:-7,maxX:7,minZ:-13.5,maxZ:-9.5,yStart:2,yEnd:0,rampAxis:"z",surface:"concrete"}),t.addFloor({minX:-18,maxX:18,minZ:-20,maxZ:-13.5,yStart:2,yEnd:2,surface:"concrete"});const l=J_();l.position.set(0,0,-56),i.add(l),t.addBox(0,-72,34,2,8),t.addBox(-13,-56,2.2,26,7),t.addBox(13,-56,2.2,26,7);const u=[[-28,10],[-32,-10],[28,24],[32,-18],[-26,42],[24,46]];i.add(Mi(u.map(([I,x])=>({x:I,z:x,scale:1.25})),{tint:15253644,foliage:.85,seed:2}));for(const[I,x]of u)t.addBox(I,x,1.2,1.2,5);we(i,16752718,26,18,-6,5,-17.2),we(i,16752718,30,20,0,4.6,-67);const h=new wt;h.box(.5,4.2,7.2,Y.darkMetal());for(let I=-3;I<=3;I++)h.box(.66,4.3,.16,Y.metal(),0,0,I*1.1);for(const I of[-1.9,0,1.9])h.box(.7,.2,7.3,Y.metal(),0,I,0);h.box(.72,.5,7.1,Y.hazard(),0,-1.4,0);const f=h.build();f.position.set(46,2.25,12);const d=new wt;for(const I of[7.6,16.4])d.box(1.5,6.4,1.3,Y.plaster(),46,3.2,I),d.box(1.8,.6,1.6,Y.stone(),46,.3,I),d.hip(2.4,2.2,.3,.2,1.3,Y.genteng(),46,6.4,I);d.box(1.2,1.5,7.6,Y.plaster(),46,5.35,12),d.box(1.4,.24,7.8,Y.batik(),46,6.2,12);for(const I of[-1,1])for(let x=0;x<9;x++){const S=12+I*(7.8+x*1.05);d.box(.6,2.8,1.02,Y.plaster(),46.2,1.4,S),d.box(.8,.16,1.06,Y.stone(),46.2,2.85,S)}i.add(d.build());const p=rn("LEMBAH UGM","Jalur timur, zona hutan biologi",5.2,1.1);p.position.set(45.32,5.35,12),p.rotation.y=-Math.PI/2,i.add(f,p);const v=[],g=new wt;g.add(new ge(.42,.06,10,32),Y.metal()),g.add(new ge(.42,.045,10,32),Y.darkMetal(),0,0,0,{ry:Math.PI/2});for(const I of[-.42,.42])g.cyl(.13,.13,.12,Y.metal(),0,I,0);const m=g.build();m.add(new Ht(new ta(.2,1),ae(8381680,3))),m.position.set(0,1.3,-11.5),i.add(m),v.push({id:"core_pickup",x:0,y:1.3,z:-11.5,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:m,getPrompt:I=>I.coreTaken?null:"[E] Ambil Rangka Inti Portal yang Terpental"});const _=yi(8373478);_.group.position.set(0,0,26.2),i.add(_.group),v.push({id:"portal_mount",x:0,y:1.1,z:26.2,radius:2.8,kind:"hold",holdSeconds:2.5,fastRole:"engineer",isObjectiveTarget:!0,mesh:_.group,getPrompt:I=>I.coreTaken?I.coreInstalled?null:"[Tahan E] Pasang Rangka Inti Portal":"[Terkunci] Cari Rangka Inti di Tangga GSP Dulu"});const y=[["cap_1","Kapasitor Serambi GSP",-11,2,-16],["cap_2","Kapasitor Pilar Balairung",-9.5,0,-56],["cap_3","Kapasitor Pos Jaga Timur",34,0,14]],b=[];for(const[I,x,S,k,R]of y){const U=us(16732216);U.group.position.set(S,k,R),i.add(U.group),b.push({key:I,mat:U.bulbMat}),v.push({id:I,x:S,y:k+1,z:R,radius:2.6,kind:"hold",holdSeconds:2.8,fastRole:"engineer",isObjectiveTarget:!0,mesh:U.group,getPrompt:G=>G.coreInstalled?G[I]?null:`[Tahan E] Nyalakan ${x}`:null})}const A=yi(16757575);A.group.position.set(0,0,-64);const C=yi(16757575);C.group.position.set(4.2,0,24),i.add(A.group,C.group),v.push({id:"sync_a",x:0,y:1,z:-64,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:A.group,getPrompt:I=>!(I.cap_1&&I.cap_2&&I.cap_3)||I.radarSynced?null:"[E] Kunci Sinyal Frekuensi Balairung (1/2)"},{id:"sync_b",x:4.2,y:1,z:24,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:C.group,getPrompt:I=>!(I.cap_1&&I.cap_2&&I.cap_3)||I.radarSynced?null:"[E] Kunci Sinyal Frekuensi Kawah GSP (2/2)"}),v.push({id:"exit_stage_1",x:44.5,y:1.5,z:12,radius:3.4,kind:"instant",isObjectiveTarget:!0,mesh:f,getPrompt:I=>I.radarSynced?"[E] Masuk ke Hutan Lembah UGM (Stage 2) >>":"[Gerbang Terkunci — Sinkronkan Radar Portal]"});const E=Hs(i,v,[{id:1,x:5.5,y:0,z:-8.5},{id:2,x:9.5,y:0,z:-50}],[{key:"bat_s1_1",x:12,y:2,z:-16},{key:"bat_s1_2",x:-20,y:0,z:26}],[-4.5,0,25],e),P=[Re("echo_1","echo",[[-6,-44],[-6,-62],[6,-62],[6,-44]]),Re("echo_2","echo",[[16,4],[28,12],[18,22]]),Re("echo_3","echo",[[-18,-4],[-8,-10],[-18,-18]])];return{stageIndex:1,ambientBright:()=>!1,spawnPoints:[[-2,0,32],[2,0,32],[-4,0,34],[4,0,34],[0,0,35]],interactables:v,initialMonsters:P,updateVisuals(I,x,S){m.visible=!S.coreTaken,m.rotation.y=I*2.2,a.update(I,S.coreInstalled?1:0,S.radarSynced?35:0);for(const k of b)k.mat.color.setHex(S[k.key]?10215562:16732216);f.position.y+=((S.radarSynced?6.9:2.25)-f.position.y)*Math.min(1,x*1.6);for(const k of E)k.visible=!S[k.userData.hideFlag]},updateHostLogic(I,x,S){typeof S.syncTimerA=="number"&&S.syncTimerA>0&&(S.syncTimerA=Math.max(0,S.syncTimerA-I)),typeof S.syncTimerB=="number"&&S.syncTimerB>0&&(S.syncTimerB=Math.max(0,S.syncTimerB-I));let k="Ambil Rangka Inti Portal di tangga depan Gedung GSP",R="Hati-hati dengan siluet Time-Echoes biru: jangan sentuh atau sorot terlalu lama!",U="";if(S.coreTaken&&!S.coreInstalled)k="Pasang Rangka Inti kembali ke mesin Portal di tengah Kawah GSP";else if(S.coreInstalled&&!(S.cap_1&&S.cap_2&&S.cap_3))k=`Nyalakan 3 Kapasitor Darurat Kampus (${(S.cap_1?1:0)+(S.cap_2?1:0)+(S.cap_3?1:0)}/3)`,R="Lokasi: Serambi Atas GSP, Lorong Pilar Balairung, dan Pos Jaga Timur.";else if(S.coreInstalled&&!S.radarSynced){k=`Sinkronkan Konsol Balairung & Konsol Kawah dalam selisih < ${e>=2?9:18} detik!`;const B=Number(S.syncTimerA||0),j=Number(S.syncTimerB||0);(B>0||j>0)&&(U=`Sinyal terkunci ${Math.max(B,j).toFixed(1)} dtk lagi. Tekan konsol kedua!`)}else S.radarSynced&&(k="Gerbang Timur Terbuka! Berkumpul & masuk ke Hutan Lembah UGM >>",R="Radar mendeteksi 3 komponen: Lembah Biologi, Basement MIPA, dan Tugu Jogja.");return{objective:k,subObjective:R,alertBanner:U,stormTimer:0,portalCharge:0}},onInteract(I,x,S,k,R,U){if(I.startsWith("log_")){const G=Number(I.replace("log_",""));k[`${I}_read`]=!0,U.collectLog(G);return}if(I.startsWith("bat_")){k[I]||(k[I]=!0,U.giveBattery(x.id,38));return}if(I==="core_pickup"&&!k.coreTaken)k.coreTaken=!0,U.emitFx("puzzle_ok",[0,1.3,-11.5]),U.broadcastRadio(x.name,"Rangka Inti ditemukan! Ayo kembali ke kawah GSP.");else if(I==="portal_mount"&&k.coreTaken&&!k.coreInstalled)k.coreInstalled=!0,U.emitFx("puzzle_ok",[0,1.5,22]),U.broadcastRadio("SISTEM","Inti terpasang. Daya kritis: aktifkan 3 Kapasitor Darurat!",!0);else if((I==="cap_1"||I==="cap_2"||I==="cap_3")&&k.coreInstalled&&!k[I]){k[I]=!0,U.emitFx("weld",[x.x,x.y+1,x.z]);const G=(k.cap_1?1:0)+(k.cap_2?1:0)+(k.cap_3?1:0);U.broadcastRadio(x.name,`Kapasitor menyala (${G}/3)!`)}else if(I==="sync_a"&&k.cap_1&&k.cap_2&&k.cap_3&&!k.radarSynced){const G=e>=2?9:18;k.syncTimerA=G,Number(k.syncTimerB||0)>0?(k.radarSynced=!0,U.emitFx("puzzle_ok",[0,2,0]),U.broadcastRadio("SISTEM","Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.",!0)):U.broadcastRadio(x.name,`Konsol Balairung dikunci! Cepat tekan Konsol Kawah dalam ${G} detik!`)}else if(I==="sync_b"&&k.cap_1&&k.cap_2&&k.cap_3&&!k.radarSynced){const G=e>=2?9:18;k.syncTimerB=G,Number(k.syncTimerA||0)>0?(k.radarSynced=!0,U.emitFx("puzzle_ok",[0,2,22]),U.broadcastRadio("SISTEM","Sinkronisasi Radar Berhasil! Gerbang Timur Lembah terbuka.",!0)):U.broadcastRadio(x.name,`Konsol Kawah dikunci! Cepat tekan Konsol Balairung dalam ${G} detik!`)}else I==="exit_stage_1"&&k.radarSynced&&U.advanceToStage(2)}}}function dx(i,t,e){t.defaultSurface="dirt",Gs(t,54,54);const n=ft({texture:"forestFloor",tile:4}),s=ft({texture:"bark",tile:5,color:11049608}),r=new wt,a=$e(77);for(const N of[-1,1]){r.box(150,1,260,n,N*84.2,-.5,0);for(let Q=-70;Q<70;Q+=2.6){const nt=a();r.add(gn(new mn(1.9+nt*.9,1),.1,Q),s,N*(10.7+nt*.5),-3.1-nt*.8,Q,{ry:nt*6,s:[.75,1.15,1]}),a()>.5&&r.add(gn(new mn(.5+a()*.8,1),.14,Q),s,N*(6.5+a()*2.5),-6,Q+a()*2)}}i.add(r.build());const o=new Ht(new an(22,160),ft({color:1455162,roughness:.08,metalness:.35,emissive:870986,emissiveIntensity:.5,weather:0}));o.rotation.x=-Math.PI/2,o.position.y=-6,i.add(o);for(const N of[-22,6,30])we(i,5227188,26,18,0,-3.6,N);t.addBox(0,-28,17.5,51,8,-4,{blocksSight:!1}),t.addBox(0,28,17.5,51,8,-4,{blocksSight:!1}),i.add(ex(9.4,3.8)),t.addFloor({minX:-9.8,maxX:9.8,minZ:-2.1,maxZ:2.1,yStart:0,yEnd:0,surface:"metal"});const c=new wt;for(const N of[-5.4,-2.7])c.cyl(.07,.08,2.5,Y.wood(),-10.6,1.25,N,{},8);i.add(c.build());const l=rn("JEMBATAN LEMBAH","Jangan berlari. Zona akustik.",3.2,.85,{bg:"#28402f"},.5);l.position.set(-10.68,2,-4.05),l.rotation.y=-Math.PI/2,i.add(l);const u=[[-38,-22],[-26,-30],[-18,-15],[-34,14],[-20,26],[-42,32],[16,24],[26,36],[42,22],[18,-32],[44,-28]];i.add(Mi(u.map(([N,Q])=>({x:N,z:Q,scale:1.45})),{tint:10469530,foliage:1.1,seed:6}));for(const[N,Q]of u)t.addBox(N,Q,1.3,1.3,5);i.add(Mi(Cc(54,54,80,9,2,22).filter(N=>Math.abs(N.x)>14),{tint:8363914,foliage:.9,seed:8,shadows:!1}));const h=(N,Q)=>Math.hypot(N-30,Q+6)<10;i.add(sa(3e3,53,53,(N,Q)=>Math.abs(N)>11.5&&!h(N,Q)&&!(Math.abs(Q)<1.8&&N<0),10273930,.7));const f=ae(6740420,1.7),d=ft({color:12108976,weather:0}),p=new wt;for(const[N,Q]of u)for(let nt=0;nt<7;nt++){const st=a()*Math.PI*2,Rt=.8+a()*1.1,Et=.1+a()*.26,D=N+Math.cos(st)*Rt,$=Q+Math.sin(st)*Rt;p.cyl(.018,.028,Et,d,D,Et/2,$,{},6),p.add(new nn(.05+Et*.3,12,6,0,Math.PI*2,0,Math.PI/2),f,D,Et-.01,$,{s:[1,.7,1]})}i.add(p.build());const v=nx();v.position.set(30,0,-6),i.add(v),we(i,11071672,34,17,30,4.6,-6);const g=new _e,m=document.createElement("canvas");m.width=m.height=128;const _=m.getContext("2d"),y=_.createRadialGradient(64,64,4,64,64,62);y.addColorStop(0,"rgba(255,255,255,0.55)"),y.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=y,_.fillRect(0,0,128,128);const b=new $u({map:new ps(m),color:9420618,transparent:!0,opacity:.34,depthWrite:!1});for(let N=0;N<30;N++){const Q=a()*Math.PI*2,nt=Math.sqrt(a())*7.6,st=new Ev(b);st.position.set(Math.cos(Q)*nt,.6+a()*2.2,Math.sin(Q)*nt),st.scale.setScalar(3.2+a()*2.6),st.userData.phase=a()*6.28,st.userData.y=st.position.y,g.add(st)}g.position.set(30,0,-6),i.add(g);const A=rn("FORMULA CRYO-COOLANT","1 Sian   →   2 Sulfur   →   3 Ungu",4.4,1.5,{bg:"#23342e",fg:"#eef2e4",accent:"#f0c879"},.55);A.position.set(24,1.95,14),A.rotation.y=Math.PI;const C=new wt;for(const N of[22.1,25.9])C.box(.09,2.9,.09,Y.wood(),N,1.42,14.1),C.limb([N,1.9,14.12],[N,0,15],.035,.035,Y.wood(),6);i.add(A,C.build());const E=A.clone();E.rotation.y=0,E.position.z=14.12,i.add(E);const P=[],I=us(16757575);I.group.position.set(28,0,-20),i.add(I.group),P.push({id:"vent_fan",x:28,y:1,z:-20,radius:2.7,kind:"hold",holdSeconds:3,fastRole:"engineer",isObjectiveTarget:!0,mesh:I.group,getPrompt:N=>N.ventOn?null:"[Tahan E] Nyalakan Kipas Ekstraktor Spora rumah kaca (berisik!)"});const x=yi(2278750);x.group.position.set(30,0,-6),i.add(x.group),P.push({id:"bio_synth",x:30,y:1.1,z:-6,radius:2.7,kind:"modal",modalType:"reagent",isObjectiveTarget:!0,mesh:x.group,getPrompt:N=>N.coolantReady?null:"[E] Meja Sintesis Isotop Cryo Bio-Coolant"});const S=new wt,k=Y.darkConcrete();for(const N of[-1,1])S.box(5,4.6,1.2,k,48.4,2.3,N*2.7);S.box(5.4,1.2,6.9,k,48.4,5,0),S.box(.4,.3,7.1,Y.batik(),45.75,5.5,0);for(const N of[-1,1])S.box(6,2.2,5,k,48.8,1.1,N*5.7,{rx:N*.12});i.add(S.build());const R=new wt;R.box(.5,4.2,4.2,Y.metal(),0,.2,0),R.box(.6,.5,4.2,Y.hazard(),0,-1.2,0),R.add(new ge(.42,.05,8,28),Y.iron(),-.36,0,0,{ry:Math.PI/2});for(let N=0;N<3;N++)R.box(.06,.82,.06,Y.iron(),-.36,0,0,{rx:N*Math.PI/3});const U=R.build();U.position.set(47,1.8,0),i.add(U);const G=rn("TEROWONGAN SEKIP","Menuju basement Teknik & FMIPA",4.6,.9);G.position.set(45.62,4.85,0),G.rotation.y=-Math.PI/2,i.add(G),we(i,16756839,16,12,44.4,4.2,0),P.push({id:"exit_stage_2",x:45,y:1.5,z:0,radius:3.2,kind:"instant",isObjectiveTarget:!0,mesh:U,getPrompt:N=>N.coolantReady?"[E] Turun ke Labirin Basement Teknik/MIPA (Stage 3) >>":"[Terkunci — Ambil Cryo Bio-Coolant Dulu]"});const B=Hs(i,P,[{id:3,x:-14,y:0,z:4.5},{id:4,x:24,y:0,z:12.5}],[{key:"bat_s2_1",x:-24,y:0,z:-12},{key:"bat_s2_2",x:36,y:0,z:16}],[-42,0,4],e),j=[Re("siren_1","siren",[[18,-14],[16,12],[34,16],[38,-16]])];return e>=4&&j.push(Re("siren_2","siren",[[-24,-22],[-18,18],[-34,16]])),{stageIndex:2,ambientBright:()=>!1,spawnPoints:[[-45,0,-2],[-45,0,2],[-47,0,0],[-43,0,-3],[-43,0,3]],interactables:P,initialMonsters:j,updateVisuals(N,Q,nt){for(const Rt of g.children)Rt.position.y=Rt.userData.y+Math.sin(N*.5+Rt.userData.phase)*.35;const st=!!nt.ventOn||Number(nt.sporeNeutralTimer||0)>0;g.visible=!st,I.bulbMat.color.setHex(nt.ventOn?10215562:16757575);for(const Rt of B)Rt.visible=!nt[Rt.userData.hideFlag]},updateHostLogic(N,Q,nt,st,Rt,Et){if(Number(nt.sporeNeutralTimer||0)>0&&(nt.sporeNeutralTimer=Math.max(0,Number(nt.sporeNeutralTimer)-N)),!nt.ventOn&&Number(nt.sporeNeutralTimer||0)<=0&&(nt.sporeTick=Number(nt.sporeTick||0)+N,Number(nt.sporeTick)>=1)){nt.sporeTick=0;for(const tt of st)!tt.downed&&tt.role!=="biochemist"&&Math.hypot(tt.x-30,tt.z- -6)<8.3&&Et.damagePlayer(tt.id,6,0,5)}let D="Seberangi Jembatan Lembah dengan mengendap (Ctrl/C) menuju Rumah Kaca Biologi",$="Siren Lembah buta terhadap senter, tetapi langsung mengejar suara lari & mesin!",K="";return!nt.ventOn&&!nt.coolantReady?(D="Nyalakan Kipas Ekstraktor di luar Rumah Kaca, lalu racik Cryo Bio-Coolant",$="Petunjuk urutan warna reagen tertulis di papan tulis Kubah Selatan."):nt.coolantReady?(D="Cryo Bio-Coolant didapat! Masuk ke Pintu Terowongan Timur menuju MIPA >>",K="Komponen 1 dari 3 aman: Bio-Coolant"):D="Kipas menyala! Racik Cryo Bio-Coolant di konsol tengah Rumah Kaca",{objective:D,subObjective:$,alertBanner:K,stormTimer:0,portalCharge:0}},onInteract(N,Q,nt,st,Rt,Et){if(N.startsWith("log_")){st[`${N}_read`]=!0,Et.collectLog(Number(N.replace("log_","")));return}if(N.startsWith("bat_")&&!st[N]){st[N]=!0,Et.giveBattery(Q.id,38);return}if(N==="vent_fan"&&!st.ventOn){st.ventOn=!0,Et.emitFx("weld",[28,1.2,-20]),Et.broadcastRadio("SISTEM","Kipas Ekstraktor aktif! Spora Rumah Kaca bersih—AWAS suara kipas memancing Siren!",!0);for(const D of Rt)D.type==="siren"&&(D.investigateTarget=[28,-20],D.investigateTimer=8)}else N==="bio_synth"&&!st.coolantReady?nt==="CYAN-SULFUR-VIOLET"?(st.coolantReady=!0,Et.emitFx("puzzle_ok",[30,1.4,-6]),Et.broadcastRadio(Q.name,"Sintesis Cryo Bio-Coolant berhasil! Ayo turun ke terowongan MIPA!")):(Et.damagePlayer(Q.id,10,5,10),Et.broadcastRadio("SISTEM","Reaksi isotop gagal! Cek urutan warna di papan tulis Kubah Selatan.",!0)):N==="exit_stage_2"&&st.coolantReady&&Et.advanceToStage(3)}}}function fx(i,t,e,n){const s=n.hemi,r=s.intensity;t.defaultSurface="concrete",Gs(t,42,42);const a=new wt,o=ft({texture:"plaster",tile:5,color:14081231}),c=ft({texture:"labTile",tile:1.6,color:10467496}),l=Y.darkConcrete(),u=Y.iron(),h=Y.metal();a.box(84,.2,84,ft({texture:"labTile",tile:3.2,color:14210760}),0,-.1,0),a.box(84,.2,84,l,0,4.2,0);for(const D of[-1,1])a.box(84,4.2,1.5,o,0,2.05,D*42),a.box(1.5,4.2,84,o,D*42,2.05,0),a.box(82,1.2,.1,c,0,.6,D*41.2),a.box(.1,1.2,82,c,D*41.2,.6,0);for(let D=-36;D<=36;D+=8)a.box(83,.42,.4,l,0,3.95,D),a.box(.3,.3,83,l,D,4,0);for(const[D,$]of[[-11.4,.2],[-11.95,.1],[11.5,.24],[12.1,.09]]){a.cyl($,$,82,h,D,3.42,0,{rx:Math.PI/2},14);for(let K=-38;K<=38;K+=6)a.cyl($+.05,$+.05,.14,u,D,3.42,K,{rx:Math.PI/2},14)}a.box(1.1,.55,40,h,-4.8,3.5,21),a.box(40,.55,1.1,h,22,3.5,-11);const f=[[-9,0,1.4,16],[9,0,1.4,16],[0,-8,18,1.4],[-25,-8,18,1.4],[-18,14,1.4,22],[25,8,18,1.4],[18,-14,1.4,22]];for(const[D,$,K,tt]of f)a.box(K,4.1,tt,o,D,2.05,$),a.box(K+.08,1.2,tt+.08,c,D,.6,$),a.box(K+.16,.08,tt+.16,Y.darkWood(),D,1.24,$),t.addBox(D,$,K,tt,4.1);const d=(D,$)=>{const K=new wt;K.box(D,3.9,.5,Y.metal());for(const yt of[-1,1]){K.box(D,.5,.6,Y.hazard(),0,yt*1.65,0);for(let lt=-2;lt<=2;lt++)K.rbox(.22,2.7,.18,.04,Y.darkMetal(),lt*D/5.4,0,yt*.3)}const tt=K.build();for(const yt of[0,Math.PI]){const lt=rn(`SEKAT ${$}`,"",1.7,.6,{bg:"#d99a3a",fg:"#241a10",accent:"#241a10"},.35);lt.position.set(0,.7,yt===0?.42:-.42),lt.rotation.y=yt,tt.add(lt)}return tt},p=d(7.2,"A");p.position.set(-12.6,1.95,-8),t.addBox(-12.6,-8,7.2,.9,4,0,{id:"doorA",enabled:!0});const v=d(7.2,"B");v.position.set(12.6,1.95,8),t.addBox(12.6,8,7.2,.9,4,0,{id:"doorB",enabled:!0});const g=d(8.5,"C");g.position.set(0,1.95,-26),t.addBox(0,-26,8.5,.9,4,0,{id:"doorC",enabled:!0}),i.add(p,v,g);const m=[],_=$e(31),y=Y.wood();for(let D=0;D<4;D++){const $=new wt;$.rbox(2.2,.08,1.1,.03,y);for(const tt of[-1,1])for(const yt of[-1,1])$.box(.05,.75,.05,u,tt*1,-.41,yt*.48);$.rbox(.5,.36,.06,.02,Y.darkMetal(),.3,.26,-.2,{rx:-.1});const K=$.build();K.position.set(25+D%2*5,1.4+D*.35,-18-D*3),K.rotation.set(.45,D*.5,.32),K.userData.y=K.position.y,m.push(K),i.add(K)}const b=ft({texture:"metal",tile:1.8,color:8362648,metalness:.4}),A=(D,$,K,tt)=>{for(let yt=0;yt<K;yt++){const lt=(yt-(K-1)/2)*.62,Ot=D+Math.cos(tt)*lt,Wt=$-Math.sin(tt)*lt;a.rbox(.58,2.1,.5,.03,b,Ot,1.05,Wt,{ry:tt});for(let Ft=0;Ft<4;Ft++)a.box(.34,.025,.52,u,Ot,1.62+Ft*.08,Wt,{ry:tt})}};A(-40.8,26,9,Math.PI/2),A(-24,40.8,11,0),A(24,40.8,11,0),A(40.8,24,9,Math.PI/2);const C=ae(16752714,2);for(let D=0;D<6;D++){a.rbox(1,2.5,2,.05,Y.darkMetal(),-40.5,1.25,-14-D*2.4);for(let $=0;$<5;$++)a.box(.02,.05,.9,$%2?C:u,-39.98,.6+$*.36,-14-D*2.4);a.cyl(.52,.52,1.9,Y.metal(),40.2,1.05,-13-D*2.6,{},20),a.sphere(.52,Y.metal(),40.2,2,-13-D*2.6,{s:[1,.5,1]}),a.tube([[40.2,2.2,-13-D*2.6],[40.2,3,-13-D*2.6],[41,3.3,-13-D*2.6]],.05,u,10)}for(let D=0;D<60;D++){const $=(_()-.5)*80,K=(_()-.5)*80;a.add(gn(new mn(.05+_()*.13,0),.2,D),l,$,.03,K,{ry:_()*6}),D%3===0&&a.box(.3,.004,.21,ft({color:14273972,weather:.4}),$+1,.008,K,{ry:_()*6})}const E=ae(3356730,2.2),P=ae(16753479,3),I=[];for(const[D,$]of[[0,2],[0,22],[-26,4],[26,2],[-26,-22],[26,-22],[0,-18],[0,-34]])a.box(2.6,.08,.5,u,D,3.7,$),a.box(2.4,.05,.08,E,D,3.64,$-.12),a.box(2.4,.05,.08,E,D,3.64,$+.12);for(const[D,$]of[[0,4],[-26,-2],[26,-6]])I.push(we(i,14217471,0,34,D,3.4,$));for(const[D,$,K,tt]of[[-8.2,5,-7.2,5],[8.2,-3,7.2,-3],[0,41.1,0,39.5],[-41.1,-20,-39,-20],[-41.1,14,-39,14],[41.1,-20,39,-20],[41.1,14,39,14],[0,-8.85,0,-10]])a.sphere(.13,P,D,2.9,$),a.add(new ge(.19,.03,6,20),u,D,2.9,$,{ry:Math.abs(D)>5?Math.PI/2:0}),we(i,16751176,15,17,K,2.8,tt);i.add(a.build());const x=rn("RUANG KONTROL CCTV","Kendali pintu sekat A, B, C",4.8,1.05);x.position.set(0,2.75,-7.2),i.add(x);const S=[],k=yi(10215562);k.group.position.set(0,0,-5.5),i.add(k.group),S.push({id:"cctv_terminal",x:0,y:1.1,z:-5.5,radius:2.8,kind:"modal",modalType:"cctv",isObjectiveTarget:!0,mesh:k.group,getPrompt:()=>"[E] Buka Monitor Radar CCTV & Saklar Sekat Pintu A/B/C"});const R=new wt;R.rbox(.46,.3,.025,.02,ft({color:15854296,roughness:.4,weather:0})),R.box(.46,.07,.03,ft({color:3108751,weather:0}),0,.1,0);const U=R.build();U.add(new Ht(new on(.09,.07,.035),ae(16761446,2.6))),U.position.set(-30,1.1,-24),i.add(U),S.push({id:"dean_keycard",x:-30,y:1.1,z:-24,radius:2.6,kind:"instant",isObjectiveTarget:!0,mesh:U,getPrompt:D=>D.hasKeycard?null:"[E] Ambil Kartu Akses Kepala Lab Kuantum (Sayap Teknik)"});const G=us(10215562);G.group.position.set(-28,0,18),i.add(G.group),S.push({id:"wall_charger",x:-28,y:1.1,z:18,radius:2.6,kind:"hold",holdSeconds:3.2,mesh:G.group,getPrompt:()=>"[Tahan E] Isi Daya Baterai Kostum (+50% — Berdengung)"});const B=new wt,j=ft({color:13138762,roughness:.28,metalness:.9,weather:0});B.add(new ge(.55,.1,10,40),Y.metal());for(let D=0;D<24;D++){const $=D/24*Math.PI*2;B.add(new ge(.13,.022,6,14),j,Math.cos($)*.55,Math.sin($)*.55,0,{rx:Math.PI/2,ry:$,rz:0})}const N=B.build();N.add(new Ht(new ge(.38,.018,8,40),ae(13214463,3))),N.position.set(30,1.4,-24),i.add(N),S.push({id:"superconductor_coil",x:30,y:1.3,z:-24,radius:2.8,kind:"hold",holdSeconds:2.8,fastRole:"archivist",isObjectiveTarget:!0,mesh:N,getPrompt:D=>D.coilTaken?null:D.hasKeycard?"[Tahan E] Cabut Kumparan Superkonduktor (2/3)":"[Terkunci] Butuh Kartu Akses dari Sayap Teknik Barat"});const Q=new wt;Q.box(3.6,3.5,.3,Y.metal()),Q.box(4.4,.35,.8,Y.hazard(),0,1.85,0);for(const D of[-1,1])Q.box(.35,3.8,.8,Y.hazard(),D*2,0,0),Q.rbox(1,.09,.09,.03,Y.iron(),D*.8,-.1,.24),Q.box(1.1,.8,.06,Y.glass(),D*.85,.85,.16);Q.box(.05,3.5,.34,Y.iron());const nt=Q.build(),st=rn("KELUAR","Bunderan UGM",1.9,.6,{bg:"#1f6a4a",fg:"#f4f6ea",accent:"#bfe6a8"},1.1);st.position.set(0,1.62,.46),nt.add(st),nt.position.set(0,1.9,-40.5),i.add(nt),S.push({id:"exit_stage_3",x:0,y:1.5,z:-39,radius:3.2,kind:"instant",isObjectiveTarget:!0,mesh:nt,getPrompt:D=>D.coilTaken?"[E] Naik Tangga Darurat ke Bunderan UGM (Stage 4) >>":"[Terkunci — Ambil Kumparan Superkonduktor Dulu]"});const Rt=Hs(i,S,[{id:5,x:-6,y:0,z:18},{id:6,x:4.5,y:0,z:-4.5},{id:7,x:26,y:0,z:-26}],[{key:"bat_s3_1",x:6,y:0,z:22},{key:"bat_s3_2",x:28,y:0,z:18}],[0,0,26],e),Et=[Re("stalker_1","stalker",[[-24,-18]])];return e>=3&&Et.push(Re("stalker_2","stalker",[[26,-10]])),e>=5&&Et.push(Re("stalker_3","stalker",[[0,-18]])),Et.push(Re("echo_mipa","echo",[[-14,4],[-14,24]])),{stageIndex:3,ambientBright:D=>D%14>12.2,spawnPoints:[[-2,0,32],[2,0,32],[-4,0,34],[4,0,34],[0,0,30]],interactables:S,initialMonsters:Et,updateVisuals(D,$,K){const yt=D%14>12.2?D%14<12.6?Math.sin(D*70)>0?1:.15:1:0;s.intensity=r+yt*.9,E.color.setHex(yt>.5?14479359:3356730);for(const O of I)O.intensity=yt*60;m.forEach((O,Ne)=>O.position.y=O.userData.y+Math.sin(D*.6+Ne*1.7)*.12);const lt=!!K.doorA_open,Ot=!!K.doorB_open,Wt=!!K.doorC_open,Ft=Math.min(1,$*3.5);p.position.y+=((lt?5.75:1.95)-p.position.y)*Ft,v.position.y+=((Ot?5.75:1.95)-v.position.y)*Ft,g.position.y+=((Wt?5.75:1.95)-g.position.y)*Ft,t.setColliderEnabled("doorA",!lt),t.setColliderEnabled("doorB",!Ot),t.setColliderEnabled("doorC",!Wt),U.visible=!K.hasKeycard,U.rotation.y=D*2.5,N.visible=!K.coilTaken,N.rotation.y=D*3;for(const O of Rt)O.visible=!K[O.userData.hideFlag]},updateHostLogic(D,$,K){t.setColliderEnabled("doorA",!K.doorA_open),t.setColliderEnabled("doorB",!K.doorB_open),t.setColliderEnabled("doorC",!K.doorC_open);let tt="Gunakan Terminal Ruang CCTV (tengah) untuk membuka Sekat A menuju Sayap Teknik",yt="PENTING: Sorot & tatap Chrono-Stalker agar membeku menjadi batu!",lt="";return K.doorA_open&&!K.hasKeycard?tt="Ambil Kartu Akses Kepala Lab di ujung Sayap Teknik Barat":K.hasKeycard&&!K.coilTaken?tt="Buka Sekat B dari Ruang CCTV, lalu ambil Kumparan Superkonduktor di Lab Fisika Timur!":K.coilTaken&&(tt="Buka Sekat C (Utara) dan mundur bersama menyorot Stalker menuju Tangga Keluar >>",lt="Semua sekat terbuka. Jangan lepas pandangan dari Stalker!"),{objective:tt,subObjective:yt,alertBanner:lt,stormTimer:0,portalCharge:0}},onInteract(D,$,K,tt,yt,lt){if(D.startsWith("log_")){tt[`${D}_read`]=!0,lt.collectLog(Number(D.replace("log_","")));return}if(D.startsWith("bat_")&&!tt[D]){tt[D]=!0,lt.giveBattery($.id,38);return}if(D==="wall_charger"){lt.giveBattery($.id,50),lt.emitFx("weld",[-28,1.2,18]);return}if(D==="cctv_terminal"&&typeof K=="string"){if(K==="TOGGLE_A"||K==="TOGGLE_B"||K==="TOGGLE_C"){const Ot=K==="TOGGLE_A"?"doorA_open":K==="TOGGLE_B"?"doorB_open":"doorC_open";tt[Ot]=!tt[Ot];const Wt=K.replace("TOGGLE_","SEKAT ");lt.broadcastRadio($.name,`${Wt} ${tt[Ot]?"DIBUKA":"DIKUNCI"} dari Ruang CCTV!`)}}else D==="dean_keycard"&&!tt.hasKeycard?(tt.hasKeycard=!0,lt.emitFx("puzzle_ok",[-30,1.2,-24]),lt.broadcastRadio($.name,"Kartu Akses Kepala Lab didapat! Buka Sekat B ke Lab Kuantum Timur!")):D==="superconductor_coil"&&tt.hasKeycard&&!tt.coilTaken?(tt.coilTaken=!0,tt.doorA_open=!0,tt.doorB_open=!0,tt.doorC_open=!0,lt.emitFx("puzzle_ok",[30,1.4,-24]),lt.broadcastRadio("SISTEM","Kumparan Superkonduktor dicabut! Pintu Darurat Sekat C Utara terbuka!",!0)):D==="exit_stage_3"&&tt.coilTaken&&lt.advanceToStage(4)}}}function px(i,t,e){t.defaultSurface="concrete",Gs(t,26,86);const n=new wt,s=ft({texture:"asphalt",tile:5}),r=ft({texture:"paving",tile:2.6}),a=Y.stone(),o=ft({texture:"plaster",tile:2,color:15787728}),c=Y.darkConcrete(),l=$e(404);for(const[R,U]of[[14,110],[-150,2]]){const G=U-R,B=(R+U)/2;n.box(30,3,G,s,0,-1.5,B);for(const j of[-1,1])n.box(60,3,G,r,j*45,-1.4,B),n.box(.3,.16,G,a,j*15,.06,B);for(let j=R+3;j<U-3;j+=5.5)if(!(l()>.88)){n.box(.2,.012,2.8,o,0,.005,j);for(const N of[-1,1])n.box(.14,.012,2.8,o,N*7.2,.005,j)}}for(let R=-12;R<=12;R+=1.4)n.box(.7,.012,3.2,o,R,.006,-47);for(let R=0;R<70;R++){const U=R%2===0,G=(l()-.5)*56,B=U?2.2+l()*.5:13.8-l()*.5;Math.abs(G)<3.6||(n.add(gn(new mn(.5+l()*.9,1),.14,R),c,G,-.75-l()*1.6,B),R%4===0&&n.limb([G,-.4,B],[G+l()-.5,-.1+l()*.4,B+(U?1.2:-1.2)],.02,.02,Y.iron(),5))}i.add(n.build());const u=new Ht(new an(120,12.6),ft({color:1709104,roughness:.06,metalness:.4,emissive:5909114,emissiveIntensity:.8,weather:0}));u.rotation.x=-Math.PI/2,u.position.set(0,-2.9,8),i.add(u);for(const R of[-14,0,14])we(i,11826943,26,15,R,-1.2,8);i.add(yr(-26.2,15,86,1,5),yr(-26.2,-100,1,1,9)),i.add(yr(26.2,15,86,-1,14),yr(26.2,-100,1,-1,23)),i.add(tx(-18.5,[80,60,40,18,-6,-26,-46]));const h=new wt,f=[];for(let R=72;R>-84;R-=13)R>0&&R<16||f.push([-15.8,R,l()>.35],[15.8,R-6,l()>.35]);for(const[R,U,G]of f)es(h,R,U,G,l()>.85?.08:0);i.add(h.build()),f.filter(R=>R[2]).filter((R,U)=>U%2===0).slice(0,7).forEach(([R,U])=>we(i,16756839,22,16,R-Math.sign(R)*.6,3.9,U)),i.add(Mi([[-20.5,66],[20.5,48],[-20.5,28],[20.5,-8],[-20.5,-18],[20.5,-38],[-20.5,-70],[20.5,-72]].map(([R,U])=>({x:R,z:U,scale:.9})),{tint:12098224,foliage:.75,seed:12})),t.addBox(-15,8,22,12,8,-3,{blocksSight:!1}),t.addBox(15,8,22,12,8,-3,{blocksSight:!1}),t.addBox(0,8,8,12,8,-3,{id:"chasm_blocker",enabled:!0,blocksSight:!1});const d=new _e,p=new wt;p.box(7.2,.3,12.6,Y.concrete());for(const R of[-1,1])p.box(.4,.9,12.6,Y.stone(),R*3.5,.6,0),p.box(.6,.12,12.6,Y.stone(),R*3.5,1.1,0);d.add(p.build());const v=ae(9428208,2.4);for(const R of[-1,1]){const U=new Ht(new on(.06,.06,12.6),v);U.position.set(R*3.24,.22,0),d.add(U)}d.position.set(0,-.14,8),i.add(d);const g=new wt;for(let R=0;R<15;R++){if(R===10)continue;const U=(R+.5)/15*Math.PI;g.rbox(1.34,1.5,1.6,.06,Y.stone(),Math.cos(U)*6.5,.2+Math.sin(U)*6.5,72,{rz:U+(R===9?.09:0)})}for(const R of[-1,1])g.box(2.4,.7,2.4,Y.stone(),R*6.5,.35,72);g.rbox(1.3,1.4,1.5,.06,Y.stone(),-3.9,.55,69.6,{rz:.4,ry:.7});for(const R of[-2.4,2.4])g.limb([R,4.5,72.1],[R,6,72.1],.02,.02,Y.iron(),6);i.add(g.build());const m=rn("BUNDERAN UGM","Menuju poros Tugu Yogyakarta",5.6,1.15);m.position.set(0,4,72.1),i.add(m);const _=[[-7,52],[7,30],[-8,-14],[8,-34]],y=ae(10215562,1.7,{transparent:!0,opacity:.85,side:Ce});for(const[R,U]of _){const G=Q_(R*3+U);G.position.set(R,0,U),i.add(G),t.addBox(R,U,3.6,8.2,3),t.addCover(R,U,8.8,12.2);const B=new Ht(new gc(4.95,5.12,96),y);B.scale.set(.84,1.16,1),B.rotation.x=-Math.PI/2,B.position.set(R,.05,U),i.add(B)}const b=Qh();b.group.position.set(0,0,-60),i.add(b.group),t.addBox(0,-60,4.2,4.2,9),t.addCover(0,-55,7,5),we(i,16756816,60,26,0,10.6,-57.5);for(const[R,U]of[[-4.5,-55.5],[4.5,-55.5]])we(i,16763274,26,14,R,.8,U);const A=[],C=us(8378598);C.group.position.set(-6.5,0,16.5);const E=us(8378598);E.group.position.set(6.5,0,16.5),i.add(C.group,E.group),A.push({id:"valve_w",x:-6.5,y:1,z:16.5,radius:2.7,kind:"hold",holdSeconds:2,fastRole:"engineer",isObjectiveTarget:!0,mesh:C.group,getPrompt:R=>R.valveW?null:"[Tahan E] Putar Katup Jangkar Waktu Barat (1/2)"},{id:"valve_e",x:6.5,y:1,z:16.5,radius:2.7,kind:"hold",holdSeconds:2,fastRole:"engineer",isObjectiveTarget:!0,mesh:E.group,getPrompt:R=>R.valveE?null:"[Tahan E] Putar Katup Jangkar Waktu Timur (2/2)"});const P=[["tugu_n","Poros Utara (Merapi)",0,-66.5],["tugu_s","Poros Selatan (Keraton)",0,-53.5],["tugu_e","Poros Timur",6.5,-60],["tugu_w","Poros Barat",-6.5,-60]],I=[];for(const[R,U,G,B]of P){const j=nd();j.group.scale.setScalar(.65),j.group.position.set(G,0,B),i.add(j.group),I.push({key:R,mat:j.coreMat}),A.push({id:R,x:G,y:1.2,z:B,radius:2.6,kind:"hold",holdSeconds:1.8,fastRole:"archivist",isObjectiveTarget:!0,mesh:j.group,getPrompt:N=>N[R]?null:`[Tahan E] Selaraskan Segel ${U}`})}const x=yi(16096779);x.group.position.set(0,0,-73),i.add(x.group),A.push({id:"take_crystal_and_rift",x:0,y:1.2,z:-73,radius:3.4,kind:"hold",holdSeconds:2.5,isObjectiveTarget:!0,mesh:x.group,getPrompt:R=>R.tugu_n&&R.tugu_s&&R.tugu_e&&R.tugu_w?"[Tahan E] Cabut Volcanic Crystal & Lompat ke Retakan GSP (Finale) >>":"[Terkunci — Selaraskan Ke-4 Segel Mata Angin Tugu Dulu]"});const S=Hs(i,A,[{id:8,x:-3.5,y:0,z:68},{id:9,x:4,y:0,z:22},{id:10,x:3.8,y:0,z:-56}],[{key:"bat_s4_1",x:-6,y:0,z:46},{key:"bat_s4_2",x:7,y:0,z:-28}],[4.5,0,75],e),k=[Re("echo_tugu_1","echo",[[-4,40],[5,40]]),Re("hound_1","hound",[[-10,-24]])];return e>=3&&k.push(Re("hound_2","hound",[[10,-40]])),{stageIndex:4,ambientBright:()=>!1,spawnPoints:[[-2,0,78],[2,0,78],[-4,0,80],[4,0,80],[0,0,76]],interactables:A,initialMonsters:k,updateVisuals(R,U,G){const B=!!(G.valveW&&G.valveE);d.visible=B,t.setColliderEnabled("chasm_blocker",!B),b.floatingSpire.position.y=12.7+Math.sin(R*2.2)*.45,b.floatingSpire.rotation.y=R*.8,b.crystal.rotation.y=-R*2.5,b.crystal.rotation.x=R*1.4;for(const j of I)j.mat.color.setHex(G[j.key]?10215562:16096779);for(const j of S)j.visible=!G[j.userData.hideFlag]},updateHostLogic(R,U,G,B,j,N){const Q=!!(G.valveW&&G.valveE);t.setColliderEnabled("chasm_blocker",!Q);const nt=Number(G.stormClock??24);let st=nt-R;if(nt>5&&st<=5&&N.emitFx("storm_horn",[0,10,-60]),st<=0){st=26,N.emitFx("storm_hit",[0,4,0]);for(const K of B)!K.downed&&!t.isInCover(K.x,K.z)&&N.damagePlayer(K.id,26,8,22);j.filter(K=>K.type==="hound").length<Math.min(3,e)&&j.push(Re(`hound_${Date.now()}`,"hound",[[(Math.random()-.5)*20,-45]]))}G.stormClock=st;let Rt="";st<=5.5&&(Rt=`Badai waktu datang dalam ${st.toFixed(1)} dtk. Masuk ke lingkaran hijau di dekat bus!`);let Et="Maju dari Bunderan UGM & putar 2 Katup Jangkar Waktu di bibir jembatan putus",D="Berlindung di lingkaran hijau dekat bangkai Bus TransJogja setiap kali sirene badai berbunyi!";if(Q){const $=(G.tugu_n?1:0)+(G.tugu_s?1:0)+(G.tugu_e?1:0)+(G.tugu_w?1:0);$<4?(Et=`Seberangi Jembatan Waktu 2041 & selaraskan 4 Segel Mata Angin Tugu Jogja (${$}/4)`,D="Sorotkan senter fokus bersama-sama untuk membakar Void Hound yang mengejar!"):Et="Segel Tugu terbuka! Ambil Volcanic Crystal di konsol utara Tugu & kembali ke GSP >>"}return{objective:Et,subObjective:D,alertBanner:Rt,stormTimer:st,portalCharge:0}},onInteract(R,U,G,B,j,N){if(R.startsWith("log_")){B[`${R}_read`]=!0,N.collectLog(Number(R.replace("log_","")));return}if(R.startsWith("bat_")&&!B[R]){B[R]=!0,N.giveBattery(U.id,38);return}if((R==="valve_w"||R==="valve_e")&&!B[R]){const Q=R==="valve_w"?"valveW":"valveE";B[Q]=!0,N.emitFx("puzzle_ok",[U.x,1,U.z]),B.valveW&&B.valveE?N.broadcastRadio("SISTEM","Jembatan tahun 2041 termaterialisasi! Cepat seberangi ke arah Tugu Jogja!",!0):N.broadcastRadio(U.name,"Satu katup waktu terbuka! Putar katup di sisi satunya!")}else if(R.startsWith("tugu_")&&!B[R]){B[R]=!0,N.emitFx("puzzle_ok",[U.x,1.5,U.z]);const Q=(B.tugu_n?1:0)+(B.tugu_s?1:0)+(B.tugu_e?1:0)+(B.tugu_w?1:0);N.broadcastRadio(U.name,`Segel Poros Tugu aktif (${Q}/4)!`)}else R==="take_crystal_and_rift"&&B.tugu_n&&B.tugu_s&&B.tugu_e&&B.tugu_w&&N.advanceToStage(5)}}}function mx(i,t,e){t.defaultSurface="concrete",Gs(t,48,52),gi(i,ft({texture:"ashGround",tile:5,color:13154480}),420,420);const n=ft({texture:"paving",tile:3.2,color:14208198});gi(i,n,42,34,0,.02,6),i.add(td(48,52),ed(48,52,8)),i.add(Mi(Cc(48,52,40,33),{foliage:0,seed:5,shadows:!1})),i.add(sa(900,47,51,(_,y)=>!(Math.abs(_)<22&&y>-22&&y<24),12098176));const s=Zh(8.6,91,(_,y)=>Math.abs(_)>3&&!(y>3&&Math.abs(_)<6),16734750);s.position.set(0,.03,4),i.add(s);const r=new wt;for(const[_,y,b]of[[-20,-10,1],[20,-10,0],[-20,22,0],[20,22,1]])es(r,_,y,b===1,b?0:.07);i.add(r.build()),we(i,16756839,18,15,-19.4,4,-10),we(i,16756839,18,15,19.4,4,22);const a=we(i,7327974,24,22,0,4,4),o=Ec();o.position.set(0,0,-32),i.add(o),t.addBox(0,-34,32,14,10);const c=Jh();c.group.position.set(0,0,4),i.add(c.group),t.addBox(0,4,3.6,3.6,4);const l=new ve({uniforms:{uOpacity:{value:0},uTime:Ke.uTime,uColor:{value:new At(9430260)}},vertexShader:`varying vec2 vUv; varying float vF;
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
      }`,transparent:!0,depthWrite:!1,side:Ce,blending:bi}),u=new Ht(new sn(3.2,1.7,90,32,1,!0),l);u.position.set(0,48,4),i.add(u);const h=[],f=yi(16436245);f.group.position.set(0,0,8.8),i.add(f.group),h.push({id:"install_all_3",x:0,y:1.1,z:8.8,radius:3,kind:"hold",holdSeconds:2.8,fastRole:"engineer",isObjectiveTarget:!0,mesh:f.group,getPrompt:_=>_.siegeStarted?null:"[Tahan E] Pasang Ke-3 Komponen & Mulai Pengisian Portal 2345!"},{id:"final_decision_console",x:0,y:1.1,z:8.8,radius:3.2,kind:"modal",modalType:"ending",isObjectiveTarget:!0,mesh:f.group,getPrompt:_=>Number(_.portalCharge||0)>=100?"[E] Tentukan keputusan akhir di terminal portal":null});const d=[["pylon_a","Pilon Alpha (Barat)",-17,4],["pylon_b","Pilon Beta (Timur)",17,4],["pylon_c","Pilon Gamma (Selatan)",0,24]],p=[];for(const[_,y,b,A]of d){const C=nd();C.group.position.set(b,0,A),i.add(C.group),t.addBox(b,A,1.3,1.3,3);const E=`${_}_fault`;p.push({faultKey:E,mat:C.coreMat}),h.push({id:_,x:b,y:1.4,z:A,radius:2.9,kind:"hold",holdSeconds:2.4,fastRole:"engineer",isObjectiveTarget:!0,mesh:C.group,getPrompt:P=>P[E]?`[Tahan E] Perbaiki Korsleting ${y}!`:null})}const v=us(10215562);v.group.position.set(0,0,-17),i.add(v.group),h.push({id:"siege_charger",x:0,y:1.1,z:-17,radius:2.8,kind:"hold",holdSeconds:2.5,mesh:v.group,getPrompt:()=>"[Tahan E] Stasiun Pengisi Daya Darurat GSP (+60% Baterai)"});const g=Hs(i,h,[],[{key:"bat_s5_1",x:-12,y:0,z:16},{key:"bat_s5_2",x:12,y:0,z:16}],[-4.5,0,11],e),m=[Re("stalker_fin","stalker",[[-28,-14]]),Re("siren_fin","siren",[[28,-12],[26,24],[-26,24]])];return{stageIndex:5,ambientBright:(_,y)=>Number(y.portalCharge||0)>=100,spawnPoints:[[-2,0,14],[2,0,14],[-4,0,15],[4,0,15],[0,0,16]],interactables:h,initialMonsters:m,updateVisuals(_,y,b,A){const C=b.siegeStarted?3:0;c.update(_,C,A),l.uniforms.uOpacity.value=b.siegeStarted?.3+A/100*.7:0,a.intensity=24+A*.8;for(const E of p)E.mat.color.setHex(b[E.faultKey]?16732216:b.siegeStarted?10215562:6583435);for(const E of g)E.visible=!b[E.userData.hideFlag]},updateHostLogic(_,y,b,A,C,E){let P=Number(b.portalCharge||0),I="";if(b.siegeStarted&&P<100){const k=(b.pylon_a_fault?1:0)+(b.pylon_b_fault?1:0)+(b.pylon_c_fault?1:0),R=3-k;if(P=Math.min(100,P+R*.52*_),b.portalCharge=P,b.faultClock=Number(b.faultClock??14)-_,Number(b.faultClock)<=0&&P<96){b.faultClock=17;const U=["pylon_a_fault","pylon_b_fault","pylon_c_fault"].filter(G=>!b[G]);if(U.length>0){const G=U[Math.floor(Math.random()*U.length)];b[G]=!0,E.broadcastRadio("SISTEM","PERINGATAN: Salah satu Pilon Penstabil mengalami korsleting takion!",!0)}C.filter(G=>G.type==="hound").length<2&&C.push(Re(`hound_fin_${Date.now()}`,"hound",[[0,38]]))}k>0&&(I=`${k} pilon korslet. Perbaiki yang menyala merah supaya pengisian tidak melambat!`)}else P>=100&&(I="Daya portal 100%. Buka konsol tengah dan tentukan nasib kalian!");const x=b.siegeStarted?P<100?`Pertahankan 3 Pilon Penstabil sampai Daya Portal 100% (${Math.floor(P)}%)`:"PORTAL SIAP (100%)! Buka Konsol Portal Tengah untuk Keputusan Akhir!":"Pasang ke-3 Komponen Inti ke Konsol Portal di tengah Lapangan GSP",S=b.siegeStarted?"Jaga satu orang menyorot Chrono-Stalker sementara rekan lain memperbaiki Pilon merah!":"Siapkan baterai penuh di Stasiun Charger utara sebelum memulai pengepungan!";return{objective:x,subObjective:S,alertBanner:I,stormTimer:0,portalCharge:P}},onInteract(_,y,b,A,C,E){if(_.startsWith("bat_")&&!A[_]){A[_]=!0,E.giveBattery(y.id,42);return}if(_==="siege_charger"){E.giveBattery(y.id,60),E.emitFx("weld",[0,1.2,-17]);return}_==="install_all_3"&&!A.siegeStarted?(A.siegeStarted=!0,A.portalCharge=2,A.faultClock=12,E.emitFx("puzzle_ok",[0,2,4]),E.broadcastRadio("SISTEM","Ke-3 komponen aktif! Gemuruh portal memancing seluruh anomali kampus—BERTAHAN!",!0)):(_==="pylon_a"||_==="pylon_b"||_==="pylon_c")&&A[`${_}_fault`]?(A[`${_}_fault`]=!1,E.emitFx("weld",[y.x,1.5,y.z]),E.broadcastRadio(y.name,`${_.toUpperCase()} berhasil diperbaiki!`)):_==="final_decision_console"&&Number(A.portalCharge||0)>=100&&(b==="ENDING_A"?E.triggerEnding("A"):b==="ENDING_B"?E.triggerEnding("B"):b==="23450"&&E.triggerEnding("C"))}}}class gx{keys=new Set;justPressed=new Set;yaw=0;pitch=0;uiBlocking=!1;canvas;constructor(t){this.canvas=t,window.addEventListener("keydown",e=>{if(this.uiBlocking){e.code==="Escape"&&this.justPressed.add("Escape");return}this.keys.has(e.code)||this.justPressed.add(e.code),this.keys.add(e.code),e.code==="Tab"&&e.preventDefault()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("mousemove",e=>{if(this.uiBlocking||document.pointerLockElement!==this.canvas)return;const n=.0022;this.yaw-=e.movementX*n,this.pitch=Math.max(-1.38,Math.min(1.38,this.pitch-e.movementY*n))}),window.addEventListener("mousedown",e=>{this.uiBlocking||(document.pointerLockElement!==this.canvas?this.requestPointerLock():e.button===1&&(e.preventDefault(),this.justPressed.add("KeyV")))})}requestPointerLock(){!this.uiBlocking&&document.pointerLockElement!==this.canvas&&this.canvas.requestPointerLock?.()}releasePointerLock(){document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.keys.clear()}isDown(t){return!this.uiBlocking&&this.keys.has(t)}consumePress(t){return this.justPressed.has(t)?(this.justPressed.delete(t),!0):!1}clearJustPressed(){this.justPressed.clear()}}class vx{colliders=[];floors=[];covers=[];defaultSurface="dirt";boundsHalfX=58;boundsHalfZ=78;clear(){this.colliders=[],this.floors=[],this.covers=[]}addBox(t,e,n,s,r=5,a=0,o={}){const c={id:o.id,minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2,minY:a,maxY:a+r,enabled:o.enabled??!0,blocksSight:o.blocksSight??!0};return this.colliders.push(c),c}addFloor(t){const e={...t,enabled:t.enabled??!0};return this.floors.push(e),e}addCover(t,e,n,s){this.covers.push({minX:t-n/2,maxX:t+n/2,minZ:e-s/2,maxZ:e+s/2})}setColliderEnabled(t,e){for(const n of this.colliders)n.id===t&&(n.enabled=e)}setFloorEnabled(t,e){for(const n of this.floors)n.id===t&&(n.enabled=e)}getGroundInfo(t,e){let n=0,s=this.defaultSurface;for(const r of this.floors)if(r.enabled&&t>=r.minX&&t<=r.maxX&&e>=r.minZ&&e<=r.maxZ){let a=r.yStart;if(r.rampAxis==="z"){const o=(e-r.minZ)/Math.max(.01,r.maxZ-r.minZ);a=r.yStart+(r.yEnd-r.yStart)*o}else if(r.rampAxis==="x"){const o=(t-r.minX)/Math.max(.01,r.maxX-r.minX);a=r.yStart+(r.yEnd-r.yStart)*o}a>=n-2.5&&(n=a,s=r.surface)}return{y:n,surface:s}}resolveMove(t,e,n,s,r,a=.38){let o=Math.max(-this.boundsHalfX,Math.min(this.boundsHalfX,n)),c=e;for(const l of this.colliders)l.enabled&&(r+1.5<=l.minY||r+.35>=l.maxY||c+a>l.minZ&&c-a<l.maxZ&&o+a>l.minX&&o-a<l.maxX&&(t<=l.minX?o=l.minX-a-.001:t>=l.maxX?o=l.maxX+a+.001:o=t));c=Math.max(-this.boundsHalfZ,Math.min(this.boundsHalfZ,s));for(const l of this.colliders)l.enabled&&(r+1.5<=l.minY||r+.35>=l.maxY||o+a>l.minX&&o-a<l.maxX&&c+a>l.minZ&&c-a<l.maxZ&&(e<=l.minZ?c=l.minZ-a-.001:e>=l.maxZ?c=l.maxZ+a+.001:c=e));return{x:o,z:c}}hasLineOfSight(t,e,n,s,r,a){const o=s-t,c=r-e,l=a-n;for(const u of this.colliders){if(!u.enabled||!u.blocksSight)continue;let h=0,f=1;const d=[[t,o,u.minX,u.maxX],[e,c,u.minY,u.maxY],[n,l,u.minZ,u.maxZ]];let p=!0;for(const[v,g,m,_]of d)if(Math.abs(g)<1e-6){if(v<m||v>_){p=!1;break}}else{let y=(m-v)/g,b=(_-v)/g;if(y>b){const A=y;y=b,b=A}if(h=Math.max(h,y),f=Math.min(f,b),h>f){p=!1;break}}if(p&&h<.98&&f>.02)return!1}return!0}isInCover(t,e){for(const n of this.covers)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return!0;return!1}}const uu="zp_ugm_2345_save_v1",br=["DR. ARIS","IR. MAYA","DR. SARI","RAKA","BIMA"];class Fe{static load(){try{const t=localStorage.getItem(uu);if(t){const e=JSON.parse(t);return{playerName:typeof e.playerName=="string"&&e.playerName.trim().length>0?e.playerName.trim().slice(0,14).toUpperCase():br[Math.floor(Math.random()*br.length)],highestStageUnlocked:Math.max(1,Math.min(5,Number(e.highestStageUnlocked)||1)),collectedLogs:Array.isArray(e.collectedLogs)?Array.from(new Set(e.collectedLogs.filter(n=>typeof n=="number"&&n>=1&&n<=10))):[],graphics:e.graphics==="high"||e.graphics==="light"?e.graphics:"auto"}}}catch{}return{playerName:br[Math.floor(Math.random()*br.length)],highestStageUnlocked:1,collectedLogs:[],graphics:"auto"}}static save(t){try{localStorage.setItem(uu,JSON.stringify(t))}catch{}}static setPlayerName(t){const e=this.load();return e.playerName=(t.trim()||"ILMUWAN").slice(0,14).toUpperCase(),this.save(e),e}static setGraphics(t){const e=this.load();return e.graphics=t,this.save(e),e}static unlockStage(t){const e=this.load();return t>e.highestStageUnlocked&&(e.highestStageUnlocked=Math.min(5,t),this.save(e)),e}static addCollectedLog(t){const e=this.load();return e.collectedLogs.includes(t)||(e.collectedLogs.push(t),e.collectedLogs.sort((n,s)=>n-s),this.save(e)),e}}const hu=21,du=new Fs(1,0),_x=ae(16762977,2.4,{depthTest:!1,transparent:!0,opacity:.85}),xx=ae(16732216,2.8,{depthTest:!1,transparent:!0,opacity:.85});class yx{view;input;audio;peer;physics;ui;save;scene=new Vr;atmosphere=null;fxGroup=new _e;localSpot;localSpotTarget;visorGlow;phase="menu_bg";lobbyPlayers=[];selectedStage=1;pendingStageAfterPrologue=1;activeStage=null;remoteAvatars=new Map;monsterAvatars=new Map;decoyMeshes=[];pingMarkers=[];hostTick=0;hostPlayers=new Map;hostMonsters=[];hostFlags={};hostDecoys=[];hostSnapshotAccum=0;wipeTriggered=!1;latestSnapshot={tick:0,stageIndex:1,players:[],monsters:[],flags:{},objectiveText:"",subObjectiveText:"",alertBanner:"",stormTimer:0,portalCharge:0,decoys:[]};localPos=new w(0,0,30);localFlashlight=!0;localStamina=100;localMaxStamina=100;gadgetCooldown=0;backupCooldown=0;stepAccum=0;holdProgress=0;holdTargetId=null;damageFlash=0;scanPulse=0;scannerHighlightTimer=0;scanBeaconGroup=new _e;transientSpheres=[];lastFrameTime=performance.now();constructor(t,e,n,s){this.save=Fe.load(),this.view=new Y_(t),this.view.setQuality(this.save.graphics),this.input=new gx(t),this.audio=new qv,this.peer=new Zl,this.physics=new vx,this.localSpot=new Qu(16771528,hu,34,Math.PI/5.6,.7,.8),this.localSpot.castShadow=!0,this.localSpot.shadow.mapSize.set(1024,1024),this.localSpot.shadow.camera.near=.3,this.localSpot.shadow.bias=-6e-4,this.localSpot.shadow.normalBias=.03,this.localSpotTarget=new de,this.visorGlow=new _c(16767408,.5,3.2),this.ui=new ax(e,n,s,{onNameChange:r=>{this.save=Fe.setPlayerName(r)},onGraphicsChange:r=>{this.save=Fe.setGraphics(r),this.view.setQuality(r)},onHostCreate:()=>this.handleCreateHost(),onClientJoin:r=>this.handleJoinClient(r),onStartSolo:()=>this.handleStartSolo(),onSelectRole:(r,a)=>this.handleSelectRole(r,a),onHostChangeStage:r=>this.handleHostChangeStage(r),onHostLaunch:()=>this.handleHostLaunch(),onLeaveLobby:()=>this.returnToMainMenu(),onPrologueContinue:()=>this.enterPlayingStage(this.pendingStageAfterPrologue),onModalSubmit:(r,a)=>{this.audio.playPingBeep(!1),this.peer.sendToHost({type:"INTERACT_ACTION",targetId:r,actionKind:"modal_submit",value:a})},onSelectBackupTool:r=>this.applyLocalBackupTool(r),onCloseModal:()=>{this.input.uiBlocking=!1,this.phase==="playing"&&this.input.requestPointerLock()},onSendChat:r=>{this.peer.sendToHost({type:"RADIO_CHAT",senderName:this.save.playerName,text:r}),this.input.uiBlocking=!1,this.phase==="playing"&&this.input.requestPointerLock()},onRetryStage:()=>{this.isHostAuthority()&&this.hostStartStage(this.selectedStage,!1)},onReturnMainMenu:()=>this.returnToMainMenu()}),this.bindNetworkHandlers(),this.enterMenuScene(),this.input.uiBlocking=!0,this.ui.showMainMenu(this.save),window.addEventListener("click",()=>this.audio.init(),{once:!0}),requestAnimationFrame(r=>this.loop(r))}isHostAuthority(){return this.peer.mode==="host"||this.peer.mode==="solo"}enterMenuScene(){this.clearScene(),this.phase="menu_bg",this.activeStage=null,this.localSpot.intensity=0,this.visorGlow.intensity=0,this.atmosphere=ix(this.scene,this.view.renderer),this.view.setAtmosphere(this.atmosphere)}clearScene(){this.scene.remove(this.localSpot,this.localSpotTarget,this.visorGlow),this.scene.traverse(t=>{const e=t;(e.isMesh||t.isPoints)&&e.geometry.dispose(),t.isInstancedMesh&&t.dispose(),t.isLight&&t.dispose()}),this.scene=new Vr,this.fxGroup=new _e,this.scanBeaconGroup=new _e,this.scene.add(this.fxGroup,this.scanBeaconGroup),this.scene.add(this.localSpot,this.localSpotTarget,this.visorGlow),this.localSpot.target=this.localSpotTarget,this.remoteAvatars.clear(),this.monsterAvatars.clear(),this.decoyMeshes=[],this.transientSpheres=[]}async handleCreateHost(){this.audio.init();try{const t=await this.peer.startHost();this.selectedStage=1,this.lobbyPlayers=[{id:this.peer.localId,name:this.save.playerName,role:"physicist",ready:!0,isHost:!0}],this.syncLobbyUIAndBroadcast()}catch(t){this.ui.showMainMenu(this.save,t.message)}}async handleJoinClient(t){this.audio.init();try{await this.peer.joinRoom(t,this.save.playerName,"engineer")}catch(e){this.ui.showMainMenu(this.save,e.message)}}handleStartSolo(){this.audio.init(),this.peer.startSolo(),this.selectedStage=1,this.lobbyPlayers=[{id:this.peer.localId,name:this.save.playerName,role:"physicist",ready:!0,isHost:!0}],this.syncLobbyUIAndBroadcast()}handleSelectRole(t,e){if(this.audio.playPingBeep(!1),this.isHostAuthority()){const n=this.lobbyPlayers.find(r=>r.id===this.peer.localId),s=this.lobbyPlayers.some(r=>r.id!==this.peer.localId&&r.role===t);n&&!s&&(n.role=t,n.ready=!0,this.syncLobbyUIAndBroadcast())}else this.peer.sendToHost({type:"UPDATE_LOBBY_CHOICE",role:t,ready:e})}handleHostChangeStage(t){this.isHostAuthority()&&(this.selectedStage=Math.max(1,Math.min(this.save.highestStageUnlocked,t)),this.syncLobbyUIAndBroadcast())}handleHostLaunch(){this.isHostAuthority()&&this.hostStartStage(this.selectedStage,this.selectedStage===1)}syncLobbyUIAndBroadcast(){this.ui.showLobby(this.peer.roomCode,this.peer.localId,this.isHostAuthority(),this.selectedStage,this.save.highestStageUnlocked,this.lobbyPlayers),this.peer.mode==="host"&&this.peer.broadcastFromHost({type:"LOBBY_STATE",roomCode:this.peer.roomCode,stageIndex:this.selectedStage,highestStage:this.save.highestStageUnlocked,players:this.lobbyPlayers,collectedLogs:this.save.collectedLogs})}returnToMainMenu(t=""){this.peer.shutdown(),this.input.releasePointerLock(),this.input.uiBlocking=!0,this.enterMenuScene(),this.save=Fe.load(),this.ui.showMainMenu(this.save,t)}bindNetworkHandlers(){this.peer.onClientDisconnect=t=>{this.lobbyPlayers=this.lobbyPlayers.filter(e=>e.id!==t),this.hostPlayers.delete(t),this.phase==="menu_bg"?this.syncLobbyUIAndBroadcast():this.hostBroadcastRadio("SISTEM","Sinyal seorang rekan ilmuwan terputus.",!0)},this.peer.onHostDisconnected=t=>{this.returnToMainMenu(t)},this.peer.onMessage=(t,e)=>{switch(e.type){case"JOIN_REQ":{if(!this.isHostAuthority())return;const n=Zl.pickFreeRole(this.lobbyPlayers,e.preferredRole),s=(e.name.trim()||"KRU").slice(0,14).toUpperCase();if(this.lobbyPlayers.push({id:t,name:s,role:n,ready:!1,isHost:!1}),this.phase==="playing"&&this.activeStage){const r=this.activeStage.spawnPoints[this.hostPlayers.size%this.activeStage.spawnPoints.length],a=hn[n];this.hostPlayers.set(t,{id:t,name:s,role:n,x:r[0],y:r[1],z:r[2],yaw:0,pitch:0,flashlightOn:!0,crouching:!1,sprinting:!1,noiseRadius:0,hp:100,battery:a.maxBattery,maxBattery:a.maxBattery,stability:100,downed:!1,downedTimer:45,backupTool:"none",reviveProgress:0}),this.peer.sendToClient(t,{type:"STAGE_TRANSITION",stageIndex:this.selectedStage,collectedLogs:this.save.collectedLogs})}else this.syncLobbyUIAndBroadcast();break}case"LOBBY_STATE":{this.lobbyPlayers=e.players,this.selectedStage=e.stageIndex;for(const n of e.collectedLogs)Fe.addCollectedLog(n);this.save=Fe.load(),this.ui.showLobby(e.roomCode,this.peer.localId,!1,e.stageIndex,e.highestStage,e.players);break}case"UPDATE_LOBBY_CHOICE":{if(!this.isHostAuthority())return;const n=this.lobbyPlayers.find(r=>r.id===t),s=this.lobbyPlayers.some(r=>r.id!==t&&r.role===e.role);n&&(s||(n.role=e.role),n.ready=e.ready,this.syncLobbyUIAndBroadcast());break}case"LAUNCH_EXPEDITION":{for(const n of e.collectedLogs)Fe.addCollectedLog(n);this.save=Fe.load(),this.selectedStage=e.stageIndex,this.pendingStageAfterPrologue=e.stageIndex,this.phase="prologue",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showPrologue();break}case"STAGE_TRANSITION":{for(const n of e.collectedLogs)Fe.addCollectedLog(n);Fe.unlockStage(e.stageIndex),this.save=Fe.load(),this.selectedStage=e.stageIndex,this.enterPlayingStage(e.stageIndex);break}case"CLIENT_INPUT":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&(n.x=e.x,n.y=e.y,n.z=e.z,n.yaw=e.yaw,n.pitch=e.pitch,n.flashlightOn=n.battery>0?e.flashlightOn:!1,n.crouching=e.crouching,n.sprinting=e.sprinting,n.noiseRadius=e.noiseRadius);break}case"WORLD_SNAPSHOT":{this.latestSnapshot=e.snapshot;break}case"INTERACT_ACTION":{if(!this.isHostAuthority()||!this.activeStage)return;const n=this.hostPlayers.get(t);if(!n||n.downed)return;this.activeStage.onInteract(e.targetId,n,e.value,this.hostFlags,this.hostMonsters,this.makeHostHelpers());break}case"REVIVE_TICK":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(e.targetPlayerId);n&&n.downed&&(n.reviveProgress+=e.dt*(e.fastRevive?.9:.36),n.reviveProgress>=1&&(n.downed=!1,n.hp=48,n.downedTimer=45,n.reviveProgress=0,this.hostBroadcastRadio("SISTEM",`${n.name} berhasil dibangunkan kembali!`,!0)));break}case"GADGET_TRIGGER":{if(!this.isHostAuthority())return;const n=this.hostPlayers.get(t);n&&!n.downed&&this.hostExecuteGadget(n,e.isBackup,e.origin);break}case"PING_WORLD":{this.addPingMarker(e.senderName,e.x,e.y,e.z,e.label),this.peer.mode==="host"&&t!==this.peer.localId&&this.peer.broadcastFromHost(e);break}case"RADIO_CHAT":{this.ui.pushRadioMessage(e.senderName,e.text,e.isMimic,e.isSystem),e.isMimic?this.audio.playSirenShriek():this.audio.playPingBeep(!1),this.peer.mode==="host"&&t!==this.peer.localId&&this.peer.broadcastFromHost(e);break}case"FX_EVENT":{this.playLocalFxEvent(e.fx,e.pos);break}case"STAGE_WIPE":{this.phase="wipe",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showStageWipe(this.isHostAuthority(),this.selectedStage);break}case"TRIGGER_ENDING":{this.phase="ending",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.audio.playPuzzleSuccess(),this.ui.showEnding(e.endingId,this.save.collectedLogs.length);break}}}}hostStartStage(t,e){this.selectedStage=t,Fe.unlockStage(t),this.save=Fe.load(),this.hostFlags={},this.hostDecoys=[],this.wipeTriggered=!1,this.hostPlayers.clear();const n=["mini_emp","portable_scanner","med_spray"];this.lobbyPlayers.forEach((s,r)=>{const a=hn[s.role];this.hostPlayers.set(s.id,{id:s.id,name:s.name,role:s.role,x:0,y:0,z:0,yaw:0,pitch:0,flashlightOn:!0,crouching:!1,sprinting:!1,noiseRadius:0,hp:100,battery:a.maxBattery,maxBattery:a.maxBattery,stability:100,downed:!1,downedTimer:45,backupTool:this.lobbyPlayers.length<=3?n[r%n.length]:"none",reviveProgress:0})}),e?(this.pendingStageAfterPrologue=t,this.phase="prologue",this.input.releasePointerLock(),this.input.uiBlocking=!0,this.ui.showPrologue(),this.peer.broadcastFromHost({type:"LAUNCH_EXPEDITION",stageIndex:t,collectedLogs:this.save.collectedLogs})):(this.enterPlayingStage(t),this.peer.broadcastFromHost({type:"STAGE_TRANSITION",stageIndex:t,collectedLogs:this.save.collectedLogs}))}enterPlayingStage(t){this.clearScene(),this.atmosphere=new Vh(this.scene,Jo[t]??"senja",this.view.renderer),this.view.setAtmosphere(this.atmosphere),this.visorGlow.intensity=.5;const e=Math.max(1,this.lobbyPlayers.length);this.activeStage=ux(t,this.scene,this.physics,e,this.atmosphere);const n=Math.max(0,this.lobbyPlayers.findIndex(o=>o.id===this.peer.localId)),s=this.activeStage.spawnPoints[n%this.activeStage.spawnPoints.length];this.localPos.set(s[0],s[1],s[2]),this.input.yaw=0,this.input.pitch=0,this.localFlashlight=!0;const r=this.lobbyPlayers[n]?.role??"physicist";if(this.localMaxStamina=hn[r].maxStamina,this.localStamina=this.localMaxStamina,this.gadgetCooldown=0,this.backupCooldown=0,this.isHostAuthority()){this.hostMonsters=this.activeStage.initialMonsters.map(c=>Re(c.id,c.type,c.waypoints));let o=0;for(const c of this.hostPlayers.values()){const l=this.activeStage.spawnPoints[o%this.activeStage.spawnPoints.length];c.x=l[0],c.y=l[1],c.z=l[2],c.hp=100,c.battery=c.maxBattery,c.stability=100,c.downed=!1,c.downedTimer=45,c.reviveProgress=0,o++}}this.phase="playing",this.input.uiBlocking=!1,this.ui.mountInGameHUD(t,this.peer.roomCode);const a=Ur[t];a&&this.ui.pushRadioMessage("VISOR 2345",a.introRadio,!1,!0),this.input.requestPointerLock()}makeHostHelpers(){return{playerCount:Math.max(1,this.hostPlayers.size),broadcastRadio:(t,e,n)=>this.hostBroadcastRadio(t,e,n),emitFx:(t,e)=>{this.playLocalFxEvent(t,e),this.peer.broadcastFromHost({type:"FX_EVENT",fx:t,pos:e})},collectLog:t=>{this.save=Fe.addCollectedLog(t)},advanceToStage:t=>{this.audio.playPuzzleSuccess(),this.hostStartStage(t,!1)},triggerEnding:t=>{this.peer.broadcastFromHost({type:"TRIGGER_ENDING",endingId:t}),this.peer.sendToHost({type:"TRIGGER_ENDING",endingId:t})},damagePlayer:(t,e,n,s)=>{const r=this.hostPlayers.get(t);if(!r||r.downed)return;r.hp=Math.max(0,r.hp-e),r.battery=Math.max(0,r.battery-n);const a=r.role==="physicist"?.65:1;r.stability=Math.max(0,r.stability-s*a),r.hp<=0&&(r.downed=!0,r.downedTimer=45,r.reviveProgress=0,this.hostBroadcastRadio("DARURAT",`${r.name} TUMBANG! Dekati & tahan [E] untuk Revive!`,!0)),t===this.peer.localId&&(this.damageFlash=.85,this.audio.playDamageHit())},giveBattery:(t,e)=>{const n=this.hostPlayers.get(t);n&&(n.battery=Math.min(n.maxBattery,n.battery+e))}}}hostBroadcastRadio(t,e,n=!1,s=!1){const r={type:"RADIO_CHAT",senderName:t,text:e,isSystem:n,isMimic:s};this.ui.pushRadioMessage(t,e,s,n),s?this.audio.playSirenShriek():this.audio.playPingBeep(!1),this.peer.broadcastFromHost(r)}hostExecuteGadget(t,e,n){const s=this.makeHostHelpers();if(e){if(t.backupTool==="none"||t.battery<8)return;if(t.battery=Math.max(0,t.battery-8),t.backupTool==="portable_scanner")s.emitFx("scan",n);else if(t.backupTool==="mini_emp"){s.emitFx("emp",n);for(const a of this.hostMonsters)Math.hypot(a.x-n[0],a.z-n[2])<6.8&&(a.stunTimer=3.8)}else t.backupTool==="med_spray"&&(s.emitFx("spray",n),t.hp=Math.min(100,t.hp+28),this.hostFlags.sporeNeutralTimer=10);return}const r=hn[t.role];if(!(t.battery<r.batteryCost))switch(t.battery=Math.max(0,t.battery-r.batteryCost),t.role){case"physicist":{s.emitFx("scan",n);break}case"engineer":{s.emitFx("weld",n);let a=0;for(const o of this.hostPlayers.values())o.id!==t.id&&Math.hypot(o.x-t.x,o.z-t.z)<6.5&&(o.battery=Math.min(o.maxBattery,o.battery+24),a++);a===0?t.stability=Math.min(100,t.stability+20):this.hostBroadcastRadio(t.name,"Transfer daya baterai ke kostum rekan selesai!");break}case"biochemist":{s.emitFx("spray",n),this.hostFlags.sporeNeutralTimer=12;for(const a of this.hostPlayers.values())Math.hypot(a.x-t.x,a.z-t.z)<6.5&&(a.downed?(a.downed=!1,a.hp=45):a.hp=Math.min(100,a.hp+38));break}case"archivist":{this.hostDecoys.push({x:n[0],y:n[1],z:n[2],timer:10}),this.hostBroadcastRadio(t.name,"Audio Decoy aktif selama 10 detik untuk mengecoh Siren!");break}case"security":{s.emitFx("emp",n);for(const a of this.hostMonsters){const o=Math.hypot(a.x-n[0],a.z-n[2]);if(o<9.5&&(a.stunTimer=5,a.type==="stalker"&&o>.1)){const c=a.x+(a.x-n[0])/o*8,l=a.z+(a.z-n[2])/o*8,u=this.physics.resolveMove(a.x,a.z,c,l,a.y,.42);a.x=u.x,a.z=u.z}}break}}}applyLocalBackupTool(t){const e=this.getMySnapshotPlayer();if(e&&(e.backupTool=t),this.isHostAuthority()){const n=this.hostPlayers.get(this.peer.localId);n&&(n.backupTool=t)}this.audio.playPuzzleSuccess()}playLocalFxEvent(t,e){switch(t){case"scan":this.audio.playScannerPulse(),this.scanPulse=1,this.scannerHighlightTimer=5,this.spawnExpandSphere(e,9430256,18,.8);break;case"emp":this.audio.playEmpBlast(),this.spawnExpandSphere(e,6333946,9.5,.55);break;case"spray":this.audio.playBioSpray(),this.spawnExpandSphere(e,10215562,5.5,.7);break;case"weld":this.audio.playWelderSpark();break;case"shriek":this.audio.playSirenShriek(),this.spawnExpandSphere(e,16732216,7.5,.5);break;case"stalker_lock":this.audio.playStalkerFreezeThud();break;case"storm_horn":this.audio.playChronoStormHorn();break;case"storm_hit":this.audio.playEmpBlast();break;case"puzzle_ok":this.audio.playPuzzleSuccess();break}}spawnExpandSphere(t,e,n,s){const r=new Ht(new nn(1,48,32),$h(e,3.2,.02));r.position.set(t[0],t[1],t[2]),r.userData.maxRadius=n,r.userData.color=new At(e),this.fxGroup.add(r),this.transientSpheres.push({mesh:r,life:s,maxLife:s})}addPingMarker(t,e,n,s,r){this.audio.playPingBeep(!1),this.pingMarkers.push({id:`${Date.now()}-${Math.random()}`,senderName:t,x:e,y:n,z:s,label:r,expiresAt:performance.now()+5500})}getMySnapshotPlayer(){return this.isHostAuthority()?this.hostPlayers.get(this.peer.localId):this.latestSnapshot.players.find(t=>t.id===this.peer.localId)}loop(t){requestAnimationFrame(a=>this.loop(a));const e=Math.min(.06,(t-this.lastFrameTime)/1e3);this.lastFrameTime=t;const n=t/1e3;if(Ke.uTime.value=n%3600,this.phase==="menu_bg"||this.phase==="prologue"||this.phase==="ending"){const a=this.view.camera;if(a.rotation.order="XYZ",this.phase==="ending"&&this.activeStage){const o=n*.05;a.position.set(Math.sin(o)*21,5.5,4+Math.cos(o)*21),a.lookAt(0,7,4)}else a.position.set(-1.4+Math.sin(n*.11)*.5,1.75+Math.sin(n*.17)*.08,27),a.lookAt(-1.2+Math.sin(n*.07)*.4,7,-30);this.atmosphere?.follow(new w(0,0,0)),this.view.render(this.scene,n,0,0,0);return}if(!this.activeStage)return;this.phase==="playing"&&(this.updateLocalPlayerControls(e,n),this.isHostAuthority()&&this.updateHostSimulation(e,n),this.sync3DWorldFromSnapshot(e,n));const s=this.getMySnapshotPlayer(),r=s?Math.max(0,(62-s.stability)/62):0;this.damageFlash=Math.max(0,this.damageFlash-e*1.8),this.scanPulse=Math.max(0,this.scanPulse-e*1.3),this.atmosphere?.follow(this.localPos),this.view.render(this.scene,n,r,this.damageFlash,this.scanPulse)}updateLocalPlayerControls(t,e){const n=this.getMySnapshotPlayer();if(!n||!this.activeStage)return;if(this.input.consumePress("Escape")&&this.ui.isModalOrChatOpen()){this.ui.closeModal(),this.ui.toggleChatInput(!1);return}if(this.input.uiBlocking=this.ui.isModalOrChatOpen(),!this.input.uiBlocking){if(this.input.consumePress("KeyF")&&!n.downed&&n.battery>.5&&(this.localFlashlight=!this.localFlashlight,this.audio.playFlashlight(this.localFlashlight)),this.input.consumePress("Tab")){this.input.releasePointerLock(),this.ui.openModal("archive",{me:n,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs});return}if(this.input.consumePress("KeyT")||this.input.consumePress("Enter")){this.input.releasePointerLock(),this.ui.toggleChatInput(!0);return}if(this.input.consumePress("KeyV")){const b=this.localPos.x-Math.sin(this.input.yaw)*6,A=this.localPos.z-Math.cos(this.input.yaw)*6,C=this.physics.getGroundInfo(b,A).y+1.3;this.peer.sendToHost({type:"PING_WORLD",senderName:this.save.playerName,x:b,y:C,z:A,label:"Cek titik ini"})}if(this.input.consumePress("KeyQ")&&this.gadgetCooldown<=0&&!n.downed){const b=hn[n.role];n.battery>=b.batteryCost?(this.gadgetCooldown=b.cooldownSec,this.peer.sendToHost({type:"GADGET_TRIGGER",isBackup:!1,origin:[this.localPos.x,this.localPos.y+1.2,this.localPos.z],dir:[-Math.sin(this.input.yaw),0,-Math.cos(this.input.yaw)]})):this.audio.playPingBeep(!0)}this.input.consumePress("KeyR")&&n.backupTool!=="none"&&this.backupCooldown<=0&&!n.downed&&n.battery>=8&&(this.backupCooldown=11,this.peer.sendToHost({type:"GADGET_TRIGGER",isBackup:!0,origin:[this.localPos.x,this.localPos.y+1.2,this.localPos.z],dir:[-Math.sin(this.input.yaw),0,-Math.cos(this.input.yaw)]}))}this.gadgetCooldown>0&&(this.gadgetCooldown=Math.max(0,this.gadgetCooldown-t)),this.backupCooldown>0&&(this.backupCooldown=Math.max(0,this.backupCooldown-t));let s=0,r=0;this.input.isDown("KeyW")&&(s+=1),this.input.isDown("KeyS")&&(s-=1),this.input.isDown("KeyD")&&(r+=1),this.input.isDown("KeyA")&&(r-=1);const a=!n.downed&&(this.input.isDown("ControlLeft")||this.input.isDown("KeyC")),c=!n.downed&&!a&&(this.input.isDown("ShiftLeft")||this.input.isDown("ShiftRight"))&&(s!==0||r!==0)&&this.localStamina>2;c?this.localStamina=Math.max(0,this.localStamina-24*t):this.localStamina=Math.min(this.localMaxStamina,this.localStamina+17*t);const l=n.downed?.55:c?5.65:a?1.65:3.35;let u=0,h=0;if(s!==0||r!==0){const b=Math.hypot(s,r),A=s/b,C=r/b,E=Math.sin(this.input.yaw),P=Math.cos(this.input.yaw),I=(-E*A+P*C)*l*t,x=(-P*A-E*C)*l*t,S=this.physics.resolveMove(this.localPos.x,this.localPos.z,this.localPos.x+I,this.localPos.z+x,this.localPos.y,.38);h=Math.hypot(S.x-this.localPos.x,S.z-this.localPos.z),this.localPos.x=S.x,this.localPos.z=S.z,u=c?15.5:a?1.5:6.2}const f=this.physics.getGroundInfo(this.localPos.x,this.localPos.z);f.surface==="metal"&&c&&(u=24),this.localPos.y+=(f.y-this.localPos.y)*Math.min(1,t*14);let d=0;if(h>.002&&!n.downed){this.stepAccum+=h,d=Math.sin(this.stepAccum*3.4)*(c?.065:.035);const b=c?2.1:1.75;this.stepAccum>=b&&(this.stepAccum=0,this.audio.playFootstep(f.surface,c))}const p=n.downed?.62:a?1.05:1.64;this.view.camera.position.set(this.localPos.x,this.localPos.y+p+d,this.localPos.z),this.view.camera.rotation.order="YXZ",this.view.camera.rotation.y=this.input.yaw,this.view.camera.rotation.x=this.input.pitch,this.view.camera.rotation.z=n.downed?.25:0,n.battery<=.1&&(this.localFlashlight=!1);const v=this.localFlashlight&&n.battery>.1&&!n.downed,g=new w(0,0,-1).applyEuler(this.view.camera.rotation),m=new w(.24,-.2,.05).applyEuler(this.view.camera.rotation);this.localSpot.position.copy(this.view.camera.position).add(m),this.localSpotTarget.position.copy(this.view.camera.position).addScaledVector(g,12),this.localSpot.intensity=v?hu:0,this.localSpot.shadow.autoUpdate=v,this.visorGlow.position.copy(this.view.camera.position),this.visorGlow.color.setHex(n.downed?16732216:16767408);const{promptText:_,holdPct:y}=this.handleLocalInteraction(t,n,g);this.peer.sendToHost({type:"CLIENT_INPUT",x:this.localPos.x,y:this.localPos.y,z:this.localPos.z,yaw:this.input.yaw,pitch:this.input.pitch,flashlightOn:v,crouching:a,sprinting:c,noiseRadius:this.holdProgress>0?Math.max(u,9):u}),this.ui.updateHUD(n,this.localStamina/this.localMaxStamina*100,this.gadgetCooldown,this.backupCooldown,this.latestSnapshot,_,y)}handleLocalInteraction(t,e,n){if(e.downed||this.input.uiBlocking||!this.activeStage)return this.holdProgress=0,{promptText:e.downed?"TUMBANG! Tunggu rekan melakukan Revive...":null,holdPct:0};for(const c of this.latestSnapshot.players)if(c.id!==e.id&&c.downed&&Math.hypot(c.x-this.localPos.x,c.z-this.localPos.z)<2.6)return this.input.isDown("KeyE")&&this.peer.sendToHost({type:"REVIVE_TICK",targetPlayerId:c.id,dt:t,fastRevive:e.role==="biochemist"}),{promptText:`[Tahan E] Bangunkan ${c.name} (${Math.round(c.reviveProgress*100)}%)`,holdPct:c.reviveProgress};let s=null,r=null,a=1/0;for(const c of this.activeStage.interactables){const l=c.x-this.view.camera.position.x,u=c.y-this.view.camera.position.y,h=c.z-this.view.camera.position.z,f=Math.hypot(l,u,h);if(f>c.radius)continue;const d=(l*n.x+u*n.y+h*n.z)/Math.max(.01,f);if(d<.48)continue;const p=c.getPrompt(this.latestSnapshot.flags,e);if(!p)continue;const v=f-d*1.2;v<a&&(a=v,s=c,r=p)}if(!s||!r)return this.holdProgress=0,this.holdTargetId=null,{promptText:null,holdPct:0};const o=r.startsWith("[Terkunci")||r.startsWith("[Gerbang Terkunci");if(s.kind==="instant"&&!o)return this.input.consumePress("KeyE")&&(this.peer.sendToHost({type:"INTERACT_ACTION",targetId:s.id,actionKind:"instant"}),s.logId&&(this.save=Fe.addCollectedLog(s.logId),this.input.releasePointerLock(),this.ui.openModal("single_log",{logId:s.logId,me:e,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs}))),{promptText:r,holdPct:0};if(s.kind==="modal"&&!o)return this.input.consumePress("KeyE")&&s.modalType&&(this.input.releasePointerLock(),this.ui.openModal(s.modalType,{targetId:s.id,me:e,snapshot:this.latestSnapshot,collectedLogs:this.save.collectedLogs})),{promptText:r,holdPct:0};if(s.kind==="hold"&&!o){if(this.input.isDown("KeyE")){this.holdTargetId!==s.id&&(this.holdTargetId=s.id,this.holdProgress=0);const c=s.fastRole&&e.role===s.fastRole?2:1,l=s.holdSeconds??2.5;this.holdProgress+=t*c/l,this.holdProgress>=1&&(this.holdProgress=0,this.peer.sendToHost({type:"INTERACT_ACTION",targetId:s.id,actionKind:"complete_hold"}))}else this.holdProgress=0;return{promptText:r,holdPct:this.holdProgress}}return this.holdProgress=0,{promptText:r,holdPct:0}}updateHostSimulation(t,e){if(!this.activeStage)return;const n=Array.from(this.hostPlayers.values()),s=this.makeHostHelpers();for(const o of n){if(o.downed){o.flashlightOn=!1,o.downedTimer=Math.max(0,o.downedTimer-t);continue}o.flashlightOn&&(o.battery=Math.max(0,o.battery-.72*t),o.battery<=0&&(o.flashlightOn=!1));let c=n.length===1;for(const l of n)if(l.id!==o.id&&!l.downed&&Math.hypot(l.x-o.x,l.z-o.z)<18){c=!0;break}if(!c&&!o.flashlightOn){const l=o.role==="physicist"?.9:1.45;o.stability=Math.max(0,o.stability-l*t)}else c&&o.flashlightOn&&(o.stability=Math.min(100,o.stability+2.4*t))}for(let o=this.hostDecoys.length-1;o>=0;o--)this.hostDecoys[o].timer-=t,this.hostDecoys[o].timer<=0&&this.hostDecoys.splice(o,1);const r=this.activeStage.ambientBright(e,this.hostFlags);Kv(t,this.hostMonsters,n,this.hostDecoys,this.physics,r,{onDamagePlayer:(o,c,l,u)=>s.damagePlayer(o,c,l,u),onFx:(o,c)=>s.emitFx(o,c),onMimicRadio:(o,c)=>this.hostBroadcastRadio(o,c,!1,!0)});const a=this.activeStage.updateHostLogic(t,e,this.hostFlags,n,this.hostMonsters,s);if(!this.wipeTriggered&&n.length>0&&n.every(o=>o.downed)&&(this.wipeTriggered=!0,this.peer.broadcastFromHost({type:"STAGE_WIPE"}),this.peer.sendToHost({type:"STAGE_WIPE"})),this.hostSnapshotAccum+=t,this.hostSnapshotAccum>=.05){this.hostSnapshotAccum=0,this.hostTick++;const o=this.hostMonsters.map(l=>({id:l.id,type:l.type,x:l.x,y:l.y,z:l.z,yaw:l.yaw,aiState:l.aiState,stunTimer:l.stunTimer})),c={tick:this.hostTick,stageIndex:this.selectedStage,players:n.map(l=>({...l})),monsters:o,flags:{...this.hostFlags},objectiveText:a.objective,subObjectiveText:a.subObjective,alertBanner:a.alertBanner,stormTimer:a.stormTimer,portalCharge:a.portalCharge,decoys:this.hostDecoys.map(l=>({...l}))};this.latestSnapshot=c,this.peer.broadcastFromHost({type:"WORLD_SNAPSHOT",snapshot:c})}}sync3DWorldFromSnapshot(t,e){if(!this.activeStage)return;const n=this.latestSnapshot;this.activeStage.updateVisuals(e,t,n.flags,n.portalCharge);const s=new Set;for(const a of n.players){if(a.id===this.peer.localId)continue;s.add(a.id);let o=this.remoteAvatars.get(a.id);o||(o=Xh(a.role),o.root.position.set(a.x,a.y,a.z),this.scene.add(o.root),this.remoteAvatars.set(a.id,o));const c=o.root.position.x,l=o.root.position.z;o.root.position.lerp(new w(a.x,a.y,a.z),Math.min(1,t*13));const u=Math.hypot(o.root.position.x-c,o.root.position.z-l)>.012;jh(o,t,u,a.crouching,a.downed,a.yaw,a.pitch,a.flashlightOn,a.battery/a.maxBattery*100)}for(const[a,o]of this.remoteAvatars.entries())s.has(a)||(this.scene.remove(o.root),this.remoteAvatars.delete(a));const r=new Set;for(const a of n.monsters){r.add(a.id);let o=this.monsterAvatars.get(a.id);o||(o=z_(a.type),o.root.position.set(a.x,a.y,a.z),this.scene.add(o.root),this.monsterAvatars.set(a.id,o)),o.root.position.lerp(new w(a.x,a.y,a.z),Math.min(1,t*15)),o.root.rotation.y=a.yaw,G_(o,e,a.aiState,a.stunTimer>0)}for(const[a,o]of this.monsterAvatars.entries())r.has(a)||(this.scene.remove(o.root),this.monsterAvatars.delete(a));for(;this.decoyMeshes.length<n.decoys.length;){const a=new Ht(new ge(.2,.035,10,32),ae(16762977,3));this.fxGroup.add(a),this.decoyMeshes.push(a)}for(;this.decoyMeshes.length>n.decoys.length;){const a=this.decoyMeshes.pop();this.fxGroup.remove(a)}n.decoys.forEach((a,o)=>{this.decoyMeshes[o].position.set(a.x,a.y+.5,a.z),this.decoyMeshes[o].rotation.y=e*5});for(let a=this.transientSpheres.length-1;a>=0;a--){const o=this.transientSpheres[a];if(o.life-=t,o.life<=0)this.fxGroup.remove(o.mesh),this.transientSpheres.splice(a,1);else{const c=1-o.life/o.maxLife,l=.4+c*o.mesh.userData.maxRadius;o.mesh.scale.setScalar(l);const u=o.mesh.userData.color;o.mesh.material.uniforms.uColor.value.copy(u).multiplyScalar((1-c)*(1-c))}}this.scannerHighlightTimer>0?(this.scannerHighlightTimer-=t,this.rebuildScannerBeacons(n,e)):this.scanBeaconGroup.children.length>0&&this.scanBeaconGroup.clear(),this.updateFloatingDOMMarkers(n)}rebuildScannerBeacons(t,e){if(this.scanBeaconGroup.clear(),!this.activeStage)return;const n=this.getMySnapshotPlayer();if(n){for(const s of this.activeStage.interactables){if(!s.isObjectiveTarget&&!s.logId||Math.hypot(s.x-this.localPos.x,s.z-this.localPos.z)>28||!s.getPrompt(t.flags,n))continue;const r=new Ht(du,_x);r.scale.set(.24,.36,.24),r.position.set(s.x,s.y+.8,s.z),r.rotation.y=e*3,this.scanBeaconGroup.add(r)}for(const s of t.monsters){if(Math.hypot(s.x-this.localPos.x,s.z-this.localPos.z)>30)continue;const r=new Ht(du,xx);r.scale.set(.32,.5,.32),r.position.set(s.x,s.y+1.4,s.z),r.rotation.y=-e*4,this.scanBeaconGroup.add(r)}}}updateFloatingDOMMarkers(t){const e=document.getElementById("markers-layer");if(!e)return;const n=performance.now();this.pingMarkers=this.pingMarkers.filter(r=>r.expiresAt>n);let s="";for(const r of t.players){if(r.id===this.peer.localId)continue;const a=Math.hypot(r.x-this.localPos.x,r.z-this.localPos.z);if(!r.downed&&a>20)continue;const o=this.view.projectToScreen(new w(r.x,r.y+(r.downed?1:2.05),r.z));if(!o.visible)continue;const c=`style="left:${o.x}px;top:${o.y}px;"`;r.downed?s+=`<div class="world-marker downed" ${c}><b>${Ie(r.name)}</b><span>tumbang, ${Math.ceil(r.downedTimer)} dtk</span></div>`:s+=`<div class="world-marker" ${c}><b>${Ie(r.name)}</b><span>${Math.round(a)} m</span></div>`}for(const r of this.pingMarkers){const a=Math.hypot(r.x-this.localPos.x,r.z-this.localPos.z),o=this.view.projectToScreen(new w(r.x,r.y,r.z));o.visible&&(s+=`<div class="world-marker ping" style="left:${o.x}px;top:${o.y}px;"><b>${Ie(r.label)}</b><span>${Ie(r.senderName)}, ${Math.round(a)} m</span></div>`)}e.innerHTML=s}}window.addEventListener("DOMContentLoaded",()=>{const i=document.getElementById("game-canvas"),t=document.getElementById("ui-root"),e=document.getElementById("markers-layer"),n=document.getElementById("visor-cracks");new yx(i,t,e,n)});
