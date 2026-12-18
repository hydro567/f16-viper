var sh="160";var bp=0,fu=1,Sp=2;var rd=1,rh=2,Wi=3,Li=0,wn=1,rn=2;var Ci=0,mr=1,Hn=2,du=3,pu=4,ah=5,As=100,Ep=101,Tp=102,mu=103,gu=104,Ap=200,oh=201,wp=202,Rp=203,mc=204,ua=205,Cp=206,Pp=207,Lp=208,Ip=209,Dp=210,Up=211,Np=212,kp=213,zp=214,Op=0,Fp=1,Bp=2,bo=3,Hp=4,Gp=5,Vp=6,Wp=7,ad=0,Xp=1,qp=2,Pi=0,Yp=1,Kp=2,Zp=3,$p=4,Jp=5,jp=6,vu="attached",Qp="detached",od=300,xr=301,yr=302,gc=303,vc=304,al=306,Ki=1e3,Jn=1001,fa=1002,dn=1003,So=1004;var ia=1005;var Ln=1006,lh=1007;var cs=1008;var ls=1009,em=1010,tm=1011,ch=1012,ld=1013,as=1014,qi=1015,Xn=1016,cd=1017,hd=1018,Cs=1020,nm=1021,ri=1023,im=1024,sm=1025,Ps=1026,_r=1027,rm=1028,ud=1029,am=1030,fd=1031,dd=1033,Il=33776,Dl=33777,Ul=33778,Nl=33779,xu=35840,yu=35841,_u=35842,Mu=35843,pd=36196,bu=37492,Su=37496,Eu=37808,Tu=37809,Au=37810,wu=37811,Ru=37812,Cu=37813,Pu=37814,Lu=37815,Iu=37816,Du=37817,Uu=37818,Nu=37819,ku=37820,zu=37821,kl=36492,Ou=36494,Fu=36495,om=36283,Bu=36284,Hu=36285,Gu=36286;var Mr=2300,Is=2301,zl=2302,Vu=2400,Wu=2401,Xu=2402,lm=2500;var md=0,ol=1,Ra=2,gd=3e3,Ls=3001,cm=3200,hm=3201,vd=0,um=1,Wn="",Xt="srgb",yn="srgb-linear",hh="display-p3",ll="display-p3-linear",Eo="linear",sn="srgb",To="rec709",Ao="p3";var Xs=7680;var qu=519,fm=512,dm=513,pm=514,xd=515,mm=516,gm=517,vm=518,xm=519,xc=35044;var Yu="300 es",yc=1035,Yi=2e3,wo=2001,hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,sa=Math.PI/180,br=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function xn(i,e,t){return Math.max(e,Math.min(t,i))}function uh(i,e){return(i%e+e)%e}function ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _m(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function Mm(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function bm(i,e=1){return e-Math.abs(uh(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function wm(i){return i*(.5-Math.random())}function Rm(i){i!==void 0&&(Ku=i);let e=Ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cm(i){return i*sa}function Pm(i){return i*br}function _c(i){return(i&i-1)===0&&i!==0}function Lm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ro(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Im(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yd={DEG2RAD:sa,RAD2DEG:br,generateUUID:ai,clamp:xn,euclideanModulo:uh,mapLinear:ym,inverseLerp:_m,lerp:ra,damp:Mm,pingpong:bm,smoothstep:Sm,smootherstep:Em,randInt:Tm,randFloat:Am,randFloatSpread:wm,seededRandom:Rm,degToRad:Cm,radToDeg:Pm,isPowerOfTwo:_c,ceilPowerOfTwo:Lm,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:Im,normalize:Kt,denormalize:Ri},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],_=s[0],p=s[3],m=s[6],b=s[1],y=s[4],g=s[7],R=s[2],w=s[5],D=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*p+o*y+l*w,r[6]=a*m+o*g+l*D,r[1]=c*_+h*b+u*R,r[4]=c*p+h*y+u*w,r[7]=c*m+h*g+u*D,r[2]=f*_+d*b+v*R,r[5]=f*p+d*y+v*w,r[8]=f*m+d*g+v*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Dt;function _d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dm(){let i=da("canvas");return i.style.display="block",i}var Zu={};function aa(i){i in Zu||(Zu[i]=!0,console.warn(i))}var $u=new Dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ju=new Dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ha={[yn]:{transfer:Eo,primaries:To,toReference:i=>i,fromReference:i=>i},[Xt]:{transfer:sn,primaries:To,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ll]:{transfer:Eo,primaries:Ao,toReference:i=>i.applyMatrix3(Ju),fromReference:i=>i.applyMatrix3($u)},[hh]:{transfer:sn,primaries:Ao,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ju),fromReference:i=>i.applyMatrix3($u).convertLinearToSRGB()}},Um=new Set([yn,ll]),Wt={enabled:!0,_workingColorSpace:yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Um.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ha[e].toReference,s=Ha[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ha[i].primaries},getTransfer:function(i){return i===Wn?Eo:Ha[i].transfer}};function gr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Co=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qs===void 0&&(qs=da("canvas")),qs.width=e.width,qs.height=e.height;let n=qs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gr(t[n]/255)*255):t[n]=gr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nm=0,Po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ai(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var km=0,Rn=class i extends hs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Ln,a=cs,o=ri,l=ls,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ai(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(aa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ls?Xt:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return aa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xt?Ls:gd}set encoding(e){aa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ls?Xt:Wn}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=od;Rn.DEFAULT_ANISOTROPY=1;var Jt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,g=(d+1)/2,R=(m+1)/2,w=(h+f)/4,D=(u+_)/4,J=(v+p)/4;return y>g&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=D/n):g>R?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=w/s,r=J/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=D/r,s=J/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-v)*(p-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-v)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(aa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ls?Xt:Wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Po(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bc=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==v){let p=1-o,m=l*f+c*d+h*v+u*_,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),w=Math.atan2(R,m*b);p=Math.sin(p*w)/R,o=Math.sin(o*w)/R}let g=o*b;if(l=l*p+f*g,c=c*p+d*g,h=h*p+v*g,u=u*p+_*g,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-o*d,e[t+2]=c*v+h*d+o*f-l*u,e[t+3]=h*v-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new U,ju=new pn,In=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Va.subVectors(this.max,Yr),Ys.subVectors(e.a,Yr),Ks.subVectors(e.b,Yr),Zs.subVectors(e.c,Yr),ts.subVectors(Ks,Ys),ns.subVectors(Zs,Ks),Ms.subVectors(Ys,Zs);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ms.z,Ms.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ms.z,0,-Ms.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ms.y,Ms.x,0];return!Gl(t,Ys,Ks,Zs,Va)||(t=[1,0,0,0,1,0,0,0,1],!Gl(t,Ys,Ks,Zs,Va))?!1:(Wa.crossVectors(ts,ns),t=[Wa.x,Wa.y,Wa.z],Gl(t,Ys,Ks,Zs,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Oi=[new U,new U,new U,new U,new U,new U,new U,new U],vi=new U,Ga=new In,Ys=new U,Ks=new U,Zs=new U,ts=new U,ns=new U,Ms=new U,Yr=new U,Va=new U,Wa=new U,bs=new U;function Gl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bs.fromArray(i,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zm=new In,Kr=new U,Vl=new U,jn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Vl)),this.expandByPoint(Kr.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new U,Wl=new U,Xa=new U,is=new U,Xl=new U,qa=new U,ql=new U,Sr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wl.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=is.dot(this.direction),l=-is.dot(Xa),c=is.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wl).addScaledVector(Xa,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){Xl.subVectors(t,e),qa.subVectors(n,e),ql.crossVectors(Xl,qa);let a=this.direction.dot(ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;is.subVectors(this.origin,e);let l=o*this.direction.dot(qa.crossVectors(is,qa));if(l<0)return null;let c=o*this.direction.dot(Xl.cross(is));if(c<0||l+c>a)return null;let h=-o*is.dot(ql);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,v=c*h,_=c*u;t[0]=f+_*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,v=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,Fm)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ss.crossVectors(n,Zn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ss.crossVectors(n,Zn)),ss.normalize(),Ya.crossVectors(Zn,ss),s[0]=ss.x,s[4]=Ya.x,s[8]=Zn.x,s[1]=ss.y,s[5]=Ya.y,s[9]=Zn.y,s[2]=ss.z,s[6]=Ya.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],_=n[6],p=n[10],m=n[14],b=n[3],y=n[7],g=n[11],R=n[15],w=s[0],D=s[4],J=s[8],E=s[12],L=s[1],G=s[5],W=s[9],ie=s[13],z=s[2],X=s[6],Q=s[10],fe=s[14],he=s[3],Z=s[7],k=s[11],T=s[15];return r[0]=a*w+o*L+l*z+c*he,r[4]=a*D+o*G+l*X+c*Z,r[8]=a*J+o*W+l*Q+c*k,r[12]=a*E+o*ie+l*fe+c*T,r[1]=h*w+u*L+f*z+d*he,r[5]=h*D+u*G+f*X+d*Z,r[9]=h*J+u*W+f*Q+d*k,r[13]=h*E+u*ie+f*fe+d*T,r[2]=v*w+_*L+p*z+m*he,r[6]=v*D+_*G+p*X+m*Z,r[10]=v*J+_*W+p*Q+m*k,r[14]=v*E+_*ie+p*fe+m*T,r[3]=b*w+y*L+g*z+R*he,r[7]=b*D+y*G+g*X+R*Z,r[11]=b*J+y*W+g*Q+R*k,r[15]=b*E+y*ie+g*fe+R*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],_=e[7],p=e[11],m=e[15];return v*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],_=e[13],p=e[14],m=e[15],b=u*p*c-_*f*c+_*l*d-o*p*d-u*l*m+o*f*m,y=v*f*c-h*p*c-v*l*d+a*p*d+h*l*m-a*f*m,g=h*_*c-v*u*c+v*o*d-a*_*d-h*o*m+a*u*m,R=v*u*l-h*_*l-v*o*f+a*_*f+h*o*p-a*u*p,w=t*b+n*y+s*g+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return e[0]=b*D,e[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*D,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*m+n*l*m)*D,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*D,e[4]=y*D,e[5]=(h*p*r-v*f*r+v*s*d-t*p*d-h*s*m+t*f*m)*D,e[6]=(v*l*r-a*p*r-v*s*c+t*p*c+a*s*m-t*l*m)*D,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*D,e[8]=g*D,e[9]=(v*u*r-h*_*r-v*n*d+t*_*d+h*n*m-t*u*m)*D,e[10]=(a*_*r-v*o*r+v*n*c-t*_*c-a*n*m+t*o*m)*D,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*D,e[12]=R*D,e[13]=(h*_*s-v*u*s+v*n*f-t*_*f-h*n*p+t*u*p)*D,e[14]=(v*o*s-a*_*s-v*n*l+t*_*l+a*n*p-t*o*p)*D,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,_=a*h,p=a*u,m=o*u,b=l*c,y=l*h,g=l*u,R=n.x,w=n.y,D=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+g)*R,s[2]=(v-y)*R,s[3]=0,s[4]=(d-g)*w,s[5]=(1-(f+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(v+y)*D,s[9]=(p-b)*D,s[10]=(1-(f+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),o=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let c=1/r,h=1/a,u=1/o;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Yi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,v;if(o===Yi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wo)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h,v,_;if(o===Yi)v=(a+r)*u,_=-2*u;else if(o===wo)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new U,xi=new gt,Om=new U(0,0,0),Fm=new U(1,1,1),ss=new U,Ya=new U,Zn=new U,Qu=new gt,ef=new pn,Er=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0,tf=new U,Js=new pn,Bi=new gt,Ka=new U,Zr=new U,Hm=new U,Gm=new pn,nf=new U(1,0,0),sf=new U(0,1,0),rf=new U(0,0,1),Vm={type:"added"},Wm={type:"removed"},en=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Er,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Dt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Zr,Ka,this.up):Bi.lookAt(Ka,Zr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Bi),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Vm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new U,Hi=new U,Yl=new U,Gi=new U,js=new U,Qs=new U,af=new U,Kl=new U,Zl=new U,$l=new U,Za=!1,Rs=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Hi.subVectors(n,t),Yl.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Hi),l=yi.dot(Yl),c=Hi.dot(Hi),h=Hi.dot(Yl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getUV(e,t,n,s,r,a,o,l){return Za===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Za=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Hi.subVectors(e,t),yi.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),yi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Za===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Za=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),Kl.subVectors(e,n);let l=js.dot(Kl),c=Qs.dot(Kl);if(l<=0&&c<=0)return t.copy(n);Zl.subVectors(e,s);let h=js.dot(Zl),u=Qs.dot(Zl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(js,a);$l.subVectors(e,r);let d=js.dot($l),v=Qs.dot($l);if(v>=0&&d<=v)return t.copy(r);let _=d*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Qs,o);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return af.subVectors(r,s),o=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector(af,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=uh(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jl(a,r,e+1/3),this.g=Jl(a,r,e),this.b=Jl(a,r,e-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=Fl(e.r),this.g=Fl(e.g),this.b=Fl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Wt.fromWorkingColorSpace(zn.copy(this),e),Math.round(xn(zn.r*255,0,255))*65536+Math.round(xn(zn.g*255,0,255))*256+Math.round(xn(zn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Xt){Wt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL($a);let n=ra(rs.h,$a.h,t),s=ra(rs.s,$a.s,t),r=ra(rs.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Je;Je.NAMES=Md;var Xm=0,Gn=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=mr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=ua,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mn=new U,Ja=new Ce,Yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}};var Do=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uo=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var qm=0,si=new gt,jl=new en,er=new U,$n=new In,$r=new In,An=new U,Nt=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_d(e)?Uo:Do)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors($n.min,$r.min),$n.expandByPoint(An),An.addVectors($n.max,$r.max),$n.expandByPoint(An)):($n.expandByPoint($r.min),$n.expandByPoint($r.max))}$n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)An.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(An));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),An.add(er)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let L=0;L<o;L++)c[L]=new U,h[L]=new U;let u=new U,f=new U,d=new U,v=new Ce,_=new Ce,p=new Ce,m=new U,b=new U;function y(L,G,W){u.fromArray(s,L*3),f.fromArray(s,G*3),d.fromArray(s,W*3),v.fromArray(a,L*2),_.fromArray(a,G*2),p.fromArray(a,W*2),f.sub(u),d.sub(u),_.sub(v),p.sub(v);let ie=1/(_.x*p.y-p.x*_.y);isFinite(ie)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(ie),b.copy(d).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(ie),c[L].add(m),c[G].add(m),c[W].add(m),h[L].add(b),h[G].add(b),h[W].add(b))}let g=this.groups;g.length===0&&(g=[{start:0,count:n.length}]);for(let L=0,G=g.length;L<G;++L){let W=g[L],ie=W.start,z=W.count;for(let X=ie,Q=ie+z;X<Q;X+=3)y(n[X+0],n[X+1],n[X+2])}let R=new U,w=new U,D=new U,J=new U;function E(L){D.fromArray(r,L*3),J.copy(D);let G=c[L];R.copy(G),R.sub(D.multiplyScalar(D.dot(G))).normalize(),w.crossVectors(J,G);let ie=w.dot(h[L])<0?-1:1;l[L*4]=R.x,l[L*4+1]=R.y,l[L*4+2]=R.z,l[L*4+3]=ie}for(let L=0,G=g.length;L<G;++L){let W=g[L],ie=W.start,z=W.count;for(let X=ie,Q=ie+z;X<Q;X+=3)E(n[X+0]),E(n[X+1]),E(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new Yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new gt,Ss=new Sr,ja=new jn,lf=new U,tr=new U,nr=new U,ir=new U,Ql=new U,Qa=new U,eo=new Ce,to=new Ce,no=new Ce,cf=new U,hf=new U,uf=new U,io=new U,so=new U,Ze=class extends en{constructor(e=new Nt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ql.fromBufferAttribute(u,e),a?Qa.addScaledVector(Ql,h):Qa.addScaledVector(Ql.sub(t),h))}t.add(Qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(ja.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ja,lf)===null||Ss.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(of.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],m=a[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,R=y;g<R;g+=3){let w=o.getX(g),D=o.getX(g+1),J=o.getX(g+2);s=ro(this,m,e,n,c,h,u,w,D,J),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=v,m=_;p<m;p+=3){let b=o.getX(p),y=o.getX(p+1),g=o.getX(p+2);s=ro(this,a,e,n,c,h,u,b,y,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],m=a[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,R=y;g<R;g+=3){let w=g,D=g+1,J=g+2;s=ro(this,m,e,n,c,h,u,w,D,J),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=v,m=_;p<m;p+=3){let b=p,y=p+1,g=p+2;s=ro(this,a,e,n,c,h,u,b,y,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ym(i,e,t,n,s,r,a,o){let l;if(e.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;so.copy(o),so.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(so);return c<t.near||c>t.far?null:{distance:c,point:so.clone(),object:i}}function ro(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,tr),i.getVertexPosition(l,nr),i.getVertexPosition(c,ir);let h=Ym(i,e,t,n,tr,nr,ir,io);if(h){s&&(eo.fromBufferAttribute(s,o),to.fromBufferAttribute(s,l),no.fromBufferAttribute(s,c),h.uv=Rs.getInterpolation(io,tr,nr,ir,eo,to,no,new Ce)),r&&(eo.fromBufferAttribute(r,o),to.fromBufferAttribute(r,l),no.fromBufferAttribute(r,c),h.uv1=Rs.getInterpolation(io,tr,nr,ir,eo,to,no,new Ce),h.uv2=h.uv1),a&&(cf.fromBufferAttribute(a,o),hf.fromBufferAttribute(a,l),uf.fromBufferAttribute(a,c),h.normal=Rs.getInterpolation(io,tr,nr,ir,cf,hf,uf,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Rs.getNormal(tr,nr,ir,u.normal),h.face=u}return h}var on=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function v(_,p,m,b,y,g,R,w,D,J,E){let L=g/D,G=R/J,W=g/2,ie=R/2,z=w/2,X=D+1,Q=J+1,fe=0,he=0,Z=new U;for(let k=0;k<Q;k++){let T=k*G-ie;for(let K=0;K<X;K++){let B=K*L-W;Z[_]=B*b,Z[p]=T*y,Z[m]=z,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[m]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(K/D),u.push(1-k/J),fe+=1}}for(let k=0;k<J;k++)for(let T=0;T<D;T++){let K=f+T+X*k,B=f+T+X*(k+1),q=f+(T+1)+X*(k+1),ee=f+(T+1)+X*k;l.push(K,B,ee),l.push(B,q,ee),he+=6}o.addGroup(d,he,E),d+=he,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function Km(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bd(i){return i.getRenderTarget()===null?i.outputColorSpace:Wt.workingColorSpace}var Dr={clone:Tr,merge:Bn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qt=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,Sc=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new qt(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new qt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new qt(sr,rr,e,t);o.layers=this.layers,this.add(o);let l=new qt(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new qt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ko=class extends Rn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:xr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(aa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ls?Xt:Wn),this.texture=new ko(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Ci});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=Ln),new Sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ec=new U,Jm=new U,jm=new Dt,Xi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ec.subVectors(n,t).cross(Jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jm.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new jn,ao=new U,pa=class{constructor(e=new Xi,t=new Xi,n=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],v=s[9],_=s[10],p=s[11],m=s[12],b=s[13],y=s[14],g=s[15];if(n[0].setComponents(l-r,f-c,p-d,g-m).normalize(),n[1].setComponents(l+r,f+c,p+d,g+m).normalize(),n[2].setComponents(l+a,f+h,p+v,g+b).normalize(),n[3].setComponents(l-a,f-h,p-v,g-b).normalize(),n[4].setComponents(l-o,f-u,p-_,g-y).normalize(),t===Yi)n[5].setComponents(l+o,f+u,p+_,g+y).normalize();else if(t===wo)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qm(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let _=0,p=v.length;_<p;_++){let m=v[_];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Zt=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],v=[],_=[],p=[];for(let m=0;m<h;m++){let b=m*f-a;for(let y=0;y<c;y++){let g=y*u-r;v.push(g,-b,0),_.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let y=b+c*m,g=b+c*(m+1),R=b+1+c*(m+1),w=b+1+c*m;d.push(y,g,w),d.push(g,R,w)}this.setIndex(d),this.setAttribute("position",new ct(v,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,S0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,I0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Y0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Q0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,eg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,mg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,ov=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mv=`#define PHONG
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
}`,bv=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tv=`#define TOON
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
}`,Av=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wv=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Pv=`uniform vec3 color;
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
}`,Lv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Iv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pt={alphahash_fragment:e0,alphahash_pars_fragment:t0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:a0,aomap_pars_fragment:o0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:f0,iridescence_fragment:d0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:_0,color_pars_vertex:M0,color_vertex:b0,common:S0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:w0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:L0,envmap_fragment:I0,envmap_common_pars_fragment:D0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:Y0,envmap_vertex:k0,fog_vertex:z0,fog_pars_vertex:O0,fog_fragment:F0,fog_pars_fragment:B0,gradientmap_pars_fragment:H0,lightmap_fragment:G0,lightmap_pars_fragment:V0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:K0,lights_toon_pars_fragment:Z0,lights_phong_fragment:$0,lights_phong_pars_fragment:J0,lights_physical_fragment:j0,lights_physical_pars_fragment:Q0,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphcolor_vertex:dg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:vg,normal_fragment_maps:xg,normal_pars_fragment:yg,normal_pars_vertex:_g,normal_vertex:Mg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:wg,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Pg,dithering_fragment:Lg,dithering_pars_fragment:Ig,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Og,skinbase_vertex:Fg,skinning_pars_vertex:Bg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:Yg,transmission_pars_fragment:Kg,uv_pars_fragment:Zg,uv_pars_vertex:$g,uv_vertex:Jg,worldpos_vertex:jg,background_vert:Qg,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:av,distanceRGBA_vert:ov,distanceRGBA_frag:lv,equirect_vert:cv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:vv,meshmatcap_frag:xv,meshnormal_vert:yv,meshnormal_frag:_v,meshphong_vert:Mv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:Ev,meshtoon_vert:Tv,meshtoon_frag:Av,points_vert:wv,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Lv,sprite_frag:Iv},qe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},wi={basic:{uniforms:Bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Bn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Bn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Bn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Bn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Bn([qe.points,qe.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Bn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Bn([qe.common,qe.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Bn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Bn([qe.sprite,qe.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Bn([qe.common,qe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Bn([qe.lights,qe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};wi.physical={uniforms:Bn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var oo={r:0,b:0,g:0};function Dv(i,e,t,n,s,r,a){let o=new Je(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(p,m){let b=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),b=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===al)?(h===void 0&&(h=new Ze(new on(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Tr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Wt.getTransfer(y.colorSpace)!==sn,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new Zt(2,2),new Et({name:"BackgroundMaterial",uniforms:Tr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==sn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(oo,bd(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:v}}function Uv(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(z,X,Q,fe,he){let Z=!1;if(a){let k=_(fe,Q,X);c!==k&&(c=k,d(c.object)),Z=m(z,fe,Q,he),Z&&b(z,fe,Q,he)}else{let k=X.wireframe===!0;(c.geometry!==fe.id||c.program!==Q.id||c.wireframe!==k)&&(c.geometry=fe.id,c.program=Q.id,c.wireframe=k,Z=!0)}he!==null&&t.update(he,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,J(z,X,Q,fe),he!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(he).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(z){return n.isWebGL2?i.bindVertexArray(z):r.bindVertexArrayOES(z)}function v(z){return n.isWebGL2?i.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function _(z,X,Q){let fe=Q.wireframe===!0,he=o[z.id];he===void 0&&(he={},o[z.id]=he);let Z=he[X.id];Z===void 0&&(Z={},he[X.id]=Z);let k=Z[fe];return k===void 0&&(k=p(f()),Z[fe]=k),k}function p(z){let X=[],Q=[],fe=[];for(let he=0;he<s;he++)X[he]=0,Q[he]=0,fe[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Q,attributeDivisors:fe,object:z,attributes:{},index:null}}function m(z,X,Q,fe){let he=c.attributes,Z=X.attributes,k=0,T=Q.getAttributes();for(let K in T)if(T[K].location>=0){let q=he[K],ee=Z[K];if(ee===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(ee=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(ee=z.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;k++}return c.attributesNum!==k||c.index!==fe}function b(z,X,Q,fe){let he={},Z=X.attributes,k=0,T=Q.getAttributes();for(let K in T)if(T[K].location>=0){let q=Z[K];q===void 0&&(K==="instanceMatrix"&&z.instanceMatrix&&(q=z.instanceMatrix),K==="instanceColor"&&z.instanceColor&&(q=z.instanceColor));let ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),he[K]=ee,k++}c.attributes=he,c.attributesNum=k,c.index=fe}function y(){let z=c.newAttributes;for(let X=0,Q=z.length;X<Q;X++)z[X]=0}function g(z){R(z,0)}function R(z,X){let Q=c.newAttributes,fe=c.enabledAttributes,he=c.attributeDivisors;Q[z]=1,fe[z]===0&&(i.enableVertexAttribArray(z),fe[z]=1),he[z]!==X&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,X),he[z]=X)}function w(){let z=c.newAttributes,X=c.enabledAttributes;for(let Q=0,fe=X.length;Q<fe;Q++)X[Q]!==z[Q]&&(i.disableVertexAttribArray(Q),X[Q]=0)}function D(z,X,Q,fe,he,Z,k){k===!0?i.vertexAttribIPointer(z,X,Q,he,Z):i.vertexAttribPointer(z,X,Q,fe,he,Z)}function J(z,X,Q,fe){if(n.isWebGL2===!1&&(z.isInstancedMesh||fe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let he=fe.attributes,Z=Q.getAttributes(),k=X.defaultAttributeValues;for(let T in Z){let K=Z[T];if(K.location>=0){let B=he[T];if(B===void 0&&(T==="instanceMatrix"&&z.instanceMatrix&&(B=z.instanceMatrix),T==="instanceColor"&&z.instanceColor&&(B=z.instanceColor)),B!==void 0){let q=B.normalized,ee=B.itemSize,ge=t.get(B);if(ge===void 0)continue;let j=ge.buffer,F=ge.type,ve=ge.bytesPerElement,Te=n.isWebGL2===!0&&(F===i.INT||F===i.UNSIGNED_INT||B.gpuType===ld);if(B.isInterleavedBufferAttribute){let _e=B.data,$=_e.stride,re=B.offset;if(_e.isInstancedInterleavedBuffer){for(let Ae=0;Ae<K.locationSize;Ae++)R(K.location+Ae,_e.meshPerAttribute);z.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ae=0;Ae<K.locationSize;Ae++)g(K.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ae=0;Ae<K.locationSize;Ae++)D(K.location+Ae,ee/K.locationSize,F,q,$*ve,(re+ee/K.locationSize*Ae)*ve,Te)}else{if(B.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)R(K.location+_e,B.meshPerAttribute);z.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let _e=0;_e<K.locationSize;_e++)g(K.location+_e);i.bindBuffer(i.ARRAY_BUFFER,j);for(let _e=0;_e<K.locationSize;_e++)D(K.location+_e,ee/K.locationSize,F,q,ee*ve,ee/K.locationSize*_e*ve,Te)}}else if(k!==void 0){let q=k[T];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(K.location,q);break;case 3:i.vertexAttrib3fv(K.location,q);break;case 4:i.vertexAttrib4fv(K.location,q);break;default:i.vertexAttrib1fv(K.location,q)}}}}w()}function E(){W();for(let z in o){let X=o[z];for(let Q in X){let fe=X[Q];for(let he in fe)v(fe[he].object),delete fe[he];delete X[Q]}delete o[z]}}function L(z){if(o[z.id]===void 0)return;let X=o[z.id];for(let Q in X){let fe=X[Q];for(let he in fe)v(fe[he].object),delete fe[he];delete X[Q]}delete o[z.id]}function G(z){for(let X in o){let Q=o[X];if(Q[z.id]===void 0)continue;let fe=Q[z.id];for(let he in fe)v(fe[he].object),delete fe[he];delete Q[z.id]}}function W(){ie(),h=!0,c!==l&&(c=l,d(c.object))}function ie(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:W,resetDefaultState:ie,dispose:E,releaseStatesOfGeometry:L,releaseStatesOfProgram:G,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function Nv(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,v;if(s)d=i,v="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[v](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_];t.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function kv(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,g=a||e.has("OES_texture_float"),R=y&&g,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:y,floatFragmentTextures:g,floatVertexTextures:R,maxSamples:w}}function zv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xi,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,y=b*4,g=m.clippingState||null;l.value=g,g=h(v,f,y,d);for(let R=0;R!==y;++R)g[R]=t[R];m.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,v!==!0||p===null){let m=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,g=d;y!==_;++y,g+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Ov(i){let e=new WeakMap;function t(a,o){return o===gc?a.mapping=xr:o===vc&&(a.mapping=yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gc||o===vc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ec(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var us=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fr=4,ff=[.125,.215,.35,.446,.526,.582],ws=20,tc=new us,df=new Je,nc=null,ic=0,sc=0,Ts=(1+Math.sqrt(5))/2,ar=1/Ts,pf=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Ts,ar),new U(0,Ts,-ar),new U(ar,0,Ts),new U(-ar,0,Ts),new U(Ts,ar,0),new U(-Ts,ar,0)],Ar=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,sc),e.scissorTest=!1,lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Xn,format:ri,colorSpace:yn,depthBuffer:!1},s=mf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fv(r)),this._blurMaterial=Bv(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,n,s){let o=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(df),h.toneMapping=Pi,h.autoClear=!1;let d=new Ut({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),v=new Ze(new on,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(df),_=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;lo(s,b*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xr||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;lo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pf[(s-1)%pf.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),_=r/v,p=isFinite(r)?1+Math.floor(h*_):ws;p>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ws}`);let m=[],b=0;for(let D=0;D<ws;++D){let J=D/_,E=Math.exp(-J*J/2);m.push(E),D===0?b+=E:D<p&&(b+=2*E)}for(let D=0;D<m.length;D++)m[D]=m[D]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-n;let g=this._sizeLods[s],R=3*g*(s>y-fr?s-y+fr:0),w=4*(this._cubeSize-g);lo(t,R,w,3*g,2*g),l.setRenderTarget(t),l.render(u,tc)}};function Fv(i){let e=[],t=[],n=[],s=i,r=i-fr+1+ff.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-fr?l=ff[a-i+fr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,_=3,p=2,m=1,b=new Float32Array(_*v*d),y=new Float32Array(p*v*d),g=new Float32Array(m*v*d);for(let w=0;w<d;w++){let D=w%3*2/3-1,J=w>2?0:-1,E=[D,J,0,D+2/3,J,0,D+2/3,J+1,0,D,J,0,D+2/3,J+1,0,D,J+1,0];b.set(E,_*v*w),y.set(f,p*v*w);let L=[w,w,w,w,w,w];g.set(L,m*v*w)}let R=new Nt;R.setAttribute("position",new Yt(b,_)),R.setAttribute("uv",new Yt(y,p)),R.setAttribute("faceIndex",new Yt(g,m)),e.push(R),s>fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mf(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bv(i,e,t){let n=new Float32Array(ws),s=new U(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function gf(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function vf(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function Hv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===gc||l===vc,h=l===xr||l===yr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Ar(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Ar(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vv(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let _=f.morphAttributes[v];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)e.update(f[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let _=d[v];for(let p=0,m=_.length;p<m;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,v=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let y=0,g=b.length;y<g;y+=3){let R=b[y+0],w=b[y+1],D=b[y+2];f.push(R,w,w,D,D,R)}}else if(v!==void 0){let b=v.array;_=v.version;for(let y=0,g=b.length/3-1;y<g;y+=3){let R=y+0,w=y+1,D=y+2;f.push(R,w,w,D,D,R)}}else return;let p=new(_d(f)?Uo:Do)(f,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Wv(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,v){i.drawElements(r,v,o,d*l),t.update(v,r,1)}function u(d,v,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,v,o,d*l,_),t.update(v,r,_)}function f(d,v,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(d[m]/l,v[m]);else{p.multiDrawElementsWEBGL(r,v,0,o,d,0,_);let m=0;for(let b=0;b<_;b++)m+=v[b];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Xv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qv(i,e){return i[0]-e[0]}function Yv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Kv(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Jt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==v){let z=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,g=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],J=0;b===!0&&(J=1),y===!0&&(J=2),g===!0&&(J=3);let E=h.attributes.position.count*J,L=1;E>e.maxTextureSize&&(L=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let G=new Float32Array(E*L*4*v),W=new Lo(G,E,L,v);W.type=qi,W.needsUpdate=!0;let ie=J*4;for(let X=0;X<v;X++){let Q=R[X],fe=w[X],he=D[X],Z=E*L*4*X;for(let k=0;k<Q.count;k++){let T=k*ie;b===!0&&(a.fromBufferAttribute(Q,k),G[Z+T+0]=a.x,G[Z+T+1]=a.y,G[Z+T+2]=a.z,G[Z+T+3]=0),y===!0&&(a.fromBufferAttribute(fe,k),G[Z+T+4]=a.x,G[Z+T+5]=a.y,G[Z+T+6]=a.z,G[Z+T+7]=0),g===!0&&(a.fromBufferAttribute(he,k),G[Z+T+8]=a.x,G[Z+T+9]=a.y,G[Z+T+10]=a.z,G[Z+T+11]=he.itemSize===4?a.w:1)}}_={count:v,texture:W,size:new Ce(E,L)},r.set(h,_),h.addEventListener("dispose",z)}let p=0;for(let b=0;b<f.length;b++)p+=f[b];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==d){v=[];for(let y=0;y<d;y++)v[y]=[y,0];n[h.id]=v}for(let y=0;y<d;y++){let g=v[y];g[0]=y,g[1]=f[y]}v.sort(Yv);for(let y=0;y<8;y++)y<d&&v[y][1]?(o[y][0]=v[y][0],o[y][1]=v[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(qv);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let g=o[y],R=g[0],w=g[1];R!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+y)!==_[R]&&h.setAttribute("morphTarget"+y,_[R]),p&&h.getAttribute("morphNormal"+y)!==p[R]&&h.setAttribute("morphNormal"+y,p[R]),s[y]=w,m+=w):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let b=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Zv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var zo=class extends Rn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ps,h!==Ps&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=as),n===void 0&&h===_r&&(n=Cs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ed=new Rn,Td=new zo(1,1);Td.compareFunction=xd;var Ad=new Lo,wd=new bc,Rd=new ko,xf=[],yf=[],_f=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Mn(t,n)}}function t1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),Mn(t,n)}}function n1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),Mn(t,n)}}function i1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function o1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Td:Ed;t.setTexture2D(e||r,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rd,s)}function p1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ad,s)}function m1(i){switch(i){case 5126:return $v;case 35664:return Jv;case 35665:return jv;case 35666:return Qv;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(i,e){i.uniform1fv(this.addr,e)}function v1(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function x1(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function y1(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function _1(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M1(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b1(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S1(i,e){i.uniform1iv(this.addr,e)}function E1(i,e){i.uniform2iv(this.addr,e)}function T1(i,e){i.uniform3iv(this.addr,e)}function A1(i,e){i.uniform4iv(this.addr,e)}function w1(i,e){i.uniform1uiv(this.addr,e)}function R1(i,e){i.uniform2uiv(this.addr,e)}function C1(i,e){i.uniform3uiv(this.addr,e)}function P1(i,e){i.uniform4uiv(this.addr,e)}function L1(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ed,r[a])}function I1(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wd,r[a])}function D1(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rd,r[a])}function U1(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ad,r[a])}function N1(i){switch(i){case 5126:return g1;case 35664:return v1;case 35665:return x1;case 35666:return y1;case 35674:return _1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return w1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m1(t.type)}},Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N1(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function k1(i,e,t){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(t,c===void 0?new Tc(o,i,e):new Ac(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new wc(o),Sf(t,u)),t=u}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);k1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ef(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z1=37297,O1=0;function F1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function B1(i){let e=Wt.getPrimaries(Wt.workingColorSpace),t=Wt.getPrimaries(i),n;switch(e===t?n="":e===Ao&&t===To?n="LinearDisplayP3ToLinearSRGB":e===To&&t===Ao&&(n="LinearSRGBToLinearDisplayP3"),i){case yn:case ll:return[n,"LinearTransferOETF"];case Xt:case hh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+F1(i.getShaderSource(e),a)}else return s}function H1(i,e){let t=B1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function G1(i,e){let t;switch(e){case Yp:t="Linear";break;case Kp:t="Reinhard";break;case Zp:t="OptimizedCineon";break;case $p:t="ACESFilmic";break;case jp:t="AgX";break;case Jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function V1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(dr).join(`
`)}function W1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(dr).join(`
`)}function X1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function dr(i){return i!==""}function Af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(Y1,Z1)}var K1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Z1(i,e){let t=Pt[e];if(t===void 0){let n=K1.get(e);if(n!==void 0)t=Pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rc(t)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace($1,J1)}function J1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Q1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case yr:e="ENVMAP_TYPE_CUBE";break;case al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ex(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function tx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ad:e="ENVMAP_BLENDING_MULTIPLY";break;case Xp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function nx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ix(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j1(t),c=Q1(t),h=ex(t),u=tx(t),f=nx(t),d=t.isWebGL2?"":V1(t),v=W1(t),_=X1(r),p=s.createProgram(),m,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(dr).join(`
`),m.length>0&&(m+=`
`),b=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(dr).join(`
`),b.length>0&&(b+=`
`)):(m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),b=[d,Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?G1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,H1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dr).join(`
`)),a=Rc(a),a=Af(a,t),a=wf(a,t),o=Rc(o),o=Af(o,t),o=wf(o,t),a=Rf(a),o=Rf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let g=y+m+a,R=y+b+o,w=Ef(s,s.VERTEX_SHADER,g),D=Ef(s,s.FRAGMENT_SHADER,R);s.attachShader(p,w),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function J(W){if(i.debug.checkShaderErrors){let ie=s.getProgramInfoLog(p).trim(),z=s.getShaderInfoLog(w).trim(),X=s.getShaderInfoLog(D).trim(),Q=!0,fe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,D);else{let he=Tf(s,w,"vertex"),Z=Tf(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+he+`
`+Z)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(z===""||X==="")&&(fe=!1);fe&&(W.diagnostics={runnable:Q,programLog:ie,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:b}})}s.deleteShader(w),s.deleteShader(D),E=new vr(s,p),L=q1(s,p)}let E;this.getUniforms=function(){return E===void 0&&J(this),E};let L;this.getAttributes=function(){return L===void 0&&J(this),L};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(p,z1)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=D,this}var sx=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pc(e),t.set(e,n)),n}},Pc=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function rx(i,e,t,n,s,r,a){let o=new Io,l=new Cc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function p(E,L,G,W,ie){let z=W.fog,X=ie.geometry,Q=E.isMeshStandardMaterial?W.environment:null,fe=(E.isMeshStandardMaterial?t:e).get(E.envMap||Q),he=fe&&fe.mapping===al?fe.image.height:null,Z=v[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let k=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,T=k!==void 0?k.length:0,K=0;X.morphAttributes.position!==void 0&&(K=1),X.morphAttributes.normal!==void 0&&(K=2),X.morphAttributes.color!==void 0&&(K=3);let B,q,ee,ge;if(Z){let ft=wi[Z];B=ft.vertexShader,q=ft.fragmentShader}else B=E.vertexShader,q=E.fragmentShader,l.update(E),ee=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);let j=i.getRenderTarget(),F=ie.isInstancedMesh===!0,ve=ie.isBatchedMesh===!0,Te=!!E.map,_e=!!E.matcap,$=!!fe,re=!!E.aoMap,Ae=!!E.lightMap,be=!!E.bumpMap,ce=!!E.normalMap,De=!!E.displacementMap,ke=!!E.emissiveMap,P=!!E.metalnessMap,A=!!E.roughnessMap,ne=E.anisotropy>0,Me=E.clearcoat>0,Se=E.iridescence>0,me=E.sheen>0,Xe=E.transmission>0,Le=ne&&!!E.anisotropyMap,Ye=Me&&!!E.clearcoatMap,Ke=Me&&!!E.clearcoatNormalMap,Qe=Me&&!!E.clearcoatRoughnessMap,Ee=Se&&!!E.iridescenceMap,vt=Se&&!!E.iridescenceThicknessMap,Ge=me&&!!E.sheenColorMap,we=me&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Be=!!E.specularColorMap,lt=!!E.specularIntensityMap,_t=Xe&&!!E.transmissionMap,At=Xe&&!!E.thicknessMap,at=!!E.gradientMap,ze=!!E.alphaMap,V=E.alphaTest>0,We=!!E.alphaHash,He=!!E.extensions,ht=!!X.attributes.uv1,rt=!!X.attributes.uv2,Ot=!!X.attributes.uv3,kt=Pi;return E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(kt=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:B,fragmentShader:q,defines:E.defines,customVertexShaderID:ee,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ve,instancing:F,instancingColor:F&&ie.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yn,map:Te,matcap:_e,envMap:$,envMapMode:$&&fe.mapping,envMapCubeUVHeight:he,aoMap:re,lightMap:Ae,bumpMap:be,normalMap:ce,displacementMap:f&&De,emissiveMap:ke,normalMapObjectSpace:ce&&E.normalMapType===um,normalMapTangentSpace:ce&&E.normalMapType===vd,metalnessMap:P,roughnessMap:A,anisotropy:ne,anisotropyMap:Le,clearcoat:Me,clearcoatMap:Ye,clearcoatNormalMap:Ke,clearcoatRoughnessMap:Qe,iridescence:Se,iridescenceMap:Ee,iridescenceThicknessMap:vt,sheen:me,sheenColorMap:Ge,sheenRoughnessMap:we,specularMap:$e,specularColorMap:Be,specularIntensityMap:lt,transmission:Xe,transmissionMap:_t,thicknessMap:At,gradientMap:at,opaque:E.transparent===!1&&E.blending===mr,alphaMap:ze,alphaTest:V,alphaHash:We,combine:E.combine,mapUv:Te&&_(E.map.channel),aoMapUv:re&&_(E.aoMap.channel),lightMapUv:Ae&&_(E.lightMap.channel),bumpMapUv:be&&_(E.bumpMap.channel),normalMapUv:ce&&_(E.normalMap.channel),displacementMapUv:De&&_(E.displacementMap.channel),emissiveMapUv:ke&&_(E.emissiveMap.channel),metalnessMapUv:P&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:Le&&_(E.anisotropyMap.channel),clearcoatMapUv:Ye&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(E.sheenRoughnessMap.channel),specularMapUv:$e&&_(E.specularMap.channel),specularColorMapUv:Be&&_(E.specularColorMap.channel),specularIntensityMapUv:lt&&_(E.specularIntensityMap.channel),transmissionMapUv:_t&&_(E.transmissionMap.channel),thicknessMapUv:At&&_(E.thicknessMap.channel),alphaMapUv:ze&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ce||ne),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:ht,vertexUv2s:rt,vertexUv3s:Ot,pointsUvs:ie.isPoints===!0&&!!X.attributes.uv&&(Te||ze),fog:!!z,useFog:E.fog===!0,fogExp2:z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ie.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:K,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Te&&E.map.isVideoTexture===!0&&Wt.getTransfer(E.map.colorSpace)===sn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:He&&E.extensions.derivatives===!0,extensionFragDepth:He&&E.extensions.fragDepth===!0,extensionDrawBuffers:He&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:He&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:He&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let L=[];if(E.shaderID?L.push(E.shaderID):(L.push(E.customVertexShaderID),L.push(E.customFragmentShaderID)),E.defines!==void 0)for(let G in E.defines)L.push(G),L.push(E.defines[G]);return E.isRawShaderMaterial===!1&&(b(L,E),y(L,E),L.push(i.outputColorSpace)),L.push(E.customProgramCacheKey),L.join()}function b(E,L){E.push(L.precision),E.push(L.outputColorSpace),E.push(L.envMapMode),E.push(L.envMapCubeUVHeight),E.push(L.mapUv),E.push(L.alphaMapUv),E.push(L.lightMapUv),E.push(L.aoMapUv),E.push(L.bumpMapUv),E.push(L.normalMapUv),E.push(L.displacementMapUv),E.push(L.emissiveMapUv),E.push(L.metalnessMapUv),E.push(L.roughnessMapUv),E.push(L.anisotropyMapUv),E.push(L.clearcoatMapUv),E.push(L.clearcoatNormalMapUv),E.push(L.clearcoatRoughnessMapUv),E.push(L.iridescenceMapUv),E.push(L.iridescenceThicknessMapUv),E.push(L.sheenColorMapUv),E.push(L.sheenRoughnessMapUv),E.push(L.specularMapUv),E.push(L.specularColorMapUv),E.push(L.specularIntensityMapUv),E.push(L.transmissionMapUv),E.push(L.thicknessMapUv),E.push(L.combine),E.push(L.fogExp2),E.push(L.sizeAttenuation),E.push(L.morphTargetsCount),E.push(L.morphAttributeCount),E.push(L.numDirLights),E.push(L.numPointLights),E.push(L.numSpotLights),E.push(L.numSpotLightMaps),E.push(L.numHemiLights),E.push(L.numRectAreaLights),E.push(L.numDirLightShadows),E.push(L.numPointLightShadows),E.push(L.numSpotLightShadows),E.push(L.numSpotLightShadowsWithMaps),E.push(L.numLightProbes),E.push(L.shadowMapType),E.push(L.toneMapping),E.push(L.numClippingPlanes),E.push(L.numClipIntersection),E.push(L.depthPacking)}function y(E,L){o.disableAll(),L.isWebGL2&&o.enable(0),L.supportsVertexTextures&&o.enable(1),L.instancing&&o.enable(2),L.instancingColor&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),E.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.skinning&&o.enable(4),L.morphTargets&&o.enable(5),L.morphNormals&&o.enable(6),L.morphColors&&o.enable(7),L.premultipliedAlpha&&o.enable(8),L.shadowMapEnabled&&o.enable(9),L.useLegacyLights&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function g(E){let L=v[E.type],G;if(L){let W=wi[L];G=Dr.clone(W.uniforms)}else G=E.uniforms;return G}function R(E,L){let G;for(let W=0,ie=c.length;W<ie;W++){let z=c[W];if(z.cacheKey===L){G=z,++G.usedTimes;break}}return G===void 0&&(G=new ix(i,L,E,r),c.push(G)),G}function w(E){if(--E.usedTimes===0){let L=c.indexOf(E);c[L]=c[c.length-1],c.pop(),E.destroy()}}function D(E){l.remove(E)}function J(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:R,releaseProgram:w,releaseShaderCache:D,programs:c,dispose:J}}function ax(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,v,_,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:_,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function o(u,f,d,v,_,p){let m=a(u,f,d,v,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,v,_,p){let m=a(u,f,d,v,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||ox),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function lx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Lf,i.set(n,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ux=0;function fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dx(i,e){let t=new cx,n=hx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new U);let r=new U,a=new gt,o=new gt;function l(h,u){let f=0,d=0,v=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let _=0,p=0,m=0,b=0,y=0,g=0,R=0,w=0,D=0,J=0,E=0;h.sort(fx);let L=u===!0?Math.PI:1;for(let W=0,ie=h.length;W<ie;W++){let z=h[W],X=z.color,Q=z.intensity,fe=z.distance,he=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=X.r*Q*L,d+=X.g*Q*L,v+=X.b*Q*L;else if(z.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(z.sh.coefficients[Z],Q);E++}else if(z.isDirectionalLight){let Z=t.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity*L),z.castShadow){let k=z.shadow,T=n.get(z);T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,s.directionalShadow[_]=T,s.directionalShadowMap[_]=he,s.directionalShadowMatrix[_]=z.shadow.matrix,g++}s.directional[_]=Z,_++}else if(z.isSpotLight){let Z=t.get(z);Z.position.setFromMatrixPosition(z.matrixWorld),Z.color.copy(X).multiplyScalar(Q*L),Z.distance=fe,Z.coneCos=Math.cos(z.angle),Z.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Z.decay=z.decay,s.spot[m]=Z;let k=z.shadow;if(z.map&&(s.spotLightMap[D]=z.map,D++,k.updateMatrices(z),z.castShadow&&J++),s.spotLightMatrix[m]=k.matrix,z.castShadow){let T=n.get(z);T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,s.spotShadow[m]=T,s.spotShadowMap[m]=he,w++}m++}else if(z.isRectAreaLight){let Z=t.get(z);Z.color.copy(X).multiplyScalar(Q),Z.halfWidth.set(z.width*.5,0,0),Z.halfHeight.set(0,z.height*.5,0),s.rectArea[b]=Z,b++}else if(z.isPointLight){let Z=t.get(z);if(Z.color.copy(z.color).multiplyScalar(z.intensity*L),Z.distance=z.distance,Z.decay=z.decay,z.castShadow){let k=z.shadow,T=n.get(z);T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,T.shadowCameraNear=k.camera.near,T.shadowCameraFar=k.camera.far,s.pointShadow[p]=T,s.pointShadowMap[p]=he,s.pointShadowMatrix[p]=z.shadow.matrix,R++}s.point[p]=Z,p++}else if(z.isHemisphereLight){let Z=t.get(z);Z.skyColor.copy(z.color).multiplyScalar(Q*L),Z.groundColor.copy(z.groundColor).multiplyScalar(Q*L),s.hemi[y]=Z,y++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=qe.LTC_FLOAT_1,s.rectAreaLTC2=qe.LTC_FLOAT_2):(s.rectAreaLTC1=qe.LTC_HALF_1,s.rectAreaLTC2=qe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=qe.LTC_FLOAT_1,s.rectAreaLTC2=qe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=qe.LTC_HALF_1,s.rectAreaLTC2=qe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=v;let G=s.hash;(G.directionalLength!==_||G.pointLength!==p||G.spotLength!==m||G.rectAreaLength!==b||G.hemiLength!==y||G.numDirectionalShadows!==g||G.numPointShadows!==R||G.numSpotShadows!==w||G.numSpotMaps!==D||G.numLightProbes!==E)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=b,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=g,s.directionalShadowMap.length=g,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=g,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+D-J,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=E,G.directionalLength=_,G.pointLength=p,G.spotLength=m,G.rectAreaLength=b,G.hemiLength=y,G.numDirectionalShadows=g,G.numPointShadows=R,G.numSpotShadows=w,G.numSpotMaps=D,G.numLightProbes=E,s.version=ux++)}function c(h,u){let f=0,d=0,v=0,_=0,p=0,m=u.matrixWorldInverse;for(let b=0,y=h.length;b<y;b++){let g=h[b];if(g.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),f++}else if(g.isSpotLight){let R=s.spot[v];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(g.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(g.width*.5,0,0),R.halfHeight.set(0,g.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let R=s.point[d];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(g.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function If(i,e){let t=new dx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function px(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new If(i,e),t.set(r,[l])):a>=o.length?(l=new If(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Lc=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`;function vx(i,e,t){let n=new pa,s=new Ce,r=new Ce,a=new Jt,o=new Lc({depthPacking:hm}),l=new Ic,c={},h=t.maxTextureSize,u={[Li]:wn,[wn]:Li,[rn]:rn},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Nt;v.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let m=this.type;this.render=function(w,D,J){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),L=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ci),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let ie=m!==Wi&&this.type===Wi,z=m===Wi&&this.type!==Wi;for(let X=0,Q=w.length;X<Q;X++){let fe=w[X],he=fe.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;s.copy(he.mapSize);let Z=he.getFrameExtents();if(s.multiply(Z),r.copy(he.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,he.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,he.mapSize.y=r.y)),he.map===null||ie===!0||z===!0){let T=this.type!==Wi?{minFilter:dn,magFilter:dn}:{};he.map!==null&&he.map.dispose(),he.map=new Cn(s.x,s.y,T),he.map.texture.name=fe.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let k=he.getViewportCount();for(let T=0;T<k;T++){let K=he.getViewport(T);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),W.viewport(a),he.updateMatrices(fe,T),n=he.getFrustum(),g(D,J,he.camera,fe,this.type)}he.isPointLightShadow!==!0&&this.type===Wi&&b(he,J),he.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,L,G)};function b(w,D){let J=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Cn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(D,null,J,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(D,null,J,d,_,null)}function y(w,D,J,E){let L=null,G=J.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(G!==void 0)L=G;else if(L=J.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let W=L.uuid,ie=D.uuid,z=c[W];z===void 0&&(z={},c[W]=z);let X=z[ie];X===void 0&&(X=L.clone(),z[ie]=X,D.addEventListener("dispose",R)),L=X}if(L.visible=D.visible,L.wireframe=D.wireframe,E===Wi?L.side=D.shadowSide!==null?D.shadowSide:D.side:L.side=D.shadowSide!==null?D.shadowSide:u[D.side],L.alphaMap=D.alphaMap,L.alphaTest=D.alphaTest,L.map=D.map,L.clipShadows=D.clipShadows,L.clippingPlanes=D.clippingPlanes,L.clipIntersection=D.clipIntersection,L.displacementMap=D.displacementMap,L.displacementScale=D.displacementScale,L.displacementBias=D.displacementBias,L.wireframeLinewidth=D.wireframeLinewidth,L.linewidth=D.linewidth,J.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let W=i.properties.get(L);W.light=J}return L}function g(w,D,J,E,L){if(w.visible===!1)return;if(w.layers.test(D.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Wi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld);let ie=e.update(w),z=w.material;if(Array.isArray(z)){let X=ie.groups;for(let Q=0,fe=X.length;Q<fe;Q++){let he=X[Q],Z=z[he.materialIndex];if(Z&&Z.visible){let k=y(w,Z,E,L);w.onBeforeShadow(i,w,D,J,ie,k,he),i.renderBufferDirect(J,null,ie,k,w,he),w.onAfterShadow(i,w,D,J,ie,k,he)}}}else if(z.visible){let X=y(w,z,E,L);w.onBeforeShadow(i,w,D,J,ie,X,null),i.renderBufferDirect(J,null,ie,X,w,null),w.onAfterShadow(i,w,D,J,ie,X,null)}}let W=w.children;for(let ie=0,z=W.length;ie<z;ie++)g(W[ie],D,J,E,L)}function R(w){w.target.removeEventListener("dispose",R);for(let J in c){let E=c[J],L=w.target.uuid;L in E&&(E[L].dispose(),delete E[L])}}}function xx(i,e,t){let n=t.isWebGL2;function s(){let V=!1,We=new Jt,He=null,ht=new Jt(0,0,0,0);return{setMask:function(rt){He!==rt&&!V&&(i.colorMask(rt,rt,rt,rt),He=rt)},setLocked:function(rt){V=rt},setClear:function(rt,Ot,kt,Ht,ft){ft===!0&&(rt*=Ht,Ot*=Ht,kt*=Ht),We.set(rt,Ot,kt,Ht),ht.equals(We)===!1&&(i.clearColor(rt,Ot,kt,Ht),ht.copy(We))},reset:function(){V=!1,He=null,ht.set(-1,0,0,0)}}}function r(){let V=!1,We=null,He=null,ht=null;return{setTest:function(rt){rt?ve(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(rt){We!==rt&&!V&&(i.depthMask(rt),We=rt)},setFunc:function(rt){if(He!==rt){switch(rt){case Op:i.depthFunc(i.NEVER);break;case Fp:i.depthFunc(i.ALWAYS);break;case Bp:i.depthFunc(i.LESS);break;case bo:i.depthFunc(i.LEQUAL);break;case Hp:i.depthFunc(i.EQUAL);break;case Gp:i.depthFunc(i.GEQUAL);break;case Vp:i.depthFunc(i.GREATER);break;case Wp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=rt}},setLocked:function(rt){V=rt},setClear:function(rt){ht!==rt&&(i.clearDepth(rt),ht=rt)},reset:function(){V=!1,We=null,He=null,ht=null}}}function a(){let V=!1,We=null,He=null,ht=null,rt=null,Ot=null,kt=null,Ht=null,ft=null;return{setTest:function(Ft){V||(Ft?ve(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Ft){We!==Ft&&!V&&(i.stencilMask(Ft),We=Ft)},setFunc:function(Ft,$t,fn){(He!==Ft||ht!==$t||rt!==fn)&&(i.stencilFunc(Ft,$t,fn),He=Ft,ht=$t,rt=fn)},setOp:function(Ft,$t,fn){(Ot!==Ft||kt!==$t||Ht!==fn)&&(i.stencilOp(Ft,$t,fn),Ot=Ft,kt=$t,Ht=fn)},setLocked:function(Ft){V=Ft},setClear:function(Ft){ft!==Ft&&(i.clearStencil(Ft),ft=Ft)},reset:function(){V=!1,We=null,He=null,ht=null,rt=null,Ot=null,kt=null,Ht=null,ft=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},v=new WeakMap,_=[],p=null,m=!1,b=null,y=null,g=null,R=null,w=null,D=null,J=null,E=new Je(0,0,0),L=0,G=!1,W=null,ie=null,z=null,X=null,Q=null,fe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,Z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),he=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),he=Z>=2);let T=null,K={},B=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),ee=new Jt().fromArray(B),ge=new Jt().fromArray(q);function j(V,We,He,ht){let rt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(V,Ot),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<He;kt++)n&&(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)?i.texImage3D(We,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(We+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return Ot}let F={};F[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(F[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ve(i.DEPTH_TEST),l.setFunc(bo),ke(!1),P(fu),ve(i.CULL_FACE),ce(Ci);function ve(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function Te(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function _e(V,We){return d[V]!==We?(i.bindFramebuffer(V,We),d[V]=We,n&&(V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=We),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=We)),!0):!1}function $(V,We){let He=_,ht=!1;if(V)if(He=v.get(We),He===void 0&&(He=[],v.set(We,He)),V.isWebGLMultipleRenderTargets){let rt=V.texture;if(He.length!==rt.length||He[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,kt=rt.length;Ot<kt;Ot++)He[Ot]=i.COLOR_ATTACHMENT0+Ot;He.length=rt.length,ht=!0}}else He[0]!==i.COLOR_ATTACHMENT0&&(He[0]=i.COLOR_ATTACHMENT0,ht=!0);else He[0]!==i.BACK&&(He[0]=i.BACK,ht=!0);ht&&(t.isWebGL2?i.drawBuffers(He):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(He))}function re(V){return p!==V?(i.useProgram(V),p=V,!0):!1}let Ae={[As]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};if(n)Ae[mu]=i.MIN,Ae[gu]=i.MAX;else{let V=e.get("EXT_blend_minmax");V!==null&&(Ae[mu]=V.MIN_EXT,Ae[gu]=V.MAX_EXT)}let be={[Ap]:i.ZERO,[oh]:i.ONE,[wp]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(V,We,He,ht,rt,Ot,kt,Ht,ft,Ft){if(V===Ci){m===!0&&(Te(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),V!==ah){if(V!==b||Ft!==G){if((y!==As||w!==As)&&(i.blendEquation(i.FUNC_ADD),y=As,w=As),Ft)switch(V){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}g=null,R=null,D=null,J=null,E.set(0,0,0),L=0,b=V,G=Ft}return}rt=rt||We,Ot=Ot||He,kt=kt||ht,(We!==y||rt!==w)&&(i.blendEquationSeparate(Ae[We],Ae[rt]),y=We,w=rt),(He!==g||ht!==R||Ot!==D||kt!==J)&&(i.blendFuncSeparate(be[He],be[ht],be[Ot],be[kt]),g=He,R=ht,D=Ot,J=kt),(Ht.equals(E)===!1||ft!==L)&&(i.blendColor(Ht.r,Ht.g,Ht.b,ft),E.copy(Ht),L=ft),b=V,G=!1}function De(V,We){V.side===rn?Te(i.CULL_FACE):ve(i.CULL_FACE);let He=V.side===wn;We&&(He=!He),ke(He),V.blending===mr&&V.transparent===!1?ce(Ci):ce(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);let ht=V.stencilWrite;c.setTest(ht),ht&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ne(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(V){W!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),W=V)}function P(V){V!==bp?(ve(i.CULL_FACE),V!==ie&&(V===fu?i.cullFace(i.BACK):V===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),ie=V}function A(V){V!==z&&(he&&i.lineWidth(V),z=V)}function ne(V,We,He){V?(ve(i.POLYGON_OFFSET_FILL),(X!==We||Q!==He)&&(i.polygonOffset(We,He),X=We,Q=He)):Te(i.POLYGON_OFFSET_FILL)}function Me(V){V?ve(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Se(V){V===void 0&&(V=i.TEXTURE0+fe-1),T!==V&&(i.activeTexture(V),T=V)}function me(V,We,He){He===void 0&&(T===null?He=i.TEXTURE0+fe-1:He=T);let ht=K[He];ht===void 0&&(ht={type:void 0,texture:void 0},K[He]=ht),(ht.type!==V||ht.texture!==We)&&(T!==He&&(i.activeTexture(He),T=He),i.bindTexture(V,We||F[V]),ht.type=V,ht.texture=We)}function Xe(){let V=K[T];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qe(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $e(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(V){ee.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ee.copy(V))}function _t(V){ge.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ge.copy(V))}function At(V,We){let He=u.get(We);He===void 0&&(He=new WeakMap,u.set(We,He));let ht=He.get(V);ht===void 0&&(ht=i.getUniformBlockIndex(We,V.name),He.set(V,ht))}function at(V,We){let ht=u.get(We).get(V);h.get(We)!==ht&&(i.uniformBlockBinding(We,ht,V.__bindingPointIndex),h.set(We,ht))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},T=null,K={},d={},v=new WeakMap,_=[],p=null,m=!1,b=null,y=null,g=null,R=null,w=null,D=null,J=null,E=new Je(0,0,0),L=0,G=!1,W=null,ie=null,z=null,X=null,Q=null,ee.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ve,disable:Te,bindFramebuffer:_e,drawBuffers:$,useProgram:re,setBlending:ce,setMaterial:De,setFlipSided:ke,setCullFace:P,setLineWidth:A,setPolygonOffset:ne,setScissorTest:Me,activeTexture:Se,bindTexture:me,unbindTexture:Xe,compressedTexImage2D:Le,compressedTexImage3D:Ye,texImage2D:$e,texImage3D:Be,updateUBOMapping:At,uniformBlockBinding:at,texStorage2D:Ge,texStorage3D:we,texSubImage2D:Ke,texSubImage3D:Qe,compressedTexSubImage2D:Ee,compressedTexSubImage3D:vt,scissor:lt,viewport:_t,reset:ze}}function yx(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,A){return d?new OffscreenCanvas(P,A):da("canvas")}function _(P,A,ne,Me){let Se=1;if((P.width>Me||P.height>Me)&&(Se=Me/Math.max(P.width,P.height)),Se<1||A===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let me=A?Ro:Math.floor,Xe=me(Se*P.width),Le=me(Se*P.height);u===void 0&&(u=v(Xe,Le));let Ye=ne?v(Xe,Le):u;return Ye.width=Xe,Ye.height=Le,Ye.getContext("2d").drawImage(P,0,0,Xe,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Xe+"x"+Le+")."),Ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function p(P){return _c(P.width)&&_c(P.height)}function m(P){return o?!1:P.wrapS!==Jn||P.wrapT!==Jn||P.minFilter!==dn&&P.minFilter!==Ln}function b(P,A){return P.generateMipmaps&&A&&P.minFilter!==dn&&P.minFilter!==Ln}function y(P){i.generateMipmap(P)}function g(P,A,ne,Me,Se=!1){if(o===!1)return A;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me=A;if(A===i.RED&&(ne===i.FLOAT&&(me=i.R32F),ne===i.HALF_FLOAT&&(me=i.R16F),ne===i.UNSIGNED_BYTE&&(me=i.R8)),A===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(me=i.R8UI),ne===i.UNSIGNED_SHORT&&(me=i.R16UI),ne===i.UNSIGNED_INT&&(me=i.R32UI),ne===i.BYTE&&(me=i.R8I),ne===i.SHORT&&(me=i.R16I),ne===i.INT&&(me=i.R32I)),A===i.RG&&(ne===i.FLOAT&&(me=i.RG32F),ne===i.HALF_FLOAT&&(me=i.RG16F),ne===i.UNSIGNED_BYTE&&(me=i.RG8)),A===i.RGBA){let Xe=Se?Eo:Wt.getTransfer(Me);ne===i.FLOAT&&(me=i.RGBA32F),ne===i.HALF_FLOAT&&(me=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(me=Xe===sn?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function R(P,A,ne){return b(P,ne)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function w(P){return P===dn||P===So||P===ia?i.NEAREST:i.LINEAR}function D(P){let A=P.target;A.removeEventListener("dispose",D),E(A),A.isVideoTexture&&h.delete(A)}function J(P){let A=P.target;A.removeEventListener("dispose",J),G(A)}function E(P){let A=n.get(P);if(A.__webglInit===void 0)return;let ne=P.source,Me=f.get(ne);if(Me){let Se=Me[A.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&L(P),Object.keys(Me).length===0&&f.delete(ne)}n.remove(P)}function L(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let ne=P.source,Me=f.get(ne);delete Me[A.__cacheKey],a.memory.textures--}function G(P){let A=P.texture,ne=n.get(P),Me=n.get(A);if(Me.__webglTexture!==void 0&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(ne.__webglFramebuffer[Se]))for(let me=0;me<ne.__webglFramebuffer[Se].length;me++)i.deleteFramebuffer(ne.__webglFramebuffer[Se][me]);else i.deleteFramebuffer(ne.__webglFramebuffer[Se]);ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer[Se])}else{if(Array.isArray(ne.__webglFramebuffer))for(let Se=0;Se<ne.__webglFramebuffer.length;Se++)i.deleteFramebuffer(ne.__webglFramebuffer[Se]);else i.deleteFramebuffer(ne.__webglFramebuffer);if(ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer),ne.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ne.__webglMultisampledFramebuffer),ne.__webglColorRenderbuffer)for(let Se=0;Se<ne.__webglColorRenderbuffer.length;Se++)ne.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(ne.__webglColorRenderbuffer[Se]);ne.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ne.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let Se=0,me=A.length;Se<me;Se++){let Xe=n.get(A[Se]);Xe.__webglTexture&&(i.deleteTexture(Xe.__webglTexture),a.memory.textures--),n.remove(A[Se])}n.remove(A),n.remove(P)}let W=0;function ie(){W=0}function z(){let P=W;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function X(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Q(P,A){let ne=n.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){let Me=P.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ne,P,A);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+A)}function fe(P,A){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){ee(ne,P,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+A)}function he(P,A){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){ee(ne,P,A);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+A)}function Z(P,A){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){ge(ne,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+A)}let k={[Ki]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},T={[dn]:i.NEAREST,[So]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},K={[fm]:i.NEVER,[xm]:i.ALWAYS,[dm]:i.LESS,[xd]:i.LEQUAL,[pm]:i.EQUAL,[vm]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function B(P,A,ne){if(ne?(i.texParameteri(P,i.TEXTURE_WRAP_S,k[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,k[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,k[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,T[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,T[A.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Jn||A.wrapT!==Jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,w(A.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==dn&&A.minFilter!==Ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Me=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===dn||A.minFilter!==ia&&A.minFilter!==cs||A.type===qi&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===Xn&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(P,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function q(P,A){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",D));let Me=A.source,Se=f.get(Me);Se===void 0&&(Se={},f.set(Me,Se));let me=X(A);if(me!==P.__cacheKey){Se[me]===void 0&&(Se[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),Se[me].usedTimes++;let Xe=Se[P.__cacheKey];Xe!==void 0&&(Se[P.__cacheKey].usedTimes--,Xe.usedTimes===0&&L(A)),P.__cacheKey=me,P.__webglTexture=Se[me].texture}return ne}function ee(P,A,ne){let Me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=i.TEXTURE_3D);let Se=q(P,A),me=A.source;t.bindTexture(Me,P.__webglTexture,i.TEXTURE0+ne);let Xe=n.get(me);if(me.version!==Xe.__version||Se===!0){t.activeTexture(i.TEXTURE0+ne);let Le=Wt.getPrimaries(Wt.workingColorSpace),Ye=A.colorSpace===Wn?null:Wt.getPrimaries(A.colorSpace),Ke=A.colorSpace===Wn||Le===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Qe=m(A)&&p(A.image)===!1,Ee=_(A.image,Qe,!1,s.maxTextureSize);Ee=ke(A,Ee);let vt=p(Ee)||o,Ge=r.convert(A.format,A.colorSpace),we=r.convert(A.type),$e=g(A.internalFormat,Ge,we,A.colorSpace,A.isVideoTexture);B(Me,A,vt);let Be,lt=A.mipmaps,_t=o&&A.isVideoTexture!==!0&&$e!==pd,At=Xe.__version===void 0||Se===!0,at=R(A,Ee,vt);if(A.isDepthTexture)$e=i.DEPTH_COMPONENT,o?A.type===qi?$e=i.DEPTH_COMPONENT32F:A.type===as?$e=i.DEPTH_COMPONENT24:A.type===Cs?$e=i.DEPTH24_STENCIL8:$e=i.DEPTH_COMPONENT16:A.type===qi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ps&&$e===i.DEPTH_COMPONENT&&A.type!==ch&&A.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=as,we=r.convert(A.type)),A.format===_r&&$e===i.DEPTH_COMPONENT&&($e=i.DEPTH_STENCIL,A.type!==Cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Cs,we=r.convert(A.type))),At&&(_t?t.texStorage2D(i.TEXTURE_2D,1,$e,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,$e,Ee.width,Ee.height,0,Ge,we,null));else if(A.isDataTexture)if(lt.length>0&&vt){_t&&At&&t.texStorage2D(i.TEXTURE_2D,at,$e,lt[0].width,lt[0].height);for(let ze=0,V=lt.length;ze<V;ze++)Be=lt[ze],_t?t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Be.width,Be.height,Ge,we,Be.data):t.texImage2D(i.TEXTURE_2D,ze,$e,Be.width,Be.height,0,Ge,we,Be.data);A.generateMipmaps=!1}else _t?(At&&t.texStorage2D(i.TEXTURE_2D,at,$e,Ee.width,Ee.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ge,we,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,$e,Ee.width,Ee.height,0,Ge,we,Ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){_t&&At&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,$e,lt[0].width,lt[0].height,Ee.depth);for(let ze=0,V=lt.length;ze<V;ze++)Be=lt[ze],A.format!==ri?Ge!==null?_t?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,0,Be.width,Be.height,Ee.depth,Ge,Be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ze,$e,Be.width,Be.height,Ee.depth,0,Be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ze,0,0,0,Be.width,Be.height,Ee.depth,Ge,we,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ze,$e,Be.width,Be.height,Ee.depth,0,Ge,we,Be.data)}else{_t&&At&&t.texStorage2D(i.TEXTURE_2D,at,$e,lt[0].width,lt[0].height);for(let ze=0,V=lt.length;ze<V;ze++)Be=lt[ze],A.format!==ri?Ge!==null?_t?t.compressedTexSubImage2D(i.TEXTURE_2D,ze,0,0,Be.width,Be.height,Ge,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,ze,$e,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Be.width,Be.height,Ge,we,Be.data):t.texImage2D(i.TEXTURE_2D,ze,$e,Be.width,Be.height,0,Ge,we,Be.data)}else if(A.isDataArrayTexture)_t?(At&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,$e,Ee.width,Ee.height,Ee.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ge,we,Ee.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,Ee.width,Ee.height,Ee.depth,0,Ge,we,Ee.data);else if(A.isData3DTexture)_t?(At&&t.texStorage3D(i.TEXTURE_3D,at,$e,Ee.width,Ee.height,Ee.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ge,we,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,$e,Ee.width,Ee.height,Ee.depth,0,Ge,we,Ee.data);else if(A.isFramebufferTexture){if(At)if(_t)t.texStorage2D(i.TEXTURE_2D,at,$e,Ee.width,Ee.height);else{let ze=Ee.width,V=Ee.height;for(let We=0;We<at;We++)t.texImage2D(i.TEXTURE_2D,We,$e,ze,V,0,Ge,we,null),ze>>=1,V>>=1}}else if(lt.length>0&&vt){_t&&At&&t.texStorage2D(i.TEXTURE_2D,at,$e,lt[0].width,lt[0].height);for(let ze=0,V=lt.length;ze<V;ze++)Be=lt[ze],_t?t.texSubImage2D(i.TEXTURE_2D,ze,0,0,Ge,we,Be):t.texImage2D(i.TEXTURE_2D,ze,$e,Ge,we,Be);A.generateMipmaps=!1}else _t?(At&&t.texStorage2D(i.TEXTURE_2D,at,$e,Ee.width,Ee.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,we,Ee)):t.texImage2D(i.TEXTURE_2D,0,$e,Ge,we,Ee);b(A,vt)&&y(Me),Xe.__version=me.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ge(P,A,ne){if(A.image.length!==6)return;let Me=q(P,A),Se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ne);let me=n.get(Se);if(Se.version!==me.__version||Me===!0){t.activeTexture(i.TEXTURE0+ne);let Xe=Wt.getPrimaries(Wt.workingColorSpace),Le=A.colorSpace===Wn?null:Wt.getPrimaries(A.colorSpace),Ye=A.colorSpace===Wn||Xe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Ke=A.isCompressedTexture||A.image[0].isCompressedTexture,Qe=A.image[0]&&A.image[0].isDataTexture,Ee=[];for(let ze=0;ze<6;ze++)!Ke&&!Qe?Ee[ze]=_(A.image[ze],!1,!0,s.maxCubemapSize):Ee[ze]=Qe?A.image[ze].image:A.image[ze],Ee[ze]=ke(A,Ee[ze]);let vt=Ee[0],Ge=p(vt)||o,we=r.convert(A.format,A.colorSpace),$e=r.convert(A.type),Be=g(A.internalFormat,we,$e,A.colorSpace),lt=o&&A.isVideoTexture!==!0,_t=me.__version===void 0||Me===!0,At=R(A,vt,Ge);B(i.TEXTURE_CUBE_MAP,A,Ge);let at;if(Ke){lt&&_t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,Be,vt.width,vt.height);for(let ze=0;ze<6;ze++){at=Ee[ze].mipmaps;for(let V=0;V<at.length;V++){let We=at[V];A.format!==ri?we!==null?lt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V,0,0,We.width,We.height,we,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V,Be,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V,0,0,We.width,We.height,we,$e,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V,Be,We.width,We.height,0,we,$e,We.data)}}}else{at=A.mipmaps,lt&&_t&&(at.length>0&&At++,t.texStorage2D(i.TEXTURE_CUBE_MAP,At,Be,Ee[0].width,Ee[0].height));for(let ze=0;ze<6;ze++)if(Qe){lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ee[ze].width,Ee[ze].height,we,$e,Ee[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Be,Ee[ze].width,Ee[ze].height,0,we,$e,Ee[ze].data);for(let V=0;V<at.length;V++){let He=at[V].image[ze].image;lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V+1,0,0,He.width,He.height,we,$e,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V+1,Be,He.width,He.height,0,we,$e,He.data)}}else{lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,we,$e,Ee[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Be,we,$e,Ee[ze]);for(let V=0;V<at.length;V++){let We=at[V];lt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V+1,0,0,we,$e,We.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,V+1,Be,we,$e,We.image[ze])}}}b(A,Ge)&&y(i.TEXTURE_CUBE_MAP),me.__version=Se.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function j(P,A,ne,Me,Se,me){let Xe=r.convert(ne.format,ne.colorSpace),Le=r.convert(ne.type),Ye=g(ne.internalFormat,Xe,Le,ne.colorSpace);if(!n.get(A).__hasExternalTextures){let Qe=Math.max(1,A.width>>me),Ee=Math.max(1,A.height>>me);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,me,Ye,Qe,Ee,A.depth,0,Xe,Le,null):t.texImage2D(Se,me,Ye,Qe,Ee,0,Xe,Le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,Se,n.get(ne).__webglTexture,0,be(A)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,Se,n.get(ne).__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(P,A,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let Me=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ne||ce(A)){let Se=A.depthTexture;Se&&Se.isDepthTexture&&(Se.type===qi?Me=i.DEPTH_COMPONENT32F:Se.type===as&&(Me=i.DEPTH_COMPONENT24));let me=be(A);ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Me,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Me,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,Me,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){let Me=be(A);ne&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,i.DEPTH24_STENCIL8,A.width,A.height):ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let Me=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let Se=0;Se<Me.length;Se++){let me=Me[Se],Xe=r.convert(me.format,me.colorSpace),Le=r.convert(me.type),Ye=g(me.internalFormat,Xe,Le,me.colorSpace),Ke=be(A);ne&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Ye,A.width,A.height):ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,Ye,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ye,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);let Me=n.get(A.depthTexture).__webglTexture,Se=be(A);if(A.depthTexture.format===Ps)ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(A.depthTexture.format===_r)ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Te(P){let A=n.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");ve(A.__webglFramebuffer,P)}else if(ne){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]=i.createRenderbuffer(),F(A.__webglDepthbuffer[Me],P,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),F(A.__webglDepthbuffer,P,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,A,ne){let Me=n.get(P);A!==void 0&&j(Me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Te(P)}function $(P){let A=P.texture,ne=n.get(P),Me=n.get(A);P.addEventListener("dispose",J),P.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=A.version,a.memory.textures++);let Se=P.isWebGLCubeRenderTarget===!0,me=P.isWebGLMultipleRenderTargets===!0,Xe=p(P)||o;if(Se){ne.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(o&&A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Le]=[];for(let Ye=0;Ye<A.mipmaps.length;Ye++)ne.__webglFramebuffer[Le][Ye]=i.createFramebuffer()}else ne.__webglFramebuffer[Le]=i.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Le=0;Le<A.mipmaps.length;Le++)ne.__webglFramebuffer[Le]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(me)if(s.drawBuffers){let Le=P.texture;for(let Ye=0,Ke=Le.length;Ye<Ke;Ye++){let Qe=n.get(Le[Ye]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&ce(P)===!1){let Le=me?A:[A];ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ye=0;Ye<Le.length;Ye++){let Ke=Le[Ye];ne.__webglColorRenderbuffer[Ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ye]);let Qe=r.convert(Ke.format,Ke.colorSpace),Ee=r.convert(Ke.type),vt=g(Ke.internalFormat,Qe,Ee,Ke.colorSpace,P.isXRRenderTarget===!0),Ge=be(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),F(ne.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),B(i.TEXTURE_CUBE_MAP,A,Xe);for(let Le=0;Le<6;Le++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let Ye=0;Ye<A.mipmaps.length;Ye++)j(ne.__webglFramebuffer[Le][Ye],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ye);else j(ne.__webglFramebuffer[Le],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);b(A,Xe)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){let Le=P.texture;for(let Ye=0,Ke=Le.length;Ye<Ke;Ye++){let Qe=Le[Ye],Ee=n.get(Qe);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),B(i.TEXTURE_2D,Qe,Xe),j(ne.__webglFramebuffer,P,Qe,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,0),b(Qe,Xe)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?Le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Le,Me.__webglTexture),B(Le,A,Xe),o&&A.mipmaps&&A.mipmaps.length>0)for(let Ye=0;Ye<A.mipmaps.length;Ye++)j(ne.__webglFramebuffer[Ye],P,A,i.COLOR_ATTACHMENT0,Le,Ye);else j(ne.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,Le,0);b(A,Xe)&&y(Le),t.unbindTexture()}P.depthBuffer&&Te(P)}function re(P){let A=p(P)||o,ne=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let Me=0,Se=ne.length;Me<Se;Me++){let me=ne[Me];if(b(me,A)){let Xe=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Le=n.get(me).__webglTexture;t.bindTexture(Xe,Le),y(Xe),t.unbindTexture()}}}function Ae(P){if(o&&P.samples>0&&ce(P)===!1){let A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],ne=P.width,Me=P.height,Se=i.COLOR_BUFFER_BIT,me=[],Xe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(P),Ye=P.isWebGLMultipleRenderTargets===!0;if(Ye)for(let Ke=0;Ke<A.length;Ke++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ke=0;Ke<A.length;Ke++){me.push(i.COLOR_ATTACHMENT0+Ke),P.depthBuffer&&me.push(Xe);let Qe=Le.__ignoreDepthValues!==void 0?Le.__ignoreDepthValues:!1;if(Qe===!1&&(P.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),Ye&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ke]),Qe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Xe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Xe])),Ye){let Ee=n.get(A[Ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,ne,Me,0,0,ne,Me,Se,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ye)for(let Ke=0;Ke<A.length;Ke++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ke]);let Qe=n.get(A[Ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}}function be(P){return Math.min(s.maxSamples,P.samples)}function ce(P){let A=n.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function ke(P,A){let ne=P.colorSpace,Me=P.format,Se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===yc||ne!==yn&&ne!==Wn&&(Wt.getTransfer(ne)===sn?o===!1?e.has("EXT_sRGB")===!0&&Me===ri?(P.format=yc,P.minFilter=Ln,P.generateMipmaps=!1):A=Co.sRGBToLinear(A):(Me!==ri||Se!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}this.allocateTextureUnit=z,this.resetTextureUnits=ie,this.setTexture2D=Q,this.setTexture2DArray=fe,this.setTexture3D=he,this.setTextureCube=Z,this.rebindTextures=_e,this.setupRenderTarget=$,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ce}function _x(i,e,t){let n=t.isWebGL2;function s(r,a=Wn){let o,l=Wt.getTransfer(a);if(r===ls)return i.UNSIGNED_BYTE;if(r===cd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===hd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===em)return i.BYTE;if(r===tm)return i.SHORT;if(r===ch)return i.UNSIGNED_SHORT;if(r===ld)return i.INT;if(r===as)return i.UNSIGNED_INT;if(r===qi)return i.FLOAT;if(r===Xn)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===nm)return i.ALPHA;if(r===ri)return i.RGBA;if(r===im)return i.LUMINANCE;if(r===sm)return i.LUMINANCE_ALPHA;if(r===Ps)return i.DEPTH_COMPONENT;if(r===_r)return i.DEPTH_STENCIL;if(r===yc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===rm)return i.RED;if(r===ud)return i.RED_INTEGER;if(r===am)return i.RG;if(r===fd)return i.RG_INTEGER;if(r===dd)return i.RGBA_INTEGER;if(r===Il||r===Dl||r===Ul||r===Nl)if(l===sn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Il)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Il)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xu||r===yu||r===_u||r===Mu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===xu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===_u)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bu||r===Su)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===bu)return l===sn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Su)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Eu||r===Tu||r===Au||r===wu||r===Ru||r===Cu||r===Pu||r===Lu||r===Iu||r===Du||r===Uu||r===Nu||r===ku||r===zu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Eu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Tu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Au)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ru)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Pu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Lu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Iu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Du)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ku)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zu)return l===sn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kl||r===Ou||r===Fu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===kl)return l===sn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ou)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===om||r===Bu||r===Hu||r===Gu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===kl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Bu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Cs?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Dc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uc=class extends hs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,_=t.getContextAttributes(),p=null,m=null,b=[],y=[],g=new Ce,R=null,w=new qt;w.layers.enable(1),w.viewport=new Jt;let D=new qt;D.layers.enable(2),D.viewport=new Jt;let J=[w,D],E=new Dc;E.layers.enable(1),E.layers.enable(2);let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=b[B];return q===void 0&&(q=new oa,b[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=b[B];return q===void 0&&(q=new oa,b[B]=q),q.getGripSpace()},this.getHand=function(B){let q=b[B];return q===void 0&&(q=new oa,b[B]=q),q.getHandSpace()};function W(B){let q=y.indexOf(B.inputSource);if(q===-1)return;let ee=b[q];ee!==void 0&&(ee.update(B.inputSource,B.frame,c||a),ee.dispatchEvent({type:B.type,data:B.inputSource}))}function ie(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",z);for(let B=0;B<b.length;B++){let q=y[B];q!==null&&(y[B]=null,b[B].disconnect(q))}L=null,G=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(g.width,g.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(g),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Cn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:ls,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let q=null,ee=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=_.stencil?_r:Ps,ee=_.stencil?Cs:as);let j={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new Cn(f.textureWidth,f.textureHeight,{format:ri,type:ls,depthTexture:new zo(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let F=e.properties.get(m);F.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function z(B){for(let q=0;q<B.removed.length;q++){let ee=B.removed[q],ge=y.indexOf(ee);ge>=0&&(y[ge]=null,b[ge].disconnect(ee))}for(let q=0;q<B.added.length;q++){let ee=B.added[q],ge=y.indexOf(ee);if(ge===-1){for(let F=0;F<b.length;F++)if(F>=y.length){y.push(ee),ge=F;break}else if(y[F]===null){y[F]=ee,ge=F;break}if(ge===-1)break}let j=b[ge];j&&j.connect(ee)}}let X=new U,Q=new U;function fe(B,q,ee){X.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(ee.matrixWorld);let ge=X.distanceTo(Q),j=q.projectionMatrix.elements,F=ee.projectionMatrix.elements,ve=j[14]/(j[10]-1),Te=j[14]/(j[10]+1),_e=(j[9]+1)/j[5],$=(j[9]-1)/j[5],re=(j[8]-1)/j[0],Ae=(F[8]+1)/F[0],be=ve*re,ce=ve*Ae,De=ge/(-re+Ae),ke=De*-re;q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ke),B.translateZ(De),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let P=ve+De,A=Te+De,ne=be-ke,Me=ce+(ge-ke),Se=_e*Te/A*P,me=$*Te/A*P;B.projectionMatrix.makePerspective(ne,Me,Se,me,P,A),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function he(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;E.near=D.near=w.near=B.near,E.far=D.far=w.far=B.far,(L!==E.near||G!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,G=E.far);let q=B.parent,ee=E.cameras;he(E,q);for(let ge=0;ge<ee.length;ge++)he(ee[ge],q);ee.length===2?fe(E,w,D):E.projectionMatrix.copy(w.projectionMatrix),Z(B,E,q)};function Z(B,q,ee){ee===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=br*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let k=null;function T(B,q){if(h=q.getViewerPose(c||a),v=q,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ge=!1;ee.length!==E.cameras.length&&(E.cameras.length=0,ge=!0);for(let j=0;j<ee.length;j++){let F=ee[j],ve=null;if(d!==null)ve=d.getViewport(F);else{let _e=u.getViewSubImage(f,F);ve=_e.viewport,j===0&&(e.setRenderTargetTextures(m,_e.colorTexture,f.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(m))}let Te=J[j];Te===void 0&&(Te=new qt,Te.layers.enable(j),Te.viewport=new Jt,J[j]=Te),Te.matrix.fromArray(F.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(F.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(ve.x,ve.y,ve.width,ve.height),j===0&&(E.matrix.copy(Te.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ge===!0&&E.cameras.push(Te)}}for(let ee=0;ee<b.length;ee++){let ge=y[ee],j=b[ee];ge!==null&&j!==void 0&&j.update(ge,q,c||a)}k&&k(B,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),v=null}let K=new Sd;K.setAnimationLoop(T),this.setAnimationLoop=function(B){k=B},this.dispose=function(){}}};function bx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,y,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,y){let g=y.program;n.uniformBlockBinding(b,g)}function c(b,y){let g=s[b.id];g===void 0&&(v(b),g=h(b),s[b.id]=g,b.addEventListener("dispose",p));let R=y.program;n.updateUBOMapping(b,R);let w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let y=u();b.__bindingPointIndex=y;let g=i.createBuffer(),R=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],g=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,D=g.length;w<D;w++){let J=Array.isArray(g[w])?g[w]:[g[w]];for(let E=0,L=J.length;E<L;E++){let G=J[E];if(d(G,w,E,R)===!0){let W=G.__offset,ie=Array.isArray(G.value)?G.value:[G.value],z=0;for(let X=0;X<ie.length;X++){let Q=ie[X],fe=_(Q);typeof Q=="number"||typeof Q=="boolean"?(G.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+z,G.__data)):Q.isMatrix3?(G.__data[0]=Q.elements[0],G.__data[1]=Q.elements[1],G.__data[2]=Q.elements[2],G.__data[3]=0,G.__data[4]=Q.elements[3],G.__data[5]=Q.elements[4],G.__data[6]=Q.elements[5],G.__data[7]=0,G.__data[8]=Q.elements[6],G.__data[9]=Q.elements[7],G.__data[10]=Q.elements[8],G.__data[11]=0):(Q.toArray(G.__data,z),z+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,g,R){let w=b.value,D=y+"_"+g;if(R[D]===void 0)return typeof w=="number"||typeof w=="boolean"?R[D]=w:R[D]=w.clone(),!0;{let J=R[D];if(typeof w=="number"||typeof w=="boolean"){if(J!==w)return R[D]=w,!0}else if(J.equals(w)===!1)return J.copy(w),!0}return!1}function v(b){let y=b.uniforms,g=0,R=16;for(let D=0,J=y.length;D<J;D++){let E=Array.isArray(y[D])?y[D]:[y[D]];for(let L=0,G=E.length;L<G;L++){let W=E[L],ie=Array.isArray(W.value)?W.value:[W.value];for(let z=0,X=ie.length;z<X;z++){let Q=ie[z],fe=_(Q),he=g%R;he!==0&&R-he<fe.boundary&&(g+=R-he),W.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=g,g+=fe.storage}}}let w=g%R;return w>0&&(g+=R-w),b.__size=g,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ma=class{constructor(e={}){let{canvas:t=Dm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),v=new Int32Array(4),_=null,p=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=Pi,this.toneMappingExposure=1;let y=this,g=!1,R=0,w=0,D=null,J=-1,E=null,L=new Jt,G=new Jt,W=null,ie=new Je(0),z=0,X=t.width,Q=t.height,fe=1,he=null,Z=null,k=new Jt(0,0,X,Q),T=new Jt(0,0,X,Q),K=!1,B=new pa,q=!1,ee=!1,ge=null,j=new gt,F=new Ce,ve=new U,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function _e(){return D===null?fe:1}let $=n;function re(C,te){for(let ae=0;ae<C.length;ae++){let ue=C[ae],le=t.getContext(ue,te);if(le!==null)return le}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sh}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",We,!1),$===null){let te=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&te.shift(),$=re(te,C),$===null)throw re(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),$.getShaderPrecisionFormat===void 0&&($.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ae,be,ce,De,ke,P,A,ne,Me,Se,me,Xe,Le,Ye,Ke,Qe,Ee,vt,Ge,we,$e,Be,lt,_t;function At(){Ae=new Gv($),be=new kv($,Ae,e),Ae.init(be),Be=new _x($,Ae,be),ce=new xx($,Ae,be),De=new Xv($),ke=new ax,P=new yx($,Ae,ce,ke,be,Be,De),A=new Ov(y),ne=new Hv(y),Me=new Qm($,be),lt=new Uv($,Ae,Me,be),Se=new Vv($,Me,De,lt),me=new Zv($,Se,Me,De),Ge=new Kv($,be,P),Qe=new zv(ke),Xe=new rx(y,A,ne,Ae,be,lt,Qe),Le=new bx(y,ke),Ye=new lx,Ke=new px(Ae,be),vt=new Dv(y,A,ne,ce,me,f,l),Ee=new vx(y,me,be),_t=new Sx($,De,be,ce),we=new Nv($,Ae,De,be),$e=new Wv($,Ae,De,be),De.programs=Xe.programs,y.capabilities=be,y.extensions=Ae,y.properties=ke,y.renderLists=Ye,y.shadowMap=Ee,y.state=ce,y.info=De}At();let at=new Uc(y,$);this.xr=at,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=Ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(C){C!==void 0&&(fe=C,this.setSize(X,Q,!1))},this.getSize=function(C){return C.set(X,Q)},this.setSize=function(C,te,ae=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,Q=te,t.width=Math.floor(C*fe),t.height=Math.floor(te*fe),ae===!0&&(t.style.width=C+"px",t.style.height=te+"px"),this.setViewport(0,0,C,te)},this.getDrawingBufferSize=function(C){return C.set(X*fe,Q*fe).floor()},this.setDrawingBufferSize=function(C,te,ae){X=C,Q=te,fe=ae,t.width=Math.floor(C*ae),t.height=Math.floor(te*ae),this.setViewport(0,0,C,te)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(k)},this.setViewport=function(C,te,ae,ue){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,te,ae,ue),ce.viewport(L.copy(k).multiplyScalar(fe).floor())},this.getScissor=function(C){return C.copy(T)},this.setScissor=function(C,te,ae,ue){C.isVector4?T.set(C.x,C.y,C.z,C.w):T.set(C,te,ae,ue),ce.scissor(G.copy(T).multiplyScalar(fe).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(C){ce.setScissorTest(K=C)},this.setOpaqueSort=function(C){he=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor.apply(vt,arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha.apply(vt,arguments)},this.clear=function(C=!0,te=!0,ae=!0){let ue=0;if(C){let le=!1;if(D!==null){let Re=D.texture.format;le=Re===dd||Re===fd||Re===ud}if(le){let Re=D.texture.type,et=Re===ls||Re===as||Re===ch||Re===Cs||Re===cd||Re===hd,Fe=vt.getClearColor(),je=vt.getClearAlpha(),st=Fe.r,pt=Fe.g,ut=Fe.b;et?(d[0]=st,d[1]=pt,d[2]=ut,d[3]=je,$.clearBufferuiv($.COLOR,0,d)):(v[0]=st,v[1]=pt,v[2]=ut,v[3]=je,$.clearBufferiv($.COLOR,0,v))}else ue|=$.COLOR_BUFFER_BIT}te&&(ue|=$.DEPTH_BUFFER_BIT),ae&&(ue|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Ye.dispose(),Ke.dispose(),ke.dispose(),A.dispose(),ne.dispose(),me.dispose(),lt.dispose(),_t.dispose(),Xe.dispose(),at.dispose(),at.removeEventListener("sessionstart",ft),at.removeEventListener("sessionend",Ft),ge&&(ge.dispose(),ge=null),$t.stop()};function ze(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let C=De.autoReset,te=Ee.enabled,ae=Ee.autoUpdate,ue=Ee.needsUpdate,le=Ee.type;At(),De.autoReset=C,Ee.enabled=te,Ee.autoUpdate=ae,Ee.needsUpdate=ue,Ee.type=le}function We(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function He(C){let te=C.target;te.removeEventListener("dispose",He),ht(te)}function ht(C){rt(C),ke.remove(C)}function rt(C){let te=ke.get(C).programs;te!==void 0&&(te.forEach(function(ae){Xe.releaseProgram(ae)}),C.isShaderMaterial&&Xe.releaseShaderCache(C))}this.renderBufferDirect=function(C,te,ae,ue,le,Re){te===null&&(te=Te);let et=le.isMesh&&le.matrixWorld.determinant()<0,Fe=Ve(C,te,ae,ue,le);ce.setMaterial(ue,et);let je=ae.index,st=1;if(ue.wireframe===!0){if(je=Se.getWireframeAttribute(ae),je===void 0)return;st=2}let pt=ae.drawRange,ut=ae.attributes.position,Vt=pt.start*st,Sn=(pt.start+pt.count)*st;Re!==null&&(Vt=Math.max(Vt,Re.start*st),Sn=Math.min(Sn,(Re.start+Re.count)*st)),je!==null?(Vt=Math.max(Vt,0),Sn=Math.min(Sn,je.count)):ut!=null&&(Vt=Math.max(Vt,0),Sn=Math.min(Sn,ut.count));let an=Sn-Vt;if(an<0||an===1/0)return;lt.setup(le,ue,Fe,ae,je);let Un,Gt=we;if(je!==null&&(Un=Me.get(je),Gt=$e,Gt.setIndex(Un)),le.isMesh)ue.wireframe===!0?(ce.setLineWidth(ue.wireframeLinewidth*_e()),Gt.setMode($.LINES)):Gt.setMode($.TRIANGLES);else if(le.isLine){let Mt=ue.linewidth;Mt===void 0&&(Mt=1),ce.setLineWidth(Mt*_e()),le.isLineSegments?Gt.setMode($.LINES):le.isLineLoop?Gt.setMode($.LINE_LOOP):Gt.setMode($.LINE_STRIP)}else le.isPoints?Gt.setMode($.POINTS):le.isSprite&&Gt.setMode($.TRIANGLES);if(le.isBatchedMesh)Gt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Gt.renderInstances(Vt,an,le.count);else if(ae.isInstancedBufferGeometry){let Mt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ni=Math.min(ae.instanceCount,Mt);Gt.renderInstances(Vt,an,Ni)}else Gt.render(Vt,an)};function Ot(C,te,ae){C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=wn,C.needsUpdate=!0,nt(C,te,ae),C.side=Li,C.needsUpdate=!0,nt(C,te,ae),C.side=rn):nt(C,te,ae)}this.compile=function(C,te,ae=null){ae===null&&(ae=C),p=Ke.get(ae),p.init(),b.push(p),ae.traverseVisible(function(le){le.isLight&&le.layers.test(te.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),C!==ae&&C.traverseVisible(function(le){le.isLight&&le.layers.test(te.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights(y._useLegacyLights);let ue=new Set;return C.traverse(function(le){let Re=le.material;if(Re)if(Array.isArray(Re))for(let et=0;et<Re.length;et++){let Fe=Re[et];Ot(Fe,ae,le),ue.add(Fe)}else Ot(Re,ae,le),ue.add(Re)}),b.pop(),p=null,ue},this.compileAsync=function(C,te,ae=null){let ue=this.compile(C,te,ae);return new Promise(le=>{function Re(){if(ue.forEach(function(et){ke.get(et).currentProgram.isReady()&&ue.delete(et)}),ue.size===0){le(C);return}setTimeout(Re,10)}Ae.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let kt=null;function Ht(C){kt&&kt(C)}function ft(){$t.stop()}function Ft(){$t.start()}let $t=new Sd;$t.setAnimationLoop(Ht),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(C){kt=C,at.setAnimationLoop(C),C===null?$t.stop():$t.start()},at.addEventListener("sessionstart",ft),at.addEventListener("sessionend",Ft),this.render=function(C,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(te),te=at.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,te,D),p=Ke.get(C,b.length),p.init(),b.push(p),j.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),B.setFromProjectionMatrix(j),ee=this.localClippingEnabled,q=Qe.init(this.clippingPlanes,ee),_=Ye.get(C,m.length),_.init(),m.push(_),fn(C,te,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(he,Z),this.info.render.frame++,q===!0&&Qe.beginShadows();let ae=p.state.shadowsArray;if(Ee.render(ae,C,te),q===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),vt.render(_,C),p.setupLights(y._useLegacyLights),te.isArrayCamera){let ue=te.cameras;for(let le=0,Re=ue.length;le<Re;le++){let et=ue[le];Y(_,C,et,et.viewport)}}else Y(_,C,te);D!==null&&(P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D)),C.isScene===!0&&C.onAfterRender(y,C,te),lt.resetDefaultState(),J=-1,E=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function fn(C,te,ae,ue){if(C.visible===!1)return;if(C.layers.test(te.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(te);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||B.intersectsSprite(C)){ue&&ve.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);let et=me.update(C),Fe=C.material;Fe.visible&&_.push(C,et,Fe,ae,ve.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||B.intersectsObject(C))){let et=me.update(C),Fe=C.material;if(ue&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ve.copy(C.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),ve.copy(et.boundingSphere.center)),ve.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(Fe)){let je=et.groups;for(let st=0,pt=je.length;st<pt;st++){let ut=je[st],Vt=Fe[ut.materialIndex];Vt&&Vt.visible&&_.push(C,et,Vt,ae,ve.z,ut)}}else Fe.visible&&_.push(C,et,Fe,ae,ve.z,null)}}let Re=C.children;for(let et=0,Fe=Re.length;et<Fe;et++)fn(Re[et],te,ae,ue)}function Y(C,te,ae,ue){let le=C.opaque,Re=C.transmissive,et=C.transparent;p.setupLightsView(ae),q===!0&&Qe.setGlobalState(y.clippingPlanes,ae),Re.length>0&&Pe(le,Re,te,ae),ue&&ce.viewport(L.copy(ue)),le.length>0&&Oe(le,te,ae),Re.length>0&&Oe(Re,te,ae),et.length>0&&Oe(et,te,ae),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Pe(C,te,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;let Re=be.isWebGL2;ge===null&&(ge=new Cn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")?Xn:ls,minFilter:cs,samples:Re?4:0})),y.getDrawingBufferSize(F),Re?ge.setSize(F.x,F.y):ge.setSize(Ro(F.x),Ro(F.y));let et=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(ie),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear();let Fe=y.toneMapping;y.toneMapping=Pi,Oe(C,ae,ue),P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge);let je=!1;for(let st=0,pt=te.length;st<pt;st++){let ut=te[st],Vt=ut.object,Sn=ut.geometry,an=ut.material,Un=ut.group;if(an.side===rn&&Vt.layers.test(ue.layers)){let Gt=an.side;an.side=wn,an.needsUpdate=!0,wt(Vt,ae,ue,Sn,an,Un),an.side=Gt,an.needsUpdate=!0,je=!0}}je===!0&&(P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge)),y.setRenderTarget(et),y.setClearColor(ie,z),y.toneMapping=Fe}function Oe(C,te,ae){let ue=te.isScene===!0?te.overrideMaterial:null;for(let le=0,Re=C.length;le<Re;le++){let et=C[le],Fe=et.object,je=et.geometry,st=ue===null?et.material:ue,pt=et.group;Fe.layers.test(ae.layers)&&wt(Fe,te,ae,je,st,pt)}}function wt(C,te,ae,ue,le,Re){C.onBeforeRender(y,te,ae,ue,le,Re),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),le.onBeforeRender(y,te,ae,ue,C,Re),le.transparent===!0&&le.side===rn&&le.forceSinglePass===!1?(le.side=wn,le.needsUpdate=!0,y.renderBufferDirect(ae,te,ue,le,C,Re),le.side=Li,le.needsUpdate=!0,y.renderBufferDirect(ae,te,ue,le,C,Re),le.side=rn):y.renderBufferDirect(ae,te,ue,le,C,Re),C.onAfterRender(y,te,ae,ue,le,Re)}function nt(C,te,ae){te.isScene!==!0&&(te=Te);let ue=ke.get(C),le=p.state.lights,Re=p.state.shadowsArray,et=le.state.version,Fe=Xe.getParameters(C,le.state,Re,te,ae),je=Xe.getProgramCacheKey(Fe),st=ue.programs;ue.environment=C.isMeshStandardMaterial?te.environment:null,ue.fog=te.fog,ue.envMap=(C.isMeshStandardMaterial?ne:A).get(C.envMap||ue.environment),st===void 0&&(C.addEventListener("dispose",He),st=new Map,ue.programs=st);let pt=st.get(je);if(pt!==void 0){if(ue.currentProgram===pt&&ue.lightsStateVersion===et)return bn(C,Fe),pt}else Fe.uniforms=Xe.getUniforms(C),C.onBuild(ae,Fe,y),C.onBeforeCompile(Fe,y),pt=Xe.acquireProgram(Fe,je),st.set(je,pt),ue.uniforms=Fe.uniforms;let ut=ue.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ut.clippingPlanes=Qe.uniform),bn(C,Fe),ue.needsLights=Lt(C),ue.lightsStateVersion=et,ue.needsLights&&(ut.ambientLightColor.value=le.state.ambient,ut.lightProbe.value=le.state.probe,ut.directionalLights.value=le.state.directional,ut.directionalLightShadows.value=le.state.directionalShadow,ut.spotLights.value=le.state.spot,ut.spotLightShadows.value=le.state.spotShadow,ut.rectAreaLights.value=le.state.rectArea,ut.ltc_1.value=le.state.rectAreaLTC1,ut.ltc_2.value=le.state.rectAreaLTC2,ut.pointLights.value=le.state.point,ut.pointLightShadows.value=le.state.pointShadow,ut.hemisphereLights.value=le.state.hemi,ut.directionalShadowMap.value=le.state.directionalShadowMap,ut.directionalShadowMatrix.value=le.state.directionalShadowMatrix,ut.spotShadowMap.value=le.state.spotShadowMap,ut.spotLightMatrix.value=le.state.spotLightMatrix,ut.spotLightMap.value=le.state.spotLightMap,ut.pointShadowMap.value=le.state.pointShadowMap,ut.pointShadowMatrix.value=le.state.pointShadowMatrix),ue.currentProgram=pt,ue.uniformsList=null,pt}function dt(C){if(C.uniformsList===null){let te=C.currentProgram.getUniforms();C.uniformsList=vr.seqWithValue(te.seq,C.uniforms)}return C.uniformsList}function bn(C,te){let ae=ke.get(C);ae.outputColorSpace=te.outputColorSpace,ae.batching=te.batching,ae.instancing=te.instancing,ae.instancingColor=te.instancingColor,ae.skinning=te.skinning,ae.morphTargets=te.morphTargets,ae.morphNormals=te.morphNormals,ae.morphColors=te.morphColors,ae.morphTargetsCount=te.morphTargetsCount,ae.numClippingPlanes=te.numClippingPlanes,ae.numIntersection=te.numClipIntersection,ae.vertexAlphas=te.vertexAlphas,ae.vertexTangents=te.vertexTangents,ae.toneMapping=te.toneMapping}function Ve(C,te,ae,ue,le){te.isScene!==!0&&(te=Te),P.resetTextureUnits();let Re=te.fog,et=ue.isMeshStandardMaterial?te.environment:null,Fe=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:yn,je=(ue.isMeshStandardMaterial?ne:A).get(ue.envMap||et),st=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pt=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),ut=!!ae.morphAttributes.position,Vt=!!ae.morphAttributes.normal,Sn=!!ae.morphAttributes.color,an=Pi;ue.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(an=y.toneMapping);let Un=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Gt=Un!==void 0?Un.length:0,Mt=ke.get(ue),Ni=p.state.lights;if(q===!0&&(ee===!0||C!==E)){let Tn=C===E&&ue.id===J;Qe.setState(ue,C,Tn)}let nn=!1;ue.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Ni.state.version||Mt.outputColorSpace!==Fe||le.isBatchedMesh&&Mt.batching===!1||!le.isBatchedMesh&&Mt.batching===!0||le.isInstancedMesh&&Mt.instancing===!1||!le.isInstancedMesh&&Mt.instancing===!0||le.isSkinnedMesh&&Mt.skinning===!1||!le.isSkinnedMesh&&Mt.skinning===!0||le.isInstancedMesh&&Mt.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Mt.instancingColor===!1&&le.instanceColor!==null||Mt.envMap!==je||ue.fog===!0&&Mt.fog!==Re||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Qe.numPlanes||Mt.numIntersection!==Qe.numIntersection)||Mt.vertexAlphas!==st||Mt.vertexTangents!==pt||Mt.morphTargets!==ut||Mt.morphNormals!==Vt||Mt.morphColors!==Sn||Mt.toneMapping!==an||be.isWebGL2===!0&&Mt.morphTargetsCount!==Gt)&&(nn=!0):(nn=!0,Mt.__version=ue.version);let Yn=Mt.currentProgram;nn===!0&&(Yn=nt(ue,te,le));let Vs=!1,ki=!1,Ai=!1,En=Yn.getUniforms(),Vn=Mt.uniforms;if(ce.useProgram(Yn.program)&&(Vs=!0,ki=!0,Ai=!0),ue.id!==J&&(J=ue.id,ki=!0),Vs||E!==C){En.setValue($,"projectionMatrix",C.projectionMatrix),En.setValue($,"viewMatrix",C.matrixWorldInverse);let Tn=En.map.cameraPosition;Tn!==void 0&&Tn.setValue($,ve.setFromMatrixPosition(C.matrixWorld)),be.logarithmicDepthBuffer&&En.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&En.setValue($,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,ki=!0,Ai=!0)}if(le.isSkinnedMesh){En.setOptional($,le,"bindMatrix"),En.setOptional($,le,"bindMatrixInverse");let Tn=le.skeleton;Tn&&(be.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),En.setValue($,"boneTexture",Tn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(En.setOptional($,le,"batchingTexture"),En.setValue($,"batchingTexture",le._matricesTexture,P));let Wr=ae.morphAttributes;if((Wr.position!==void 0||Wr.normal!==void 0||Wr.color!==void 0&&be.isWebGL2===!0)&&Ge.update(le,ae,Yn),(ki||Mt.receiveShadow!==le.receiveShadow)&&(Mt.receiveShadow=le.receiveShadow,En.setValue($,"receiveShadow",le.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Vn.envMap.value=je,Vn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),ki&&(En.setValue($,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&qn(Vn,Ai),Re&&ue.fog===!0&&Le.refreshFogUniforms(Vn,Re),Le.refreshMaterialUniforms(Vn,ue,fe,Q,ge),vr.upload($,dt(Mt),Vn,P)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(vr.upload($,dt(Mt),Vn,P),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&En.setValue($,"center",le.center),En.setValue($,"modelViewMatrix",le.modelViewMatrix),En.setValue($,"normalMatrix",le.normalMatrix),En.setValue($,"modelMatrix",le.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Tn=ue.uniformsGroups;for(let Ws=0,Oa=Tn.length;Ws<Oa;Ws++)if(be.isWebGL2){let wl=Tn[Ws];_t.update(wl,Yn),_t.bind(wl,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function qn(C,te){C.ambientLightColor.needsUpdate=te,C.lightProbe.needsUpdate=te,C.directionalLights.needsUpdate=te,C.directionalLightShadows.needsUpdate=te,C.pointLights.needsUpdate=te,C.pointLightShadows.needsUpdate=te,C.spotLights.needsUpdate=te,C.spotLightShadows.needsUpdate=te,C.rectAreaLights.needsUpdate=te,C.hemisphereLights.needsUpdate=te}function Lt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,te,ae){ke.get(C.texture).__webglTexture=te,ke.get(C.depthTexture).__webglTexture=ae;let ue=ke.get(C);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=ae===void 0,ue.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,te){let ae=ke.get(C);ae.__webglFramebuffer=te,ae.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(C,te=0,ae=0){D=C,R=te,w=ae;let ue=!0,le=null,Re=!1,et=!1;if(C){let je=ke.get(C);je.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer($.FRAMEBUFFER,null),ue=!1):je.__webglFramebuffer===void 0?P.setupRenderTarget(C):je.__hasExternalTextures&&P.rebindTextures(C,ke.get(C.texture).__webglTexture,ke.get(C.depthTexture).__webglTexture);let st=C.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(et=!0);let pt=ke.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(pt[te])?le=pt[te][ae]:le=pt[te],Re=!0):be.isWebGL2&&C.samples>0&&P.useMultisampledRTT(C)===!1?le=ke.get(C).__webglMultisampledFramebuffer:Array.isArray(pt)?le=pt[ae]:le=pt,L.copy(C.viewport),G.copy(C.scissor),W=C.scissorTest}else L.copy(k).multiplyScalar(fe).floor(),G.copy(T).multiplyScalar(fe).floor(),W=K;if(ce.bindFramebuffer($.FRAMEBUFFER,le)&&be.drawBuffers&&ue&&ce.drawBuffers(C,le),ce.viewport(L),ce.scissor(G),ce.setScissorTest(W),Re){let je=ke.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+te,je.__webglTexture,ae)}else if(et){let je=ke.get(C.texture),st=te||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,je.__webglTexture,ae||0,st)}J=-1},this.readRenderTargetPixels=function(C,te,ae,ue,le,Re,et){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ke.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&et!==void 0&&(Fe=Fe[et]),Fe){ce.bindFramebuffer($.FRAMEBUFFER,Fe);try{let je=C.texture,st=je.format,pt=je.type;if(st!==ri&&Be.convert(st)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ut=pt===Xn&&(Ae.has("EXT_color_buffer_half_float")||be.isWebGL2&&Ae.has("EXT_color_buffer_float"));if(pt!==ls&&Be.convert(pt)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&!(pt===qi&&(be.isWebGL2||Ae.has("OES_texture_float")||Ae.has("WEBGL_color_buffer_float")))&&!ut){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=C.width-ue&&ae>=0&&ae<=C.height-le&&$.readPixels(te,ae,ue,le,Be.convert(st),Be.convert(pt),Re)}finally{let je=D!==null?ke.get(D).__webglFramebuffer:null;ce.bindFramebuffer($.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(C,te,ae=0){let ue=Math.pow(2,-ae),le=Math.floor(te.image.width*ue),Re=Math.floor(te.image.height*ue);P.setTexture2D(te,0),$.copyTexSubImage2D($.TEXTURE_2D,ae,0,0,C.x,C.y,le,Re),ce.unbindTexture()},this.copyTextureToTexture=function(C,te,ae,ue=0){let le=te.image.width,Re=te.image.height,et=Be.convert(ae.format),Fe=Be.convert(ae.type);P.setTexture2D(ae,0),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ae.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,ae.unpackAlignment),te.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ue,C.x,C.y,le,Re,et,Fe,te.image.data):te.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ue,C.x,C.y,te.mipmaps[0].width,te.mipmaps[0].height,et,te.mipmaps[0].data):$.texSubImage2D($.TEXTURE_2D,ue,C.x,C.y,et,Fe,te.image),ue===0&&ae.generateMipmaps&&$.generateMipmap($.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(C,te,ae,ue,le=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Re=C.max.x-C.min.x+1,et=C.max.y-C.min.y+1,Fe=C.max.z-C.min.z+1,je=Be.convert(ue.format),st=Be.convert(ue.type),pt;if(ue.isData3DTexture)P.setTexture3D(ue,0),pt=$.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)P.setTexture2DArray(ue,0),pt=$.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ue.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,ue.unpackAlignment);let ut=$.getParameter($.UNPACK_ROW_LENGTH),Vt=$.getParameter($.UNPACK_IMAGE_HEIGHT),Sn=$.getParameter($.UNPACK_SKIP_PIXELS),an=$.getParameter($.UNPACK_SKIP_ROWS),Un=$.getParameter($.UNPACK_SKIP_IMAGES),Gt=ae.isCompressedTexture?ae.mipmaps[le]:ae.image;$.pixelStorei($.UNPACK_ROW_LENGTH,Gt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Gt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,C.min.x),$.pixelStorei($.UNPACK_SKIP_ROWS,C.min.y),$.pixelStorei($.UNPACK_SKIP_IMAGES,C.min.z),ae.isDataTexture||ae.isData3DTexture?$.texSubImage3D(pt,le,te.x,te.y,te.z,Re,et,Fe,je,st,Gt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),$.compressedTexSubImage3D(pt,le,te.x,te.y,te.z,Re,et,Fe,je,Gt.data)):$.texSubImage3D(pt,le,te.x,te.y,te.z,Re,et,Fe,je,st,Gt),$.pixelStorei($.UNPACK_ROW_LENGTH,ut),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Vt),$.pixelStorei($.UNPACK_SKIP_PIXELS,Sn),$.pixelStorei($.UNPACK_SKIP_ROWS,an),$.pixelStorei($.UNPACK_SKIP_IMAGES,Un),le===0&&ue.generateMipmaps&&$.generateMipmap(pt),ce.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),ce.unbindTexture()},this.resetState=function(){R=0,w=0,D=null,ce.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===hh?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===ll?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xt?Ls:gd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ls?Xt:yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Nc=class extends ma{};Nc.prototype.isWebGL1Renderer=!0;var Oo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var On=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new U,Ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),n=Kt(n,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ga=class extends Gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},or,Jr=new U,lr=new U,cr=new U,hr=new Ce,jr=new Ce,Cd=new gt,co=new U,Qr=new U,ho=new U,Df=new Ce,ac=new Ce,Uf=new Ce,Fo=class extends en{constructor(e=new ga){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(t,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Ds(n,3,0,!1)),or.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=or,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),Cd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(co.set(-.5,-.5,0),cr,a,lr,s,r),uo(Qr.set(.5,-.5,0),cr,a,lr,s,r),uo(ho.set(.5,.5,0),cr,a,lr,s,r),Df.set(0,0),ac.set(1,0),Uf.set(1,1);let o=e.ray.intersectTriangle(co,Qr,ho,!1,Jr);if(o===null&&(uo(Qr.set(-.5,.5,0),cr,a,lr,s,r),ac.set(0,1),o=e.ray.intersectTriangle(co,ho,Qr,!1,Jr),o===null))return;let l=e.ray.origin.distanceTo(Jr);l<e.near||l>e.far||t.push({distance:l,point:Jr.clone(),uv:Rs.getInterpolation(Jr,co,Qr,ho,Df,ac,Uf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function uo(i,e,t,n,s,r){hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*hr.x-s*hr.y,jr.y=s*hr.x+r*hr.y):jr.copy(hr),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(Cd)}var Nf=new U,kf=new Jt,zf=new Jt,Ex=new U,Of=new gt,fo=new U,oc=new jn,Ff=new gt,lc=new Sr,Bo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(s),e.ray.intersectsSphere(oc)!==!1&&(Ff.copy(s).invert(),lc.copy(e.ray).applyMatrix4(Ff),!(this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Jt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kf.fromBufferAttribute(s.attributes.skinIndex,e),zf.fromBufferAttribute(s.attributes.skinWeight,e),Nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=zf.getComponent(r);if(a!==0){let o=kf.getComponent(r);Of.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ex.copy(Nf).applyMatrix4(Of),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},va=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},kc=class extends Rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dn,h=dn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bf=new gt,Tx=new gt,Ho=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Tx;Bf.multiplyMatrices(o,t[r]),Bf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kc(t,e,e,ri,qi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new va),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},oi=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new gt,Hf=new gt,po=[],Gf=new In,Ax=new gt,ea=new Ze,ta=new jn,_i=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Gf.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),ta.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Hf.multiplyMatrices(n,ur),ea.matrixWorld=Hf,ea.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Us=class extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vf=new U,Wf=new U,Xf=new gt,cc=new Sr,mo=new jn,Rr=class extends en{constructor(e=new Nt,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vf.fromBufferAttribute(t,s-1),Wf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vf.distanceTo(Wf);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;Xf.copy(s).invert(),cc.copy(e.ray).applyMatrix4(Xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new U,h=new U,u=new U,f=new U,d=this.isLineSegments?2:1,v=n.index,p=n.attributes.position;if(v!==null){let m=Math.max(0,a.start),b=Math.min(v.count,a.start+a.count);for(let y=m,g=b-1;y<g;y+=d){let R=v.getX(y),w=v.getX(y+1);if(c.fromBufferAttribute(p,R),h.fromBufferAttribute(p,w),cc.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let J=e.ray.origin.distanceTo(f);J<e.near||J>e.far||t.push({distance:J,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),b=Math.min(p.count,a.start+a.count);for(let y=m,g=b-1;y<g;y+=d){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),cc.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},qf=new U,Yf=new U,Cr=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qf.fromBufferAttribute(t,s),Yf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo(Yf);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends Rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xa=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kf=new gt,zc=new Sr,go=new jn,vo=new U,Zi=class extends en{constructor(e=new Nt,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Kf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(Kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,_=d;v<_;v++){let p=c.getX(v);vo.fromBufferAttribute(u,p),Zf(vo,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,_=d;v<_;v++)vo.fromBufferAttribute(u,v),Zf(vo,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zf(i,e,t,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<t){let l=new U;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Vo=class extends Rn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=dn,this.minFilter=dn,this.generateMipmaps=!1,this.needsUpdate=!0}};var fs=class extends Rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],a=[],o=new U,l=new gt;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(xn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ya=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Ce,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oc=class extends ya{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xo=new U,hc=new dh,uc=new dh,fc=new dh,Ns=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),c=xo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),hc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,_,p),uc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,_,p),fc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,_,p)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),uc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),fc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(hc.calc(l),uc.calc(l),fc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $f(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function wx(i,e){let t=1-i;return t*t*e}function Rx(i,e){return 2*(1-i)*i*e}function Cx(i,e){return i*i*e}function la(i,e,t,n){return wx(i,e)+Rx(i,t)+Cx(i,n)}function Px(i,e){let t=1-i;return t*t*t*e}function Lx(i,e){let t=1-i;return 3*t*t*i*e}function Ix(i,e){return 3*(1-i)*i*i*e}function Dx(i,e){return i*i*i*e}function ca(i,e,t,n,s){return Px(i,e)+Lx(i,t)+Ix(i,n)+Dx(i,s)}var Wo=class extends li{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,s.x,r.x,a.x,o.x),ca(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends li{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,s.x,r.x,a.x,o.x),ca(e,s.y,r.y,a.y,o.y),ca(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends li{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends li{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends li{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(la(e,s.x,r.x,a.x),la(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends li{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(la(e,s.x,r.x,a.x),la(e,s.y,r.y,a.y),la(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($f(o,l.x,c.x,h.x,u.x),$f(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:Ns,CubicBezierCurve:Wo,CubicBezierCurve3:Fc,EllipseCurve:ya,LineCurve:Xo,LineCurve3:Bc,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Yo,SplineCurve:Ko}),Gc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hc[s.type]().fromJSON(s))}return this}},_a=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xo(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qo(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wo(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ya(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vc=class i extends Nt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,f=new Ce,d=new U,v=new U,_=new U,p=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(v)}for(let b=0;b<=t;b++){let y=n+b*h*s,g=Math.sin(y),R=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*g,u.y=e[w].y,u.z=e[w].x*R,a.push(u.x,u.y,u.z),f.x=b/t,f.y=w/(e.length-1),o.push(f.x,f.y);let D=l[3*w+0]*g,J=l[3*w+1],E=l[3*w+0]*R;c.push(D,J,E)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let g=y+b*e.length,R=g,w=g+e.length,D=g+e.length+1,J=g+1;r.push(R,w,J),r.push(D,J,w)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Zo=class i extends Vc{constructor(e=1,t=1,n=4,s=8){let r=new _a;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Pr=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,_=[],p=n/2,m=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function b(){let g=new U,R=new U,w=0,D=(t-e)/n;for(let J=0;J<=r;J++){let E=[],L=J/r,G=L*(t-e)+e;for(let W=0;W<=s;W++){let ie=W/s,z=ie*l+o,X=Math.sin(z),Q=Math.cos(z);R.x=G*X,R.y=-L*n+p,R.z=G*Q,u.push(R.x,R.y,R.z),g.set(X,D,Q).normalize(),f.push(g.x,g.y,g.z),d.push(ie,1-L),E.push(v++)}_.push(E)}for(let J=0;J<s;J++)for(let E=0;E<r;E++){let L=_[E][J],G=_[E+1][J],W=_[E+1][J+1],ie=_[E][J+1];h.push(L,G,ie),h.push(G,W,ie),w+=6}c.addGroup(m,w,0),m+=w}function y(g){let R=v,w=new Ce,D=new U,J=0,E=g===!0?e:t,L=g===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,p*L,0),f.push(0,L,0),d.push(.5,.5),v++;let G=v;for(let W=0;W<=s;W++){let z=W/s*l+o,X=Math.cos(z),Q=Math.sin(z);D.x=E*Q,D.y=p*L,D.z=E*X,u.push(D.x,D.y,D.z),f.push(0,L,0),w.x=X*.5+.5,w.y=Q*.5*L+.5,d.push(w.x,w.y),v++}for(let W=0;W<s;W++){let ie=R+W,z=G+W;g===!0?h.push(z,z+1,ie):h.push(z+1,z,ie),J+=3}c.addGroup(m,J,g===!0?1:2),m+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wc=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new U,g=new U,R=new U;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],g),d(t[w+2],R),l(y,g,R,b)}function l(b,y,g,R){let w=R+1,D=[];for(let J=0;J<=w;J++){D[J]=[];let E=b.clone().lerp(g,J/w),L=y.clone().lerp(g,J/w),G=w-J;for(let W=0;W<=G;W++)W===0&&J===w?D[J][W]=E:D[J][W]=E.clone().lerp(L,W/G)}for(let J=0;J<w;J++)for(let E=0;E<2*(w-J)-1;E++){let L=Math.floor(E/2);E%2===0?(f(D[J][L+1]),f(D[J+1][L]),f(D[J][L])):(f(D[J][L+1]),f(D[J+1][L+1]),f(D[J+1][L]))}}function c(b){let y=new U;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(b),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let b=new U;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let g=p(b)/2/Math.PI+.5,R=m(b)/Math.PI+.5;a.push(g,1-R)}v(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],g=a[b+2],R=a[b+4],w=Math.max(y,g,R),D=Math.min(y,g,R);w>.9&&D<.1&&(y<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){let g=b*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function v(){let b=new U,y=new U,g=new U,R=new U,w=new Ce,D=new Ce,J=new Ce;for(let E=0,L=0;E<r.length;E+=9,L+=6){b.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),g.set(r[E+6],r[E+7],r[E+8]),w.set(a[L+0],a[L+1]),D.set(a[L+2],a[L+3]),J.set(a[L+4],a[L+5]),R.copy(b).add(y).add(g).divideScalar(3);let G=p(R);_(w,L+0,b,G),_(D,L+2,y,G),_(J,L+4,g,G)}}function _(b,y,g,R){R<0&&b.x===1&&(a[y]=b.x-1),g.x===0&&g.z===0&&(a[y]=R/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ba=class extends _a{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}},Ux={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=Fx(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let v=t;v<s;v+=t)u=i[v],f=i[v+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Sa(r,a,t,o,l,d,0),a}};function Pd(i,e,t,n,s){let r,a;if(s===$x(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Jf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Jf(r,i[r],i[r+1],a);return a&&hl(a,a.next)&&(Ta(a),a=a.next),a}function ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hl(t,t.next)||cn(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Wx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?kx(i,n,s,r):Nx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zx(ks(i),e,t),Sa(i,e,t,n,s,r,2)):a===2&&Ox(i,e,t,n,s,r):Sa(ks(i),e,t,n,s,r,1);break}}}function Nx(i){let e=i.prev,t=i,n=i.next;if(cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&pr(s,o,r,l,a,c,v.x,v.y)&&cn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function kx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Xc(d,v,e,t,n),b=Xc(_,p,e,t,n),y=i.prevZ,g=i.nextZ;for(;y&&y.z>=m&&g&&g.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&pr(o,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=_&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&pr(o,h,l,u,c,f,g.x,g.y)&&cn(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=_&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&pr(o,h,l,u,c,f,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=b;){if(g.x>=d&&g.x<=_&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&pr(o,h,l,u,c,f,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function zx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!hl(s,r)&&Ld(s,n,n.next,r)&&Ea(s,r)&&Ea(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ta(n),Ta(n.next),n=i=r),n=n.next}while(n!==i);return ks(n)}function Ox(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yx(a,o)){let l=Id(a,o);a=ks(a,a.next),l=ks(l,l.next),Sa(a,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fx(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Pd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(qx(c));for(s.sort(Bx),r=0;r<s.length;r++)t=Hx(s[r],t);return t}function Bx(i,e){return i.x-e.x}function Hx(i,e){let t=Gx(i,e);if(!t)return e;let n=Id(t,i);return ks(n,n.next),ks(t,t.next)}function Gx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&pr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Ea(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Vx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Vx(i,e){return cn(i.prev,i,e.prev)<0&&cn(e.next,i,i.next)<0}function Wx(i,e,t,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xx(s)}function Xx(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kx(i,e)&&(Ea(i,e)&&Ea(e,i)&&Zx(i,e)&&(cn(i.prev,i,e.prev)||cn(i,e.prev,e))||hl(i,e)&&cn(i.prev,i,i.next)>0&&cn(e.prev,e,e.next)>0)}function cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hl(i,e){return i.x===e.x&&i.y===e.y}function Ld(i,e,t,n){let s=_o(cn(i,e,t)),r=_o(cn(i,e,n)),a=_o(cn(t,n,i)),o=_o(cn(t,n,e));return!!(s!==r&&a!==o||s===0&&yo(i,t,e)||r===0&&yo(i,n,e)||a===0&&yo(t,i,n)||o===0&&yo(t,e,n))}function yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _o(i){return i>0?1:i<0?-1:0}function Kx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ea(i,e){return cn(i.prev,i,i.next)<0?cn(i,e,i.next)>=0&&cn(i,i.prev,e)>=0:cn(i,e,i.prev)<0||cn(i,i.next,e)<0}function Zx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Id(i,e){let t=new qc(i.i,i.x,i.y),n=new qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jf(i,e,t,n){let s=new qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $x(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ha=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jf(e),Qf(n,e);let a=e.length;t.forEach(jf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Qf(n,t[l]);let o=Ux.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $o=class i extends Wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jo=class i extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new U,v=new Ce;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let b=m+p,y=b,g=b+n+1,R=b+n+2,w=b+1;o.push(y,g,w),o.push(g,R,w)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},jo=class i extends Nt{constructor(e=new ba([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,v=f.holes;ha.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=v.length;p<m;p++){let b=v[p];ha.isClockWise(b)===!0&&(v[p]=b.reverse())}let _=ha.triangulateShape(d,v);for(let p=0,m=v.length;p<m;p++){let b=v[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=_.length;p<m;p++){let b=_[p],y=b[0]+u,g=b[1]+u,R=b[2]+u;n.push(y,g,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Jx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ii=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],v=[],_=[],p=[];for(let m=0;m<=n;m++){let b=[],y=m/n,g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let R=0;R<=t;R++){let w=R/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(w+g,1-y),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=h[m][b+1],g=h[m][b],R=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&d.push(y,g,w),(m!==n-1||l<Math.PI)&&d.push(g,R,w)}this.setIndex(d),this.setAttribute("position",new ct(v,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zs=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let _=v/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let _=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,b=(s+1)*d+v;a.push(_,p,b),a.push(p,m,b)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lr=class i extends Nt{constructor(e=new Yo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Ce,h=new U,u=[],f=[],d=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function _(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),b(),m()}function p(y){h=e.getPointAt(y/t,h);let g=a.normals[y],R=a.binormals[y];for(let w=0;w<=s;w++){let D=w/s*Math.PI*2,J=Math.sin(D),E=-Math.cos(D);l.x=E*g.x+J*R.x,l.y=E*g.y+J*R.y,l.z=E*g.z+J*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let R=(s+1)*(y-1)+(g-1),w=(s+1)*y+(g-1),D=(s+1)*y+g,J=(s+1)*(y-1)+g;v.push(R,w,J),v.push(w,D,J)}}function b(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)c.x=y/t,c.y=g/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qo=class extends Gn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var ln=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vd,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Dd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wu:r=e,o=2*t-n;break;case Xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:a=e,l=2*n-t;break;case Xu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,m=-f*p+2*f*_-f*v,b=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*v+1,y=(-1-d)*p+(1.5+d)*_+.5*v,g=d*p-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+y*a[l+R]+g*a[u+R];return r}},Kc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mo(t,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mo(e.times,Array),values:Mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&jx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Is;var ps=class extends hi{};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Mr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends hi{};el.prototype.ValueTypeName="color";var $i=class extends hi{};$i.prototype.ValueTypeName="number";var $c=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Di=class extends hi{InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.DefaultInterpolation=Is;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends hi{};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Mr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends hi{};Ji.prototype.ValueTypeName="vector";var tl=class{constructor(e,t=-1,n,s=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ty(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(hi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Qx(l);l=ed(l,1,h),c=ed(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new $i(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,v,_){if(d.length!==0){let p=[],m=[];Dd(d,p,m,v),p.length!==0&&_.push(new u(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let _=0;_<f[v].morphTargets.length;_++)d[f[v].morphTargets[_]]=-1;for(let _ in d){let p=[],m=[];for(let b=0;b!==f[v].morphTargets.length;++b){let y=f[v];p.push(y.time),m.push(y.morphTarget===_?1:0)}s.push(new $i(".morphTargetInfluence["+_+"]",p,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Ji,d+".position",f,"pos",s),n(Di,d+".quaternion",f,"rot",s),n(Ji,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ey(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return el;case"quaternion":return Di;case"bool":case"boolean":return ps;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ty(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ey(i.type);if(i.times===void 0){let t=[],n=[];Dd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var os={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Jc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},ny=new Jc,ji=class{constructor(e){this.manager=e!==void 0?e:ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},jc=class extends Error{constructor(e,t){super(e),this.response=t}},Aa=class extends ji{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=os.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vi[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,v=d!==0,_=0,p=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:g})=>{if(y)m.close();else{_+=g.byteLength;let R=new ProgressEvent("progress",{lengthComputable:v,loaded:_,total:d});for(let w=0,D=h.length;w<D;w++){let J=h[w];J.onProgress&&J.onProgress(R)}m.enqueue(g),b()}})}}});return new Response(p)}else throw new jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(v=>d.decode(v))}}}).then(c=>{os.add(e,c);let h=Vi[e];delete Vi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Qc=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=os.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=da("img");function l(){h(),os.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var nl=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new Rn,a=new Qc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ui=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dc=new gt,td=new U,nd=new U,wa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eh=class extends wa{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Os=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new gt,na=new U,pc=new U,th=class extends wa{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),na.setFromMatrixPosition(e.matrixWorld),n.position.copy(na),pc.copy(n.position),pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pc),n.updateMatrixWorld(),s.makeTranslation(-na.x,-na.y,-na.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}},fi=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nh=class extends wa{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hn=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},il=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var sl=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=os.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return os.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),os.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});os.add(e,l),r.manager.itemStart(e)}};var rl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=sd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function sd(){return(typeof performance>"u"?Date:performance).now()}var ph="\\[\\]\\.:\\/",iy=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",sy="[^"+ph.replace("\\.","")+"]",ry=/((?:WC+[\/:])*)/.source.replace("WC",mh),ay=/(WCOD+)?/.source.replace("WCOD",sy),oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),cy=new RegExp("^"+ry+ay+oy+ly+"$"),hy=["material","materials","bones","map"],ih=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iy,"")}static parseTrackName(e){let t=cy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=ih;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);var ul={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uy=new us(-1,1,1,-1,0,1),gh=class extends Nt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},fy=new gh,Nr=class{constructor(e){this._mesh=new Ze(fy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var kr=class extends Mi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dr.clone(e.uniforms),this.material=new Et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Nr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ca=class extends Mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fl=class extends Mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kr(ul),this.copyPass.material.blending=Ci,this.clock=new rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ca!==void 0&&(a instanceof Ca?n=!0:a instanceof fl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pl=class extends Mi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Je}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Ud={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var zr=class i extends Mi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Je(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,a,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Cn(r,a,{type:Xn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Cn(r,a,{type:Xn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Ud;this.highPassUniforms=Dr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ul;this.copyUniforms=Dr.clone(h.uniforms),this.blendMaterial=new Et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Je,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new Nr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};zr.BlurDirectionX=new Ce(1,0);zr.BlurDirectionY=new Ce(0,1);var It=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pe=(i,e,t)=>i+(e-i)*t,se=(i,e,t)=>It((i-e)/(t-e)),ye=i=>i*i*(3-2*i);var vs=i=>1-Math.pow(1-i,3),ml=(i,e,t,n=.18)=>Math.min(ye(se(i,e,e+n)),1-ye(se(i,t-n,t)));function Pn(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gn(i,e){if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=ye(se(i,e[t-1][0],e[t][0])),s=e[t-1][1],r=e[t][1];return Array.isArray(s)?s.map((a,o)=>pe(a,r[o],n)):pe(s,r,n)}return e[e.length-1][1]}function un(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new fs(r);return n&&(a.colorSpace=Xt),s&&(a.wrapS=a.wrapT=Ki),a.anisotropy=8,a}var Pa={uH:{value:800}};function bi(i,{soft:e=1,fog:t=0}={}){let n=new Nt,s=i.length,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new Je;i.forEach((u,f)=>{r.set(u.p,f*3),l.set(u.c||"#ffd9a0").multiplyScalar(u.i||1),a.set([l.r,l.g,l.b],f*3),o[f]=u.s||1}),n.setAttribute("position",new Yt(r,3)),n.setAttribute("color",new Yt(a,3)),n.setAttribute("size",new Yt(o,1));let c=new Et({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uH:Pa.uH,uSoft:{value:e},uFog:{value:t},uI:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}",fragmentShader:"varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}"}),h=new Zi(n,c);return h.frustumCulled=!1,h}var Or=(i,e,t=1,n=-.05)=>{let s=Pn(t),r=[];for(;r.length<i;){let a=pe(n,1,s()),o=s()*6.283,l=Math.sqrt(1-a*a);r.push({p:[Math.cos(o)*l*e,a*e,Math.sin(o)*l*e],s:e*(.0022+.003*s()*s()),i:.25+.75*s()*s(),c:s()<.2?"#ffd9b0":s()<.3?"#b9cdff":"#ffffff"})}return r};function Fr(i){let e=new Set;i.traverse(t=>{if(!t.isMesh||e.has(t.geometry))return;let n=t.geometry,s=n.userData;if(e.add(n),!s.s)return;let r=(a,o)=>{let l=n.attributes[a];if(!l)return;let c=l.array,h=l.itemSize,u=new Float32Array(c.length);for(let f=0;f<c.length;f++)u[f]=o(c[f],f%h);n.setAttribute(a,new Yt(u,h))};r("position",a=>a*s.s),r("normal",a=>a/127),s.uv&&r("uv",(a,o)=>s.uv[o]+a/65535*s.uv[2+o]),n.boundingSphere=n.boundingBox=null,n.computeBoundingSphere()})}function vh(i,e){if(e===md)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ra||e===ol){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ra)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var _s=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Eh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new zh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);a=gs.resolveURL(c,this.path)}else a=gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Aa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fd){try{a[zt.KHR_BINARY_GLTF]=new Oh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[zt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case zt.KHR_MATERIALS_UNLIT:a[u]=new bh;break;case zt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Fh(r,this.dracoLoader);break;case zt.KHR_TEXTURE_TRANSFORM:a[u]=new Bh;break;case zt.KHR_MESH_QUANTIZATION:a[u]=new Hh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function dy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mh=class{constructor(e){this.parser=e,this.name=zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Je(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fi(h),c.distance=u;break;case"spot":c=new Os(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ys(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},bh=class{constructor(){this.name=zt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Je(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Sh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(o,o)}return Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],yn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Xt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(o[0],o[1],o[2],yn),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ph=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(o[0],o[1],o[2],yn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Xt)),Promise.all(r)}},Lh=class{constructor(e){this.parser=e,this.name=zt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=zt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Uh=class{constructor(e){this.parser=e,this.name=zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nh=class{constructor(e){this.parser=e,this.name=zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kh=class{constructor(e){this.name=zt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},zh=class{constructor(e){this.name=zt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let v of u){let _=new gt,p=new U,m=new pn,b=new U(1,1,1),y=new _i(v.geometry,v.material,f);for(let g=0;g<f;g++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,g),l.SCALE&&b.fromBufferAttribute(l.SCALE,g),y.setMatrixAt(g,_.compose(p,m,b));for(let g in l)if(g==="_COLOR_0"){let R=l[g];y.instanceColor=new oi(R.array,R.itemSize,R.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&v.geometry.setAttribute(g,l[g]);en.prototype.copy.call(y,v),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Fd="glTF",La=12,Nd={JSON:1313821514,BIN:5130562},Oh=class{constructor(e){this.name=zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,La),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-La,r=new DataView(e,La),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Nd.JSON){let c=new Uint8Array(e,La+a,o);this.content=n.decode(c)}else if(l===Nd.BIN){let c=La+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=zt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Vh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Vh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Br[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let v in d.attributes){let _=d.attributes[v],p=l[v];p!==void 0&&(_.normalized=p)}u(d)},o,c,yn,f)})})}},Bh=class{constructor(){this.name=zt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hh=class{constructor(){this.name=zt.KHR_MESH_QUANTIZATION}},gl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,v=e*c,_=v-c,p=-2*d+3*f,m=d-f,b=1-p,y=m-f+u;for(let g=0;g!==o;g++){let R=a[_+g+o],w=a[_+g+l]*h,D=a[v+g+o],J=a[v+g]*h;r[g]=b*R+y*w+p*D+m*J}return r}},py=new pn,Gh=class extends gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return py.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kd={9728:dn,9729:Ln,9984:So,9985:lh,9986:ia,9987:cs},zd={33071:Jn,33648:fa,10497:Ki},xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},my={CUBICSPLINE:void 0,LINEAR:Is,STEP:Mr},yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ys(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function xy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yy(i){let e,t=i.extensions&&i.extensions[zt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_h(t.attributes):e=i.indices+":"+_h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_h(i.targets[n]);return e}function _h(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var My=new gt,Xh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new nl(this.options.manager):this.textureLoader=new sl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Aa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Fs(r,o,s),ys(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[zt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=xh[s.type],o=Br[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Yt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=xh[s.type],c=Br[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,_,p;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(b);y||(_=new c(o,m*d,s.count*d/h),y=new wr(_,d/h),t.cache.add(b,y)),p=new Ds(y,l,f%d/h,v)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),p=new Yt(_,l,v);if(s.sparse!==void 0){let m=xh.SCALAR,b=Br[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,R=new b(a[1],y,s.sparse.count*m),w=new c(a[2],g,s.sparse.count*l);o!==null&&(p=new Yt(p.array.slice(),p.itemSize,p.normalized));for(let D=0,J=R.length;D<J;D++){let E=R[D];if(p.setX(E,w[D*l]),l>=2&&p.setY(E,w[D*l+1]),l>=3&&p.setZ(E,w[D*l+2]),l>=4&&p.setW(E,w[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=kd[f.magFilter]||Ln,h.minFilter=kd[f.minFilter]||cs,h.wrapS=zd[f.wrapS]||Ki,h.wrapT=zd[f.wrapT]||Ki,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(_){let p=new Rn(_);p.needsUpdate=!0,f(p)}),t.load(gs.resolveURL(u,r.path),v,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||_y(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[zt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[zt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[zt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new xa,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Us,Gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ln}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[zt.KHR_MATERIALS_UNLIT]){let u=s[zt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Je(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],yn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Xt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=rn);let h=r.alphaMode||yh.OPAQUE;if(h===yh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new Je().setRGB(u[0],u[1],u[2],yn)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ys(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fs(s,u,r),u})}createUniqueName(e){let t=Qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Od(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=yy(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[zt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Od(new Nt,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?gy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,v=h.length;d<v;d++){let _=h[d],p=a[d],m,b=c[d];if(p.mode===pi.TRIANGLES||p.mode===pi.TRIANGLE_STRIP||p.mode===pi.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Bo(_,b):new Ze(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===pi.TRIANGLE_STRIP?m.geometry=vh(m.geometry,ol):p.mode===pi.TRIANGLE_FAN&&(m.geometry=vh(m.geometry,Ra));else if(p.mode===pi.LINES)m=new Cr(_,b);else if(p.mode===pi.LINE_STRIP)m=new Rr(_,b);else if(p.mode===pi.LINE_LOOP)m=new Go(_,b);else if(p.mode===pi.POINTS)m=new Zi(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&xy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ys(m,r),p.extensions&&Fs(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,v=u.length;d<v;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Fs(s,u[0],r),u[0];let f=new St;r.extensions&&Fs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,v=u.length;d<v;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(yd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ys(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new gt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ho(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],v=s.samplers[d.sampler],_=d.target,p=_.node,m=s.parameters!==void 0?s.parameters[v.input]:v.input,b=s.parameters!==void 0?s.parameters[v.output]:v.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(v),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],v=u[2],_=u[3],p=u[4],m=[];for(let b=0,y=f.length;b<y;b++){let g=f[b],R=d[b],w=v[b],D=_[b],J=p[b];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let E=n._createAnimationTracks(g,R,w,D,J);if(E)for(let L=0;L<E.length;L++)m.push(E[L])}return new tl(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,My)});for(let d=0,v=u.length;d<v;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new va:c.length>1?h=new St:c.length===1?h=c[0]:h=new en,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ys(h,r),r.extensions&&Fs(n,h,r),r.matrix!==void 0){let u=new gt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new St;n.name&&(r.name=s.createUniqueName(n.name)),ys(r,n),n.extensions&&Fs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Gn||f instanceof Rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];xs[r.path]===xs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(xs[r.path]){case xs.weights:c=$i;break;case xs.rotation:c=Di;break;case xs.position:case xs.scale:c=Ji;break;default:switch(n.itemSize){case 1:c=$i;break;case 2:case 3:default:c=Ji;break}break}let h=s.interpolation!==void 0?my[s.interpolation]:Is,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let v=new c(l[f]+"."+xs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Di?Gh:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function by(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=Wh(Br[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let _=Wh(Br[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Od(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Vh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Wt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),ys(i,e),by(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?vy(i,e.targets,t):i})}var Da=4e3,qh=5200,Si=(i,e)=>[(5-i)*200,(e+1)*200],Ia=(i,e)=>[2e3+(5+i)*200,(e+1)*200],Sy=(i,e)=>[(i+1)*200,3200+(3.6-e)*200],Ey=(i,e)=>[(15-i)*200,4200+(3.6-e)*200];function Yh(i,e,t,n,s="#fff",r="#d3132b"){i.fillStyle=s,i.beginPath(),i.arc(e-n*.35,t,n,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.1,t,n*.8,0,7),i.fill(),i.fillStyle=s,i.beginPath();for(let a=0;a<5;a++){let o=Math.PI+a*4*Math.PI/5;i.lineTo(e+n*.82+Math.cos(o)*n*.5,t+Math.sin(o)*n*.5)}i.fill()}function Bs(i,[e,t],n){for(let[s,r]of[[1,"#b3182b"],[.68,"#e9e6e0"],[.36,"#b3182b"]])i.fillStyle=r,i.beginPath(),i.arc(e,t,n*s,0,7),i.fill()}function Ty(i,e){let t=Pn(16),n=(f,d)=>{i.beginPath(),d.forEach((v,_)=>i[_?"lineTo":"moveTo"](...f(...v))),i.closePath()},s=(f,d,v=2.2,_=.55)=>{i.strokeStyle=e?`rgba(0,0,0,${Math.min(1,_*1.6)})`:`rgba(18,22,26,${_})`,i.lineWidth=e?v*1.5:v,i.beginPath(),d.forEach((p,m)=>i[m?"lineTo":"moveTo"](...f(...p))),i.stroke(),i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(20,24,28,.30)";for(let p=1;p<d.length;p++){let m=f(...d[p-1]),b=f(...d[p]),y=b[0]-m[0],g=b[1]-m[1],R=Math.hypot(y,g);if(!(R<60))for(let w=8;w<R;w+=13){let D=m[0]+y*w/R-g/R*7,J=m[1]+g*w/R+y/R*7;i.fillRect(D-1,J-1,2.2,2.2)}}},r=(f,d,v,_,p,m,b)=>s(f,[[d,v],[_,v],[_,p],[d,p],[d,v]],m,b),a=[Si,Ia],o=[Sy,Ey],l=f=>{f(1),f(-1)};if(e)i.fillStyle="#808080",i.fillRect(0,0,Da,qh);else{let f="#8e989f",d="#737d85",v="#4f585f";i.fillStyle=d,i.fillRect(0,0,2e3,3200),i.fillStyle=f,i.fillRect(2e3,0,2e3,3200),i.fillStyle=d,i.fillRect(0,3200,Da,2e3),i.fillStyle=v,n(Si,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12],[-1.1,12],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]),i.fill();for(let _ of o)i.fillStyle=v,n(_,[[4.6,3.6],[4.9,.3],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]),i.fill(),i.fillStyle=f,n(_,[[-1,-.3],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]),i.fill();i.fillStyle="rgba(70,76,82,.55)";for(let _ of a)n(_,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]),i.fill();for(let _ of o)n(_,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]),i.fill();for(let _=0;_<2600;_++){let p=t()*Da,m=t()*qh,b=20+t()*120,y=i.createRadialGradient(p,m,0,p,m,b),g=t()<.5?"255,255,255":"0,0,0";y.addColorStop(0,`rgba(${g},${.012+.03*t()})`),y.addColorStop(1,`rgba(${g},0)`),i.fillStyle=y,i.fillRect(p-b,m-b,2*b,2*b)}for(let _=0;_<900;_++){let p=t()<.7,m=t()*Da,b=p?t()*3e3:3200+t()*2e3,y=40+t()*260,g=.03+.07*t(),R=p?i.createLinearGradient(0,b,0,b+y):i.createLinearGradient(m,0,m+(b<4200?y:-y),0);R.addColorStop(0,`rgba(20,20,20,${g})`),R.addColorStop(1,"rgba(20,20,20,0)"),i.fillStyle=R,p?i.fillRect(m,b,2+t()*9,y):i.fillRect(b<4200?m:m-y,b,y,2+t()*6)}for(let _ of a){let[p,m]=_(0,12.1),b=i.createLinearGradient(0,m,0,m+420);b.addColorStop(0,"rgba(25,22,20,0)"),b.addColorStop(1,"rgba(25,22,20,.55)"),i.fillStyle=b,i.fillRect(p-230,m,460,460)}}let c=f=>10.12-(4.72-f)*.839,h=f=>11.12+(4.72-f)*.015;for(let f of a)l(d=>{s(f,[[d*1.15,c(1.15)+.5],[d*4.7,c(4.7)+.16]],3.4,.8),s(f,[[d*1.3,h(1.3)-.78],[d*3.55,h(3.55)-.46],[d*3.55,h(3.55)]],3.6,.85),s(f,[[d*1.3,h(1.3)-.78],[d*1.3,h(1.3)]],3.6,.85);for(let v of[1.9,2.5,3.1,3.75,4.35])s(f,[[d*v,c(v)+.3],[d*v,h(v)-.6]],1.8,.4);for(let v of[.36,.56])s(f,[[d*1.2,c(1.2)+3.9*v],[d*4.65,c(4.65)+1*v]],1.8,.38);r(f,d*2.05,9.3,d*2.4,9.75,2,.45),r(f,d*2.65,9.9,d*3,10.2,2,.45),s(f,[[d*1.12,12.7],[d*2.7,13.75]],1.8,.4),s(f,[[d*1.1,13.6],[d*2.72,14.05]],1.8,.4),s(f,[[d*1.9,12.75],[d*1.9,14.2]],1.6,.35),s(f,[[d*.62,4.4],[d*.8,7.2],[d*.88,11.6]],2,.5),s(f,[[d*.45,11.9],[d*1.05,11.9]],2.6,.6),s(f,[[d*.52,12.6],[d*1.05,12.6],[d*1.05,14]],3,.7)});for(let f of[1.95,2.6,5.4,6.2,7.1,8,8.9,9.8,10.7,11.6,12.5,13.15]){let d=f<3?.55:.9;for(let v of a)s(v,[[-d,f],[d,f]],f==1.95?3.4:2.1,f==1.95?.8:.5);for(let v of o)s(v,[[f,1],[f,-1.4]],f==1.95?3.4:2.1,f==1.95?.8:.5)}for(let f of[-.28,.28])s(Si,[[f,6.1],[f,12.4]],2,.45),s(Ia,[[f,5.2],[f,12.8]],2,.45);for(let[f,d,v,_]of[[-.2,6.5,.2,7],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])r(Si,f,d,v,_,2,.5);for(let[f,d,v,_]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])r(Ia,f,d,v,_,2,.5);r(Si,-.11,8.9,.11,9.35,3,.8);for(let f of o){s(f,[[2,.02],[5.6,.02]],2,.45),s(f,[[2,-.3],[4.6,-.38]],2,.4),s(f,[[6,-.55],[12.5,-.35]],2,.4);for(let[d,v,_,p]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7,-.8,7.8,-1]])r(f,d,v,_,p,2,.5);s(f,[[12.15,1],[13,2.98]],3.6,.85),s(f,[[10.5,1.2],[13.4,1.2]],2,.5),s(f,[[11.35,2.1],[13.5,2.1]],1.8,.4),s(f,[[12.1,2.72],[13.6,2.72]],2.4,.55),s(f,[[10.6,1.15],[12.6,2.95]],1.8,.4)}if(e)return;let u=(f,d,v,_,p,m="#1d2226",b="center",y=0)=>{i.save(),i.translate(...f(d,v)),i.rotate(y),i.fillStyle=m,i.font=`700 ${p}px "Arial Narrow",Arial,sans-serif`,i.textAlign=b,i.textBaseline="middle",i.fillText(_,0,0),i.restore()};for(let f of o){let[d,v]=f(12.62,2.42),_=170,p=112;i.save(),i.translate(d,v),i.fillStyle="#c8102e",i.fillRect(-_/2,-p/2,_,p),Yh(i,-8,0,30,"#fff","#c8102e"),i.restore(),u(f,12.05,1.62,"93-0669",62,"#23292e"),u(f,11.75,1.36,"T\xDCRK HAVA KUVVETLER\u0130",24,"#23292e"),Bs(i,f(8.6,-.28),52),u(f,6.1,-.98,"669",64,"#2a3035"),u(f,3.1,.2,"KURTARMA \u25B8",20,"#d8b13a"),u(f,6.6,-.62,"D\u0130KKAT \xB7 HAVA ALI\u011EI",17,"#a52a2a"),i.fillStyle="#a3262c";let[m,b]=f(5.62,-1.4);i.fillRect(m-5,b,10,130)}Bs(i,Si(3.35,10.15),88),Bs(i,Si(-3.35,10.15),88),Bs(i,Ia(3.35,10.15),88),Bs(i,Ia(-3.35,10.15),88),i.strokeStyle="rgba(220,215,200,.5)",i.lineWidth=4,i.strokeRect(Si(.16,0)[0],Si(0,8.82)[1],64,122),u(Si,2.2,9.15,"BASMAYIN",18,"#23292e"),u(Si,-2.2,9.15,"BASMAYIN",18,"#23292e")}function Bd(i,e){let t=document.createElement("canvas");t.width=Da*i,t.height=qh*i;let n=t.getContext("2d");n.scale(i,i),Ty(n,e);let s=new fs(t);return s.flipY=!1,s.anisotropy=8,e||(s.colorSpace=Xt),s}var Ua;async function Hd(i,e){Ua=(await new _s().loadAsync("assets/f16.glb",a=>a.total&&e?.(a.loaded/a.total))).scene,Fr(Ua);let n=Bd(i?.5:.75,!1),s=Bd(.5,!0),r=new Set;Ua.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0;let o=a.material;r.has(o)||(r.add(o),o.name==="Body"&&(o.color.set("#fff"),o.map=n,o.bumpMap=s,o.bumpScale=1.2,o.roughness=.46,o.metalness=.3),o.name==="Glass"&&(o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);
#include <opaque_fragment>`)},o.transparent=!0,o.depthWrite=!1,o.side=rn,o.envMapIntensity=2.2),(o.name==="Nozzle"||o.name==="NozzleIn")&&(o.side=rn))}),Ua.traverse(a=>{a.isMesh&&a.material.name==="Glass"&&(a.castShadow=!1,a.renderOrder=3)})}var Kh=()=>new Et({transparent:!0,depthWrite:!1,side:rn,blending:Hn,uniforms:{uT:{value:0},uP:{value:0}},vertexShader:"varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=.55+.45*cos(l*34.-.6);vec3 c=mix(vec3(1.,.55,.22),vec3(.35,.35,1.),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.32,.08),smoothstep(.3,1.,l));
    float a=f*pow(1.-l,1.5)*(.6+dia*1.5*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});function mi({gear:i=!0,tanks:e=!0,bombs:t=!0,flame:n=!1}={}){let s=Ua.clone(!0),r={};s.traverse(o=>{o.name&&(r[o.name]??=o)}),r.Gear.visible=i,r.Tanks.visible=e,r.Bombs.visible=t;let a=new St;if(a.add(s),a.n=r,n){let o=r.Burner.material.clone();r.Burner.material=o,o.emissive.set("#ff5a14");let l=(f,d,v)=>{let _=new jt(f,d,v,32,24,!0);return _.translate(0,-v/2,0),_},c=new Ze(l(.4,.1,6.5),Kh()),h=new Ze(l(.26,.03,4.2),c.material);for(let f of[c,h])f.rotation.x=Math.PI/2,f.position.z=-6.7,f.renderOrder=5,a.add(f);let u=new fi("#ff8a3c",0,60,1.7);u.position.set(0,.3,-9.5),a.add(u),a.burn=(f,d)=>{c.material.uniforms.uP.value=f,c.material.uniforms.uT.value=d,c.visible=h.visible=f>.01,o.emissiveIntensity=.4+f*5,u.intensity=f*95*(1+.06*Math.sin(d*60))},a.burn(0,0)}return a.show=o=>{for(let l of a.children)l.isLight?o||(l.intensity=0):l.visible=o&&(!l.material?.uniforms?.uP||l.material.uniforms.uP.value>.01)},a}function Gd(i){let e=new On;e.background=new Je("#05070d"),e.fog=new Oo("#080b13",.0021),e.environmentIntensity=.1;let t=Pn(4),n=23,s=new St;s.scale.z=-1,e.add(s);let r=un(i?1536:2304,i?2048:3072,(T,K,B)=>{let q=K/1536;T.scale(q,q),K/=q,B/=q,T.fillStyle="#8b8b88",T.fillRect(0,0,K,B);for(let ee=0;ee<22e3;ee++){let ge=t()<.5?0:255;T.fillStyle=`rgba(${ge},${ge},${ge},${.02+.04*t()})`;let j=.5+t()*t()*9;T.fillRect(t()*K,t()*B,j,j)}for(let ee=0;ee<10;ee++)for(let ge=0;ge<8;ge++)T.fillStyle=`rgba(${t()<.5?"20,20,24":"230,230,225"},${.02+.06*t()})`,T.fillRect(ge*K/8,ee*B/10,K/8,B/10);T.strokeStyle="rgba(25,25,28,.7)",T.lineWidth=2.5;for(let ee=1;ee<8;ee++)T.beginPath(),T.moveTo(ee*K/8,0),T.lineTo(ee*K/8,B),T.stroke();for(let ee=0;ee<10;ee++)T.beginPath(),T.moveTo(0,ee*B/10),T.lineTo(K,ee*B/10),T.stroke();for(let ee=0;ee<26;ee++){let ge=t()*K,j=t()*B,F=t()*6.28;T.strokeStyle="rgba(15,15,17,.8)",T.lineWidth=1+t()*2,T.beginPath(),T.moveTo(ge,j);for(let ve=0;ve<22;ve++)F+=(t()-.5)*1.1,ge+=Math.cos(F)*13,j+=Math.sin(F)*13,T.lineTo(ge,j);T.stroke()}for(let ee=0;ee<70;ee++){let ge=K/2+(t()-.5)*K*.3,j=T.createLinearGradient(0,0,0,B);j.addColorStop(0,"rgba(10,10,12,.0)"),j.addColorStop(.5,`rgba(10,10,12,${.1*t()})`),j.addColorStop(1,"rgba(10,10,12,0)"),T.fillStyle=j,T.fillRect(ge,0,4+t()*16,B)}T.fillStyle="rgba(232,232,226,.92)",T.fillRect(K*.035,0,K*.022,B),T.fillRect(K*.943,0,K*.022,B),T.fillRect(K/2-10,0,20,B*.55)},{repeat:!0});r.repeat.set(1,40);let a=un(1024,1024,(T,K,B)=>{T.fillStyle="#3b3d3a",T.fillRect(0,0,K,B);for(let q=0;q<26e3;q++){let ee=t()*90|0;T.fillStyle=`rgba(${ee},${ee+4},${ee},.35)`,T.fillRect(t()*K,t()*B,1+t()*3,1+t()*6)}},{repeat:!0});a.repeat.set(90,130);let o=(T,K,B,q,ee,ge=700)=>{let j=new Ze(new Zt(T,K),B);return j.rotation.x=-Math.PI/2,j.position.set(q,ee,ge),j.receiveShadow=!0,s.add(j),j},l=T=>new ln(T);o(1800,2600,l({map:a,roughness:1}),0,-.06),o(n*2,2400,l({map:r,bumpMap:r,bumpScale:1.5,roughness:.72}),0,0);let c=r.clone();c.repeat.set(3,10),o(120,620,l({map:c,roughness:.8,color:"#a9a9a9"}),-118,-.03,60);let h=l({map:a,color:"#8f9294",roughness:1});o(9,2400,h,n+4.5,-.02),o(9,2400,h,-n-4.5,-.02);let u=l({color:"#d9d9d4",roughness:.7});for(let T=0;T<12;T++){let K=T<6?-20+T*3:5+(T-6)*3;o(1.7,34,u,K,.015,330)}let f=[];for(let T=-480;T<1500;T+=30)for(let K of[-n-1.4,n+1.4])f.push({p:[K,.42,T],s:T>900?2.2:1.5,c:T>900?"#ffb13d":"#fff0cf",i:1.4});for(let T=-21;T<=21;T+=3)f.push({p:[T,.5,1500],s:5,c:"#ff2d1f",i:2});for(let T=-480;T<1500;T+=45)f.push({p:[-60,.4,T],s:1,c:"#3f74ff",i:1.6});let d=new _i(new jt(.1,.16,.36,8),l({color:"#222"}),140),v=new gt,_=0;for(let T=-480;T<1500&&_<140;T+=30)for(let K of[-n-1.4,n+1.4])d.setMatrixAt(_++,v.makeTranslation(K,.18,T));d.count=_,s.add(d);let p=l({color:"#14171b",roughness:.75,metalness:.3}),m=l({color:"#22262c",roughness:.6,metalness:.5}),b=(T,K,B,q,ee,ge,j=p)=>{let F=new Ze(new on(T,K,B),j);return F.position.set(q,ee,ge),s.add(F),F};for(let T of[-150,-85,-20,45,110,190,270]){b(.35,19,.35,-64,9.5,T),b(3,.5,.6,-64,19,T);for(let K of[-1,1])f.push({p:[-63.6,19,T+K*.9],s:8,c:"#ffb54d",i:1.5})}let y=un(512,64,(T,K,B)=>{T.fillStyle="#000",T.fillRect(0,0,K,B);for(let q=0;q<3;q++)for(let ee=0;ee<32;ee++)t()<.72&&(T.fillStyle=t()<.8?"#ffae45":"#ffe2ac",T.globalAlpha=.4+.6*t(),T.fillRect(ee*16+3,q*21+5,10,11))});for(let[T,K]of[[-120,46],[-60,46],[10,54],[86,46]]){b(34,8,K,-132,4,T);let B=new Ze(new jt(17.2,17.2,K+1,28,1,!1,0,Math.PI),m);B.rotation.set(Math.PI/2,0,Math.PI/2,"YXZ"),B.rotation.set(-Math.PI/2,0,0),B.geometry.rotateY(-Math.PI/2),B.scale.z=.42,B.position.set(-132,8,T),s.add(B),f.push({p:[-114.6,7,T],s:5,c:"#ffd9a0",i:1})}let g=b(16,11,78,-128,5.5,178);g.material=[0,1,2,3,4,5].map(T=>T==0?new Ut({map:y}):p);for(let T of[250,266,290]){let K=new Ze(new jt(5,5,12,20),l({color:"#8b97a8",roughness:.5}));K.position.set(-110,6,T),s.add(K),f.push({p:[-104,11,T],s:2,c:"#cfe0ff",i:1})}let R=new St,w=(T,K,B)=>{let q=new Ze(T,K);q.position.y=B,R.add(q)};w(new jt(2.6,3.4,27,12),p,13.5),w(new jt(5.2,3.4,2,12),m,28),w(new jt(5.6,4.9,3.4,12),new Ut({color:"#5a4526"}),30.6),w(new jt(5.9,5.9,.6,12),m,32.6),w(new jt(.1,.1,7,6),p,36),R.position.set(-100,0,134),s.add(R),f.push({p:[-100,39.6,134],s:7,c:"#ff2a1a",i:1.6},{p:[-95,30.6,134],s:9,c:"#ffd08a",i:.7});let D=new Us({color:"#7d8ea8"}),J=[];for(let T=0;T<9;T++){let K=3.2*(1-T/11),B=3.2*(1-(T+1)/11),q=T*3.4,ee=[[-1,-1],[1,-1],[1,1],[-1,1]];ee.forEach((ge,j)=>{let F=ee[(j+1)%4];J.push(ge[0]*K,q,ge[1]*K,ge[0]*B,q+3.4,ge[1]*B,ge[0]*K,q,ge[1]*K,F[0]*B,q+3.4,F[1]*B,ge[0]*K,q,ge[1]*K,F[0]*K,q,F[1]*K)})}let E=new Nt;E.setAttribute("position",new ct(J,3));let L=new Cr(E,D);L.position.set(-88,0,420),s.add(L),f.push({p:[-88,32,420],s:9,c:"#ff3524",i:1.6});for(let T=0;T<2;T++){let K=new ba;K.moveTo(-1600,-5);for(let ee=-1600;ee<=1600;ee+=40)K.lineTo(ee,14+T*16+22*Math.abs(Math.sin(ee*.004+T*2))+9*Math.sin(ee*.013+T)+t()*5);K.lineTo(1600,-5);let B=new jo(K),q=new Ut({color:T?"#0b101a":"#070a11",fog:!1,side:2});for(let[ee,ge,j]of[[-620-T*60,400,Math.PI/2],[0,1900+T*80,Math.PI]]){let F=new Ze(B,q);F.position.set(ee,0,ge),F.rotation.y=j,s.add(F)}}let G=bi(f,{fog:.0016});s.add(G);let W=bi(Or(900,2600,7,.02));e.add(W),e.add(new ui("#5b76a8","#0b0c10",.5));let ie=new hn("#9db8ea",1.15);ie.castShadow=!0,ie.shadow.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(ie.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:120}),ie.shadow.bias=-6e-4,ie.shadow.normalBias=.04,e.add(ie,ie.target);let z=[];for(let T=0;T<3;T++){let K=new Os("#ffd9a6",3e3,150,.82,.95,1.6);e.add(K,K.target),z.push(K)}let X=mi({flame:!0});e.add(X);let Q=new Os("#ffe2b0",260,90,.3,.8,1.5);Q.position.set(0,-1.3,2.4),Q.target.position.set(0,-3.2,26),X.add(Q,Q.target);let fe=bi([{p:[0,-1.45,2.25],s:1.5,c:"#ffe6bd",i:1.8},{p:[4.8,0,-2.5],s:.45,c:"#ff2a1a",i:1.4},{p:[-4.8,0,-2.5],s:.45,c:"#22ff66",i:1.4},{p:[0,2.98,-6.2],s:.4,c:"#ffffff",i:1}]);X.add(fe);let he=new hn("#ffdcae",.55);he.position.set(30,14,10),e.add(he);let Z=new qt(34,1,.1,6e3),k=new U;return{scene:e,camera:Z,update(T,K,B){let q=T<2?pe(-230,0,vs(se(T,.8,2.05))):gn(T,[[2,0],[2.9,9]])+900*Math.pow(se(T,2.85,4.5),2.5),ee=se(T,3.55,4.5),ge=1.92+150*Math.pow(ee,2.3),j=ye(se(T,3.4,3.75))*.2+ye(se(T,3.75,4.3))*.2;X.position.set(0,ge-Math.sin(j)*1.2*(1-ee),-q),X.rotation.set(-j,Math.PI,0,"YXZ");let F=ye(se(T,2.85,3.1));X.burn(F,K),X.n.Gear.scale.y=1-ye(se(T,3.95,4.25)),X.n.Gear.visible=T<4.25;let ve=F*(1-ee)*.05,Te=ce=>Math.sin(K*ce)*Math.sin(K*ce*1.7+1),_e=gn(T,[[.8,[31,3.2,22]],[2,[17.5,2.7,13.5]],[2.9,[15.5,2.2,17]],[3.35,[13,2,26]],[3.9,[17,3,250]],[4.5,[24,16,520]]]),$=B<1?1.45:1;Z.position.set(_e[0]*$+Te(31)*ve,_e[1]+Te(37)*ve,-_e[2]);let re=B<1?0:1,Ae=gn(T,[[.8,-4],[2,3.2*re],[2.9,3*re],[3.4,0]]),be=gn(T,[[.8,-16],[2,-4.6*re],[2.9,-3.6*re],[3.3,0]]);k.set(Ae*.2,ge-.1+gn(T,[[2,B<1?-1.6:.35],[3.2,.6],[4.2,0]]),-q-be),Z.lookAt(k),Z.fov=(B<1?50:34)+gn(T,[[2.9,0],[3.6,9],[4.5,4]]),ie.position.set(26,38,-q+22),ie.target.position.set(0,0,-q),z.forEach((ce,De)=>{let ke=(Math.round(q/65)+De-1)*65;ce.position.set(-60,21,-ke),ce.target.position.set(-4,0,-ke-4),ce.intensity=3e3*(1-se(Math.abs(ke-q),50,98))*(1-se(q,280,420))})}}}var Ay=i=>{let e=[0,3,-4,2,6,-3,1,5,-5,3,-2,4,0],t=19,n=i/t+6+60,s=Math.floor(n),r=n-s;return pe(e[s%13],e[(s+1)%13],r)+.35*Math.sin(i*1.3)+.16*Math.sin(i*2.9)};function Vd(i){let e=new On;e.background=new Je("#040508"),e.environmentIntensity=.22;let t=Pn(77),n={value:0},s={value:0},r=340,a=bi(Or(1100,3e3,3,-1));e.add(a);let o=[new St,new St];e.add(...o);let l=15,c=un(i?2048:4096,i?2048:4096,(re,Ae)=>{let be=Ae/260;re.scale(be,be),re.translate(130,130),re.fillStyle="#101216",re.fillRect(-130,-130,260,260);for(let ce=0;ce<5e3;ce++)re.fillStyle=`rgba(${t()<.5?"0,0,0":"120,125,135"},.05)`,re.fillRect(t()*260-130,t()*260-130,t()*2,t()*2);re.fillStyle="#191c22";for(let ce of[-1,1])for(let De of[-1,1])re.fillRect(ce>0?l:-130,De>0?l:-130,130-l,130-l);re.strokeStyle="rgba(150,155,165,.5)",re.lineWidth=.25;for(let ce of[-1,1])for(let De of[-1,1])re.strokeRect(ce>0?l:-130,De>0?l:-130,130-l,130-l);re.fillStyle="rgba(190,195,205,.55)";for(let ce=l+7;ce<130;ce+=6)for(let De of[-1,1])for(let ke of[-7,7])re.fillRect(De*ce-1.3,ke-.12,2.6,.24),re.fillRect(ke-.12,De*ce-1.3,.24,2.6);re.fillStyle="rgba(225,175,60,.6)";for(let ce of[-1,1])for(let De of[-.35,.35])re.fillRect(ce>0?l+5:-130,De-.1,125-l,.2),re.fillRect(De-.1,ce>0?l+5:-130,.2,125-l);re.fillStyle="rgba(200,204,212,.62)";for(let ce=-l+1.5;ce<l-1;ce+=2)for(let De of[-1,1])re.fillRect(ce,De*(l+2.5)-1.6,1,3.2),re.fillRect(De*(l+2.5)-1.6,ce,3.2,1)}),h=new Et({side:2,uniforms:{map:{value:c},uVis:n,uHot:{value:0}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform sampler2D map;uniform float uVis,uHot;void main(){vec2 u=w.xz/260.+.5;vec3 c=texture2D(map,vec2(u.x,1.-u.y)).rgb;float lamp=0.;vec2 q=abs(w.xz);vec2 c1=vec2(mod(q.x-18.,32.)-0.,0.);
      float d=min(abs(q.y-17.),abs(q.x-17.));lamp=exp(-d*.10);c*=vec3(.75,.85,1.1)*.8+vec3(1.,.62,.2)*lamp*1.3;float r=length(w.xz);c+=vec3(1.,.32,.06)*uHot*exp(-r*.035)*.7;c=mix(c,vec3(.05,.05,.055),smoothstep(120.,130.,max(q.x,q.y)));gl_FragColor=vec4(c*uVis*exp(-r*.004),1.);}`}),u=un(2048,256,(re,Ae,be)=>{let ce=["#5b5f69","#33363d","#8a6a4c","#c08a58","#7d4a32","#a8643e","#d9a873","#6e3d2a","#93553a","#3b2a26","#241b1c"];ce.forEach((De,ke)=>{re.fillStyle=De,re.beginPath(),re.moveTo(0,be);for(let P=0;P<=Ae;P+=16)re.lineTo(P,ke*be/ce.length+(ke?7*Math.sin(P*.018+ke)+5*Math.sin(P*.05+ke*3):0));re.lineTo(Ae,be),re.fill()});for(let De=0;De<9e3;De++)re.fillStyle=`rgba(${t()<.5?"0,0,0":"255,220,180"},${.05+.12*t()})`,re.fillRect(t()*Ae,t()*be,1+t()*7,1+t()*2);for(let De=0;De<260;De++)re.fillStyle=`rgba(20,14,12,${.2+.4*t()})`,re.beginPath(),re.ellipse(t()*Ae,t()*be,2+t()*6,1+t()*3,t(),0,7),re.fill()},{repeat:!0}),f=new Et({side:2,uniforms:{map:{value:u},uHot:h.uniforms.uHot,uT:s,uG:{value:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform sampler2D map;uniform float uHot,uT,uG;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float d=vU.y;vec3 c=texture2D(map,vec2(vU.x,1.-d)).rgb;c*=mix(1.05,.28,d)*(.55+uHot*1.2);
      float v=abs(n(vU*vec2(150.,7.))-.5)+.35*abs(n(vU*vec2(330.,15.))-.5);float lava=smoothstep(.055,.0,v)*smoothstep(.5,.95,d)+1.6*smoothstep(.95,.98,d);
      c+=vec3(1.,.09,.035)*lava*(1.5+.35*sin(uT*2.+vU.x*70.));c+=vec3(1.,.3,.05)*uHot*smoothstep(.2,1.,d)*.5;gl_FragColor=vec4(c*uG,1.);}`});o.forEach((re,Ae)=>{let be=Ae?1:-1,ce=700,De=[],ke=[],P=[],A=[],ne=[],Me=8;for(let Le=0;Le<=ce;Le++){let Ye=pe(-r,r,Le/ce),Ke=Ay(Ye);if(De.push(Ye,0,Ke,Ye,0,be*r),Le<ce){let Qe=Le*2;ke.push(Qe,Qe+1,Qe+2,Qe+1,Qe+3,Qe+2)}for(let Qe=0;Qe<=Me;Qe++){let Ee=Qe/Me;if(P.push(Ye,-Ee*26,Ke-be*Ee*(2.4+1.3*Math.sin(Ye*.16+Qe*.5)+.22*Math.sin(Ye*1.7+Qe))),A.push(Ye/90,Ee),Le<ce&&Qe<Me){let vt=Le*(Me+1)+Qe,Ge=vt+Me+1;ne.push(vt,Ge,vt+1,vt+1,Ge,Ge+1)}}}let Se=new Nt;Se.setAttribute("position",new ct(De,3)),Se.setIndex(ke),re.add(new Ze(Se,h));let me=new Nt;me.setAttribute("position",new ct(P,3)),me.setAttribute("uv",new ct(A,2)),me.setIndex(ne);let Xe=new Ze(me,f);re.add(Xe),re.wall=Xe});let d=new Et({uniforms:{uVis:n,uHot:h.uniforms.uHot},vertexShader:"attribute float seed;varying vec3 w,n;varying float vS,vH;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;vS=seed;vH=(instanceMatrix*vec4(0.,.5,0.,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:`varying vec3 w,n;varying float vS,vH;uniform float uVis,uHot;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 c=vec3(.012,.014,.02);if(n.y<.5){float u=abs(n.x)>.5?w.z:w.x;vec2 g=vec2(u/1.9,w.y/3.2);vec2 f=fract(g),i=floor(g);float r=h(vec3(i,vS+n.x*3.+n.z*7.));
        float on=step(.30,r)*step(.10,h(vec3(i.y,vS,n.x)));float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.74);
        vec3 wc=mix(vec3(1.,.27,.025),vec3(1.,.46,.09),h(vec3(i.yx,vS)));if(w.y>3.4&&w.y<vH-1.5)c+=wc*m*on*(.35+.75*r);
        if(w.y<3.2){c+=vec3(1.,.80,.5)*step(.5,h(vec3(floor(u/8.),vS,n.x)))*step(.6,w.y)*1.3;}}
        else{c=vec3(.018,.02,.027);}
        float d=length(w.xz);c+=vec3(1.,.3,.06)*uHot*exp(-d*.03)*(n.y<.5?.5:.12);gl_FragColor=vec4(c*uVis,1.);}`}),v=[[],[]],_=(re,Ae,be,ce)=>{let De=2;for(let ke=0;ke<De;ke++)for(let P=0;P<De;P++){if(t()<.12&&ke+P>0)continue;let A=20+t()*5,ne=20+t()*5,Me=(t()<.25?46:16)+t()*38;v[ce>0?1:0].push([be*(re+13+ke*27),ce*(Ae+13+P*27),A,ne,Me])}};for(let re=0;re<4;re++)for(let Ae=0;Ae<3;Ae++)for(let be of[-1,1])for(let ce of[-1,1])_(21+re*84,21+Ae*84,be,ce);let p=new on(1,1,1);p.translate(0,.5,0);let m=new gt;v.forEach((re,Ae)=>{let be=p.clone(),ce=new _i(be,d,re.length);be.setAttribute("seed",new oi(new Float32Array(re.map(()=>t()*50)),1)),re.forEach((De,ke)=>ce.setMatrixAt(ke,m.makeScale(De[2],De[4],De[3]).setPosition(De[0],0,De[1]))),ce.frustumCulled=!1,o[Ae].add(ce)});let b=[[],[]],y=[];for(let re=18;re<230;re+=26)for(let Ae of[-1,1])for(let be of[-1,1])b[be>0?1:0].push({p:[Ae*re,8,be*17.5],s:6.2,c:"#ffc233",i:.95}),re>20&&b[be>0?1:0].push({p:[Ae*17.5,8,be*re],s:6.2,c:"#ffc233",i:.95});let g=b.map((re,Ae)=>{let be=bi(re,{soft:1.5});return o[Ae].add(be),be});for(let re=0;re<36;re++)y.push({v:6+t()*7,o:t()*400,l:t()<.5?1:-1,ax:t()<.6});let R=[0,1].map(re=>{let Ae=bi(Array.from({length:y.length*2},(be,ce)=>({p:[0,-999,0],s:2.2,c:ce%2?"#ff2a18":"#fff1d6",i:1.1})));return o[re].add(Ae),Ae});e.add(new ui("#6d8ac0","#1b1714",.35));let w=new hn("#b8cdf5",3.2);w.position.set(3,9,5),e.add(w);let D=new hn("#e9dcc8",1.5);D.position.set(9,-5,8),e.add(D);let J=620,E=mi({gear:!1,flame:!0});e.add(E);let L=bi([{p:[4.8,0,-2.5],s:.6,c:"#ff2a1a",i:1.6},{p:[-4.8,0,-2.5],s:.6,c:"#22ff66",i:1.6},{p:[0,2.98,-6.2],s:.5,c:"#ffffff",i:1.2}]);E.add(L);let G=E.n.JDAM_L,W=new St,ie=G.clone(!0);ie.position.set(-3.02,.56,2.25),W.add(ie),e.add(W);let z=new fi("#cfe0ff",18,14,2);e.add(z);let X=new Ze(new Zt(1,1),new Et({transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn,uniforms:{uA:{value:0},uT:s},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uA,uT;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.;a*=.5;}return s;}
      void main(){float r=length(v);float q=b(v*2.6+b(v*3.+uA*2.)*1.6-uA);float d=smoothstep(1.,.05,r+q*.75-.15);float heat=d*(1.-uA*.75);vec3 c=mix(vec3(.5,.06,.01),vec3(1.,.45,.06),smoothstep(.15,.5,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.6,1.,heat));gl_FragColor=vec4(c*heat*2.*(1.-smoothstep(.55,1.,uA)),1.);}`}));X.rotation.x=-Math.PI/2,X.position.y=8,X.renderOrder=8,e.add(X);let Q=(re,Ae)=>{let be=new Ze(new Jo(1-Ae,1,128),new Ut({color:re,transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn}));return be.rotation.x=-Math.PI/2,be.position.y=30,be.renderOrder=9,e.add(be),be},fe=Q("#ffa52e",.07),he=Q("#e8dcc2",.13),Z=i?120:260,k=new _i(new on(1,1,1),new ln({color:"#7a5a40",roughness:.9,emissive:"#ff6a1a",emissiveIntensity:.5}),Z),T=Array.from({length:Z},()=>({a:t()*6.28,v:14+t()*60,u:40+t()*105,s:.3+t()*1.3,r:t()*9,k:.4+t()}));k.frustumCulled=!1,e.add(k);let K=un(512,512,(re,Ae)=>{for(let be=0;be<90;be++){let ce=t()*6.28,De=t()*150,ke=Ae/2+Math.cos(ce)*De,P=Ae/2+Math.sin(ce)*De*.7,A=30+t()*80,ne=re.createRadialGradient(ke,P,0,ke,P,A);ne.addColorStop(0,"rgba(150,170,205,.10)"),ne.addColorStop(1,"rgba(150,170,205,0)"),re.fillStyle=ne,re.fillRect(0,0,Ae,Ae)}}),B=Array.from({length:16},(re,Ae)=>{let be=new Fo(new ga({map:K,transparent:!0,depthWrite:!1,opacity:.5,rotation:t()*6}));return be.scale.setScalar(130+t()*130),be.position.set((t()-.5)*240,330+t()*130,(t()-.5)*200),e.add(be),be}),q=new qt(42,1,.1,8e3),ee=new pn,ge=new pn,j=new en,F=new gt,ve=new U(0,1,0),Te=new U,_e=new U,$=new Er;return ge.setFromEuler($.set(-Math.PI/2,0,0)),{scene:e,camera:q,update(re,Ae,be){s.value=Ae;let ce=5.45,De=7.75,ke=pe(-70,46,se(re,4.55,ce))+620*Math.pow(se(re,ce,6.7),1.5);E.position.set(0,J+Math.sin(Ae*.8)*.12+90*Math.pow(se(re,ce,6.7),2),ke),E.rotation.set(-.05-.3*se(re,ce+.1,6.4),0,.1*Math.sin(Ae*.5)+.5*ye(se(re,ce+.1,6.2)),"YXZ"),E.burn(.25+.75*ye(se(re,ce+.05,ce+.4)),Ae),E.show(re<6.8);let P=se(re,ce,De),A=Math.pow(P,1.25);E.n.JDAM_L.visible=re<ce,W.visible=re>=ce&&re<De,z.intensity=W.visible?18:0,_e.set(pe(3.02,0,ye(se(P,0,.3))),pe(J-.56,2,A),pe(43.75,0,ye(se(P,0,.55)))),W.position.copy(_e),W.rotation.set(ye(se(P,0,.33))*Math.PI/2,0,0),W.rotateZ(P*9),W.updateMatrix(),z.position.set(1.5,1.5,-3).applyMatrix4(W.matrix);let ne=be<1?1.7:1,Me=ye(se(re,ce-.05,ce+.55)),Se=pe(13*ne,0,ye(se(re,ce,ce+.75))),me=Math.max(_e.y+pe(-7,13*ne,Me)*1,132*(be<1?1.15:1)),Xe=gn(re,[[4.55,[13,-6,26]],[ce,[12,-3.6,8]]]),Le=re<ce?Te.set(Xe[0]*ne,J+Xe[1]*ne,ke+Xe[2]):Te.set(pe(12*ne,0,ye(se(re,ce,6.1))),pe(J-3.6*ne,me,ye(se(re,ce,6.05))),pe(54,_e.z*.96,ye(se(re,ce,6.1))));q.position.copy(Le),j.position.copy(Le);let Ye=re<ce?E.position:_e;F.lookAt(Le,re<ce?new U(0,J-.4,ke-.5):_e,ve),ee.setFromRotationMatrix(F),q.quaternion.slerpQuaternions(ee,ge,ye(se(re,ce+.12,6.1)));let Ke=se(re,De,De+.95),Qe=vs(se(re,De+.1,De+.9)),Ee=(1-Ke)*(Ke>0?1:0)*1.6;q.position.x+=Math.sin(Ae*71)*Ee,q.position.z+=Math.sin(Ae*83+1)*Ee,q.rotation.z+=.02*Math.sin(Ae*.2);let vt=(be<1?49:i?42:33)*Qe;return o[0].position.z=-vt,o[1].position.z=vt,o.forEach(Ge=>Ge.wall.visible=Qe>0),n.value=ye(se(re,5.95,6.7))*pe(1,.5,Qe),h.uniforms.uHot.value=Ke>0?Math.pow(1-Ke,1.3)*2+.12:0,f.uniforms.uG.value=ye(se(Qe,0,.3)),g.forEach(Ge=>Ge.material.uniforms.uI.value=ye(se(re,6.1,6.9))*pe(1,0,se(Qe,.1,.5))),R.forEach((Ge,we)=>{let $e=Ge.geometry.attributes.position;Ge.material.uniforms.uI.value=n.value*(1-se(Qe,0,.3)),y.forEach((Be,lt)=>{let _t=((Be.o+Ae*Be.v)%400-200)*Be.l,At=Be.l*(Be.ax?3.6:-3.6),at=Math.abs(_t)<200;for(let ze=0;ze<2;ze++){let V=_t+(ze?-2.3:2.3)*Be.l,We=Be.ax?V:At,He=Be.ax?At:V;$e.setXYZ(lt*2+ze,We,at&&He>0==(we==1)?.8:-999,He)}}),$e.needsUpdate=!0}),X.visible=Ke>0&&Ke<1,X.material.uniforms.uA.value=Ke,X.scale.setScalar(30+95*vs(Ke)),[[fe,0,62],[he,.06,104]].forEach(([Ge,we,$e])=>{let Be=se(Ke,we,.75+we);Ge.visible=Be>0&&Be<1,Ge.scale.setScalar(Math.max(.01,$e*vs(Be))),Ge.material.opacity=.75*(1-Be)}),k.visible=Ke>0&&Ke<1,k.visible&&(T.forEach((Ge,we)=>{let $e=Ke*1.5;j.position.set(Math.cos(Ge.a)*Ge.v*$e,Ge.u*$e-38*$e*$e,Math.sin(Ge.a)*Ge.v*$e*.8),j.rotation.set(Ge.r+$e*9*Ge.k,Ge.r*2+$e*7,0),j.scale.set(Ge.s*1.5,Ge.s*.6,Ge.s).multiplyScalar(1-se(Ke,.75,1)),j.updateMatrix(),k.setMatrixAt(we,j.matrix)}),k.instanceMatrix.needsUpdate=!0),B.forEach(Ge=>{Ge.material.opacity=.09*ye(se(re,5.6,6))*It(Math.abs(q.position.y-Ge.position.y)/30)*It(re<7.2?1:0)}),a.material.uniforms.uI.value=1-ye(se(re,6,6.6)),q.fov=be<1?56:42,Ke>0&&Ke<.12?1-Ke/.12:0}}}function Wd(i){let e=new On;e.background=new Je("#1b2029");let t=Pn(9),n=F=>new ln(F),s=new St;e.add(s);let r=(F,ve,Te,_e,$,re,Ae,be=!0,ce=s)=>{let De=new Ze(new on(F,ve,Te),Ae);return De.position.set(_e,$,re),De.castShadow=be,De.receiveShadow=!0,ce.add(De),De},a=(F,ve,Te,_e,$,re,Ae,be=s,ce=20)=>{let De=new Ze(new jt(F,ve,Te,ce),Ae);return De.position.set(_e,$,re),De.castShadow=De.receiveShadow=!0,be.add(De),De},o=n({color:"#e2a90c",roughness:.42,metalness:.2}),l=n({color:"#343c49",roughness:.55,metalness:.55}),c=n({color:"#16181b",roughness:.7}),h=n({color:"#c01f1c",roughness:.35}),u=n({color:"#d9d9d4",roughness:.5}),f=n({color:"#e4561a",roughness:.6}),d=n({color:"#7b828b",roughness:.5,metalness:.4}),v=un(1024,512,(F,ve,Te)=>{for(let _e=0;_e<64;_e++){let $=F.createLinearGradient(_e*16,0,_e*16+16,0);$.addColorStop(0,"#5d6675"),$.addColorStop(.3,"#aab2be"),$.addColorStop(.6,"#98a1ae"),$.addColorStop(1,"#4d5563"),F.fillStyle=$,F.fillRect(_e*16,0,16,Te)}for(let _e=0;_e<500;_e++)F.fillStyle=`rgba(30,30,35,${.02+.05*t()})`,F.fillRect(t()*ve,t()*Te,2+t()*8,30+t()*160);F.fillStyle="rgba(20,24,30,.5)",F.fillRect(0,Te*.5,ve,3)},{repeat:!0});v.repeat.set(7,2);let _=n({map:v,bumpMap:v,bumpScale:4,roughness:.5,metalness:.35});r(110,20,.4,0,10,-17,_,!1),r(.4,20,60,40,10,10,_,!1);for(let F=-44;F<=40;F+=8.2)r(.5,20,.7,F,10,-16.4,l),r(.9,.5,1,F,.25,-16.3,o,!1);for(let F of[5.2,13.6])r(110,.28,.3,0,F,-16.5,F<6?o:l,!1);r(110,.16,.2,0,5.7,-16.5,o,!1);for(let F=-40;F<=40;F+=8.2)r(.3,.4,60,F,18.5,8,l,!1);for(let F=-14;F<30;F+=6)r(110,.25,.25,0,17.8,F,l,!1);let p=new St;p.name="crane",s.add(p),r(60,1,.6,8,11.6,-8,o,!0,p),r(60,1,.6,8,11.6,-5.4,o,!0,p),r(3,1.1,3.4,15,12.3,-6.7,c,!0,p),r(.7,.9,30,28,12.5,2,o,!0,p),a(.04,.04,3.4,15,9.9,-6.7,c,p,6),a(.22,.14,.6,15,8,-6.7,o,p);for(let F=-24;F<30;F+=9)r(5.4,.12,.5,F,16.6,-3,new Ut({color:"#fff3d8"}),!1);let m=un(2048,512,(F,ve)=>{F.textBaseline="middle",F.fillStyle="rgba(226,230,236,.80)",F.font="700 170px Arial,sans-serif",F.fillText("5. ANA JET \xDCSS\xDC \xB7 MERZ\u0130FON",20,170,ve-40),F.fillStyle="rgba(226,169,12,.85)",F.font="700 92px Arial,sans-serif",F.fillText("BAKIM HANGARI 04  \xB7  G\u0130R\u0130\u015E \u0130ZNE TAB\u0130D\u0130R",24,350,ve-60)}),b=new Ze(new Zt(30,7.5),n({map:m,transparent:!0,roughness:.7}));b.position.set(-9,9.6,-15.98),s.add(b);let y=un(2048,2048,(F,ve,Te)=>{F.fillStyle="#8d8a82",F.fillRect(0,0,ve,Te);for(let _e=0;_e<9e3;_e++){let $=t()<.5?0:255;F.fillStyle=`rgba(${$},${$},${$},.03)`,F.fillRect(t()*ve,t()*Te,2+t()*12,2+t()*12)}F.strokeStyle="rgba(40,38,35,.6)",F.lineWidth=2;for(let _e=0;_e<=8;_e++)F.beginPath(),F.moveTo(_e*ve/8,0),F.lineTo(_e*ve/8,Te),F.moveTo(0,_e*Te/8),F.lineTo(ve,_e*Te/8),F.stroke();for(let _e=0;_e<40;_e++){F.strokeStyle=`rgba(20,18,16,${.05+.1*t()})`,F.lineWidth=5+t()*8,F.beginPath();let $=t()*6;F.arc(t()*ve,t()*Te,60+t()*260,$,$+1),F.stroke()}}),g=new Ze(new Zt(90,60),n({map:y,roughness:.3,metalness:.08,transparent:!0,opacity:.8}));g.rotation.x=-Math.PI/2,g.position.set(0,0,12),g.receiveShadow=!0,g.renderOrder=-1,e.add(g);let R=(F,ve,Te,_e,$)=>{let re=new Ze(new Zt(F,ve),$);re.rotation.x=-Math.PI/2,re.position.set(Te,.012,_e),re.receiveShadow=!0,e.add(re)},w=n({color:"#d9a310",roughness:.45});R(60,.14,4,-8.5,w),R(60,.14,4,9.5,w),R(40,.12,4,0,w),R(1.6,1.1,-7.4,4.6,n({color:"#8d1f1d",roughness:.6}));let D=new St;e.add(D);let J=(...F)=>r(...F,!0,D),E=(F,ve,Te,_e)=>{for(let $ of ve)for(let re of Te)a(_e,_e,.22,$,_e,re,c,F).rotation.x=Math.PI/2},L=new St;L.position.set(11.8,0,6),L.rotation.y=2.5,D.add(L),r(2.5,1,1.4,0,.95,0,o,!0,L),r(1.1,.35,1.2,-.5,1.6,0,o,!0,L),r(.8,.5,.02,.5,1.05,.71,c,!0,L);for(let F=0;F<4;F++)r(.06,.35,.02,-.9+F*.16,1,.71,c,!0,L);E(L,[-.85,.85],[-.62,.62],.28),a(.04,.04,1.6,1.9,.55,0,c,L,8).rotation.z=1.2;let G=(F,ve,Te)=>{J(1.5,1.05,.7,F,.68,ve,Te);for(let _e=0;_e<4;_e++)J(1.4,.02,.02,F,.35+_e*.22,ve+.36,c);J(1.6,.06,.8,F,1.23,ve,d)};G(-2.5,-13.6,h),G(-.6,-13.6,h),G(8.4,-14,o);let W=new St;W.position.set(2.6,0,-11.8),D.add(W),r(3.4,.7,1.7,0,.75,0,u,!0,W),r(1.3,.7,1.5,-.5,1.4,0,u,!0,W),r(1.32,.45,1.35,-.5,1.45,0,c,!0,W),E(W,[-1.1,1.1],[-.8,.8],.36);for(let F of[13.5,-6,20])a(.2,.2,.9,F,.6,-15.4,h,D),a(.06,.06,.3,F,1.2,-15.4,c,D,8);for(let[F,ve]of[[-9.2,8.2],[-6.4,-5.5],[10.2,9.2],[-10.6,-2.5]])a(.03,.2,.62,F,.35,ve,f,D),a(.115,.15,.13,F,.38,ve,u,D),J(.5,.05,.5,F,.025,ve,f);let ie=new St;ie.position.set(17.2,0,-6.5),D.add(ie);for(let F of[-.8,.8])for(let ve of[-.7,.7])a(.05,.05,3.2,F,1.6,ve,o,ie,8);r(1.8,.1,1.6,0,2.3,0,d,!0,ie);for(let F of[2.8,3.2])for(let ve of[-.7,.7])a(.04,.04,1.6,0,F,ve,o,ie,8).rotation.z=Math.PI/2;for(let F=0;F<7;F++)r(.5,.06,1.2,-1-F*.2,2.1-F*.32,0,o,!0,ie);let z=new Ns([[10.8,.9,5.6],[9.6,.1,5.2],[7.6,.05,4.6],[5.6,.05,3],[3.4,.06,1.8],[2.6,.7,.7]].map(F=>new U(...F))),X=new Ze(new Lr(z,60,.045,8),c);X.castShadow=!0,D.add(X);let Q=mi();Q.position.set(1.8,1.92,0),Q.rotation.y=Math.PI/2,e.add(Q);for(let F of[.62,-.12])for(let ve of[-1.18,1.18])J(.16,.14,.35,F,.07,ve,o);let fe=F=>(F.traverse(ve=>{ve.isMesh&&(ve.castShadow=ve.receiveShadow=!1)}),F),he=new St;he.scale.y=-1,he.add(fe(Q.clone(!0))),i||he.add(fe(s.clone(!0)),fe(D.clone(!0))),e.add(he);let Z=he.getObjectByName("crane");e.add(new ui("#a9bedd","#4b4236",.55));let k=new hn("#ffdfa6",4.6);k.position.set(17,21,17),k.target.position.set(1,0,-1),k.castShadow=!0;let T=i?1024:2048;k.shadow.mapSize.set(T,T),Object.assign(k.shadow.camera,{left:-30,right:30,top:22,bottom:-22,near:1,far:75}),k.shadow.bias=-4e-4,k.shadow.normalBias=.03,e.add(k,k.target);let K=(F,ve,Te)=>{let _e=new Ze(new Zt(F,ve),new Ut({side:2,colorWrite:!1,depthWrite:!1}));_e.castShadow=!0,_e.position.copy(k.position).lerp(k.target.position,.22),_e.lookAt(k.position),_e.translateX(Te),e.add(_e)};K(30,60,-23.5),K(1.1,60,2.2),K(1.1,60,13);let B=new fi("#9fc0ff",60,50,1.5);B.position.set(-10,7,10),e.add(B);let q=!1,ee=new qt(36,1,.1,200),ge=new U,j={};return he.children[0].traverse(F=>{F.name&&(j[F.name]??=F)}),{scene:e,camera:ee,setLoad(F,ve){Q.n[F].visible=j[F].visible=ve,k.shadow.needsUpdate=!0},update(F,ve,Te){let _e=Te<1,$=gn(F,_e?[[9.8,[17,5,27.5]],[12.1,[12.4,3.7,25]]]:[[9.8,[4.2,3,17.5]],[12.1,[.6,2.3,14.5]]]);ee.position.set($[0]+Math.sin(ve*.3)*.08,$[1]+Math.sin(ve*.23)*.05,$[2]);let re=gn(F,_e?[[9.8,[2,-1.5,0]],[12.1,[1.6,-1.2,0]]]:[[9.8,[-2.2,2.4,-2]],[12.1,[-2,2.2,-2]]]);ee.lookAt(ge.set(...re)),ee.fov=_e?50:40,q||(q=!0,k.shadow.autoUpdate=!1,k.shadow.needsUpdate=!0),p.position.x=pe(3,-3,(F-9.8)/2.2),Z&&(Z.position.x=p.position.x)}}}var wy=[[2.6,.1,-1.2],[0,1.15,3.1],[0,-.95,2.9],[0,.3,-6.4]];function Xd(){let i=new On;i.background=new Je("#0b0b0d");let e=mi({gear:!1,flame:!0}),t=new St;t.add(e),i.add(t);let n=new hn("#fff0d8",2.1),s=new hn("#ffc88c",1.5),r=new hn("#86a5d8",.9);i.add(n,s,r),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:70}),n.shadow.normalBias=.03,n.shadow.bias=-4e-4;let a=new qt(30,1,.1,600),o=new U,l=c=>{e.n.Tanks.visible=e.n.Bombs.visible=c};return{scene:i,camera:a,jet:e,intro(c,h){n.position.set(8,14,18),s.position.set(-14,3,-8),r.position.set(-8,-6,10),l(!0),t.position.set(pe(-5,1.6,ye(c)),pe(4,1.9,c)+Math.sin(c*5)*.6,pe(-210,36,Math.pow(c,.82)*.55+Math.pow(c,4)*.45)),t.rotation.set(.03,0,pe(-.34,.16,ye(c))),e.rotation.set(0,0,0),e.burn(.5,c*3),a.position.set(0,0,30),a.lookAt(0,.8,0),a.fov=h<1?44:30},update(c,h,u){let f=u<1;if(l(!1),c<15){n.position.set(6,20,-9),s.position.set(-16,7,7),r.position.set(4,-10,9);let d=gn(c-12,[[.55,0],[.9,1],[1.3,1],[1.65,2],[2.05,2],[2.4,3]]),v=gn(d,[[0,0],[1,-.5],[2,-2.35],[3,-.35]]),_=gn(d,[[0,0],[1,.12],[2,.18],[3,-.5]]);t.rotation.set(0,Math.PI/2+_,0),t.position.set(0,0,0),e.rotation.set(0,0,v+.02*Math.sin(h*.6)),e.burn(ye(se(d,2.4,3))*.9,h);let p=gn(d,[[0,34],[1,29],[2,29],[3,31]])*(f?1.75:1),m=1-vs(se(c,11.9,12.45)),b=f?0:-4.6,y=f?5.4:0;a.up.set(0,0,-1),a.position.set(b,p+m*26,y),a.lookAt(b,0,y),a.up.set(0,1,0),a.fov=f?38:30}else{n.position.set(5,16,12),s.position.set(-12,5,-10),r.position.set(0,-8,8);let d=ye(se(c,15,16.1));t.rotation.set(0,Math.PI/2,0),e.rotation.set(0,0,-.06+.04*Math.sin(h*.5)),e.burn(.55,h),t.position.set(pe(-24,f?2:9.2,d)+Math.sin(h*.4)*.12,(f?6.6:5.4)+Math.sin(h*.7)*.08,0);let v=se(c,16.9,17.9);e.burn(.55+.45*ye(se(v,0,.4)),h),t.position.x+=70*v*v*v,t.position.y+=5*v*v,e.rotation.x=-.25*ye(v),a.position.set(0,.4,f?52:32),a.lookAt(0,f?0:.2,0),a.fov=30}},facing(c){return c===3?!0:(o.set(0,c===2?-1:1,0).transformDirection(e.matrixWorld),o.y>.25)},project(c,h,u){return o.set(...wy[c]),e.localToWorld(o),o.project(a),[(o.x*.5+.5)*h,(-o.y*.5+.5)*u]}}}var qd=-28*Math.PI/180,Zh=.145,$h=.15,Jh=[];for(let i=0;i<8;i++){let e=Math.PI/2*i/7;Jh.push([Zh-.045+.045*Math.cos(e),$h-.045+.045*Math.sin(e)])}var Ry=[...Jh,...Jh.slice().reverse().map(([i,e])=>[-i,e]),[-Zh+.02,-$h],[Zh-.02,-$h]].map(([i,e])=>new U(i,-.012+e*Math.cos(qd),.6+e*Math.sin(qd)));function Yd(i,e,t,n){let s=new St;s.visible=!1,i.add(s);let r=new U,a=n?.625:1,o=(Z,k)=>{let T=un(Z*a|0,k*a|0,()=>{});return T.image.getContext("2d").scale(a,a),T.flipY=!1,T.colorSpace=Wn,T.generateMipmaps=!1,T.minFilter=Ln,{t:T,g:T.image.getContext("2d"),w:Z,h:k}},l=o(512,512),c=o(512,512),h=o(512,108),u={},f=1,d=-1,v=!1,_=new _s().loadAsync("assets/cockpit.glb").then(Z=>{Fr(Z.scene),Z.scene.traverse(k=>{if(k.name&&(u[k.name]??=k),!k.isMesh)return;let T=k.material,K=T.name;T.envMap=e,T.envMapIntensity=.35,k.frustumCulled=!1;let B={C_MfdL:l,C_MfdR:c,C_Ded:h}[K];B&&(k.material=new Ut({map:B.t,side:2}),k.material.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));`)}),(K==="C_Glass"||K==="C_GlassEdge")&&(T.depthWrite=!1,T.side=2,k.renderOrder=6,T.envMapIntensity=.5,T.roughness=K==="C_Glass"?.12:.55)}),s.add(Z.scene),v=!0}).catch(Z=>console.error("Kokpit y\xFCklenemedi",Z)),p=[[-.4,.46,-.17,.4],[0,.47,-.17,.4],[.35,.455,-.185,.36],[.65,.42,-.205,.265],[.95,.345,-.235,.12],[1.25,.235,-.28,-.08],[1.5,.1,-.33,-.3]],m=Z=>{let k=0;for(;k<5&&p[k+1][0]<Z;)k++;let T=(Z-p[k][0])/(p[k+1][0]-p[k][0]);return[1,2,3].map(K=>{let B=p[Math.max(0,k-1)][K],q=p[k][K],ee=p[k+1][K],ge=p[Math.min(6,k+2)][K];return K<3?q+(ee-q)*T:.5*(2*q+(ee-B)*T+(2*B-5*q+4*ee-ge)*T*T+(3*q-B-3*ee+ge)*T*T*T)})},b=[],y=[],g=56,R=56;for(let Z=0;Z<=g;Z++){let k=-.4+1.9*Z/g,[T,K,B]=m(k),q=K+.036;for(let ee=0;ee<=R;ee++){let ge=(ee/R-.5)*Math.PI;if(b.push((T+.006)*Math.sin(ge)*(1+.05*Math.cos(ge)),q+(B-q)*Math.cos(ge),k),Z<g&&ee<R){let j=Z*(R+1)+ee;y.push(j,j+1,j+R+1,j+1,j+R+2,j+R+1)}}}let w=new Nt;w.setAttribute("position",new ct(b,3)),w.setIndex(y),w.computeVertexNormals();let D=new U(-.42,.2,.88).normalize(),J=new pn,E={sun:{value:new U},up:{value:new U}},L=new Ze(w,new Et({side:rn,transparent:!0,depthWrite:!1,blending:ah,blendSrc:oh,blendDst:ua,uniforms:E,vertexShader:"varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p,n;uniform vec3 sun,up;float h(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){vec3 V=normalize(p),N=normalize(n);if(dot(N,V)>0.)N=-N;float c=max(dot(-V,N),0.),F=.035+.965*pow(1.-c,5.);vec3 R=reflect(V,N);
      float a=atan(p.x,p.y+.2),z=p.z; // a: cam\u0131n \xE7evresindeki a\xE7\u0131
      vec3 sk=mix(vec3(.85,.52,.30),vec3(.20,.19,.34),smoothstep(-.1,.7,dot(R,up)));sk+=vec3(2.4,1.5,.8)*pow(max(dot(R,sun),0.),40.);
      vec3 r=sk*F*.85;
      // kokpit i\xE7inin camdaki yans\u0131mas\u0131: ayd\u0131nl\u0131k konsol bantlar\u0131 ve ekranlar\u0131n \u0131\u015F\u0131\u011F\u0131
      float b1=exp(-pow((abs(a)-1.02+z*.20)*7.,2.)),b2=exp(-pow((abs(a)-1.22+z*.16)*24.,2.)),b3=exp(-pow((abs(a)-.70+z*.22)*18.,2.));float ed=smoothstep(-.35,.1,z)*smoothstep(1.45,.7,z);
      r+=vec3(.95,.70,.50)*(b1*.050+b2*.075+b3*.030)*ed*(.75+.5*ns(vec2(z*3.,a*2.)));
      r+=vec3(.25,1.,.5)*.05*exp(-pow((a-.86)*9.,2.)-pow((z-.62)*7.,2.))+vec3(.3,.8,1.)*.05*exp(-pow((a+.86)*9.,2.)-pow((z-.62)*7.,2.));
      // g\xFCne\u015Fe bak\u0131nca parlayan ince \xE7izikler ve toz
      float s=max(dot(V,sun),0.),g=pow(s,14.);vec3 sx=normalize(cross(sun,vec3(0.,1.,0.)+.001)),sy=cross(sx,sun);vec2 q=vec2(dot(V,sx),dot(V,sy));float an=atan(q.y,q.x),rr=length(q);
      float sc=smoothstep(.80,1.,ns(vec2(an*26.+ns(q*9.)*5.,rr*210.)))*ns(q*14.);r+=vec3(1.,.74,.46)*(sc*.24*g+pow(s,60.)*.10+g*.035);
      vec2 d=vec2(a*190.,z*260.);float du=step(.994,h(floor(d)))*smoothstep(.38,.10,length(fract(d)-.5));r+=vec3(1.,.82,.6)*du*(.012+.16*g);
      // cam\u0131n taban\u0131nda kal\u0131nl\u0131k ve conta g\xF6lgesi
      float y0=smoothstep(1.42,1.54,abs(a));r+=vec3(.5,.42,.30)*y0*.05;
      float al=clamp(.07+.30*F+.10*smoothstep(.9,.2,abs(a))+y0*.12,0.,.6); // alt\u0131n film: \xFCstte biraz daha koyu
      gl_FragColor=vec4(r+vec3(.055,.038,.016)*al,al);}`}));L.frustumCulled=!1,L.renderOrder=5,s.add(L);let G=(Z,k)=>{let T=Z.g;return T.globalAlpha=1,T.fillStyle="#020504",T.fillRect(0,0,Z.w,Z.h),T.strokeStyle=T.fillStyle=k,T.lineWidth=3,T.font='700 25px "JetBrains Mono",monospace',T.textBaseline="middle",T.textAlign="center",T},W=(Z,...k)=>{Z.beginPath();for(let T=0;T<k.length;T+=2)Z[T?"lineTo":"moveTo"](k[T],k[T+1]);Z.stroke()},ie="#5dff8c",z="#62e6ff",X="#ffb53d";function Q(Z,k){let T=G(l,ie),K=Z.st;T.fillText("CRM",92,26),T.fillText("RWS",175,26),T.fillText("NORM",265,26),T.fillText("OVRD",355,26),T.fillText("CNTL",440,26),T.fillText("SWAP",75,488),T.fillText("FCR",170,488),T.fillText("HSD",345,488),T.fillText("DCLT",440,488),T.textAlign="left",T.fillText("2,5",16,110),T.fillText("KM",16,138),T.fillText("A",16,230),T.fillText("4B",16,290);let B=70,q=62,ee=384,ge=384;T.globalAlpha=.4,T.strokeRect(B,q,ee,ge);for(let F=1;F<4;F++)W(T,B+ee*F/4,q+ge-14,B+ee*F/4,q+ge),W(T,B,q+ge*F/4,B+14,q+ge*F/4);T.globalAlpha=1;let j=B+ee/2+ee/2*Math.sin(k*1.9);T.globalAlpha=.75,W(T,j,q,j,q+ge),T.globalAlpha=1,T.save(),T.translate(B+ee/2,q+ge/2),T.rotate(-K.roll),T.translate(0,It(K.pitch*57.3*4,-120,120)),W(T,-105,14,-105,0,-32,0),W(T,32,0,105,0,105,14),T.restore(),Z.gates.forEach((F,ve)=>{if(ve<K.next)return;let Te=F.x-Z.pos.x,_e=F.z-Z.pos.z,$=Math.hypot(Te,_e),re=Math.atan2(Te,_e)-K.yaw;if(re=Math.atan2(Math.sin(re),Math.cos(re)),$>2500||Math.abs(re)>1.05)return;let Ae=B+ee/2-re/1.05*ee/2,be=q+ge-$/2500*ge;ve===K.next&&(T.strokeStyle=T.fillStyle=X,T.beginPath(),T.arc(Ae,be,15,0,7),T.stroke(),W(T,Ae,be-15,Ae,be-34),T.textAlign="center",T.fillText(Math.round(F.y/10),Ae,be+32),T.strokeStyle=T.fillStyle=ie),T.fillRect(Ae-7,be-7,14,14)}),l.t.needsUpdate=!0}function fe(Z){let k=G(c,z),T=Z.st,K=.155,B=256,q=330;k.fillText("DEP",92,26),k.fillText("DCPL",180,26),k.fillText("NORM",285,26),k.fillText("CNTL",430,26),k.fillText("SWAP",75,488),k.fillText("FCR",170,488),k.fillText("HSD",345,488),k.fillText("DCLT",440,488),k.save(),k.beginPath(),k.rect(0,46,512,420),k.clip(),k.globalAlpha=.35;for(let ve of[95,190,285])k.beginPath(),k.arc(B,q,ve,0,7),k.stroke();k.globalAlpha=1;let ee=Math.cos(T.yaw),ge=Math.sin(T.yaw),j=(ve,Te)=>{let _e=ve-Z.pos.x,$=Te-Z.pos.z;return[B-(_e*ee-$*ge)*K,q-(_e*ge+$*ee)*K]},F=Math.floor((Z.pos.z-900)/60)*60;for(let[ve,Te,_e]of[[0,"#1d4f86",20],[95,"#2f7d52",3],[-95,"#2f7d52",3]]){k.strokeStyle=Te,k.lineWidth=_e,k.beginPath();for(let $=0;$<52;$++){let re=F+$*60;k[$?"lineTo":"moveTo"](...j(t(re)+ve,re))}k.stroke()}k.lineWidth=3,Z.gates.forEach((ve,Te)=>{let[_e,$]=j(ve.x,ve.z);k.strokeStyle=k.fillStyle=Te===T.next?X:ve.st>0?ie:ve.st<0?"#ff4a33":"#dfe8ea",Te===T.next&&(k.setLineDash([9,8]),W(k,B,q,_e,$),k.setLineDash([])),k.beginPath(),k.arc(_e,$,9,0,7),Te<T.next?k.fill():k.stroke(),k.fillText(Te+1,_e+24,$)}),k.restore(),k.strokeStyle=z,k.lineWidth=4,W(k,B,q-22,B,q+20),W(k,B-18,q,B+18,q),W(k,B-9,q+17,B+9,q+17),c.t.needsUpdate=!0}function he(Z){let k=G(h,ie),T=Z.st;k.font='700 36px "JetBrains Mono",monospace',k.textAlign="left",k.fillText(`KAPI ${String(Math.min(T.next+1,Z.n)).padStart(2,"0")}/${Z.n}`,18,32),k.fillText("S\xDCRE "+T.time.toFixed(1).replace(".",","),18,78),k.textAlign="right",k.fillText((T.spd/340).toFixed(2).replace(".",",")+" M",494,32),k.fillText(T.hit+" TAMAM",494,78),h.t.needsUpdate=!0}return{G:s,load:_,get ready(){return v},update(Z,k,T){let K=Z.st;J.copy(s.quaternion).invert(),E.sun.value.copy(D).applyQuaternion(J),E.up.value.set(0,1,0).applyQuaternion(J),d<0?(Q(Z,k),fe(Z),he(Z),d=0):(f+=T)>(n?.07:.035)&&(f=0,[()=>Q(Z,k),()=>fe(Z),()=>he(Z)][d=(d+1)%3]()),u.Stick&&u.Stick.rotation.set(-K.sy*.13,0,K.sx*.13),u.Throttle&&(u.Throttle.position.z=(u.Throttle.userData.z??=u.Throttle.position.z)-.02+K.thr*.04+(K.ab?.02:0))},glass(Z,k,T){return Ry.map(K=>(r.copy(K).applyMatrix4(s.matrixWorld).project(Z),[(r.x+1)*k/2,(1-r.y)*T/2]))}}}var xl=14,jd=520,vl=-500,G_=xl*jd+500,Kd=36,Ei=i=>230*Math.sin(i*.0011)+120*Math.sin(i*.0026+1),Cy=(i,e,t)=>{let n=It((t-i)/(e-i));return n*n*(3-2*n)};function Zd(i,e){let t=Math.abs(i-Ei(e)),n=Cy(60,430,t),s=1-Math.abs(Math.sin(i*.0061+1.3*Math.sin(e*.0037))),r=1-Math.abs(Math.sin(e*.0083+1.1*Math.sin(i*.0049)+2));return n*(95+190*s*r+120*s+26*Math.sin(i*.021+e*.013)+11*Math.sin(i*.047-e*.039))+1.6*Math.sin(i*.05)*Math.sin(e*.043)-2}var $d=`float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y;float c=230.*sin(z*.0011)+120.*sin(z*.0026+1.);float w=ss(60.,430.,abs(x-c));
 float r=1.-abs(sin(x*.0061+1.3*sin(z*.0037))),q=1.-abs(sin(z*.0083+1.1*sin(x*.0049)+2.));
 return w*(95.+190.*r*q+120.*r+26.*sin(x*.021+z*.013)+11.*sin(x*.047-z*.039))+1.6*sin(x*.05)*sin(z*.043)-2.;}`,jh=new U(-.42,.2,.88).normalize(),Jd="vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.40,.17),vec3(.30,.22,.34),smoothstep(0.,.22,h));c=mix(c,vec3(.035,.06,.15),smoothstep(.12,.75,h));float m=max(dot(d,s),0.);return c+vec3(1.,.5,.18)*pow(m,9.)*.55+vec3(1.,.75,.4)*pow(m,90.)*.8;}";function Qd(i,e){let t=new On,n=new qt(58,1,.06,9e3),s=new Ze(new Ii(7e3,32,20),new Et({side:wn,depthWrite:!1,uniforms:{s:{value:jh}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 s;${Jd}void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c+=vec3(8.,5.5,3.)*smoothstep(.9993,.9997,dot(n,s));gl_FragColor=vec4(c,1.);}`}));t.add(s);let r=i?30:22,a=i?110:170,o=i?140:230,l=new Zt(a*r,o*r,a,o);l.rotateX(-Math.PI/2);let c=new Et({uniforms:{off:{value:new Ce},s:{value:jh},eye:{value:new U},t:{value:0}},vertexShader:`uniform vec2 off;varying vec3 w;${$d}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 s,eye;uniform float t;${$d}${Jd}
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      void main(){vec2 p=w.xz;float e=5.,h=H(p);vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float dist=length(eye-w),nr=exp(-dist*.0045),nm=exp(-dist*.0014);vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr);g=clamp((g-.5)*1.7+.5,0.,1.);n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.5*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.75*nr+vec3(n2(q*4.+3.)-.5,0.,n2(q*4.+7.)-.5)*.5*nr);vec3 v=normalize(eye-w);vec3 c;
      if(h<.0){vec3 wn=normalize(vec3((n2(p*.07+t*.5)-.5)*.04+(n2(p*vec2(.5,1.1)+t*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-t*2.)-.5)*.12*nr,1.,(n2(p*.07-t*.4+4.)-.5)*.04+(n2(p*vec2(.9,.6)-t*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.01,.02,.03),sky(r,s),f);c+=vec3(3.,1.6,.7)*pow(max(dot(r,s),0.),260.);}
      else{vec3 rock=mix(vec3(.20,.13,.10),vec3(.34,.24,.18),g),grass=mix(vec3(.065,.075,.035),vec3(.12,.11,.05),g),snow=vec3(.75,.78,.85);
      c=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(150.,240.,h+g*50.)));c*=.82+.18*smoothstep(.3,.6,fract(h*.045+g*.35));c=mix(c,snow,smoothstep(255.,330.,h+g*55.)*smoothstep(.45,.75,n.y));
      float l=max(dot(n,s),0.);c=c*(vec3(2.5,1.35,.72)*l+vec3(.20,.24,.40)*(.55+.45*n.y)+vec3(.26,.13,.07)*max(-n.z,0.)*.5);}
      vec3 hz=sky(normalize(vec3(-v.x,.03,-v.z)),s);c=mix(c,hz*.92,1.-exp(-pow(dist*.00036,1.5)));gl_FragColor=vec4(c,1.);}`}),h=new Ze(l,c);h.frustumCulled=!1,t.add(h),t.add(new ui("#7f8fc0","#5a3a26",.9));let u=new hn("#ffb070",3.4);u.position.copy(jh),t.add(u);let f=new hn("#8fa6dd",.9);f.position.set(.4,.6,-1),t.add(f);let d=mi({gear:!1,tanks:!1,bombs:!1,flame:!0}),v=d;v.rotation.order="YXZ",t.add(v);let _={F16:{v0:190,mn:130,mx:255,ab:85,d:21},KAAN:{v0:200,mn:140,mx:270,ab:95,d:25,goz:[0,1.62,5.4]},HURJET:{v0:175,mn:120,mx:230,ab:70,d:18,goz:[0,1.32,2.8]},HURKUS:{v0:110,mn:75,mx:150,ab:0,d:16,goz:[0,1.48,.6]},KIZILELMA:{v0:170,mn:120,mx:230,ab:0,d:20,goz:[0,-.8,5.5],iha:1},AKINCI:{v0:95,mn:65,mx:125,ab:0,d:28,goz:[0,-1.35,2.9],iha:1},TB2:{v0:72,mn:50,mx:95,ab:0,d:17,goz:[0,-.7,1.95],iha:1},ANKA3:{v0:150,mn:110,mx:200,ab:0,d:17,goz:[0,-.55,2.75],iha:1},AKSUNGUR:{v0:85,mn:60,mx:110,ab:0,d:32,goz:[0,-1.1,4.15],iha:1}},p=_.F16,m=new zs(Kd,1.1,8,56),b=[];for(let j=0;j<xl;j++){let F=(j+1)*jd,ve=62+34*Math.sin(j*1.9)+(j%4===3?45:0),Te=Ei(F)+28*Math.sin(j*2.6),_e=new Ze(m,new Ut({color:"#ff9d2e",transparent:!0}));_e.position.set(Te,ve,F),_e.rotation.y=Math.atan2(Ei(F+20)-Ei(F-20),40),t.add(_e),b.push({m:_e,x:Te,y:ve,z:F,st:0})}let y={F16:[4.3,1.05],KAAN:[4,1.05],HURJET:[3.7,1],HURKUS:[2.8,.85],KIZILELMA:[3.2,.9],AKINCI:[1.1,.42],TB2:[1.4,.55],ANKA3:[2.4,.7],AKSUNGUR:[1,.4]};for(let j in _)[_[j].rr,_[j].pr]=y[j];let g={on:!1,mode:"hazir",view:0,ix:0,iy:0,iz:0,sx:0,sy:0,sz:0,spd:190,thr:.45,ab:!1,time:0,hit:0,next:0,yaw:0,pitch:0,roll:0,g:1,gk:0,count:0,shake:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""},R=new U,w=new U,D=new U,J=new U,E=new U,L=new pn,G=new pn,W=new U,ie=new U,z=new U(0,1,0),X=new U(1,0,0),Q=new U(0,1,0),fe=new U(0,0,1),he=(j,F)=>L.multiply(G.setFromAxisAngle(j,F)),Z=(j,F)=>L.premultiply(G.setFromAxisAngle(j,F)),k=()=>{w.copy(fe).applyQuaternion(L),W.copy(Q).applyQuaternion(L),ie.set(-1,0,0).applyQuaternion(L),g.pitch=Math.asin(It(w.y,-1,1)),g.yaw=Math.atan2(w.x,w.z),g.roll=Math.atan2(-ie.y,W.y)},T=j=>{L.setFromAxisAngle(Q,j),k()},K=()=>It((p.v0-p.mn*.55)/(p.mx-p.mn*.55)),B=()=>{Object.assign(g,{mode:"sayim",count:3,spd:p.v0,thr:K(),ab:!1,time:0,hit:0,next:0,g:1,gk:0,sx:0,sy:0,sz:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""}),R.set(Ei(vl),80,vl),T(Math.atan2(Ei(vl+50)-Ei(vl),50)),b.forEach(j=>{j.st=0,j.m.material.color.set("#ff9d2e"),j.m.material.opacity=1}),D.set(R.x,R.y+6,R.z-30),z.set(0,1,0)},q=Yd(t,e,Ei,i),ee={scene:t,camera:n,st:g,pos:R,gates:b,reset:B,n:xl,cockpit:q,toggleView(){g.view^=1},tip:()=>p,ucak(j,F){t.remove(v),v=F||d,p=_[j],v.rotation.order="YXZ",t.add(v)},figur(j){g.mode!=="ucus"||g.fig||g.vrille||(g.fig={k:j,a:0,y:Math.sign(g.sx)||1})},update(j,F,ve){c.uniforms.t.value=F,g.ab=g.ab&&p.ab>0,g.mode==="sayim"&&(g.count-=j,g.count<=0&&(g.mode="ucus"));let Te=g.mode==="ucus",_e=Te||g.mode==="sayim",$=De=>1-Math.exp(-j*De);g.sx+=((Te?g.ix:0)-g.sx)*$(8),g.sy+=((Te?g.iy:0)-g.sy)*$(7),g.sz+=((Te?g.iz:0)-g.sz)*$(5);let re=pe(p.mn*.55,p.mx,g.thr)+(g.ab?p.ab:0);if(_e){k();let De=p.mn*.7,ke=It((g.spd-De*.8)/(p.v0-De*.8),.12,1.25);g.stall+=((g.spd<De?1:0)-g.stall)*$(3);let P=g.sx*p.rr*ke,A=g.sy*p.pr*ke,ne=g.sz*.45*ke;if(g.fig){let me=g.fig;if(me.k==="tonoz"){let Xe=Math.PI*2/1.15;P=me.y*Xe,A=.08,me.a+=Xe*j}else{let Xe=p.pr*Math.max(ke,.75)*1.05;A=Xe,P*=.2,me.a+=Xe*j}me.a>=Math.PI*2&&(g.fig=null,g.figur++)}else Math.abs(g.sx)<.06&&Math.abs(g.roll)<1.4&&!g.vrille&&(P-=g.roll*1.1*ke);if(g.vrille){g.vt+=j;let me=Math.abs(g.sx)<.25&&Math.abs(g.sy)<.35&&Math.abs(g.sz)<.3&&(g.thr>.6||g.ab);g.vrille=me?Math.max(0,g.vrille-j*.55):Math.min(1,g.vrille+j*.3),Z(Q,g.vd*2.6*(.4+.6*g.vrille)*j);let Xe=-1.05,Le=E.crossVectors(w,Q);Le.lengthSq()>1e-4&&Z(Le.normalize(),(Xe-g.pitch)*1.8*j),he(fe,(g.vd*.5-g.roll)*1.2*j),g.spd+=(48-g.spd)*$(.8)*g.vrille,R.y-=j*(26+40*g.vrille),g.vrille<=0&&(g.vrille=0,g.spd=Math.max(g.spd,p.mn*.9))}else if(he(X,-A*j),he(fe,P*j),he(Q,-ne*j),k(),Z(Q,-Math.sin(g.roll)*Math.cos(g.pitch)*.62*Math.min(1,ke)*j),g.stall>.05){let me=E.copy(ie).normalize();L.premultiply(G.setFromAxisAngle(me,g.stall*1.2*Math.cos(g.pitch)*j*(W.y>0?-1:1))),g.stall>.6&&Te&&!g.fig&&(Math.abs(g.sx)>.5||Math.abs(g.sz)>.5||Math.abs(g.roll)>1.2)&&(g.vrille=.6,g.vt=0,g.vd=Math.sign(g.sx||g.sz||g.roll))}L.normalize(),k(),g.spd+=(re-g.spd)*$(re>g.spd?.7:.4)-9.81*w.y*.85*j-Math.abs(A)*g.spd*.05*j,g.spd=Math.max(g.spd,22);let Me=1+A*g.spd/9.81*.42*Math.min(1,ke)+(g.vrille?-.6:0);g.g+=(It(Me,-3,10.5)-g.g)*$(4),g.gk=It(g.gk+(g.g>7.6?(g.g-7.6)*.22:g.g<-1.8?(-1.8-g.g)*.3:-.55)*j,0,1);let Se=R.z;if(g.vrille?R.addScaledVector(w,g.spd*j*.35):R.addScaledVector(w,g.spd*j*(g.mode==="sayim"?.35:1)),R.y>900&&(R.y=900),g.uyari=g.vrille?"V\u0130TE \xB7 KUMANDAYI BIRAK, GAZ A\xC7":g.stall>.4?"STALL \xB7 HIZ D\xDC\u015E\xDCK":g.gk>.25?"Y\xDCKSEK G":"",Te){g.time+=j;let me=b[g.next];if(me&&Se<me.z&&R.z>=me.z){let Xe=Math.hypot(R.x-me.x,R.y-me.y)<Kd+3;me.st=Xe?1:-1,Xe&&g.hit++,me.m.material.color.set(Xe?"#4dff8e":"#ff3322"),g.next++}g.next>=xl?(g.mode="bitti",ee.onEnd?.(!0)):R.y-1.2<Math.max(Zd(R.x,R.z),0)&&(g.mode="carpti",g.shake=1,ee.onEnd?.(!1))}}else g.mode==="bitti"&&(R.addScaledVector(w,g.spd*j),R.y+=30*j,g.gk=Math.max(0,g.gk-j));v.position.copy(R),v.quaternion.copy(L),v.burn(g.ab?1:.12+.2*g.thr,F),b.forEach((De,ke)=>{let P=ke===g.next?1+.035*Math.sin(F*6):1;De.m.scale.setScalar(P),De.m.material.opacity=De.st?.5:ke===g.next?1:.4,De.m.visible=ke>=g.next-1&&ke<g.next+4}),v.updateMatrixWorld(!0),g.shake*=Math.exp(-j*2.5);let Ae=(g.ab?.06:.015)+g.shake*3+g.stall*.08+g.vrille*.12+Math.max(0,g.g-6)*.012,be=q.G.visible=!!(g.view&&q.ready&&g.mode!=="carpti"&&v===d),ce=!!(g.view&&v!==d&&g.mode!=="carpti");if(v.show(!be&&!(ce&&p.iha)&&g.mode!=="carpti"),v.kontrol?.(-g.sx*.35,g.sy*.3),v.ic?.(ce),be)q.G.position.copy(R),q.G.quaternion.copy(v.quaternion),q.G.updateMatrixWorld(!0),q.update(ee,F,j),n.position.copy(E.set(-g.sx*.018,-(g.g-1)*.0022+Math.sin(F*61)*Ae*.012,0).applyMatrix4(q.G.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI-g.sx*.07),n.rotateX(-.135),n.rotateZ(g.sx*.03),n.fov=60;else if(ce)n.position.copy(E.set(...p.goz).applyMatrix4(v.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI),n.rotateX(p.iha?-.06:-.03),n.fov=p.iha?48:64;else if(g.mode==="carpti")n.position.y+=j*9,n.up.set(0,1,0),n.lookAt(R);else{z.lerp(g.vrille?Q:W,$(g.fig?1.2:2.6)).normalize(),J.copy(R).addScaledVector(w,-(p.d+g.spd*.02)).addScaledVector(z,5.2),D.lerp(J,$(7));let De=D.distanceTo(R),ke=p.d*2+2;De>ke&&D.sub(R).multiplyScalar(ke/De).add(R),D.y=Math.max(D.y,Math.max(Zd(D.x,D.z),0)+3),n.position.copy(D),n.position.x+=Math.sin(F*53)*Ae,n.position.y+=Math.sin(F*47)*Ae,n.up.copy(z),J.copy(R).addScaledVector(w,40),n.lookAt(J),n.fov=56+(g.spd-p.v0)*.06*190/p.v0}ve<1&&(n.fov+=be?24:16),h.material.uniforms.off.value.set(Math.round(R.x/r)*r,Math.round((R.z+o*r*.36)/r)*r),c.uniforms.eye.value.copy(n.position),s.position.copy(n.position)}};ee.bore=()=>E.copy(ge()).project(n);let ge=()=>new U().copy(R).addScaledVector(w,3e3);return ee.debug=j=>{B(),R.set(Ei(j),75,j),T(Math.atan2(Ei(j+50)-Ei(j),50)),he(fe,.5),k(),g.next=b.findIndex(F=>F.z>j),g.mode="ucus",g.ix=g.sx=.4,g.ab=!0,g.spd=300,D.copy(R).add(new U(-Math.sin(g.yaw)*24,6,-Math.cos(g.yaw)*24))},B(),g.mode="hazir",ee}function ep(i,e,t,n,s){let r=n.st,a=e<700,o=s?"#f2fff5":n.cockpit.G.visible?"#58ff8a":"#7dffa0",l=Math.min(1.15,Math.max(.72,e/1300)),c=e/2,h=t/2,u=c,f=h,d=null,v=0,_=0;if(i.clearRect(0,0,e,t),r.mode==="carpti"||r.mode==="hazir")return;let p=n.cockpit.G.visible,m=t/2/Math.tan(n.camera.fov*Math.PI/360)*Math.tan(Math.PI/180);if(i.save(),p){d=n.cockpit.glass(n.camera,e,t);let G=d.map(z=>z[0]),W=d.map(z=>z[1]);v=(Math.max(...G)-Math.min(...G))/2,_=(Math.max(...W)-Math.min(...W))/2,i.beginPath(),d.forEach((z,X)=>i[X?"lineTo":"moveTo"](...z)),i.closePath(),i.clip();let ie=n.bore();c=(ie.x+1)*e/2,h=(1-ie.y)*t/2,l=v/(a?188:215),u=(Math.max(...G)+Math.min(...G))/2,f=(Math.max(...W)+Math.min(...W))/2+_*.08}i.strokeStyle=i.fillStyle=o,i.lineWidth=p?1.9:1.6,i.shadowColor="rgba(0,24,10,1)",i.shadowBlur=p?7:4,i.font=`700 ${(p?15:13)*l}px "JetBrains Mono",monospace`,i.textBaseline="middle";let b=(...G)=>{i.beginPath();for(let W=0;W<G.length;W+=2)i[W?"lineTo":"moveTo"](G[W],G[W+1]);i.stroke()},y=p?v*.5:a?e*.34:270*l,g=p?_*.56:190*l;i.save(),i.beginPath(),i.rect(c-y*.75,h-g,y*1.5,g*2),i.clip(),i.translate(c,h),i.rotate(-r.roll);let R=p?m:8.2*l,w=r.pitch*57.3;for(let G=-40;G<=40;G+=5){let W=(w-G)*R;if(p&&G&&G%10||Math.abs(W)>g*1.2)continue;let ie=G?62*l:y*.7,z=34*l;if(i.setLineDash(G<0?[7,5]:[]),b(-ie-z,W,-z,W),b(z,W,ie+z,W),i.setLineDash([]),G){let X=G>0?6:-6;b(-ie-z,W,-ie-z,W+X),b(ie+z,W,ie+z,W+X),i.textAlign="left",i.fillText(Math.abs(G),ie+z+6,W)}}i.restore(),i.beginPath(),i.arc(c,h,7*l,0,7),i.stroke(),b(c-18*l,h,c-7*l,h),b(c+7*l,h,c+18*l,h),b(c,h-7*l,c,h-14*l);let D=(G,W,ie,z,X,Q)=>{i.save(),i.beginPath(),i.rect(G-90,h-g*.8,180,g*1.6),i.clip();let fe=Math.floor(W/ie)*ie;i.textAlign=X<0?"right":"left";for(let k=-6;k<=6;k++){let T=fe+k*ie,K=h+(W-T)/ie*z;if(T<0||Math.abs(K-h)<14*l)continue;let B=T/ie%2===0;b(G,K,G+X*(B?12:7),K),B&&i.fillText(Math.round(T),G+X*17,K)}i.restore(),i.textAlign=X<0?"right":"left";let he=G+X*8,Z=58*l;i.strokeRect(X<0?he-Z:he,h-12*l,Z,24*l),i.fillText(Math.round(W),G+X*16,h+1),i.textAlign="center",i.fillText(Q,G+X*(p?18:34)*l,h+g*.8+14)};c=u,h=f,D(c-y,r.spd*3.6,50,34*l,-1,"KM/S"),D(c+y,n.pos.y,50,34*l,1,"METRE");let J=(-r.yaw*57.3%360+360)%360,E=h-g-22*l;i.textAlign="center";for(let G=-30;G<=30;G+=5){let W=Math.round(J/5)*5+G,ie=c+(W-J)*5.2*l;b(ie,E,ie,E-(W%10?5:9)),W%10===0&&Math.abs(ie-c)>33*l&&i.fillText(String((W%360+360)%360/10|0).padStart(2,"0"),ie,E-18*l)}if(i.strokeRect(c-20*l,E-30*l,40*l,20*l),i.fillText(String(Math.round(J)%360).padStart(3,"0"),c,E-19*l),i.textAlign="left",i.fillText(r.g.toFixed(1)+" G",c-y-74*l,h-g*.8-8),i.fillText(r.ab?"ART YAKICI":"GAZ %"+Math.round(r.thr*100),c-y-74*l,h+g*.8+36),p){let G=n.bore();c=(G.x+1)*e/2,h=(1-G.y)*t/2}let L=n.gates[r.next];if(L){let G=L.m.position.clone(),W=G.distanceTo(n.pos);G.applyMatrix4(n.camera.matrixWorldInverse);let ie=G.z<0;G.applyMatrix4(n.camera.projectionMatrix);let z=G.x*e/2+e/2-c,X=-G.y*t/2+t/2-h;ie||(z=-z,X=-X);let Q=p?v*.8:e*.4,fe=p?_*.7:t*.36,he=!ie||Math.abs(z)>Q||Math.abs(X)>fe;if(he){let T=Math.max(Math.abs(z)/Q,Math.abs(X)/fe,.001);z/=T,X/=T}i.strokeStyle=i.fillStyle="#ffc04a",i.shadowColor="rgba(40,20,0,.9)";let Z=c+z,k=h+X;he?(i.save(),i.translate(Z,k),i.rotate(Math.atan2(X,z)),i.beginPath(),i.moveTo(14,0),i.lineTo(-8,9),i.lineTo(-8,-9),i.fill(),i.restore()):i.strokeRect(Z-13*l,k-13*l,26*l,26*l),i.textAlign="center",i.fillText(Math.round(W)+" m",Z,k+27*l)}i.restore(),i.shadowBlur=0}function tp(i){i.customProgramCacheKey=()=>"panel3",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;
float ph(float n){return fract(sin(n*91.7)*43758.55);}
float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=dot(i,vec3(1.,57.,113.));
 return mix(mix(mix(ph(n),ph(n+1.),f.x),mix(ph(n+57.),ph(n+58.),f.x),f.y),mix(mix(ph(n+113.),ph(n+114.),f.x),mix(ph(n+170.),ph(n+171.),f.x),f.y),f.z);}
float cizgi(float x,float s,float w){float d=abs(fract(x/s+.5)-.5)*s,a=fwidth(x)*.9;return (1.-smoothstep(w,w+a,d))*(1.-smoothstep(.006,.03,a));}
float percin(float x,float y,float s,float w){vec2 q=vec2(abs(fract(x/s+.5)-.5)*s-w*3.5,(fract(y/.085)-.5)*.085);float a=fwidth(y);return (1.-smoothstep(.0035,.0035+a,length(q)))*(1.-smoothstep(.004,.015,a));}
float pKir=0.,pCiz=0.,pH=0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 p=vLp;float zc=floor(p.z/1.25),ox=ph(zc)*.6;
 float l1=cizgi(p.z,1.25,.0075),l2=cizgi(p.x+ox*.3,1.55,.007)*smoothstep(1.2,1.5,abs(p.x)),l3=0.;
 float r=max(percin(p.z,p.x+p.y,1.25,.005),percin(p.x+ox*.3,p.z,1.55,.005)*smoothstep(1.2,1.5,abs(p.x)));
 pCiz=max(max(l1,l2),l3);pH=-pCiz*.0022+r*.0010;
 float n=pn(p*1.7)*.6+pn(p*6.3)*.4,iz=pn(vec3(p.x*9.,p.y*9.,p.z*.35));
 pKir=clamp(n*.7+iz*.5-.35,0.,1.)*(.6+.4*smoothstep(.5,-1.,p.y));
 diffuseColor.rgb*=(1.-.42*pCiz)*(1.-.10*pKir)*(1.-.18*r)*(.97+.06*pn(p*2.3+vec3(zc)));}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);
 vec3 gr=sign(dt)*(dFdx(pH)*r1+dFdy(pH)*r2);normal=normalize(abs(dt)*normal-gr);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.14*pKir+.12*pCiz-.04,.04,1.);`)},i.needsUpdate=!0}var yl=null,Qh=i=>{let e=document.createElement("canvas");e.width=256,e.height=208;let t=e.getContext("2d");i(t,256,208);let n=new fs(e);return n.colorSpace=Xt,n.anisotropy=4,n};function Py(){if(yl)return yl;let i=(s,r,a=0,o={})=>new ln({color:s,roughness:r,metalness:a,...o}),e=Qh((s,r,a)=>{s.fillStyle="#050807",s.fillRect(0,0,r,a),s.fillStyle="#1d3a63",s.fillRect(14,14,r-28,(a-28)/2),s.fillStyle="#5a3a1c",s.fillRect(14,a/2,r-28,(a-28)/2),s.strokeStyle="#e8f2ff",s.lineWidth=2,s.beginPath(),s.moveTo(14,a/2),s.lineTo(r-14,a/2),s.stroke();for(let o=-3;o<=3;o++){if(!o)continue;let l=a/2-o*18;s.beginPath(),s.moveTo(r/2-22,l),s.lineTo(r/2+22,l),s.stroke()}s.strokeStyle="#ffd23a",s.lineWidth=4,s.beginPath(),s.moveTo(r/2-46,a/2),s.lineTo(r/2-14,a/2),s.lineTo(r/2,a/2+10),s.lineTo(r/2+14,a/2),s.lineTo(r/2+46,a/2),s.stroke(),s.fillStyle="#0b0f0d",s.fillRect(14,40,36,a-80),s.fillRect(r-50,40,36,a-80),s.fillStyle="#7dff9a",s.font="bold 13px monospace",s.fillText("420",17,a/2+5),s.fillText("9.8",r-47,a/2+5),s.strokeStyle="#3c4a44",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12),s.fillStyle="#9aa6a0";for(let o=0;o<5;o++)s.fillRect(28+o*44,0,16,5),s.fillRect(28+o*44,a-5,16,5)}),t=Qh((s,r,a)=>{s.fillStyle="#030605",s.fillRect(0,0,r,a),s.strokeStyle="#2fb35a",s.lineWidth=1.5;for(let o of[30,60,90])s.beginPath(),s.arc(r/2,a-30,o,Math.PI*1.12,Math.PI*1.88),s.stroke();s.strokeStyle="#1d5f35";for(let o=0;o<9;o++)s.beginPath(),s.moveTo(20+o*27,20),s.lineTo(10+o*29,a-20),s.stroke();s.fillStyle="#ff4d3a",s.beginPath(),s.moveTo(150,70),s.lineTo(158,84),s.lineTo(142,84),s.fill(),s.fillStyle="#ffd23a",s.beginPath(),s.moveTo(r/2,a-40),s.lineTo(r/2+8,a-24),s.lineTo(r/2-8,a-24),s.fill(),s.fillStyle="#7dff9a",s.font="bold 12px monospace",s.fillText("HDG 274",12,20),s.fillText("RNG 40",r-70,20),s.strokeStyle="#3c4a44",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12)}),n=Qh((s,r,a)=>{s.clearRect(0,0,r,a),s.strokeStyle="#7dffa0",s.fillStyle="#7dffa0",s.lineWidth=2.5,s.beginPath(),s.arc(r/2,a/2,10,0,7),s.stroke();for(let o=-2;o<=2;o++){let l=a/2+o*34;s.beginPath(),s.moveTo(r/2-70,l),s.lineTo(r/2-24,l),s.moveTo(r/2+24,l),s.lineTo(r/2+70,l),s.stroke()}s.font="bold 15px monospace",s.fillText("420",8,a/2+5),s.fillText("9800",r-50,a/2+5),s.fillText("274",r/2-14,18)});return yl={kask:i("#d8dbd6",.3,.05),vizor:i("#3a2c12",.06,.95,{envMapIntensity:1.8}),maske:i("#26282a",.55),hortum:i("#2f3330",.6),boyun:i("#4f5538",.9),tulum:i("#4d5439",.92),yelek:i("#3e4330",.85),kemer:i("#1d1e1b",.7),eldiven:i("#2c2721",.75),koltuk:i("#24272b",.6,.2),sari:i("#e8b51e",.45),panel:i("#1b1d20",.55,.15),siper:i("#121315",.75),ufuk:new Ut({map:e,toneMapped:!1}),harita:new Ut({map:t,toneMapped:!1}),hud:new Ut({map:n,transparent:!0,opacity:.85,blending:Hn,depthWrite:!1,toneMapped:!1,side:rn}),cam:new ln({color:"#9fd8b0",transparent:!0,opacity:.12,roughness:.05,metalness:.2,depthWrite:!1,side:rn})},yl}var eu=(i,e)=>new Zo(i,e,6,14);function np(i,e,t,n,s){let r=n.clone().sub(t),a=new Ze(eu(s,Math.max(.01,r.length()-s*2)),e);return a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new U(0,1,0),r.normalize()),i.add(a),a}function Ly(i){let e=new St,t=(a,o,l)=>new U(a,o,l),n=(a,o,l,c,h)=>{let u=new Ze(a,o);return u.position.set(l,c,h),e.add(u),u};n(new Ii(.135,32,24),i.kask,0,0,0).scale.set(1,1.04,1.1),n(new zs(.13,.012,8,32,Math.PI*1.2),i.kask,0,.005,.01).rotation.set(Math.PI/2+.25,0,Math.PI*.4),n(new Ii(.143,32,16,Math.PI/2-1.05,2.1,.95,.68),i.vizor,0,0,.005).scale.set(1,1.04,1.1);let s=n(new jt(.04,.062,.085,18),i.maske,0,-.08,.125);s.rotation.x=Math.PI/2-.35,e.add(new Ze(new Lr(new Ns([t(0,-.1,.16),t(.05,-.2,.16),t(.1,-.33,.1),t(.12,-.42,.06)]),20,.016,8),i.hortum)),n(new jt(.06,.07,.12,14),i.boyun,0,-.17,-.01),n(eu(.16,.2),i.tulum,0,-.43,-.04).scale.set(1.12,1,.62),n(eu(.165,.12),i.yelek,0,-.39,-.02).scale.set(1.16,.95,.68);for(let a of[-.085,.085]){let o=n(new on(.045,.42,.02),i.kemer,a,-.4,.1);o.rotation.z=a>0?-.12:.12}n(new on(.3,.04,.03),i.kemer,0,-.55,.09),n(new jt(.035,.035,.02,16),i.koltuk,0,-.55,.11).rotation.x=Math.PI/2;for(let a of[-1,1]){let o=t(.2*a,-.3,-.03),l=t(.25*a,-.52,.14),c=t(.13*a,-.6,.32);np(e,i.tulum,o,l,.047),np(e,i.tulum,l,c,.042),n(new Ii(.045,12,10),i.eldiven,c.x,c.y,c.z+.02)}n(new on(.32,.34,.12),i.koltuk,0,-.05,-.22);let r=n(new zs(.06,.012,8,20,Math.PI),i.sari,0,.13,-.2);return r.rotation.x=-.3,n(new on(.38,.5,.1),i.koltuk,0,-.48,-.26),e}function Iy(i){let e=new St,t=(r,a,o,l,c)=>{let h=new Ze(r,a);return h.position.set(o,l,c),e.add(h),h};t(new on(.64,.26,.06),i.panel,0,0,0),t(new Zt(.17,.138),i.ufuk,-.15,-.01,-.031).rotation.y=Math.PI,t(new Zt(.17,.138),i.harita,.15,-.01,-.031).rotation.y=Math.PI;for(let r=0;r<6;r++)t(new jt(.008,.008,.012,8),r%2?i.sari:i.kemer,-.05+r*.02,-.1,-.035).rotation.x=Math.PI/2;return t(new on(.7,.035,.2),i.siper,0,.145,.06),t(new Zt(.13,.11),i.hud,0,.24,.03).rotation.set(-.25,Math.PI,0),t(new Zt(.15,.13),i.cam,0,.24,.031).rotation.set(-.25,Math.PI,0),e.rotation.x=.28,e}function ip(i){let e=Py(),t=[],n=[];i.updateMatrixWorld(!0);let s=new gt().copy(i.matrixWorld).invert(),r=new gt,a=new U;if(i.traverse(l=>{if(!l.isMesh)return;let c=l.material.name;if((c==="Helmet"||c==="Suit"||c==="Visor")&&n.push(l),c!=="Helmet")return;r.multiplyMatrices(s,l.matrixWorld);let h=l.geometry.attributes.position;for(let u=0;u<h.count;u++)t.push(a.fromBufferAttribute(h,u).applyMatrix4(r).clone())}),!t.length)return 0;t.sort((l,c)=>l.z-c.z);let o=[[t[0]]];for(let l=1;l<t.length;l++)t[l].z-t[l-1].z>.3&&o.push([]),o.at(-1).push(t[l]);for(let l of n)l.visible=!1;for(let l of o){let c=new In().setFromPoints(l),h=c.getCenter(new U),u=(c.max.x-c.min.x)/2/.135,f=Ly(e);f.position.copy(h),f.scale.setScalar(u),i.add(f);let d=Iy(e);d.position.copy(h).add(new U(0,-.33,.5).multiplyScalar(u)),d.scale.setScalar(u),i.add(d);for(let v of[f,d])v.traverse(_=>{_.isMesh&&(_.castShadow=_.material!==e.hud&&_.material!==e.cam,_.receiveShadow=!0)})}return o.length}var ei=["KAAN","HURJET","HURKUS","KIZILELMA","AKINCI","TB2","ANKA3","AKSUNGUR"],tt={gir:1.05,g0:1.05,gl:1.6};tt.g1=tt.g0+tt.gl*4;tt.kart=tt.g1;tt.muh=tt.kart+1.75;tt.ozl=tt.muh+2.8;tt.son=tt.ozl+1.3;tt.END=tt.son+.9;var Tt=(i,e,t)=>new U(i,e,t),Qn=i=>new Je(i),Dy={KAAN:{c:"#69737b",c2:"#535c64",hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,"KAAN",.62,"#cfd6da"],[16.6,1.25,"TUSA\u015E",.34,"#2a3035"]],ro:[4.7,14,.62],zik:1},HURJET:{c:"#b9bfc3",c2:"#8d969c",serit:["#b3182b",-.02,.1],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2],fs:.9,yan:[[8.2,-.42,"H\xDCRJET",.42,"#20262b"],[11.6,1.25,"TUSA\u015E",.28,"#20262b"]],ro:[3.1,8.5,.42]},HURKUS:{c:"#dcdedd",c2:"#c3c7c8",serit:["#b3182b",-.12,.16],burun:["#b3182b",1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,"H\xDCRKU\u015E",.3,"#20262b"]],ro:[3.6,4.75,.36]},KIZILELMA:{c:"#565d63",c2:"#444a50",hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,"KIZILELMA",.36,"#d9dee0"]],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},AKINCI:{c:"#c9ced1",c2:"#aab2b7",hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,"BAYRAKTAR AKINCI",.3,"#20262b"]],ro:[5.2,4.7,.34]},TB2:{c:"#cdd2d4",c2:"#b2b9bd",hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2,.06,"BAYRAKTAR TB2",.17,"#20262b"]],ro:[4.6,2.72,.17]},ANKA3:{c:"#4c545b",c2:"#3d444a",hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},AKSUNGUR:{c:"#d5d8d8",c2:"#b9bfc1",hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,"AKSUNGUR",.3,"#20262b"],[11.7,1.02,"TUSA\u015E",.2,"#20262b"]],ro:[7.6,4.95,.3]}};function Uy(i,[e,t,n,s],r){let a=Dy[i],o=Math.max(e,t)+1,l=t+1+2*n,c=r/o,h=Pn(i.length*31+i.charCodeAt(0));return un(r,Math.round(l*c),u=>{u.scale(c,c);let f=(m,b)=>[e/2+.5-m,b+.5],d=(m,b)=>[m+.5,t+1+s-b],v=(m,b)=>[t+.5-m,t+1+n+s-b];u.fillStyle=a.c,u.fillRect(0,0,o,l);let _=(m,b,y=.018,g=.5)=>{u.strokeStyle=`rgba(16,20,24,${g})`,u.lineWidth=Math.max(y,1.15/c),u.beginPath(),b.forEach((R,w)=>u[w?"lineTo":"moveTo"](...m(...R))),u.stroke()};for(let m=0;m<150;m++){let b=h()*o,y=h()*(t+1),g=.02+.05*h();u.fillStyle=h()<.5?`rgba(255,255,255,${g})`:`rgba(0,0,0,${g})`,u.fillRect(b,y,.3+h()*1.2,.3+h()*1)}for(let m=0;m<900;m++){let b=h()*o,y=h()*l,g=.1+h()*.8,R=u.createRadialGradient(b,y,0,b,y,g),w=h()<.5?"255,255,255":"0,0,0";R.addColorStop(0,`rgba(${w},${.015+.035*h()})`),R.addColorStop(1,`rgba(${w},0)`),u.fillStyle=R,u.fillRect(b-g,y-g,2*g,2*g)}for(let m=0;m<420;m++){let b=h()<.6,y=h()*o,g=b?h()*t:t+1+h()*2*n,R=.2+h()*1.3,w=.04+.1*h(),D=b?0:g<t+1+n?R:-R,J=u.createLinearGradient(y,g,y+D,b?g+R:g);J.addColorStop(0,`rgba(24,22,20,${w})`),J.addColorStop(1,"rgba(24,22,20,0)"),u.fillStyle=J,b?u.fillRect(y,g,.012+h()*.04,R):u.fillRect(Math.min(y,y+D),g,R,.012+h()*.035)}let p=u.createLinearGradient(e/2-.9,0,e/2+1.9,0);if(p.addColorStop(0,a.c2+"00"),p.addColorStop(.5,a.c2),p.addColorStop(1,a.c2+"00"),u.fillStyle=p,u.fillRect(e/2-.9,1.5,2.8,t),a.burun){u.fillStyle=a.burun[0],u.fillRect(0,0,o,.5+a.burun[1]);for(let m of[d,v]){let b=m(-1,s),y=m(a.burun[1],s-n);u.fillRect(Math.min(b[0],y[0]),b[1],Math.abs(b[0]-y[0]),n)}}if(a.serit)for(let m of[d,v])u.fillStyle=a.serit[0],u.beginPath(),[[.2,a.serit[1]],[t*.6,a.serit[1]+a.serit[2]],[t,a.serit[1]+1.1],[t,a.serit[1]+.85],[t*.6,a.serit[1]-a.serit[2]*.8],[.2,a.serit[1]-a.serit[2]*.7]].forEach((b,y)=>u[y?"lineTo":"moveTo"](...m(...b))),u.fill();for(let m of[d,v]){if(a.fin){let[b,y]=m(...a.fin),g=a.fs,R=g*.66;u.save(),u.translate(b,y),u.fillStyle="#c8102e",u.fillRect(-g/2,-R/2,g,R),Yh(u,-g*.05,0,g*.18,"#fff","#c8102e"),u.restore()}for(let[b,y,g,R,w]of a.yan)u.save(),u.translate(...m(b,y)),u.fillStyle=w,u.font='700 100px "Arial Narrow",Arial,sans-serif',u.scale(R/100,R/100),u.textAlign="center",u.textBaseline="middle",u.fillText(g,0,0),u.restore();if(a.elma){let[b,y]=m(a.elma[0],a.elma[1]),g=a.elma[2];u.fillStyle="#c8202e",u.beginPath(),u.arc(b-g*.28,y,g*.62,0,7),u.arc(b+g*.28,y,g*.62,0,7),u.fill(),u.strokeStyle="#c8202e",u.lineWidth=g*.16,u.beginPath(),u.moveTo(b,y-g*.4),u.lineTo(b+g*.18,y-g*1.05),u.stroke()}}for(let m of[1,-1])Bs(u,f(m*a.ro[0],a.ro[1]),a.ro[2])})}var Hs="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}",tu="uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}";function sp(i){let e=new On,t=new qt(32,1,.1,3e4),n={uTop:{value:Qn("#123")},uHor:{value:Qn("#456")},uSun:{value:Tt(0,1,0)},uSunC:{value:Qn("#fff")},uT:{value:0},uCir:{value:0}},s=new Ze(new Ii(2e4,40,24),new Et({side:wn,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uCir;${Hs}${tu}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-9,e.add(s);let r=bi(Or(i?500:1100,15e3,5,-.02));e.add(r);let a={...n,uK:{value:0},uOff:{value:new Ce},uA:{value:Qn("#000")},uB:{value:Qn("#fff")},uEye:{value:Tt(0,0,0)},uFog:{value:4e-4},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0},uHalka:{value:Tt(0,0,0)},uDz:{value:0}},o=new Pr(18e3,64);o.rotateX(-Math.PI/2);let l=new Ze(o,new Et({uniforms:a,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater,uDz;uniform vec3 uHalka;${Hs}${tu}
    void main(){vec2 p=w.xz+uOff;vec3 v=normalize(uEye-w),c;float D=length(uEye-w),nr=exp(-D*.02),nm=exp(-D*.0022);
    if(uK<1.5){ // deniz
      vec2 a=vec2(n2(p*.045+uT*.35)+n2(p*.13-uT*.5)*.6,n2(p*.05-uT*.3+9.)+n2(p*.12+uT*.45+4.)*.6)-.8;vec2 b=vec2(n2(p*.55+uT*1.1),n2(p*.6-uT*1.2+5.))-.5;b*=exp(-D*.006);
      vec3 n=normalize(vec3(a.x*.20*(.25+.75*nm)+b.x*.22*nm,1.,a.y*.20*(.25+.75*nm)+b.y*.22*nm));vec3 r=reflect(-v,n);r.y=abs(r.y)+.02;float f=.03+.97*pow(1.-max(dot(v,n),0.),5.);
      c=mix(uA*(.75+.5*a.x),sky(normalize(r)),clamp(f,0.,.92));c+=uSunC*2.2*pow(max(dot(normalize(r),uSun),0.),220.);
      c=mix(c,uB,smoothstep(.86,1.,n2(p*.11+uT*.2)*.6+n2(p*.5)*.5)*.35*nm);
      if(uGemi>.5){float x=abs(p.x),z=p.y;float hw=14.*smoothstep(1.,-46.,z);float e=max(x-hw,max(z-1.,-231.-z));float k=n2(p*.6+vec2(0.,uT*3.))*.6+n2(p*1.7+vec2(0.,uT*5.))*.4;float s=smoothstep(7.,0.,e)*smoothstep(.25,.7,k+.25*smoothstep(3.,0.,e));
        float iz=smoothstep(-225.,-245.,z)*smoothstep(20.+(-z-231.)*.06,6.,x)*exp((z+231.)*.004);s=max(s,iz*smoothstep(.2,.75,k));c=mix(c,uB,clamp(s,0.,1.)*.85);}
      if(uHalka.z>0.){vec2 d=p-uHalka.xy;float r=length(d),k=0.;for(int i=0;i<4;i++){float R=uHalka.z*9.-float(i)*16.;k+=smoothstep(1.6,0.,abs(r-R))*step(0.,R)*exp(-R*.01);}c=mix(c,vec3(.72,.86,.95),clamp(k,0.,1.)*.55);vec2 s=(d-vec2(40.,-30.))/vec2(5.,34.);c=mix(c,uA*.25,uDz*smoothstep(1.,.55,length(s))*.85);}
    }else if(uK<2.5){ // bulut denizi
      vec2 q=p*.00115;float wq=fb(q*1.7+3.);float f=fb(q+wq*.9),g=fb(q+wq*.9+uSun.xz*.10);float l=clamp(.5+(f-g)*3.4,0.,1.);float dt=fb(p*.011+wq*4.);l=clamp(l+(dt-.48)*.5*nm,0.,1.);
      c=mix(uA,uB,l*smoothstep(.22,.62,f+(dt-.5)*.16));
    }else{ // kara
      vec2 r=mat2(.92,-.39,.39,.92)*p;vec2 cl=r/vec2(230.,150.);cl.x+=.5*mod(floor(cl.y),2.);vec2 i=floor(cl),fr=fract(cl);float h=h1(i),e=min(min(fr.x,1.-fr.x)*230.,min(fr.y,1.-fr.y)*150.);
      vec3 tarla=mix(uA,uB,h);tarla=mix(tarla,tarla.grb*vec3(.8,1.,.7),step(.62,h1(i+9.)));tarla*=.86+.22*n2(r*vec2(.02,.5))*nm+.2*n2(p*.02);tarla=mix(tarla,uA*.55,smoothstep(5.,1.5,e)*.8);
      vec3 ot=mix(uA*.8,mix(uA,uB,.55),n2(p*.35)*.5+n2(p*2.3)*.5*nr+.2*(1.-nr))*(.75+.4*n2(p*.05));c=mix(tarla,ot,max(uPist,uAtis));c*=.9+.25*fb(p*.004);
      if(uPist>.5){float x=abs(p.x);float as=smoothstep(15.6,15.2,x);vec3 a=vec3(.085,.088,.095)*(.8+.3*n2(p*.8)*nr+.25*n2(p*vec2(.6,.02)));float fw=.02+D*.0012;
        float cz=smoothstep(.45+fw,.45-fw,x)*step(fract(p.y/50.),.6)+smoothstep(.45+fw,.45-fw,abs(x-14.2));a=mix(a,vec3(.62),clamp(cz,0.,1.)*.85);a*=1.-.35*smoothstep(3.,.0,abs(x-1.5))*n2(p*vec2(1.,.03));c=mix(c,a,as);}
      if(uAtis>.5){float r0=length(p);float k=0.;for(int i=1;i<4;i++)k+=smoothstep(1.4,.7,abs(r0-float(i)*17.));k+=smoothstep(.9,.4,min(abs(p.x),abs(p.y)))*step(r0,62.)*step(7.,r0);c=mix(c,vec3(.62),clamp(k,0.,1.)*(.55+.3*n2(p*.7)));
        c=mix(c,vec3(.34,.30,.24),smoothstep(4.5,3.5,abs(p.x-92.+12.*sin(p.y*.012)))*.8);c=mix(c,vec3(.015),uKrater*smoothstep(15.,3.,r0+5.*n2(p*.5)));c+=vec3(.9,.35,.1)*uKrater*smoothstep(8.,0.,r0)*.6;}
    }
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,l.renderOrder=-8,e.add(l);let c=new St;e.add(c),[[5200,520,.62,0],[3600,330,.4,40]].forEach(([M,x,S,N])=>{let I=[],H=[],oe=Pn(9+N),de=Array.from({length:7},()=>oe()*6.28);for(let Ne=0;Ne<=360;Ne++){let it=Ne/360*Math.PI*2,mt=0;for(let xt=0;xt<7;xt++)mt+=Math.sin(it*(3+xt*xt*1|0)+de[xt])/(1+xt*.8);let bt=x*(.45+.24*mt);I.push(Math.cos(it)*M,-60,Math.sin(it)*M,Math.cos(it)*M,Math.max(10,bt),Math.sin(it)*M),Ne<360&&H.push(Ne*2,Ne*2+1,Ne*2+2,Ne*2+1,Ne*2+3,Ne*2+2)}let xe=new Nt;xe.setAttribute("position",new ct(I,3)),xe.setIndex(H);let Ue=new Ze(xe,new Et({side:2,uniforms:{...n,uA:a.uA,f:{value:S}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${Hs}${tu}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));Ue.renderOrder=-7,c.add(Ue)});let h=new hn("#fff",3),u=new ui("#9ab","#543",.6),f=new hn("#9bd",.6),d=new fi("#ff8a3c",0,70,1.7);e.add(h,h.target,u,f,d),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160}),h.shadow.bias=-5e-4,h.shadow.normalBias=.03;let v=new Ze(new Zt(60,60),new Qo({opacity:.55}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,e.add(v);let _={},p={},m=new Set,b=[],y=[],g={scene:e,camera:t,ready:!1,fade:0,mode:0,hud:"",sah:"",kilit:0,uzak:0},R=M=>M.replace(/\.?\d{3}$/,""),w=Tt(1,0,0),D=new pn,J=M=>{let x={g:new St,n:{},prop:[],disc:[],r:M};return M.traverse(S=>{let N=R(S.name);x.n[N]??=S,/^Prop[LR]?$/.test(N)&&x.prop.push(S),/Disc/.test(S.name)&&S.isMesh&&x.disc.push(S),S.userData.p0=S.position.clone(),S.userData.q0=S.quaternion.clone(),S.userData.v0=S.visible}),x.g.add(M),x.g.visible=!1,x},E=M=>M.r.traverse(x=>{let S=x.userData;S.p0&&(x.position.copy(S.p0),x.quaternion.copy(S.q0),x.visible=S.v0)}),L={KAAN:[[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7],HURJET:[[[0,0,-6.1]],.35,5],KIZILELMA:[[[0,.02,-6.4]],.38,5.5]},G=M=>{let x=L[M.r.name];if(x){M.fm=Kh(),M.alev=[];for(let[S,N,O]of x[0])for(let[I,H]of[[1,1],[.62,.66]]){let oe=new jt(x[1]*I,x[1]*.22*I,x[2]*H,28,20,!0);oe.translate(0,-x[2]*H/2,0);let de=new Ze(oe,M.fm);de.rotation.x=Math.PI/2,de.position.set(S,N,O),de.renderOrder=5,M.g.add(de),M.alev.push(de)}}},W=M=>{let x=J(_[M].r.clone(!0)),S=[];x.r.traverse(O=>S.push(O));let N=0;return _[M].r.traverse(O=>{let I=S[N++].userData;I.p0=O.userData.p0.clone(),I.q0=O.userData.q0.clone(),I.v0=O.userData.v0}),E(x),G(x),g.prep(ei.indexOf(M)),x},ie=M=>(p[M]||(p[M]=W(M),e.add(p[M].g)),p[M].g.visible=!0,fe(p[M],1),p[M]);g.load=new _s().loadAsync("assets/filo.glb?v=b18c5a02").then(M=>{let x=M.scene;Fr(x),x.traverse(S=>{if(!S.isMesh)return;let N=S.material;S.castShadow=S.receiveShadow=!0,m.add(N),N.userData.e===void 0&&(N.userData.e=1),N.name==="Glass"&&(S.castShadow=!1,S.renderOrder=3,N.transparent=!0,N.opacity=.45,N.depthWrite=!1,N.side=rn,N.userData.e=2.4),N.name==="Disc"&&(S.castShadow=S.receiveShadow=!1,S.renderOrder=4,N.transparent=!0,N.depthWrite=!1,N.side=rn,N.opacity=.13),/^Nozzle/.test(N.name)&&(N.side=rn),(N.name==="Dark"||N.name==="Cockpit"||N.name==="Tub")&&(N.side=rn),/^Nav|Beacon|Form/.test(N.name)&&(S.castShadow=!1)});for(let S of m)/^Body_/.test(S.name)&&tp(S),S.name==="Beacon"&&b.push(S),S.name==="Form"&&y.push(S);return[...x.children].forEach(S=>{ip(S);let N=_[S.name]=J(S);e.add(N.g),G(N)}),z(),g.ready=!0,g}),g.prep=M=>{let x=ei[M],S=_[x];S.tex||(S.tex=Uy(x,S.r.userData.a,i?1024:2048),S.tex.flipY=!1,S.r.traverse(N=>{N.isMesh&&/^Body/.test(N.material.name)&&(N.material.map=S.tex,N.material.color.set("#fff"),N.material.roughness=.5,N.material.metalness=.22,N.material.needsUpdate=!0)}))};function z(){let M=un(512,i?2048:3696,(x,S,N)=>{let O=S/32,I=Pn(3);x.scale(O,N/231),x.fillStyle="#33373b",x.fillRect(0,0,32,231);for(let H=0;H<2600;H++)x.fillStyle=`rgba(${I()<.5?"0,0,0":"170,175,180"},${.03+.06*I()})`,x.fillRect(I()*32,I()*231,.2+I()*2,.2+I()*3);x.fillStyle="rgba(235,235,225,.85)",x.fillRect(1.2,0,.18,231),x.fillRect(17,44,.18,180);for(let H=2;H<215;H+=6)x.fillRect(7.85,H,.3,3.6);x.strokeStyle="rgba(235,235,225,.8)",x.lineWidth=.22;for(let H of[66,92,118,144,170,196])x.beginPath(),x.ellipse(8,H,4.2,4.2,0,0,7),x.stroke(),x.font="700 3px Arial",x.fillText(String((H-40)/26|0),11.6,H+5);x.save(),x.translate(22.5,18),x.rotate(Math.PI),x.font='700 7px "Arial Narrow",Arial',x.textAlign="center",x.fillText("L400",0,0),x.restore()});M.flipY=!1,_.ANADOLU.r.traverse(x=>{x.isMesh&&x.material.name==="ShipDeck"&&(x.material.map=M,x.material.color.set("#fff"),x.material.needsUpdate=!0)}),_.ANADOLU.g.position.y=20}g.ucak=M=>{let x=W(M);x.g.visible=!0,x.g.rotation.order="YXZ";let S=x.g,N=!0;return S.burn=(O,I)=>{x.fm&&(x.fm.uniforms.uP.value=O,x.fm.uniforms.uT.value=I,x.alev.forEach(H=>H.visible=N&&O>.01)),x.prop.forEach((H,oe)=>H.rotation.z=(oe?-1:1)*I*30),x.disc.forEach(H=>H.visible=N)},S.show=O=>{N=O,x.r.visible=O,x.alev&&x.alev.forEach(I=>I.visible=O&&I.visible)},S.kontrol=(O,I)=>Q(x,O,0,I,O*.4),S.ic=O=>{x.n.Canopy&&(x.n.Canopy.visible=!O)},fe(x,1,M==="AKINCI"||M==="AKSUNGUR"),S};let X=(M,x)=>{M&&M.quaternion.copy(M.userData.q0).multiply(D.setFromAxisAngle(w,x))},Q=(M,x,S,N,O)=>{let I=M.n;if(I.AilL)X(I.AilL,x),X(I.AilR,-x);else if(I.ElevL&&!I.StabL&&M.r.name==="ANKA3"){X(I.ElevL,N+x),X(I.ElevR,N-x);return}X(I.FlapL,-S),X(I.FlapR,-S);for(let H of["StabL","StabR","ElevL","ElevR","Elev"])X(I[H],N);X(I.CanardL,-N*.8),X(I.CanardR,-N*.8);for(let H of["Rud","RudL","RudR"])X(I[H],O)},fe=(M,x,S=!1)=>{let N=M.n;X(N.GearN0,-x*1.6);for(let[O,I]of[["GearM0",1],["GearM1",-1]]){let H=N[O];H&&(S?X(H,-x*1.6):(H.quaternion.copy(H.userData.q0),H.rotateZ(-I*x*1.5)))}for(let O of["GearN0","GearM0","GearM1"])N[O]&&(N[O].visible=x<.98)},he=(M,x)=>X(M.n.Canopy,x*(M.r.name==="HURKUS"?1.25:-.62)),Z=(M,x)=>{M.n.DoorL.rotation.z=x*1.75,M.n.DoorR.rotation.z=-x*1.75},k=(M,x,S)=>{M.prop.forEach((N,O)=>N.rotation.z=(O?-1:1)*S*x),M.disc.forEach(N=>{N.visible=x>8,N.material.opacity=.13})},T=(M,x,S)=>{M.aci=(M.aci||0)+S*x*34,M.prop.forEach((N,O)=>N.rotation.z=(O?-1:1)*M.aci),M.disc.forEach(N=>{N.visible=x>.35,N.material.opacity=.13*Math.min(1,x)})},K=(M,x,S)=>{let N=M.fm.uniforms;N.uP.value=x,N.uT.value=S,M.alev.forEach(O=>O.visible=x>.01);for(let O of["Burner","BurnerL"])M.n[O]&&(M.n[O].material.emissive.set("#ff5a14"),M.n[O].material.emissiveIntensity=.3+x*5)},B=(M,x)=>{let S=M.g.rotation;M.rz!==void 0&&x>0?(M.vr=pe(M.vr,(S.z-M.rz)/x,.12),M.vp=pe(M.vp,(S.x-M.rx)/x,.12)):M.vr=M.vp=0,M.rz=S.z,M.rx=S.x,Q(M,It(-M.vr*.55,-.38,.38)+(M.ail||0),M.flap||0,It(-M.vp*1.1,-.32,.32)+(M.el||0),(M.rud||0)+It(M.vr*.12,-.15,.15))},q=Tt(0,0,0),ee=Tt(0,0,0),ge=Tt(0,0,0),j=Tt(0,0,0),F=new gt,ve=Tt(0,0,0),Te=()=>innerHeight*(t.userData.pr||1)*.5/Math.tan(t.fov*Math.PI/360),_e=(M,x)=>x.set(58*Math.cos(M),26*Math.sin(2*M),9*Math.sin(M)),$=(M,x)=>x.set(-58*Math.sin(M),52*Math.cos(2*M),9*Math.cos(M)).normalize(),re=M=>{$(M,q);let x=Math.cos(M);return ee.set(-q.y,q.x,0).multiplyScalar(x*1.6).add(ge.set(0,0,Math.pow(Math.abs(Math.sin(M)),2)*.95+.05)).addScaledVector(q,-ee.dot(q)).normalize(),ve.crossVectors(ee,q).normalize(),F.makeBasis(ve,ee,q)},Ae=M=>{re(M),_e(M,j)},be=70,ce=M=>{let x=Math.cos(M),S=Math.sin(M);j.set(0,be*(1-x),be*S),q.set(0,S,x),ee.set(0,x,-S),ve.crossVectors(ee,q),F.makeBasis(ve,ee,q)},De=new Et({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}",fragmentShader:"varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}"}),ke=(M,x)=>{let S=[],N=[],O=[],I=Pn(4);for(let de=0;de<3;de++)for(let xe=0;xe<x;xe++){let Ue=xe/x*Math.PI*2;M(Ue),j.addScaledVector(ve,[2.6,0,-2.6][de]).addScaledVector(q,-7),S.push(j.x+(I()-.5)*.5,j.y+(I()-.5)*.5,j.z+(I()-.5)*.5),N.push(...de===1?[.93,.94,.96]:[.8,.035,.06]),O.push(Ue,I())}let H=new Nt;H.setAttribute("position",new ct(S,3)),H.setAttribute("color",new ct(N,3)),H.setAttribute("a",new ct(O,2));let oe=new Zi(H,De.clone());return oe.frustumCulled=!1,oe.renderOrder=2,oe.visible=!1,e.add(oe),oe},P=ke(Ae,i?700:1500),A=ke(ce,i?500:1e3),ne=(M,x)=>{M.visible=!0,M.material.uniforms.uA.value=x%(Math.PI*2)+Math.PI*2,M.material.uniforms.uH.value=Te()},Me=new Ze(new Pr(60,60,Math.PI/2-.95,1.9),new Et({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:n.uT,uI:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}"}));Me.rotation.x=Math.PI/2,e.add(Me);let Se=new Ze(new Zt(260,260),new Et({transparent:!0,depthWrite:!1,side:2,blending:Hn,uniforms:{uT:n.uT,uI:{value:0}},vertexShader:"varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));Se.rotation.x=-Math.PI/2,Se.position.y=-1.1,e.add(Se);let me=new St;e.add(me);let Xe=new ln({color:"#b9bcb8",roughness:.8,emissive:"#8a8a86",emissiveIntensity:.8}),Le=new St;me.add(Le),[[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(M=>{let x=new Ze(new on(M[0],M[1],M[2]),Xe);x.position.set(M[3],M[4],M[5]),x.castShadow=x.receiveShadow=!0,Le.add(x)});let Ye=Pn(12),Ke=new _i(new $o(1,1),new ln({color:"#3b4426",roughness:1}),i?160:320);for(let M=0;M<Ke.count;M++){let x=Ye()*6.28,S=66+Ye()*150,N=.7+Ye()*1.9;Ke.setMatrixAt(M,F.makeScale(N*1.2,N,N*1.2).setPosition(Math.cos(x)*S,N*.5,Math.sin(x)*S))}Ke.castShadow=!0,Ke.frustumCulled=!1,me.add(Ke);let Qe=new Et({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},uSu:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float k,uSu;${Hs}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6)*(1.-uSu);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);c=mix(c,vec3(.86,.9,.94)*(.7+.25*f),uSu);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}),Ee=[0,1,2].map(()=>{let M=new Ze(new Zt(1,1),Qe.clone());return M.renderOrder=6,M.visible=!1,e.add(M),M}),vt=(M,x,S,N,O=0)=>{let I=Ee[M];if(I.visible=S>0&&S<1,!I.visible)return;let H=I.material.uniforms;H.k.value=S,H.uSu.value=O;let oe=pe(N*.22,N,Math.sqrt(S));I.scale.set(oe,oe,1),I.position.copy(x),I.position.y+=oe*.36},Ge=240,we=new Nt;{let M=new Float32Array(Ge*3),x=new Float32Array(Ge),S=new Float32Array(Ge*3),N=Pn(77);for(let O=0;O<Ge;O++)x[O]=O/(Ge-1),S[O*3]=N(),S[O*3+1]=N(),S[O*3+2]=N();we.setAttribute("position",new Yt(M,3)),we.setAttribute("u",new Yt(x,1)),we.setAttribute("r",new Yt(S,3))}let $e=new Et({transparent:!0,depthWrite:!1,uniforms:{A:{value:Tt(0,0,0)},B:{value:Tt(0,0,1)},uC:{value:Qn("#fff")},uW:{value:1},uS:{value:2},uAl:{value:.5},uH:{value:800}},vertexShader:"attribute float u;attribute vec3 r;uniform vec3 A,B;uniform float uW,uS,uH;varying float v;void main(){float o=1.-u;vec3 q=mix(A,B,u)+(r-.5)*uS*(.12+o*o*1.8)+vec3(0.,o*o*uS*.25,0.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;v=u;gl_PointSize=clamp(uW*(.6+o*2.4)*uH/-m.z,1.,260.);}",fragmentShader:"uniform vec3 uC;uniform float uAl;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*uAl*smoothstep(0.,.35,v)*(.4+.6*v);if(a<.004)discard;gl_FragColor=vec4(uC*(1.05-.2*gl_PointCoord.y),a);}"}),Be=[0,1,2,3].map(()=>{let M=new Zi(we,$e.clone());return M.frustumCulled=!1,M.visible=!1,M.renderOrder=2,e.add(M),M}),lt=(M,x,S,N="#fff",O=1,I=2,H=.5)=>{let oe=Be[M];oe.visible=H>.005;let de=oe.material.uniforms;de.A.value.copy(x),de.B.value.copy(S),de.uC.value.set(N),de.uW.value=O,de.uS.value=I,de.uAl.value=H,de.uH.value=Te()},_t=new Ze(new jt(1.1,3.7,7.5,56,8,!0).rotateX(Math.PI/2),new Et({transparent:!0,depthWrite:!1,side:2,uniforms:{uK:{value:0},uT:n.uT},vertexShader:"varying vec2 q;varying vec3 n,vv;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 q;varying vec3 n,vv;uniform float uK,uT;${Hs}void main(){float f=fb(vec2(q.x*16.,q.y*3.-uT*7.));float e=pow(1.-abs(dot(n,vv)),1.4);float a=uK*smoothstep(0.,.3,q.y)*smoothstep(1.,.55,q.y)*(.3+.7*f)*(.35+e);gl_FragColor=vec4(vec3(.96,.97,1.),a*.8);}`}));_t.renderOrder=4,_t.visible=!1,e.add(_t);let At=new St;{let M=new ln({color:"#8d959b",roughness:.6}),x=new ln({color:"#2d3237",roughness:.7}),S=(O,I,H,oe,de,xe,Ue=M)=>{let Ne=new Ze(new on(O,I,H),Ue);Ne.position.set(oe,de,xe),Ne.castShadow=!0,At.add(Ne)};S(5,2.4,20,0,.5,-1),S(3.6,2.2,6,0,2.8,-3),S(3.8,.35,6.4,0,4,-3,x),S(.25,4.5,.25,0,6,-3.6,x),S(2.4,.2,.2,0,7.6,-3.6,x);let N=new Ze(new Ma(3.5,6,4).rotateY(Math.PI/4).rotateX(Math.PI/2),M);N.scale.set(.72,.48,1),N.position.set(0,.6,12),At.add(N)}e.add(At),At.visible=!1;let at=new St;{at.add(new Ze(new jt(.12,.12,.9,12),new ln({color:"#c9c19a",roughness:.6})));let M=new Ze(new Ma(1.4,.8,16,1,!0),new ln({color:"#e8742c",roughness:.8,side:2}));M.position.y=3.4,at.add(M),at.add(new Ze(new jt(.01,1.2,3,8,1,!0),new Ut({color:"#ddd",wireframe:!0})).translateY(1.6))}e.add(at),at.visible=!1;let ze={KAAN:{t:"#12275c",h:"#d08a68",s:[.8,.13,.5],sc:"#ffc394",i:4.2,z:2,a:"#2a3566",b:"#f3ab8c",y:-420,f:9e-5,st:.5,e:.95,hm:1.5,cir:.3},HURJET:{t:"#0f4c9e",h:"#8fc0e6",s:[.45,.62,.64],sc:"#fff4dc",i:4,z:3,a:"#4d5b2d",b:"#a89a5e",y:-320,f:22e-5,st:0,e:.8,hm:1.3,cir:.55,dag:1},HURKUS:{t:"#3d6ca8",h:"#f3c08a",s:[.8,.2,.42],sc:"#ffd29a",i:4.2,z:3,a:"#39451f",b:"#8d8a4a",y:0,f:3e-4,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},KIZILELMA:{t:"#2a4a78",h:"#e8a878",s:[.74,.22,.5],sc:"#ffc896",i:4.6,z:1,a:"#04222f",b:"#e9ddd0",y:0,f:22e-5,st:0,e:.9,hm:1.4,cir:.7,gemi:1},AKINCI:{t:"#061a44",h:"#7fb2de",s:[.55,.45,-.55],sc:"#fff2dc",i:4.2,z:2,a:"#5f7da6",b:"#f4f3ee",y:-900,f:9e-5,st:.25,e:.7,hm:1.1,cir:0},TB2:{t:"#4a7fb5",h:"#d8c9a8",s:[-.5,.5,.5],sc:"#ffeac4",i:3.8,z:3,a:"#5a5a30",b:"#b59f68",y:-700,f:22e-5,st:0,e:.7,hm:1.2,cir:.5},ANKA3:{t:"#03060d",h:"#16263d",s:[.5,.55,-.6],sc:"#8fb0e8",i:2.8,z:2,a:"#04070f",b:"#1c2a42",y:-500,f:18e-5,st:1,e:.6,hm:.9,cir:0},AKSUNGUR:{t:"#205a9c",h:"#b8d4e6",s:[0,1,0],sc:"#fff",i:3,z:1,a:"#052a3c",b:"#e8eef0",y:-260,f:2e-4,st:0,e:.6,hm:1,cir:.5}},V={t:"#1d3566",h:"#e9a173",s:[.75,.1,-.62],sc:"#ffb37a",i:3.6,z:3,a:"#3a4220",b:"#8a7f4a",y:0,f:3e-4,st:.12,e:.7,hm:.9,cir:.5,pist:1,dag:1},We={t:"#2f68ac",h:"#bcd6ec",s:[.5,.6,.5],sc:"#fff3df",i:4,z:3,a:"#45522a",b:"#9c925a",y:0,f:3e-4,st:0,e:.75,hm:1.25,cir:.5,pist:1,dag:1},He={t:"#22305e",h:"#f08a4e",s:[-.8,.08,.5],sc:"#ff9a58",i:3,z:3,a:"#2f3a1c",b:"#7d6f40",y:0,f:35e-5,st:.25,e:.6,hm:.8,cir:.6,pist:1,dag:1},ht={t:"#1e5a9e",h:"#b7d3ea",s:[.4,.7,.5],sc:"#fff6e8",i:4,z:1,a:"#063247",b:"#eef3f5",y:-260,f:2e-4,st:0,e:.8,hm:1.2,cir:.5},rt={t:"#02050f",h:"#10203d",s:[-.4,.35,.6],sc:"#a9c0ff",i:1.5,z:2,a:"#0b1426",b:"#41557a",y:-800,f:12e-5,st:1,e:.35,hm:.55,cir:0},Ot=[[-.35,"#02040c","#0a1426","#7f9fd8",.9,1],[-.08,"#0b1636","#3a2c48","#ff8a5a",1,.7],[.04,"#24407a","#f08a4e","#ff9a58",2.6,.15],[.22,"#2f68ac","#f0c79a","#ffd9a8",3.8,0],[.6,"#1a56a6","#a9cde8","#fff4e2",4.2,0]],kt="",Ht=0,ft=0,Ft=0,$t=0,fn=0,Y=Qn(),Pe=Qn(),Oe=Tt(0,0,0),wt=(M,x)=>{let S={...ze[M],...x};n.uTop.value.set(S.t),n.uHor.value.set(S.h),n.uSunC.value.set(S.sc),h.color.set(S.sc),h.intensity=S.i,Oe.set(...S.s).normalize(),n.uCir.value=S.cir,a.uK.value=S.z,a.uA.value.set(S.a),a.uB.value.set(S.b),a.uFog.value=S.f,l.position.y=S.y,r.material.uniforms.uI.value=S.st,r.visible=S.st>0,u.intensity=S.hm,u.color.set(S.t).lerp(Qn("#fff"),.35),u.groundColor.set(S.b).multiplyScalar(.55),f.intensity=.55,f.position.set(-S.s[0],.35,-S.s[2]),f.color.set(S.h),a.uPist.value=S.pist||0,a.uGemi.value=S.gemi||0,a.uAtis.value=0,a.uKrater.value=0,a.uHalka.value.set(0,0,0),a.uDz.value=0,c.visible=!!S.dag,c.position.y=S.y,v.visible=!!S.pist,v.position.y=.02,$t=S.st>.6,s.visible=l.visible=!0,e.background=null,Un.visible=Gt.visible=Mt.visible=Vt.visible=!1,ut.visible=!0,v.material.opacity=.55;for(let O of[...ei,"ANADOLU"])_[O].g.visible=O===M||O==="ANADOLU"&&!!S.gemi;for(let O in p)p[O].g.visible=!1;for(let O of[P,A,Me,Se,me,_t,At,at,...Ee,...Be])O.visible=!1;d.intensity=0,d.color.set("#ff8a3c");for(let O of m)O.envMapIntensity=O.userData.e*S.e;Ht=ft=0,fn=0;let N=_[M];E(N),N.uu=N.rz=void 0,N.ail=N.flap=N.el=N.rud=0,N.g.position.set(0,0,0),N.g.rotation.set(0,0,0,"YXZ"),M!=="TB2"&&fe(N,1,M==="AKINCI"||M==="AKSUNGUR"),N.alev&&K(N,0,0)},nt=(M,x,S,N,O,I,H)=>{t.up.set(0,1,0),t.position.set(M,Math.max(x,l.position.y+.7),S),t.lookAt(N,O,I),t.fov=H},dt=(M,x,S,N=0,O=0,I=0,H=32)=>nt(N+Math.sin(M)*Math.cos(x)*S,O+Math.sin(x)*S,I+Math.cos(M)*Math.cos(x)*S,N,O,I,H),bn=(M,x,S)=>Math.sin(Math.PI*se(M,x,S)),Ve=(M,x)=>gn(M,x),qn=(M,x,S,N,O)=>{let I=se(x,O.k0,O.k1),H=O.vr*(Math.pow(I,1.15)+Math.max(0,x-O.k1)*.8);ft+=N*H+Math.max(0,x-(M.uu??x))*O.L*(x>O.k0?1:0),M.uu=x;let oe=Math.pow(se(x,O.k1,1),1.5)*O.h,de=ye(se(x,O.k1-.07,O.k1+.03))*O.b*(1-.35*se(x,.85,1));return M.g.position.set(0,O.y+oe+(oe<.05&&I>0?Math.sin(S*31)*.006:0)+Math.sin(de)*O.mg*(1-se(oe,0,3)),0),M.g.rotation.set(-de,0,.03*Math.sin(S*.8)*se(oe,2,20),"YXZ"),fe(M,ye(se(x,O.k1+.1,O.k1+.25)),O.geri),M.flap=(O.fl??.3)*(1-ye(se(x,O.k1+.2,O.k1+.35))),{v:H,h:oe}},Lt=(M,x,S,N,O)=>{let I=O.td,H=se(x,0,I),oe=O.H*Math.pow(1-H,1.4),de=x<I?O.va:O.va*(1-ye(se(x,I,I+.36)));ft+=N*de+Math.max(0,x-(M.uu??x))*O.L*(de/O.va),M.uu=x;let xe=x<I?pe(.02,O.b,ye(se(x,I-.14,I))):O.b*(1-ye(se(x,I+.03,I+.13)));M.g.position.set(0,O.y+oe+Math.sin(xe)*O.mg*(1-se(oe,0,3)),0),M.g.rotation.set(-xe,0,.05*Math.sin(S*.9)*(1-H),"YXZ"),fe(M,1-ye(se(x,0,.12)),O.geri),M.flap=.45*(1-ye(se(x,.88,1))),d.color.set("#fff3dc"),d.position.set(0,O.y+oe-.6,O.on),d.intensity=x<I+.25?70:0;let Ue=.5*bn(x,I-.005,I+.14);for(let[Ne,it]of[[0,O.gx],[1,-O.gx]])lt(Ne,ge.set(it,.4,-O.mg-9),j.set(it,.3,-O.mg),"#cfcfcf",1.1,1.6,Ue);return{v:de,h:oe,yer:x>=I}},C=M=>Math.round(M*3.6)+" km/sa",te=(M,x,S,N,O)=>{let I=x>.4&&x<.86;if(g.mode=I?3:0,g.kilit=I?.35+.65*ye(se(x,.46,.54)):0,M.g.visible=!I,me.visible=I,g.uzak=Math.max(1-Math.abs(x-.4)/.025,1-Math.abs(x-.86)/.025,0),l.position.y=I?0:-700,a.uAtis.value=I?1:0,a.uFog.value=I?12e-5:22e-5,!I)return ft+=O*36,k(M,30,S),M.g.position.set(0,Math.sin(S*.6)*.12,0),M.g.rotation.set(-.03,0,-.12+.05*Math.sin(S*.4),"YXZ"),M.n.Goz.rotation.y=.4*Math.sin(S*.7),x<.5?dt(Ve(x,[[0,1],[.25,.2],[.4,.12]]),Ve(x,[[0,.22],[.25,-.08],[.4,-.16]]),Ve(x,[[0,13.5],[.25,9],[.36,3.4],[.4,1]])*(x<.34?N:1),0,Ve(x,[[0,.1],[.3,-.1],[.38,-.46]]),Ve(x,[[0,0],[.28,.6],[.38,1.95]]),34):dt(2.6+.2*se(x,.86,1),.2,12.5*N,0,.1,0,34),x<.3?"Burnun alt\u0131ndaki kamera d\xF6n\xFCyor":"Kamera g\xF6r\xFCnt\xFCs\xFCne ge\xE7iliyor";Ht=ft=0;let H=.06*S+x*1.2,oe=se(x,.64,.84),de=oe>0;return dt(H,.62,430,0,1.5,0,pe(13,7,ye(se(x,.42,.56)))*(N>1?1.5:1)),t.position.x+=Math.sin(S*2.3)*.25,t.position.y+=Math.sin(S*3.1)*.2,Le.visible=!de,a.uKrater.value=ye(se(oe,0,.25)),vt(0,ge.set(0,0,0),oe,62),g.parla=de?Math.max(0,1-oe/.09):0,de?"\u0130sabet":x>.54?"Lazerle i\u015Faretlendi":"Hedef aran\u0131yor"},ae=0,ue=9,le=()=>ye(It(ue/1.2)),Re=(M,x)=>pe(M,x,le()),et={KAAN:["Gece pisti",{...He,t:"#0a1230",h:"#c2603a",sc:"#ff8a50",i:1.6,st:.5,hm:.45},(M,x,S,N,O)=>{fe(M,0),M.g.position.set(0,2.3,0),he(M,0);let I=.55+.2*Math.sin(S*1.7)*Math.sin(S*.9);return K(M,I*.6,S),d.color.set("#ff7a30"),d.position.set(0,2.6,-12),d.intensity=90+60*I,dt(Re(3.05,2.55)-1.6*ye(x)+.04*Math.sin(S*.13),Re(.02,.05)+.06*x,Re(24,34)*N+10*x,0,2.6+3.5*(1-x),-2*x,Re(46,34)),""}],HURJET:["\u015Eafak ge\xE7i\u015Fi",V,(M,x,S,N,O)=>(ft+=O*120,M.g.position.set(0,40+Math.sin(S*.6)*.3,0),M.g.rotation.set(-.03,0,-.35+.05*Math.sin(S*.5),"YXZ"),K(M,.45,S),dt(Re(.25,.55)+1.1*x+.03*Math.sin(S*.17),Re(-.05,.04),Re(22,30)*N,0,41.5+2*(1-x),0,Re(44,32)),"")],HURKUS:["Pervane",V,(M,x,S,N,O)=>(fe(M,0),M.g.position.set(0,1.78,0),he(M,1),T(M,Re(.15,1),O),dt(Re(.05,.35)+1.7*x+.03*Math.sin(S*.2),Re(.04,.08),Re(10,15)*N+4*x,0,1.9+1.5*(1-x),Re(2.5,0),Re(48,34)),"")],KIZILELMA:["Deniz \xFCst\xFC",{gemi:0},(M,x,S,N,O)=>(ft+=O*260,M.g.position.set(0,14+Math.sin(S*.7)*.25,0),M.g.rotation.set(-.02,0,.06*Math.sin(S*.45),"YXZ"),K(M,.5,S),dt(Re(-.15,.35)+2.2*x,Re(-.06,.02)+.05*x,Re(22,30)*N+6*x,0,15+2*(1-x),0,Re(46,32)),"")],AKINCI:["Bulutlar\u0131n \xFCst\xFC",{...ze.AKINCI,s:[-.85,.06,-.5],sc:"#ffa060",h:"#f0a878",t:"#1a2a5c",i:3},(M,x,S,N,O)=>(ft+=O*60,fe(M,1,!0),M.g.position.set(0,Math.sin(S*.5)*.3,0),M.g.rotation.set(-.02,0,.05*Math.sin(S*.3),"YXZ"),T(M,1,O),dt(Re(2.2,1.6)-1.2*x+.03*Math.sin(S*.1),Re(.02,.1)+.1*x,Re(22,34)*N+10*x,0,2+3*(1-x),0,Re(42,32)),"")],TB2:["G\xFCn bat\u0131m\u0131",{...He,y:-600,pist:0,dag:0},(M,x,S,N,O)=>(ft+=O*36,k(M,30,S),M.g.position.set(0,Math.sin(S*.6)*.12,0),M.g.rotation.set(-.03,0,-.1+.05*Math.sin(S*.4),"YXZ"),M.n.Goz.rotation.y=.5*Math.sin(S*.5),dt(Re(.4,.7)+1.6*x,Re(-.2,-.08)+.1*x,Re(11,17)*N+4*x,0,1.4*(1-x),Re(1.5,0),Re(46,34)),"")],ANKA3:["Y\u0131ld\u0131zlar\u0131n alt\u0131nda",rt,(M,x,S,N,O)=>(ft+=O*180,M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.02,0,.04*Math.sin(S*.35),"YXZ"),M.alev&&K(M,.35,S),dt(Re(.5,.9)+1.5*x,Re(-.45,-.22)+.2*x,Re(22,32)*N+8*x,0,2.5*(1-x),0,Re(46,34)),"")],AKSUNGUR:["Okyanus",ht,(M,x,S,N,O)=>(ft+=O*55,fe(M,1,!0),M.g.position.set(0,Math.sin(S*.5)*.25,0),M.g.rotation.set(-.02,0,.08+.05*Math.sin(S*.35),"YXZ"),T(M,1,O),dt(Re(-1.9,-1.4)+1.2*x+.03*Math.sin(S*.12),Re(0,.08)+.06*x,Re(32,44)*N+10*x,0,2+3*(1-x),0,Re(42,32)),"")]},Fe={KAAN:[["Kalk\u0131\u015F",V,(M,x,S,N,O)=>{he(M,1-ye(se(x,.02,.14)));let I=ye(se(x,.14,.22)),H=ye(se(x,.24,.3));K(M,I*.22+H*.78,S);let oe=qn(M,x,S,O,{y:2.3,vr:82,k0:.26,k1:.6,h:70,b:.19,mg:4.4,L:650});return d.position.set(0,M.g.position.y,-13),d.intensity=I*60+H*120,dt(Ve(x,[[0,.72],[.22,1.3],[.5,2.2],[.75,2.75],[1,3]]),Ve(x,[[0,.05],[.5,.05],[1,.1]]),Ve(x,[[0,16],[.22,21],[.6,27],[1,36]])*N,0,M.g.position.y-.4,0,34),x<.14?"Kanopi kapan\u0131yor":x<.25?"\u0130ki motor \xE7al\u0131\u015F\u0131yor":oe.h<.5?"Art yak\u0131c\u0131yla kalk\u0131\u015F ko\u015Fusu, "+C(oe.v):"Tak\u0131mlar g\xF6vdeye \xE7ekiliyor"}],["Kol u\xE7u\u015Fu",{t:"#0e3d86",h:"#9cc4e8",s:[.35,.7,.6],sc:"#fff6e6",i:4.2,z:2,a:"#7d98c0",b:"#f6f6f2",y:-700,f:8e-5,st:0,e:.9,hm:1.3,cir:.4},(M,x,S,N,O)=>{let I=ie("KAAN");ft+=O*230,K(M,.3,S),K(I,.3,S);let H=Ve(x,[[.45,0],[.58,-.9],[.84,-.9],[.97,0]]),oe=ye(se(x,.04,.4)),de=pe(-46,-15,oe),xe=pe(-13,-2.6,oe),Ue=pe(-70,-14,oe),Ne=Math.cos(H),it=Math.sin(H);return Ht+=O*H*80,M.g.position.set(0,Math.sin(S*.6)*.2,0),M.g.rotation.set(-.03,0,H,"YXZ"),I.g.position.set(de*Ne-xe*it,de*it+xe*Ne+Math.sin(S*.6+1)*.25,Ue),I.g.rotation.set(-.03,0,H+.08*Math.sin(S*.9)*(1-oe),"YXZ"),B(I,O),dt(Ve(x,[[0,2.75],[.4,2.4],[.65,1.9],[1,1.3]]),Ve(x,[[0,.16],[.5,.26],[1,.12]]),Ve(x,[[0,52],[.4,46],[1,56]])*N,-7,Ve(x,[[.4,-1],[.6,4],[.9,4],[1,0]]),-8,34),x<.4?"Kanat adam\u0131 sa\u011Fdan yakla\u015F\u0131yor":x<.5?"\u0130kili kol d\xFCzeni":"Birlikte sola d\xF6n\xFC\u015F"}],["Silah yuvas\u0131",{},(M,x,S,N,O)=>{ft+=O*260;let I=x,H=Ve(I,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),oe=ye(se(I,.38,.48))*(1-ye(se(I,.7,.78))),de=Math.pow(se(I,.84,1),2.2);M.g.position.set(0,Math.sin(S*.7)*.15,de*190),M.g.rotation.set(-.04-.16*ye(se(I,.84,.95)),0,H+Math.sin(S*.5)*.04,"YXZ"),Z(M,oe);let xe=se(I,.52,.7);return[["Gok",0],["Gok2",.18]].forEach(([Ue,Ne])=>{let it=M.n[Ue],mt=it.userData.p0,bt=It((xe-Ne)/(1-Ne));it.position.y=mt.y-3.2*ye(se(bt,0,.35))-bt*1.5,it.position.z=mt.z+Math.pow(se(bt,.28,1),2)*130}),K(M,.28+.72*ye(se(I,.8,.9)),S),d.position.set(0,0,-13+de*190),d.intensity=40+120*se(I,.8,.9),dt(Ve(I,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(S*.15)*.03,Ve(I,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),Ve(I,[[0,30],[.45,25],[.7,27],[1,34]])*N,0,0,0,32),I<.38?"Ters u\xE7u\u015Fa d\xF6n\xFCyor":I<.74?"G\xF6vde i\xE7i silah yuvas\u0131 "+(oe>.5?"a\xE7\u0131k, f\xFCzeler b\u0131rak\u0131ld\u0131":"a\xE7\u0131l\u0131yor"):"Art yak\u0131c\u0131 devrede"}],["Ses h\u0131z\u0131",{t:"#020b26",h:"#4f7fbf",s:[-.5,.25,.8],sc:"#ffe8c8",i:4,z:2,a:"#40567e",b:"#c9d6e8",y:-1500,f:5e-5,st:.6,e:.8,hm:1,cir:0},(M,x,S,N,O)=>{ft+=O*560;let I=Ve(x,[[0,.9],[.15,.97],[.33,1.02],[.45,1.12],[.92,1.8]]),H=ye(se(I,.955,.99))*(1-ye(se(I,1.03,1.1)));K(M,1,S),d.position.set(0,0,-13),d.intensity=160,M.g.position.set(0,Math.sin(S*.9)*.1,0),M.g.rotation.set(-.02,0,Math.PI*2*ye(se(x,.62,.8)),"YXZ"),_t.visible=H>.01,_t.material.uniforms.uK.value=H,_t.position.set(0,0,1.2),_t.rotation.copy(M.g.rotation),dt(Ve(x,[[0,.45],[.3,1.1],[.5,1.9],[.75,2.6],[1,2.95]]),Ve(x,[[0,.05],[.4,.12],[1,.17]]),Ve(x,[[0,30],[.3,17],[.5,18],[1,34]])*N,0,0,0,32);let oe=H*.12;return t.position.x+=Math.sin(S*47)*oe,t.position.y+=Math.sin(S*53)*oe,g.parla=bn(x,.3,.38)*.5,"Mach "+I.toFixed(2).replace(".",",")+(H>.3?", ses duvar\u0131nda buhar konisi":I>1.03?", sesten h\u0131zl\u0131":"")}]],HURJET:[["\u0130ki ki\u015Filik kokpit",{},(M,x,S,N,O)=>{ft+=O*140,M.g.position.set(0,Math.sin(S*.7)*.08,0),M.g.rotation.set(-.02,0,.04*Math.sin(S*.4),"YXZ"),K(M,.3,S);let I=[[0,[3.4,.5,11],[0,.2,6]],[.33,[2.3,1.5,5.6],[0,.9,3.3]],[.66,[-2,1.9,1.3],[0,.95,2.1]],[1,[-6,3.4,-9],[0,.6,1]]],H=de=>Ve(x,I.map(xe=>[xe[0],xe[1][de]])),oe=de=>Ve(x,I.map(xe=>[xe[0],xe[2][de]]));return nt(H(0)*N,H(1)*(N>1?1.2:1),H(2)*(N>1?1.25:1),oe(0),oe(1),oe(2),40),x<.4?"\xD6nde \xF6\u011Frenci pilot":x<.72?"Arkada e\u011Fitmen, daha y\xFCksekte oturur":"Tek motor, art yak\u0131c\u0131l\u0131"}],["Dumanla sekiz",{},(M,x,S,N,O)=>{ft+=O*20;let I=S*.62+x*5+.4;re(I),M.g.quaternion.setFromRotationMatrix(F),_e(I,M.g.position),ne(P,I),K(M,.35,S),d.position.copy(M.g.position).addScaledVector(q,-8),d.intensity=12;let H=ye(se(x,.3,.62))*(1-.12*ye(se(x,.8,1))),oe=M.g.position,de=pe(34,N>1?265:168,H);return fn=H,nt(pe(oe.x+10,0,H)+Math.sin(S*.1)*2,pe(oe.y-5,-22,H),pe(oe.z+de,de,H),pe(oe.x,0,H),pe(oe.y,2,H),pe(oe.z,0,H),pe(34,42,H)),H<.5?"K\u0131rm\u0131z\u0131 beyaz duman a\xE7\u0131ld\u0131":"G\xF6ky\xFCz\xFCne sekiz \xE7iziyor"}],["Takla",{t:"#1c4f9a",h:"#f2c79a",s:[.85,.25,.35],sc:"#ffdcb0",i:4,y:-260},(M,x,S,N,O)=>{let I=S*.5+x*4.2;return ce(I),M.g.quaternion.setFromRotationMatrix(F),M.g.position.copy(j),ne(A,I),K(M,.55,S),d.position.copy(j).addScaledVector(q,-8),d.intensity=20,nt(pe(250,190,x)*N,pe(40,95,x),pe(150,-60,x),0,be,0,40),"K\u0131rm\u0131z\u0131 beyaz takla, \xE7ap\u0131 "+be*2+" metre"}],["Al\xE7ak ge\xE7i\u015F",We,(M,x,S,N,O)=>{let I,H,oe=0,de=0,xe=130;if(x<.4)I=-520+x/.4*520,H=16;else if(x<.56){let Ne=(x-.4)/.16*Math.PI/2;I=xe*Math.sin(Ne),H=16+xe*(1-Math.cos(Ne)),oe=Ne}else I=xe,H=16+xe+(x-.56)*650,oe=Math.PI/2,de=ye(se(x,.62,.94))*Math.PI*4;M.g.position.set(0,H,I),M.g.rotation.set(-oe,0,de,"YXZ"),K(M,x>.38?1:.35,S),d.position.copy(M.g.position).add(ge.set(0,0,-7).applyQuaternion(M.g.quaternion)),d.intensity=x>.38?130:30;let Ue=M.g.position;return nt(38*N,2.2+Math.max(0,Ue.y-120)*.9,48,Ue.x,Ue.y,Ue.z,pe(42,26,ye(se(x,.5,1)))),x<.4?"Pistin 16 metre \xFCst\xFCnden ge\xE7i\u015F":x<.56?"Art yak\u0131c\u0131, dikine \xE7eki\u015F":"Dikine t\u0131rman\u0131rken tonoz"}]],HURKUS:[["Motor ve kalk\u0131\u015F",{},(M,x,S,N,O)=>{let I=x,H=se(I,.24,.56),oe=ye(se(I,.07,.2)),de=62*Math.pow(H,1.2);ft+=O*de+Math.max(0,I-(M.uu??I))*900*H,M.uu=I;let xe=Math.pow(se(I,.56,1),1.5)*46,Ue=ye(se(I,.5,.6))*(.17-.05*se(I,.8,1));return he(M,1-ye(se(I,0,.08))),M.g.position.set(0,1.78+xe+(H>0&&xe<.01?Math.sin(S*31)*.008:0),0),M.g.rotation.set(-Ue,0,.03*Math.sin(S*.8)*se(xe,2,20)-.22*ye(se(I,.82,1)),"YXZ"),xe<.4&&(M.g.position.y+=Math.sin(Ue)*.35),fe(M,ye(se(I,.68,.84))),M.flap=.25*(1-ye(se(I,.72,.86))),T(M,oe,O),dt(Ve(I,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),Ve(I,[[0,.05],[.5,.06],[.75,0],[1,-.02]]),Ve(I,[[0,11.5],[.3,16],[.56,17],[1,21]])*N,0,1.5+xe*.985,0,36),I<.08?"Kanopi kapan\u0131yor":I<.24?oe<.95?"Motor \xE7al\u0131\u015F\u0131yor":"Kalk\u0131\u015Fa haz\u0131r":xe<.3?"H\u0131z "+C(de):"\u0130rtifa "+Math.round(xe)+" m"}],["Akrobasi",{y:-300,pist:0,s:[.7,.3,.5]},(M,x,S,N,O)=>{ft+=O*75,T(M,1,O);let I=Math.PI*2*ye(se(x,.08,.34)),H=se(x,.42,.92)*Math.PI*2,oe=40;M.g.position.set(0,oe*(1-Math.cos(H))+Math.sin(S*.7)*.2,oe*Math.sin(H)),M.g.rotation.set(-H,0,I,"YXZ");let de=ye(se(x,.34,.46)),xe=M.g.position;return dt(pe(Ve(x,[[0,2.5],[.34,2]]),1.57,de),pe(.12,.08,de),pe(22,96,de)*N,0,pe(xe.y,oe,de),pe(xe.z,0,de),pe(34,42,de)),x<.36?"Tonoz: kanat\xE7\u0131klar tam a\xE7\u0131k":"Takla"}],["Roket at\u0131\u015F\u0131",{y:0,pist:0,s:[.6,.55,.45]},(M,x,S,N,O)=>{me.visible=!0,Le.visible=x<.6,a.uAtis.value=1,a.uKrater.value=ye(se(x,.6,.7)),T(M,1,O);let I=Math.min(x,.55)*700,H=M.g.position;H.set(0,170-.311*I,-520+.95*I);let oe=-.32;if(x>.55){let Ue=x-.55;H.z+=Ue*300,H.y+=Ue*Ue*900,oe=pe(-.32,.35,ye(se(x,.55,.75)))}M.g.rotation.set(-oe,0,0,"YXZ");let de=se(x,.42,.6);if(x>.42){M.n.CiritL.visible=M.n.CiritR.visible=!1;let Ue=j.set(0,170-.311*294,-520+.95*294);for(let[Ne,it]of[[0,2.2],[1,-2.2]]){let mt=ge.set(it*(1-de),pe(Ue.y-1,1,de),pe(Ue.z,0,de));lt(Ne,Tt(it,Ue.y-1,Ue.z),mt,"#e7e3dc",1,2.4,.55*(1-ye(se(x,.8,1))))}d.position.set(0,pe(Ue.y,1,de),pe(Ue.z,0,de)),d.intensity=de<1?60:0}vt(0,ge.set(0,0,0),se(x,.6,.86),70),vt(1,j.set(7,0,4),se(x,.62,.9),48),g.parla=bn(x,.6,.64)*.6;let xe=ye(se(x,.45,.58));return nt(pe(H.x-16*N,150*N,xe),pe(H.y+5,26,xe),pe(H.z-20*N,-70,xe),pe(H.x,0,xe),pe(H.y-2,8,xe),pe(H.z+12,-20,xe),pe(38,40,xe)),x<.42?"Hedefe dal\u0131\u015F":x<.6?"C\u0130R\u0130T roketleri ate\u015Flendi":"\u0130sabet"}],["\u0130ni\u015F",He,(M,x,S,N,O)=>{let I=Lt(M,x,S,O,{y:1.78,va:42,H:30,td:.5,b:.12,mg:.35,L:500,on:4,gx:1.5});return T(M,1-.6*se(x,.6,1),O),he(M,ye(se(x,.88,1))),dt(Ve(x,[[0,.3],[.5,.85],[1,1.7]]),Ve(x,[[0,.03],[.5,.06],[1,.12]]),Ve(x,[[0,26],[.5,17],[1,13]])*N,0,1.5+I.h*.95,0,36),I.yer?I.v>2?"Tekerlekler pistte, "+C(I.v):"Kanopi a\xE7\u0131l\u0131yor":"Flaplar ve tak\u0131mlar a\xE7\u0131k, "+Math.round(I.h)+" m"}]],KIZILELMA:[["Gemiden kalk\u0131\u015F",{},(M,x,S,N,O)=>{let I=x,H=se(I,.14,.56),oe=152*(1-Math.pow(H,1.9)),de=se(I,.56,1),xe=-oe,Ue=20+1.95,Ne=0,it=oe+1;if(it<44){let bt=1-it/44;Ue+=5.2*bt*bt,Ne=Math.atan(10.4*bt/44)}de>0&&(xe=de*210+de*de*260,Ue+=de*48-11*Math.sin(Math.min(1,de*3)*Math.PI)*.12,Ne=pe(.235,.12,ye(de))),M.g.position.set(8,Ue,xe),M.g.rotation.set(-Ne,0,-.35*ye(se(de,.35,.8)),"YXZ"),fe(M,ye(se(de,.12,.42)),!0),M.flap=.3*(1-de);let mt=.12+.88*ye(se(I,.08,.2));if(K(M,mt,S),d.position.set(8,Ue+.4,xe-9.5),d.intensity=mt*80,I<.36){let bt=ye(se(I,0,.36));nt(8+pe(13,-5,bt)*N,Ue+pe(1.4,3.4,bt)*N,xe+pe(17,-21,bt)*N,8,Ue+.3,xe+pe(0,9,bt),38)}else{let bt=ye(se(I,.36,.62)),xt=ye(se(I,.55,.7)),ii=pe(8-5*N,44,bt),Kn=pe(Ue+3.4*N,31,bt),gi=pe(xe-21*N,34,bt),zi=1+.45*se(I,.8,1);nt(pe(ii,8+19*N*zi,xt),pe(Kn,Ue+4,xt),pe(gi,xe+17*N*zi,xt),8,pe(Ue,Ue+.3,xt),xe+pe(9*(1-bt),0,xt),pe(38,36,bt))}return de>0?"U\xE7u\u015F g\xFCvertesinden ayr\u0131ld\u0131":H>0?"Kalk\u0131\u015F ko\u015Fusu, "+Math.round(oe)+" m kald\u0131":"TCG Anadolu g\xFCvertesi (temsili)"}],["KAAN ile kol u\xE7u\u015Fu",{z:1,a:"#073a52",b:"#eef3f5",y:-220,gemi:0,s:[.5,.6,.55],sc:"#fff2e0",t:"#1d5aa0",h:"#b9d4ea"},(M,x,S,N,O)=>{let I=ie("KAAN");ft+=O*210,K(M,.25,S),K(I,.3,S);let H=ye(se(x,.05,.45));return M.g.position.set(pe(-34,-17,H),pe(-9,-1.5,H)+Math.sin(S*.7)*.2,pe(-60,-11,H)),M.g.rotation.set(-.03,0,.25*Math.sin(Math.PI*se(x,.1,.45)),"YXZ"),I.g.position.set(0,Math.sin(S*.6)*.2,0),I.g.rotation.set(-.03,0,.03*Math.sin(S*.5),"YXZ"),B(I,O),dt(Ve(x,[[0,2.8],[.45,2.6],[.75,3.5],[1,4.1]]),Ve(x,[[0,.2],[.5,.3],[1,.14]]),Ve(x,[[0,58],[.5,46],[1,44]])*N,-8,0,-5,34),x<.45?"Pilotlu KAAN\u2019\u0131n kanad\u0131na giriyor":"\u0130nsanl\u0131 ve insans\u0131z birlikte (temsili)"}],["Deniz \xFCst\xFCnde al\xE7ak u\xE7u\u015F",{z:1,a:"#04222f",b:"#e9ddd0",y:-12,gemi:0,s:[.7,.12,.55]},(M,x,S,N,O)=>(ft+=O*300,K(M,.6,S),M.g.position.set(0,Math.sin(S*1.3)*.15,0),M.g.rotation.set(-.02,0,.05*Math.sin(S*.6),"YXZ"),lt(0,Tt(0,-10.6,-80),Tt(0,-10.9,-7),"#e6edf2",2.4,7,.38),lt(1,Tt(3,-10.9,-60),Tt(1.2,-11.1,-9),"#dfe7ee",1.4,4,.25),dt(Ve(x,[[0,.55],[.5,1.5],[1,2.6]]),Ve(x,[[0,-.02],[.5,.03],[1,.08]]),Ve(x,[[0,22],[.5,15],[1,26]])*N,0,-1,0,34),"Dalgalar\u0131n 12 metre \xFCst\xFCnde")],["Keskin d\xF6n\xFC\u015F",{z:2,a:"#2a3566",b:"#f3ab8c",y:-600,gemi:0,st:.3},(M,x,S,N,O)=>{ft+=O*240;let I=Ve(x,[[.15,0],[.3,-1.35],[.8,-1.35],[.95,0]]),H=ye(se(x,.28,.38))*(1-ye(se(x,.78,.9)));Ht+=O*H*120,M.g.position.set(0,Math.sin(S*.8)*.15,0),M.g.rotation.set(-.06-H*.12,0,I,"YXZ"),M.el=H*.28,K(M,.4+H*.6,S),M.g.updateMatrixWorld();for(let[oe,de]of[[0,1],[1,-1]]){let xe=M.g.localToWorld(j.set(5*de,0,-4.4));lt(oe,ge.copy(xe).add(ee.set(0,0,-55)),xe,"#fff",.7,.8,.45*H)}return dt(Ve(x,[[0,2.9],[.3,2.6],[.7,2.1],[1,1.6]]),Ve(x,[[0,.15],[.4,.35],[1,.2]]),Ve(x,[[0,30],[.5,26],[1,32]])*N,0,0,0,34),H>.5?"Keskin d\xF6n\xFC\u015F, kanat u\xE7lar\u0131nda buhar":"Kanard y\xFCzeyleri burnu \xE7eviriyor"}]],AKINCI:[["Kalk\u0131\u015F",V,(M,x,S,N,O)=>{let I=ye(se(x,0,.2));T(M,I,O);let H=qn(M,x,S,O,{y:1.9,vr:55,k0:.2,k1:.62,h:40,b:.12,mg:2.4,L:420,geri:!0});return M.n.Goz.rotation.y=.5*Math.sin(S*.5),dt(Ve(x,[[0,.55],[.3,1.1],[.6,1.9],[1,2.6]]),Ve(x,[[0,.08],[.6,.06],[1,.1]]),Ve(x,[[0,24],[.4,28],[1,38]])*N,0,M.g.position.y,0,36),x<.2?"Pervaneler d\xF6n\xFCyor":H.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+C(H.v):"Tak\u0131mlar motor g\xF6vdelerine \xE7ekiliyor"}],["Rekor irtifa",{},(M,x,S,N,O)=>{let I=x;return ft+=O*70,k(M,26,S),M.g.position.set(0,Math.sin(S*.5)*.25,0),M.g.rotation.set(-.035,0,.1*Math.sin(S*.22)+Ve(I,[[.3,0],[.5,-.16],[.75,0]]),"YXZ"),M.n.Goz.rotation.y=1.3*Math.sin(S*.5),Me.visible=!0,Me.position.set(0,.1,5.2),Me.material.uniforms.uI.value=ye(se(I,.36,.5)),dt(Ve(I,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(S*.2),Ve(I,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),Ve(I,[[0,22],[.4,25],[.65,40],[1,26]])*N,0,.4,Ve(I,[[.3,0],[.62,9],[1,0]]),32),(I>.36&&I<.8?"Radar \xF6n\xFCn\xFC tar\u0131yor \xB7 ":"")+"\u0130rtifa "+Math.round(pe(9e3,13752,ye(se(I,.05,.8)))).toLocaleString("tr-TR")+" m"+(I>.8?" (rekor)":"")}],["F\xFCze at\u0131\u015F\u0131",{y:-900},(M,x,S,N,O)=>{ft+=O*70,k(M,26,S),M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),M.g.updateMatrixWorld();let I=M.n.Yuk0L,H=I.userData.p0,oe=se(x,.22,.4),de=se(x,.38,1);I.position.set(H.x,H.y-4.5*oe*oe-de*8,H.z+Math.pow(de,1.7)*1100);let xe=I.getWorldPosition(Tt(0,0,0));if(de>0){let Ne=I.parent.localToWorld(Tt(H.x,H.y-4.5,H.z));lt(0,Ne,xe,"#e9e6e0",1.3,3,.5),d.position.copy(xe),d.intensity=70}let Ue=ye(se(x,.38,.62));return dt(pe(Ve(x,[[0,2.2],[.3,1.4]]),3.02,Ue),Ve(x,[[0,.12],[.35,.04],[1,.1]]),pe(Ve(x,[[0,28],[.3,18]]),46,Ue)*N,pe(0,xe.x,Ue),pe(0,xe.y,Ue),pe(0,xe.z,Ue),34),x<.22?"Kanat alt\u0131nda uzun menzilli f\xFCze":x<.4?"F\xFCze b\u0131rak\u0131ld\u0131":"Motoru ate\u015Flendi (temsili)"}],["Gece devriyesi",rt,(M,x,S,N,O)=>(ft+=O*70,k(M,26,S),M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.03,0,.06*Math.sin(S*.25),"YXZ"),M.n.Goz.rotation.y=Math.sin(S*.3),dt(pe(-.6,-2.5,ye(x))+.02*Math.sin(S*.2),Ve(x,[[0,.1],[.5,.22],[1,.08]]),Ve(x,[[0,30],[.5,24],[1,32]])*N,0,.4,0,32),"U\xE7u\u015Fun "+Math.round(pe(14,24,x))+". saati, \xE7akar \u0131\u015F\u0131klar yan\u0131yor")]],TB2:[["Kalk\u0131\u015F",We,(M,x,S,N,O)=>{let I=ye(se(x,0,.16));T(M,I,O);let H=qn(M,x,S,O,{y:.98,vr:34,k0:.16,k1:.55,h:30,b:.1,mg:.55,L:300,fl:.3});return dt(Ve(x,[[0,.9],[.3,1.4],[.6,2.2],[1,2.7]]),Ve(x,[[0,.1],[.6,.08],[1,.14]]),Ve(x,[[0,11],[.4,14],[1,22]])*N,0,M.g.position.y,0,36),x<.16?"\u0130tici pervane d\xF6n\xFCyor":H.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+C(H.v):"Yer kontrol istasyonundan y\xF6netiliyor"}],["Devriye",{},(M,x,S,N,O)=>te(M,x*.4,S,N,O)],["Kamera g\xF6r\xFCnt\xFCs\xFC",{},(M,x,S,N,O)=>te(M,.4+x*.46,S,N,O)],["\u0130ni\u015F",He,(M,x,S,N,O)=>{T(M,1-.7*se(x,.6,1),O);let I=Lt(M,x,S,O,{y:.98,va:30,H:24,td:.52,b:.1,mg:.55,L:300,on:1.5,gx:.55});return dt(Ve(x,[[0,.35],[.5,1],[1,2.1]]),Ve(x,[[0,.05],[.5,.08],[1,.16]]),Ve(x,[[0,15],[.5,11],[1,10]])*N,0,.7+I.h*.95,0,36),I.yer?"Pistte, "+C(I.v):"Otomatik ini\u015F, "+Math.round(I.h)+" m"}]],ANKA3:[["U\xE7an kanat",{t:"#123f86",h:"#a7c8e8",s:[.3,.8,.4],sc:"#fff4e4",i:4.2,z:2,a:"#6d88b2",b:"#f2f2ee",y:-650,f:1e-4,st:0,e:.85,hm:1.3,cir:.4},(M,x,S,N,O)=>(ft+=O*120,M.g.position.set(0,Math.sin(S*.6)*.1,0),M.g.rotation.set(-.02,0,.3*Math.sin(x*Math.PI*2),"YXZ"),Z(M,0),dt(pe(-.4,2.7,ye(x)),Ve(x,[[0,.45],[.5,1],[1,.35]]),Ve(x,[[0,20],[.5,24],[1,19]])*N,0,0,0,34),x<.5?"Dikey kuyruk yok, y\xF6n\xFC arka kenardaki y\xFCzeyler verir":"Hava giri\u015Fi s\u0131rtta, a\u015Fa\u011F\u0131dan g\xF6r\xFCnmez")],["Radar dalgalar\u0131",{},(M,x,S,N,O)=>{let I=x;return ft+=O*120,M.g.position.set(0,Math.sin(S*.6)*.1,0),M.g.rotation.set(-.02,0,.07*Math.sin(S*.35),"YXZ"),Z(M,0),Se.visible=!0,Se.material.uniforms.uI.value=ye(se(I,.22,.38))*(1-ye(se(I,.86,.97))),dt(Ve(I,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),Ve(I,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),Ve(I,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*N,0,0,Ve(I,[[.3,0],[.6,7],[.85,5],[1,0]]),34),I<.25?"Gece, kuyruksuz g\xF6vde":"Radar dalgalar\u0131 yana sa\xE7\u0131l\u0131yor"}],["Al\xE7ak irtifa",{t:"#24407a",h:"#f0a060",s:[.8,.12,-.4],sc:"#ffb070",i:3.4,z:3,a:"#3a3a22",b:"#8c7a50",y:-55,f:4e-4,st:.1,e:.6,hm:.8,cir:.5,dag:1},(M,x,S,N,O)=>{ft+=O*230;let I=.55*Math.sin(S*.9+x*6);return Ht+=O*I*80,M.g.position.set(0,Math.sin(S*.9)*1.2,0),M.g.rotation.set(-.02,0,I,"YXZ"),dt(Ve(x,[[0,2.8],[.5,2.3],[1,.5]]),Ve(x,[[0,.06],[.5,.16],[1,.05]]),Ve(x,[[0,22],[.5,18],[1,26]])*N,0,0,0,36),"Yere 55 metre: radar\u0131n alt\u0131nda"}],["\u0130\xE7 yuvadan bomba",{t:"#24497f",h:"#e9b98c",s:[.5,.4,.6],sc:"#ffd9b0",i:3.8,z:3,a:"#4a5030",b:"#a3956a",y:-420,f:25e-5,st:0,e:.7,hm:1.1,cir:.5,dag:1},(M,x,S,N,O)=>{let I=M.g.position;I.set(0,Math.sin(S*.6)*.1,x*500),M.g.rotation.set(-.02,0,0,"YXZ"),Z(M,ye(se(x,.08,.18))*(1-ye(se(x,.42,.52))));let H=M.n.Bomb,oe=H.userData.p0,de=se(x,.2,.72);H.position.set(oe.x,oe.y-420*de*de,oe.z-de*40),H.rotation.x=de*.5,M.g.updateMatrixWorld();let xe=H.getWorldPosition(Tt(0,0,0)),Ue=Tt(0,-420,.72*500+oe.z-40);vt(0,Ue,se(x,.72,.97),150),vt(1,Tt(10,-420,Ue.z+8),se(x,.74,.99),100),g.parla=bn(x,.72,.76)*.5;let Ne=ye(se(x,.3,.62)),it=x<.72?xe:Ue;return nt(pe(I.x+16*N,60*N,Ne),pe(I.y+3,I.y-80,Ne),pe(I.z-6,I.z-60,Ne),pe(I.x,it.x,Ne),pe(I.y,it.y,Ne),pe(I.z,it.z,Ne),pe(34,30,Ne)),x<.2?"G\xF6vde i\xE7i yuva a\xE7\u0131l\u0131yor":x<.72?"Bomba d\xFC\u015F\xFCyor":"Hedef vuruldu"}]],AKSUNGUR:[["Kalk\u0131\u015F",V,(M,x,S,N,O)=>{let I=ye(se(x,0,.2));T(M,I,O);let H=qn(M,x,S,O,{y:1.8,vr:48,k0:.2,k1:.62,h:40,b:.1,mg:3.1,L:420,geri:!0});return M.n.Goz.rotation.y=.4*Math.sin(S*.5),dt(Ve(x,[[0,.6],[.3,1.1],[.6,1.9],[1,2.6]]),Ve(x,[[0,.1],[.6,.07],[1,.12]]),Ve(x,[[0,26],[.4,30],[1,40]])*N,0,M.g.position.y,0,36),x<.2?"\u0130ki dizel motor \xE7al\u0131\u015F\u0131yor":H.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+C(H.v):"Tak\u0131mlar kiri\u015Flere \xE7ekiliyor"}],["50 saat",{},(M,x,S,N,O)=>{let I=x;ft+=O*55,k(M,26,S);let H=It(I*1.12-.05)*50,oe=(H+8)%24,de=(oe-6)/12*Math.PI,xe=Math.sin(de)*.95;M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.03,0,.08*Math.sin(S*.25),"YXZ"),M.n.Goz.rotation.y=Math.sin(S*.4);let Ue=1;for(;Ue<Ot.length-1&&xe>Ot[Ue][0];)Ue++;let Ne=Ot[Ue-1],it=Ot[Ue],mt=It((xe-Ne[0])/(it[0]-Ne[0]));n.uTop.value.set(Ne[1]).lerp(Y.set(it[1]),mt),n.uHor.value.set(Ne[2]).lerp(Y.set(it[2]),mt),Pe.set(Ne[3]).lerp(Y.set(it[3]),mt);let bt=xe<-.05;$t=bt,Oe.set(Math.cos(de)*.8*(bt?-1:1),bt?.5:Math.max(xe,.03),.55).normalize(),n.uSunC.value.copy(Pe).multiplyScalar(bt?.25:1),h.color.copy(Pe),h.intensity=pe(Ne[4],it[4],mt),r.visible=!0,r.material.uniforms.uI.value=pe(Ne[5],it[5],mt),u.color.copy(n.uTop.value).lerp(Y.set("#fff"),.2),u.intensity=pe(.45,1.1,It(xe+.4));for(let xt of m)xt.envMapIntensity=xt.userData.e*pe(.22,.65,It(xe*2+.5));return a.uA.value.set("#052a3c").multiplyScalar(pe(.15,1,It(xe*2+.5))),a.uB.value.set("#e8eef0").multiplyScalar(pe(.1,1,It(xe*2+.5))),dt(pe(.75,-.65,ye(I))+.02*Math.sin(S*.2),Ve(I,[[0,.1],[.5,.24],[1,.06]]),Ve(I,[[0,29],[.5,32],[1,26]])*N,0,.5,-.5,32),"U\xE7u\u015Fun "+Math.round(H)+". saati, yerel saat "+String(Math.floor(oe)).padStart(2,"0")+".00"}],["Denizalt\u0131 arama",{...ht,y:-300,s:[.3,.5,-.7],t:"#3d5a7a",h:"#c4ccd2",sc:"#f2f0ea",i:3},(M,x,S,N,O)=>{k(M,26,S);let I=M.g.position;I.set(0,Math.sin(S*.5)*.2,x*700-150),M.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),M.g.updateMatrixWorld();let H=M.n.SonoL,oe=Tt(H.userData.p0.x,-1,.15*700-150+H.userData.p0.z),de=se(x,.15,.55);H.visible=x<.15,at.visible=x>=.15&&de<1;let xe=at.position.set(oe.x,oe.y-299*(1-Math.pow(1-de,1.7)),oe.z+18*de);at.children[1].visible=de>.08;let Ue=Math.max(0,(x-.55)*42);vt(0,Tt(xe.x,-300,xe.z),se(x,.55,.66),16,1),a.uHalka.value.set(xe.x,xe.z,x>.55?Ue:0),a.uDz.value=ye(se(x,.72,.92));let Ne=ye(se(x,.12,.3)),it=ye(se(x,.5,.7)),mt=Tt(pe(I.x,xe.x,Ne),pe(I.y,xe.y,Ne),pe(I.z,xe.z,Ne));return it>0&&(mt.y=pe(mt.y,-300,it),mt.x+=20*it,mt.z-=20*it),nt(mt.x+pe(pe(24,-14,Ne),60,it)*N,mt.y+pe(pe(6,8,Ne),150,it),mt.z+pe(pe(-26,22,Ne),-160,it)*N,mt.x,mt.y,mt.z,pe(36,42,it)),x<.15?"Sonar \u015Famand\u0131ras\u0131 b\u0131rak\u0131l\u0131yor":x<.55?"Para\u015F\xFCtle denize iniyor":x<.72?"Sonar suyun alt\u0131n\u0131 dinliyor":"Denizalt\u0131 izi bulundu (temsili)"}],["Hedef tekne",{...ht,s:[.6,.35,.6],t:"#1d4f8e",h:"#e7c6a0",sc:"#ffe2bc"},(M,x,S,N,O)=>{k(M,26,S);let I=M.g.position;I.set(0,Math.sin(S*.5)*.2,x*400-180),M.g.rotation.set(-.03,0,.04*Math.sin(S*.3),"YXZ"),M.g.updateMatrixWorld();let H=Tt(30,-260,520-x*60);At.visible=x<.57,At.position.copy(H),At.rotation.y=Math.PI,lt(1,Tt(H.x,-259.5,H.z+70),Tt(H.x,-259.6,H.z+12),"#eef3f5",1.6,5,.3*(x<.57?1:0));let oe=M.n.Mam0L,de=oe.userData.p0,xe=se(x,.25,.56),Ue=oe.parent.localToWorld(Tt(de.x,de.y,de.z));x>=.25&&(oe.visible=!1);let Ne=Tt(0,0,0);if(x>.25){let xt=Tt(de.x*1,-.6,-80+de.z);Ne.set(pe(xt.x,H.x,xe),pe(xt.y,H.y+2,Math.pow(xe,1.4)),pe(xt.z,H.z,xe)),lt(0,xt,Ne,"#e7e3dc",1,2.2,.5*(1-ye(se(x,.75,1)))),xe<1&&(d.position.copy(Ne),d.intensity=60)}vt(0,H,se(x,.56,.86),60),vt(1,Tt(H.x+6,-260,H.z-4),se(x,.57,.9),55,1),g.parla=bn(x,.56,.6)*.5;let it=ye(se(x,.22,.4)),mt=ye(se(x,.5,.62)),bt=x<.25?I:Ne.y?Ne:H;if(x<.25)dt(2.3,.12,36*N,I.x,I.y,I.z,34);else{let xt=ye(se(x,.25,.32)),ii=j.copy(Ne).lerp(H,.82);nt(pe(I.x+30,H.x+90*N,xt),pe(I.y+10,H.y+28,xt),pe(I.z-40,H.z+80,xt),pe(I.x,ii.x,xt),pe(I.y,ii.y,xt),pe(I.z,ii.z,xt),pe(34,46,xt))}return x<.25?"Hedef tekne tespit edildi":x<.56?"Ak\u0131ll\u0131 m\xFChimmat yolda":"\u0130sabet"}]]},je=i?40:72,st=new il().copy(new Zt(1,1));st.instanceCount=je;{let M=new Float32Array(je*4),x=new Float32Array(je),S=Pn(31);for(let N=0;N<je;N++)M[N*4]=(S()-.5)*1800,M[N*4+1]=-90+S()*230,M[N*4+2]=(S()-.5)*3600,M[N*4+3]=60+S()*130,x[N]=S();st.setAttribute("o",new oi(M,4)),st.setAttribute("r",new oi(x,1))}let pt={uSh:{value:Tt(0,0,0)},uL:{value:1},uSunC:n.uSunC,uHor:n.uHor,uTop:n.uTop,uT:n.uT},ut=new Ze(st,new Et({transparent:!0,depthWrite:!1,uniforms:pt,vertexShader:`attribute vec4 o;attribute float r;uniform vec3 uSh;varying vec2 v;varying float a,sd;
      void main(){vec3 c=o.xyz;c.x=mod(c.x-uSh.x+900.,1800.)-900.;c.z=mod(c.z-uSh.z+1800.,3600.)-1800.;c.y+=uSh.y;float s=o.w;
      vec4 m=modelViewMatrix*vec4(c,1.);m.xy+=position.xy*s*vec2(1.7,1.);v=uv;sd=r;float d=-m.z;
      a=smoothstep(s*.25,s*1.2,d)*smoothstep(1800.,1100.,abs(c.z))*smoothstep(900.,600.,abs(c.x))*smoothstep(s*.45+18.,s*.8+40.,length(c));gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying float a,sd;uniform vec3 uSunC,uHor,uTop;uniform float uL,uT;${Hs}
      void main(){vec2 q=v*2.-1.;float n=fb(q*1.6+sd*17.+vec2(uT*.01,0.))*.62+fb(q*4.2+sd*5.)*.38;float d=length(q*vec2(1.,1.25)-vec2(0.,.1));
      float al=smoothstep(1.,.3,d+(n-.5)*1.05)*a*.8;if(al<.01)discard;float lit=clamp(.45+q.y*.5+(n-.5)*.7,0.,1.);
      vec3 c=mix(uHor*.62+uTop*.1,uSunC*1.05+uTop*.06,lit)*uL;gl_FragColor=vec4(c,al);}`}));ut.frustumCulled=!1,ut.renderOrder=1,ut.visible=!1,e.add(ut);let Vt=mi({gear:!0,tanks:!1,bombs:!1,flame:!0});Vt.visible=!1,e.add(Vt);let Sn=Qn("#0b0b0d"),an={uEye:{value:Tt(0,0,0)},uCx:{value:new Ce},uL:{value:1},uBg:{value:Sn},uYan:{value:1}},Un=new Ze(new Pr(160,96).rotateX(-Math.PI/2),new Et({uniforms:an,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec3 uEye,uBg;uniform vec2 uCx;uniform float uL,uYan;${Hs}
      void main(){vec2 p=w.xz,d=p-uCx;float r=length(d);vec3 v=normalize(uEye-w);
      float bx=p.x-floor(p.x/44.+.5)*44.,fw=.012+length(uEye-w)*.0011;
      // epoksi boyal\u0131 beton: hafif dalgal\u0131 ton, lastik izi ve ya\u011F lekesi, 5,5 m'de bir derz
      vec3 b=vec3(.215,.222,.214)*(.8+.2*n2(p*.22))*(.93+.07*n2(p*3.1))*(.96+.04*n2(p*17.));
      b*=1.-.34*smoothstep(.6,.82,n2(p*.19+5.))*(.55+.45*n2(p*1.9));
      b*=1.-.22*smoothstep(.07,.0,abs(fract(bx*.09+n2(p*.05)*.6)-.5)-.44)*step(-20.,p.y)*smoothstep(.55,.75,n2(p*.08+2.));
      vec2 g=abs(fract(p/5.5)-.5)*5.5;b*=1.-.3*smoothstep(fw+.02,0.,min(g.x,g.y));
      // ba\u011Flama halkalar\u0131
      vec2 tq=(fract(p/11.+.5)-.5)*11.;float tl=length(tq);b*=1.-.6*smoothstep(.035+fw,0.,abs(tl-.14))-.4*smoothstep(.1,.0,tl);
      // sar\u0131 boya: park yerinin orta \xE7izgisi, park yeri s\u0131n\u0131r\u0131 (\xE7ift \xE7izgi), duvar dibinde sar\u0131-siyah \u015Ferit
      vec3 Y=vec3(.70,.52,.06)*(.86+.14*n2(p*6.));float ln=smoothstep(.08+fw,.06,abs(bx))*step(-23.,p.y)*step(p.y,30.)*step(.22,fract(p.y/3.));
      float ed=min(abs(abs(bx)-21.45),abs(abs(bx)-20.95));ln=max(ln,smoothstep(.07+fw,.05,ed)*step(-24.5,p.y));
      ln=max(ln,smoothstep(.09+fw,.07,abs(p.y-16.))*step(abs(bx),3.));
      b=mix(b,Y,ln*.9*(.8+.2*n2(p*2.3)));
      float hz=step(-26.6,p.y)*step(p.y,-25.);b=mix(b,mix(vec3(.025),Y,step(.5,fract((p.x-p.y)*.4))),hz*.95);
      b*=.5+.5*smoothstep(-27.,-20.,p.y);
      float pool=exp(-r*r/(2.*22.*22.))+.35*exp(-r*r/(2.*70.*70.));
      // tavan lambalar\u0131n\u0131n yans\u0131mas\u0131: her park yerinde \xFC\xE7 s\u0131ra, 14 m y\xFCkseklikte
      vec3 R=reflect(-v,vec3(0.,1.,0.));vec2 q=p+R.xz*(14./max(R.y,.06));q.x-=floor(q.x/44.+.5)*44.;float s=0.;
      for(int i=-1;i<=1;i++){float x=q.x-float(i)*9.;s+=smoothstep(1.4,.3,abs(x))*smoothstep(24.,20.,abs(q.y+2.));}
      float fr=.04+.5*pow(1.-max(v.y,0.),4.);float bl=.5+.5*n2(p*1.3);
      vec3 c=b*(.24+.82*pool)*uL+vec3(1.,.96,.9)*s*fr*bl*uL*uYan;
      gl_FragColor=vec4(mix(c,c*.35,smoothstep(60.,170.,r)),1.);}`}));Un.renderOrder=-8,Un.visible=!1,e.add(Un);let Gt=new St;Gt.visible=!1,e.add(Gt);{let H=Pn(31),oe=ot=>new ln({roughness:.8,...ot}),de=(ot,yt,Rt,Ct,Bt,Xr)=>{let qr=new Ze(new Zt(ot,yt),Xr);return qr.position.set(Rt,Ct,Bt),Gt.add(qr),qr},xe=(ot,yt,Rt,Ct,Bt,Xr,qr)=>{let Ll=new Ze(new on(ot,yt,Rt),qr);return Ll.position.set(Ct,Bt,Xr),Gt.add(Ll),Ll},Ue=un(1024,512,(ot,yt,Rt)=>{for(let Ct=0;Ct<64;Ct++){let Bt=ot.createLinearGradient(Ct*16,0,Ct*16+16,0);Bt.addColorStop(0,"#3b4047"),Bt.addColorStop(.35,"#6c737c"),Bt.addColorStop(.6,"#5d636c"),Bt.addColorStop(1,"#33373d"),ot.fillStyle=Bt,ot.fillRect(Ct*16,0,16,Rt)}for(let Ct=0;Ct<380;Ct++)ot.fillStyle=`rgba(24,20,16,${.03+.07*H()})`,ot.fillRect(H()*yt,H()*Rt,2+H()*5,50+H()*220);for(let Ct=0;Ct<60;Ct++)ot.fillStyle=`rgba(120,90,60,${.04+.05*H()})`,ot.fillRect(H()*yt,Rt*.75+H()*Rt*.25,3+H()*8,20+H()*80)},{repeat:!0});Ue.repeat.set(572/16,1);let Ne=un(1024,256,(ot,yt,Rt)=>{ot.fillStyle="#55575a",ot.fillRect(0,0,yt,Rt);for(let Ct=0;Ct<2600;Ct++){let Bt=H()<.5?0:255;ot.fillStyle=`rgba(${Bt},${Bt},${Bt},.05)`,ot.fillRect(H()*yt,H()*Rt,1+H()*6,1+H()*6)}ot.fillStyle="rgba(20,20,20,.35)";for(let Ct=0;Ct<yt;Ct+=128)ot.fillRect(Ct,0,2,Rt);for(let Ct=0;Ct<30;Ct++)ot.fillStyle=`rgba(30,26,22,${.08+.1*H()})`,ot.fillRect(H()*yt,Rt*.6,10+H()*60,Rt*.4)},{repeat:!0});Ne.repeat.set(572/12,1);let it=un(256,32,(ot,yt,Rt)=>{ot.fillStyle="#161616",ot.fillRect(0,0,yt,Rt),ot.fillStyle="#d9a312";for(let Ct=-64;Ct<yt+64;Ct+=64)ot.beginPath(),ot.moveTo(Ct,Rt),ot.lineTo(Ct+32,Rt),ot.lineTo(Ct+64,0),ot.lineTo(Ct+32,0),ot.fill()},{repeat:!0});it.repeat.set(572/4,1);let mt=un(1024,128,(ot,yt,Rt)=>{let Ct=ot.createLinearGradient(0,0,0,Rt);Ct.addColorStop(0,"#cfd8e2"),Ct.addColorStop(1,"#9fb0c2"),ot.fillStyle=Ct,ot.fillRect(0,0,yt,Rt);for(let Bt=0;Bt<yt;Bt+=64)ot.fillStyle=`rgba(40,50,60,${.05+.2*H()})`,ot.fillRect(Bt+4,6,56,Rt-12);ot.fillStyle="#1d2126";for(let Bt=0;Bt<yt;Bt+=64)ot.fillRect(Bt,0,5,Rt);ot.fillRect(0,0,yt,6),ot.fillRect(0,Rt-6,yt,6),ot.fillRect(0,Rt/2-2,yt,4)},{repeat:!0});mt.repeat.set(572/16,1),de(572,3,198,1.5,-27+.02,oe({map:Ne,roughness:.92})),de(572,.5,198,3.25,-27+.03,oe({map:it,roughness:.6})),de(572,10.5,198,8.75,-27,oe({map:Ue,bumpMap:Ue,bumpScale:3,roughness:.55,metalness:.45})),de(572,3.2,198,15.6,-27,new Ut({map:mt,color:Qn("#ffffff").multiplyScalar(1.15)})),de(572,3.2,198,18.8,-27,new Ut({color:"#15171a"}));let bt=new Ze(new Zt(572,90),new Ut({color:"#0e1013"}));bt.rotation.x=Math.PI/2,bt.position.set(198,20.4,18),Gt.add(bt);let xt=oe({color:"#2a2e34",roughness:.6,metalness:.6}),ii=oe({color:"#d9a312",roughness:.5}),Kn=oe({color:"#151515"}),gi=oe({color:"#a81b16",roughness:.45}),zi=oe({color:"#6c7178",roughness:.5,metalness:.4}),Pl=new Ut({color:Qn("#fff4e2").multiplyScalar(5)}),Ba=oe({color:"#1b1d21"}),Nn=ot=>un(512,256,(yt,Rt,Ct)=>{yt.fillStyle="#d9a312",yt.font='900 200px Impact,"Arial Black",sans-serif',yt.textBaseline="alphabetic",yt.fillText(String(ot).padStart(2,"0"),18,200),yt.globalCompositeOperation="destination-out";for(let Bt of[70,150])yt.fillRect(Bt,0,9,Ct);yt.fillRect(0,96,Rt,7),yt.globalCompositeOperation="source-over",yt.fillStyle="rgba(225,222,214,.9)",yt.font="700 34px Arial,sans-serif",yt.fillText("PARK YER\u0130",250,120),yt.fillText("YAKIT \u0130KMAL\u0130 YASAK",250,165),yt.fillStyle="rgba(225,222,214,.55)",yt.font="700 24px Arial,sans-serif",yt.fillText("U\xC7AK \xC7EK\u0130L\u0130RKEN",250,205),yt.fillText("KANAT G\xD6ZC\xDCS\xDC ZORUNLU",250,232)});for(let ot=-2;ot<=11;ot++){let yt=ot*44-22;xe(1,20.4,1,yt,10.2,-27+.6,xt),xe(1.3,1.4,1.3,yt,.7,-27+.75,ii);for(let Rt=0;Rt<4;Rt++)xe(1.32,.18,1.32,yt,.2+Rt*.36,-27+.75,Kn);if(xe(.6,1,72,yt,19.6,9,xt),ot>-2&&ot<11){let Rt=yt+22;for(let Bt of[-9,0,9]){xe(1.1,.18,44,Rt+Bt,14,-2,Pl),xe(1.3,.22,44.4,Rt+Bt,14.2,-2,Ba);for(let Xr of[-18,14])xe(.03,6,.03,Rt+Bt,17.2,Xr,Kn)}for(let Bt of[-14,-2,10])xe(44,.35,.35,Rt,19.2,Bt,xt);if(ot>=0&&ot<=8){let Bt=new ln({map:Nn(ot+1),transparent:!0,roughness:.7});de(8,4,Rt-13,8.4,-27+.05,Bt)}for(let Bt of[11,12.7])xe(1.5,1.05,.7,Rt+Bt,.6,-27+1.35,gi);xe(3.3,.06,.8,Rt+11.85,1.15,-27+1.35,zi);let Ct=new Ze(new jt(.17,.17,.75,12),gi);Ct.position.set(Rt-17,.55,-27+1.1),Gt.add(Ct),xe(.5,.05,.5,Rt-17,.12,-27+1.1,Kn)}}}let Mt=new St;for(let M of[-7.5,0,7.5]){let x=new Ze(new on(1.1,.2,46),new Ut({color:Qn("#fff1dc").multiplyScalar(6)}));x.position.set(M,18,0),Mt.add(x)}Mt.visible=!1,e.add(Mt);let Ni=["F16",...ei],nn=44,Yn=M=>M==="F16"?Vt:_[M]?.g,Vs={},ki=M=>{let x=Yn(M);if(M!=="F16"){let S=_[M];E(S),S.ail=S.flap=S.el=S.rud=0,M!=="TB2"&&fe(S,0,M==="AKINCI"||M==="AKSUNGUR"),S.alev&&K(S,0,0),S.disc.forEach(N=>N.visible=!1)}else Vt.burn(0,0);x.position.set(0,0,0),x.rotation.set(0,0,0,"YXZ"),x.updateMatrixWorld(!0)},Ai=M=>{if(Vs[M])return Vs[M];ki(M);let x=Yn(M),S=new In;x.traverse(I=>{I.isMesh&&I.visible&&!I.material.uniforms&&S.expandByObject(I,!1)});let N=M==="F16"?[9.96,15.06]:_[M].r.userData.a,O=Math.max(N[0],N[1])*.5;return Vs[M]={y:-S.min.y,R:O,c:Tt(0,(S.max.y+S.min.y)/2,(S.min.z+S.max.z)/2)}},En="",Vn=Tt(0,0,0),Wr=Tt(0,0,0),Tn=Tt(0,0,0),Ws=M=>{if(kt!=="vit"+M){kt="vit"+M,En=M;for(let x of[...ei,"ANADOLU"])_[x]&&(_[x].g.visible=!1);for(let x in p)p[x].g.visible=!1;for(let x of[P,A,Me,Se,me,_t,At,at,ut,...Ee,...Be])x.visible=!1;s.visible=l.visible=c.visible=r.visible=!1,e.background=Sn,Un.visible=Gt.visible=!0,Mt.visible=!1,Vt.visible=!1,g.mode=g.kilit=g.uzak=g.parla=0,fn=0,Ht=ft=0,v.visible=!0,v.position.y=.015,v.material.opacity=.7,h.color.set("#fff1de"),u.color.set("#9aa6b8"),u.groundColor.set("#2a2622"),f.color.set("#9cb8ff"),d.color.set("#ffd9a8"),d.intensity=0;for(let x of m)x.envMapIntensity=x.userData.e*1.05;if(M&&M!=="*"){let x=Yn(M);x&&(ki(M),x.visible=!0)}}},Oa=(M,x,S,N)=>{h.intensity=3.4*x,f.intensity=2.2*S,u.intensity=.32*Math.max(x,.15),an.uL.value=N,an.uYan.value=N,h.target.position.copy(M),h.position.copy(M).add(Vn.set(9,20,15)),f.position.set(M.x-12,M.y+7,M.z-16),v.position.x=M.x,v.position.z=M.z,an.uCx.value.set(M.x,M.z),Un.position.set(M.x,0,M.z),Mt.position.set(M.x,0,M.z),an.uEye.value.copy(t.position)},wl=(M,x)=>M<x?0:M<x+.03?1:M<x+.06?.12:M<x+.1?.9:M<x+.13?.3:1,yp=(M,x,S)=>{!M||!S||Q(M,.32*S*Math.sin(x*2.1),.35*S*(.5+.5*Math.sin(x*.8)),.26*S*Math.sin(x*1.6+1),.3*S*Math.sin(x*1.2+2))},cu=M=>{let x=M%1.3<.07||(M+.22)%1.3<.06?$t?9:5:.15;for(let S of b)S.emissiveIntensity=x;for(let S of y)S.emissiveIntensity=$t?1.8:.15},hu=(M,x,S,N,O,I,H,oe)=>{t.up.set(0,1,0),t.position.set(M.x+Math.sin(x)*Math.cos(S)*N,Math.max(.45,M.y+Math.sin(S)*N),M.z+Math.cos(x)*Math.cos(S)*N),t.lookAt(M),t.fov=O,t.setViewOffset(oe,1,-I*oe,H,oe,1)},Rl={};g.secim=(M,x,S,N)=>{Ws("*");let O=Math.round(M),I=S<1;Ni.forEach((mt,bt)=>{let xt=Yn(mt);if(!xt)return;if(!(Math.abs(bt-M)<1.25)){xt.visible=!1;return}let Kn=Ai(mt);if(xt.visible=!0,Rl[mt]=(Rl[mt]??0)+(bt===O?N*.2:0),xt.position.set(bt*nn,Kn.y,0),xt.rotation.set(0,.5+Rl[mt],0,"YXZ"),mt==="F16")Vt.burn(0,x);else{let gi=_[mt];gi.prop.length&&T(gi,0,N),gi.n.Goz&&(gi.n.Goz.rotation.y=.5*Math.sin(x*.6+bt))}});let H=It(Math.floor(M),0,Ni.length-1),oe=Math.min(H+1,Ni.length-1),de=M-H,xe=mt=>Yn(mt)?Ai(mt):{R:7.5,c:Tt(0,0,0),y:2},Ue=xe(Ni[H]),Ne=xe(Ni[oe]),it=pe(Ue.R,Ne.R,de);return Tn.set(M*nn,pe(Ue.c.y+Ue.y,Ne.c.y+Ne.y,de)*.85,0),hu(Tn,.62+.06*Math.sin(x*.17),.12+.02*Math.sin(x*.23),it*(I?3.3:2.05)+2,I?40:30,I?0:.13,I?.2:.16,S),Oa(Tn,1,1,1),cu(x),$t=0,0};let Fa={},Cl={},_p=(M,x)=>{if(Fa[M])return Fa[M];ki(M);let S=_[M],N=Ai(M);return S.g.updateMatrixWorld(!0),Fa[M]=x.map(I=>{let H;if(Array.isArray(I[3]))H=Tt(...I[3]);else{let Ue=S.n[I[3]],Ne=new In;Ue.traverse(it=>{it.isMesh&&Ne.expandByObject(it,!1)}),H=Ne.isEmpty()?Ue.getWorldPosition(Tt(0,0,0)):Ne.getCenter(Tt(0,0,0))}let oe=H.clone().sub(N.c),de=Math.atan2(oe.x,oe.z);Math.abs(oe.x)<N.R*.3&&(de+=oe.z>0?.75:-.75);let xe=oe.y<-.4?-.12:oe.y>.4?.42:.16;return{L:H,az:de,el:xe,T:N.c.clone().lerp(H,.5)}})},Mp=(M,x)=>{if(Cl[M])return Cl[M];let S=Ai(M),N=S.c,O=_p(M,x),I=tt.kart,H=[[I,[.55,.1,3.6,30,0,N.x,N.y,N.z]],[I+.45,[1,.14,3.4,30,.17,N.x,N.y,N.z]],[I+1.1,[-.4,.14,3.25,30,.17,N.x,N.y,N.z]],[I+1.6,[-1,.12,3,30,.15,N.x,N.y,N.z]]],oe=-1,de=Ne=>{for(;Ne-oe>Math.PI;)Ne-=Math.PI*2;for(;Ne-oe<-Math.PI;)Ne+=Math.PI*2;return oe=Ne,Ne},xe=tt.muh;H.push([xe,[de(O[0].az),O[0].el,2.3,30,.15,...O[0].T.toArray()]]),O.forEach((Ne,it)=>{let mt=de(Ne.az);H.push([xe+.35+it*.7,[mt,Ne.el,1.75,30,.15,...Ne.T.toArray()]],[xe+.6+it*.7,[mt+.08,Ne.el,1.7,30,.15,...Ne.T.toArray()]])});let Ue=de(-1.55);return H.push([tt.ozl+.25,[Ue,.09,3.3,30,.2,N.x,N.y,N.z]],[tt.ozl+1.1,[Ue+.15,.11,3.2,30,.2,N.x,N.y,N.z]],[tt.son+.25,[de(.6),.04,2.9,32,0,N.x,N.y*.9,N.z]],[tt.END,[de(.8),.08,2.8,32,0,N.x,N.y*.9,N.z]]),Cl[M]=H},By=-1;g.site=(M,x,S,N,O,I)=>{let H=It(S-Ft,0,.1),oe=N<1,de=1-ye(se(Math.abs(x-tt.gir),.01,.08));for(let Nn=0;Nn<=4;Nn++)de=Math.max(de,1-ye(se(Math.abs(x-(tt.g0+Nn*tt.gl)),.01,.08)));if(g.bulut=0,g.hs=-1,g.ofs=oe?0:.05,x<tt.gir){g.yer="giris",g.ofs=0,ue=O;let Nn=uu(ei.indexOf(M),et[M],"gir"+M,It(x/tt.gir),S,N,0);return t.setViewOffset(N,1,0,oe?.08:0,N,1),Nn}if(x>=tt.g0&&x<tt.g1){g.yer="gorev";let Nn=Math.min(3,Math.floor((x-tt.g0)/tt.gl)),ot=(x-tt.g0)/tt.gl-Nn,yt=g.kare(ei.indexOf(M),(Nn+ot)/4,S,N);return g.fade=g.uzak,yt}Ft=S,g.yer="vitrin",g.fade=0,Ws(M);let xe=tt.kart,Ue=_[M],Ne=Ai(M),it=Ue.g,mt=ei.indexOf(M);g.prep(mt);let bt=Mp(M,I),xt=gn(x,bt),ii=Tn.set(xt[5],xt[6],xt[7]);it.position.set(0,Ne.y,0),it.rotation.set(0,0,0,"YXZ"),it.updateMatrixWorld(!0),ii.y+=Ne.y;let Kn=0,gi=oe?0:xt[4];hu(ii,xt[0]+.02*Math.sin(S*.21),xt[1]+.012*Math.sin(S*.27),xt[2]*Ne.R*(oe?1.55:1),xt[3]+(oe?12:0),gi,oe?x<tt.muh?.14:.2:-.02,N),Kn>0&&(t.position.y+=Kn*Ne.R*.5,t.fov+=Kn*14),Oa(ii,1,1,1);let zi=ye(se(x,tt.son-.1,tt.son+.5)),Pl=x<tt.muh?ye(se(x,xe+.15,xe+.45))*(1-se(x,xe+.9,xe+1.4)):zi;if(Ue.ail=Ue.flap=Ue.el=Ue.rud=0,Q(Ue,0,0,0,0),yp(Ue,S,Pl),Ue.n.Canopy&&he(Ue,1-zi),Ue.alev){let Nn=Math.max(zi*.3,Kn*.9);K(Ue,Nn,S)}Ue.prop.length&&T(Ue,Math.max(zi,Kn),H),Ue.n.Goz&&(Ue.n.Goz.rotation.y=.6*Math.sin(S*.5));let Ba=I.findIndex(Nn=>Nn[3]==="DoorL");if(Ue.n.DoorL&&Ba>=0){let Nn=1-Math.abs(x-(tt.muh+.45+Ba*.7))/.55;Z(Ue,ye(It(Nn*1.8)))}return x>=tt.muh-.1&&x<tt.ozl&&(g.hs=It(Math.round((x-tt.muh-.45)/.7),0,3)),cu(S),$t=0,0},g.nokta=(M,x,S,N)=>{let O=Fa[M]?.[x];if(!O)return[-99,-99,!1];let I=_[M].g;Vn.copy(O.L),I.localToWorld(Vn);let H=Wr.copy(t.position);I.worldToLocal(H);let oe=Ai(M),de=H.sub(oe.c).normalize().dot(Tn.copy(O.L).sub(oe.c).normalize())>-.1;return Vn.project(t),[(Vn.x*.5+.5)*S,(-Vn.y*.5+.5)*N,de]},g.bolum=4,g.kare=(M,x,S,N)=>{let O=ei[M],I=Fe[O],H=x*I.length,oe=Math.min(I.length-1,Math.floor(H)),de=H-oe;return g.sah=`${oe+1}/${I.length} \xB7 ${I[oe][0]}`,uu(M,I[oe],O+oe,de,S,N,1)};let uu=(M,x,S,N,O,I,H)=>{let oe=It(O-Ft,0,.1);Ft=O;let de=ei[M],xe=_[de];g.prep(M),kt!==S&&(wt(de,x[1]),kt=S,g.mode=g.kilit=g.uzak=g.parla=0),g.hud=x[2](xe,N,O,I<1?1.75:1,oe),B(xe,oe);let Ue=xe.g.position;n.uT.value=O,n.uSun.value.copy(Oe),a.uOff.value.set(Ht,ft),a.uEye.value.copy(t.position),s.position.copy(t.position),r.position.copy(t.position),l.position.x=t.position.x,l.position.z=t.position.z;let Ne=de==="TB2"&&me.visible&&!xe.g.visible;h.target.position.copy(Ne?ge.set(0,0,0):Ue),h.position.copy(h.target.position).addScaledVector(Oe,70),v.position.x=Ue.x,v.position.z=Ue.z,c.position.x=t.position.x,c.position.z=t.position.z;for(let bt of Ee)bt.visible&&bt.quaternion.copy(t.quaternion);let it=O%1.3<.07||(O+.22)%1.3<.06?$t?9:5:.15;for(let bt of b)bt.emissiveIntensity=it;for(let bt of y)bt.emissiveIntensity=$t?1.8:.15;ut.visible=!g.mode&&kt!=="",pt.uSh.value.set(Ht,Math.max(0,l.position.y+210),ft),pt.uL.value=$t?.22:Math.min(1,h.intensity/3.5);let mt=I<1;return t.setViewOffset(I,1,mt?0:-(g.ofs??.15)*I*(1-.35*fn),mt?.17:-.02,I,1),g.fade=H?g.uzak:0,g.parla||0};return g.yenile=()=>{kt=""},g}var nu=[{t:"GBU-31",n:"GBU-31 JDAM",k:"HASSAS G\xDCD\xDCM K\u0130TL\u0130 BOMBA",d:"Standart 925 kg s\u0131n\u0131f\u0131 Mk 84 g\xF6vdesine tak\u0131lan kuyruk kiti, serbest d\xFC\u015Fen bombay\u0131 g\xFCd\xFCml\xFC m\xFChimmata \xE7evirir. B\u0131rak\u0131ld\u0131ktan sonra koordinata kendi y\xF6nelir; gece, bulut ve toz etkilemez.",s:[["Kapasite","2 adet"],["A\u011F\u0131rl\u0131k","\u2248 925 kg"],["G\xFCd\xFCm","GPS / INS"],["Menzil","\u2248 28 km"]]},{t:"AIM-120",n:"AIM-120 AMRAAM",k:"G\xD6R\xDC\u015E \xD6TES\u0130 HAVA-HAVA F\xDCZES\u0130",d:"Kendi radar\u0131n\u0131 ta\u015F\u0131r. Son a\u015Famada hedefi kendisi izledi\u011Fi i\xE7in pilot at\u0131\u015Ftan sonra d\xF6n\xFCp uzakla\u015Fabilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 160 kg"],["G\xFCd\xFCm","Aktif radar"],["H\u0131z","\u2248 Mach 4"]]},{t:"AIM-9X",n:"AIM-9X Sidewinder",k:"KISA MENZ\u0130L, ISI G\xDCD\xDCML\xDC",d:"Yak\u0131n hava muharebesi i\xE7in. K\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFCleyici ba\u015Fl\u0131\u011F\u0131 kaska ba\u011Fl\u0131 ni\u015Fang\xE2hla \xE7al\u0131\u015F\u0131r; pilot ba\u015F\u0131n\u0131 \xE7evirip bakt\u0131\u011F\u0131 hedefe kilitlenebilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 85 kg"],["G\xFCd\xFCm","K\u0131z\u0131l\xF6tesi"],["Uzunluk","3,02 m"]]},{t:"M61A1",n:"M61A1 Vulcan",k:"G\xD6VDE \u0130\xC7\u0130 20 MM TOP",d:"Kokpitin hemen arkas\u0131nda, sol tarafa g\xF6m\xFCl\xFC alt\u0131 namlulu d\xF6ner top. Namlular s\u0131rayla ate\u015Flendi\u011Fi i\xE7in y\xFCksek at\u0131\u015F h\u0131z\u0131nda bile a\u015F\u0131r\u0131 \u0131s\u0131nmaz.",s:[["Mermi","511 adet"],["At\u0131\u015F h\u0131z\u0131","6.000 / dk"],["Kalibre","20 mm"],["Namlu","6, d\xF6ner"]]}],_l=[{t:"S-01",n:"G\xF6vdeyle kayna\u015Fan kanat",b:"40\xB0 ok a\xE7\u0131s\u0131",d:"Kanat g\xF6vdeye keskin bir k\xF6\u015Feyle de\u011Fil, yumu\u015Fak bir ge\xE7i\u015Fle ba\u011Flan\u0131r. \xD6ne uzanan strake\u2019ler y\xFCksek h\xFCcum a\xE7\u0131s\u0131nda girdap \xFCretir, bu girdaplar kanat \xFCst\xFCndeki ak\u0131\u015F\u0131 tutar. Sonu\xE7: dar d\xF6n\xFC\u015Fte fazladan ta\u015F\u0131ma."},{t:"S-02",n:"Kabarc\u0131k kanopi",b:"360\xB0 g\xF6r\xFC\u015F",d:"Pilotun \xF6n\xFCn\xFC kesen bir \xE7er\xE7eve yok. Koltuk 30\xB0 geriye yat\u0131k, kumanda kolu sa\u011F yan konsolda. \u0130kisi birlikte pilotun 9 g alt\u0131nda bilincini ve kontrol\xFCn\xFC korumas\u0131na yard\u0131m eder."},{t:"S-03",n:"Kar\u0131n alt\u0131 hava al\u0131\u011F\u0131",b:"Sabit geometri",d:"Al\u0131k g\xF6vdenin alt\u0131nda oldu\u011Fu i\xE7in burun yukar\u0131 kalkt\u0131\u011F\u0131nda bile motor d\xFCzg\xFCn hava al\u0131r. Hareketli par\xE7as\u0131 olmad\u0131\u011F\u0131 i\xE7in hafiftir ve bak\u0131m\u0131 kolayd\u0131r."},{t:"S-04",n:"Tek motor, art yak\u0131c\u0131",b:"131 kN itki",d:"F110-GE-129 turbofan, hafif y\xFCkl\xFC bir F-16\u2019y\u0131 kendi a\u011F\u0131rl\u0131\u011F\u0131ndan fazla itkiyle iter. A\xE7\u0131l\u0131p kapanan l\xFCle, art yak\u0131c\u0131 devreye girince geni\u015Fler."}],Ml=[{t:"KAAN",k:"Pilotlu \xB7 5. nesil sava\u015F u\xE7a\u011F\u0131",d:"TUSA\u015E\u2019\u0131n geli\u015Ftirdi\u011Fi \xE7ift motorlu sava\u015F u\xE7a\u011F\u0131. F\xFCzelerini g\xF6vde i\xE7inde ta\u015F\u0131r; kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in radarda daha az iz b\u0131rak\u0131r.",s:[["\u0130lk u\xE7u\u015F","\u015Eubat 2024"],["Azami h\u0131z","Mach 1,8"],["Uzunluk","\u2248 21 m"]]},{t:"H\xDCRJET",k:"Pilotlu \xB7 Jet e\u011Fitim u\xE7a\u011F\u0131",d:"Pilot adaylar\u0131n\u0131 F-16 ve KAAN\u2019a haz\u0131rlamak i\xE7in tasarlanan, sesten h\u0131zl\u0131 ve iki ki\u015Filik jet. Hafif taarruz g\xF6revi de yapabilir.",s:[["\u0130lk u\xE7u\u015F","Nisan 2023"],["Azami h\u0131z","Mach 1,4"],["Uzunluk","13,6 m"]]},{t:"H\xDCRKU\u015E",k:"Pilotlu \xB7 Temel e\u011Fitim u\xE7a\u011F\u0131",d:"1.600 beygirlik turboprop motorlu, iki ki\u015Filik e\u011Fitim u\xE7a\u011F\u0131. Ad\u0131n\u0131, kendi u\xE7a\u011F\u0131n\u0131 yapan havac\u0131 Vecihi H\xFCrku\u015F\u2019tan al\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2013"],["Azami h\u0131z","574 km/sa"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"]]},{t:"KIZILELMA",k:"\u0130nsans\u0131z \xB7 Jet motorlu sava\u015F u\xE7a\u011F\u0131",d:"Baykar\u2019\u0131n jet motorlu insans\u0131z sava\u015F u\xE7a\u011F\u0131. TCG Anadolu gibi k\u0131sa pistli gemilerden kalk\u0131p inebilecek \u015Fekilde tasarland\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2022"],["Kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8,5 ton"],["Uzunluk","14,7 m"]]},{t:"AKINCI",k:"\u0130nsans\u0131z \xB7 Taarruzi \u0130HA (T\u0130HA)",d:"\xC7ift turboprop motorlu, y\xFCksek irtifada u\xE7an b\xFCy\xFCk bir S\u0130HA. Testte 45.118 feet\u2019e, yani yakla\u015F\u0131k 13.750 metreye \xE7\u0131kt\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2019"],["Havada kal\u0131\u015F","24 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"]]},{t:"BAYRAKTAR TB2",k:"\u0130nsans\u0131z \xB7 Silahl\u0131 \u0130HA (S\u0130HA)",d:"T\xFCrkiye\u2019nin en tan\u0131nan S\u0130HA\u2019s\u0131. Burnunun alt\u0131ndaki kamera hedefi bulur ve lazerle i\u015Faretler, d\xF6rt ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2014"],["Rekor u\xE7u\u015F","27 sa 3 dk"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"]]},{t:"ANKA-3",k:"\u0130nsans\u0131z \xB7 U\xE7an kanat",d:"TUSA\u015E\u2019\u0131n kuyru\u011Fu olmayan jet motorlu insans\u0131z u\xE7a\u011F\u0131. D\xFCz g\xF6vdesi radar dalgalar\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana sa\xE7ar.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2023"],["Havada kal\u0131\u015F","10 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"]]},{t:"AKSUNGUR",k:"\u0130nsans\u0131z \xB7 Deniz karakol ve S\u0130HA",d:"\u0130ki dizel motoruyla g\xFCnlerce havada kalabilen TUSA\u015E S\u0130HA\u2019s\u0131. Denizalt\u0131 arama \u015Famand\u0131ras\u0131 da ta\u015F\u0131yabilir.",s:[["\u0130lk u\xE7u\u015F","Mart 2019"],["Havada kal\u0131\u015F","50 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"]]}],rp={t:"F-16 VIPER",k:"Pilotlu \xB7 4. nesil sava\u015F u\xE7a\u011F\u0131",s:[["\u0130lk u\xE7u\u015F","1974"],["Azami h\u0131z","Mach 2"],["\xDCretilen","4.600+"]]},Hr={KAAN:{alt:"T\xFCrkiye\u2019nin be\u015Finci nesil sava\u015F u\xE7a\u011F\u0131",bas:"Radarda g\xF6lge kadar iz.",o:[["G\xF6vde i\xE7i silah yuvas\u0131","Kapaklar sadece at\u0131\u015Fta a\xE7\u0131l\u0131r","F\xFCzeler g\xF6vdenin alt\u0131ndaki kapaklar\u0131n arkas\u0131nda ta\u015F\u0131n\u0131r. Kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in u\xE7ak radara \xE7ok daha k\xFC\xE7\xFCk g\xF6r\xFCn\xFCr.","DoorL"],["Tek par\xE7a kanopi","Geni\u015F ekranl\u0131 kokpit","Pilotun \xF6n\xFCnde \xE7er\xE7eve yok. G\xF6stergelerin yerini geni\u015F bir dokunmatik ekran ve kaska yans\u0131yan ni\u015Fang\xE2h al\u0131r.","Canopy"],["E\u011Fik \xE7ift kuyruk","Gizlilik geometrisi","\u0130ki dikey kuyruk d\u0131\u015Fa do\u011Fru e\u011Fiktir. D\xFCz ve e\u011Fik y\xFCzeyler radar dalgas\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana yans\u0131t\u0131r.","RudL"],["\xC7ift motor","\u0130ki art yak\u0131c\u0131","Prototiplerde iki F110 turbofan kullan\u0131l\u0131yor; ileride yerli motorla u\xE7mas\u0131 planlan\u0131yor.","BurnerL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","21 \u015Eubat 2024"],["M\xFCrettebat","1 pilot"],["Motor","2 \xD7 F110 (prototip)"],["Uzunluk","\u2248 21 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 14 m"],["Azami h\u0131z","Mach 1,8 (hedef)"],["Silahlar","G\xF6vde i\xE7inde ve kanat alt\u0131nda"]]},HURJET:{alt:"Sesten h\u0131zl\u0131 jet e\u011Fitim u\xE7a\u011F\u0131",bas:"Pilotlar burada sesi ge\xE7er.",o:[["Kademeli iki koltuk","Arka koltuk daha y\xFCksekte","E\u011Fitmen arkada, \xF6\u011Frenciden y\xFCksekte oturur ve onun omzunun \xFCst\xFCnden ileriyi g\xF6r\xFCr.","Canopy"],["Tek motor","F404 turbofan","Art yak\u0131c\u0131l\u0131 tek motor u\xE7a\u011F\u0131 sesten h\u0131zl\u0131 u\xE7urur. Ayn\u0131 motor ailesi ba\u015Fka e\u011Fitim ve sava\u015F u\xE7aklar\u0131nda da kullan\u0131l\u0131yor.","Nozzle"],["Kanat ucu raylar\u0131","Silahl\u0131 e\u011Fitim","Kanat u\xE7lar\u0131ndaki raylar ve kanat alt\u0131 istasyonlarla silahl\u0131 e\u011Fitim ve hafif taarruz g\xF6revi yapabilir.","RailL"],["Yatay kuyruk","Burnu kald\u0131ran y\xFCzey","Kuyruktaki hareketli y\xFCzeyler burnu kald\u0131r\u0131p indirir; manevra e\u011Fitiminin b\xFCy\xFCk k\u0131sm\u0131 bunlarla yap\u0131l\u0131r.","StabL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","25 Nisan 2023"],["M\xFCrettebat","2 (\xF6\u011Frenci, e\u011Fitmen)"],["Motor","1 \xD7 F404"],["Uzunluk","13,6 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 9,8 m"],["Azami h\u0131z","Mach 1,4"],["Servis tavan\u0131","\u2248 13.700 m"]]},HURKUS:{alt:"TUSA\u015E\u2019\u0131n tasarlad\u0131\u011F\u0131 ilk e\u011Fitim u\xE7a\u011F\u0131",bas:"Her pilotun ilk okulu.",o:[["Turboprop motor","1.600 beygir","PT6A-68T motoru burundaki pervaneyi \xE7evirir. Pilot aday\u0131 jete ge\xE7meden \xF6nce burada u\xE7may\u0131 \xF6\u011Frenir.","Prop"],["\u0130ki ki\u015Filik kokpit","F\u0131rlatma koltuklar\u0131","\xD6\u011Frenci \xF6nde, e\u011Fitmen arkada oturur. \u0130ki koltuk da yerdeyken bile \xE7al\u0131\u015Fabilen f\u0131rlatma koltu\u011Fudur.","Canopy"],["Kanat alt\u0131 istasyonlar","H\xDCRKU\u015E-C","Silahl\u0131 C modeli kanat alt\u0131nda C\u0130R\u0130T roketi ve k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131yabilir.","MamL"],["Kuyruk","Akrobasiye dayan\u0131kl\u0131","G\xF6vde ve kuyruk, takla ve tonoz gibi akrobasi manevralar\u0131n\u0131n y\xFCklerine g\xF6re tasarland\u0131.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","29 A\u011Fustos 2013"],["M\xFCrettebat","2"],["Motor","PT6A-68T, 1.600 shp"],["Uzunluk","\u2248 11 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"],["Azami h\u0131z","574 km/sa"],["Servis tavan\u0131","\u2248 10.500 m"]]},KIZILELMA:{alt:"Gemiden kalkabilen insans\u0131z sava\u015F u\xE7a\u011F\u0131",bas:"Kokpiti yok, cesareti var.",o:[["Kanardlar","\xD6ndeki k\xFC\xE7\xFCk kanatlar","Burnun arkas\u0131ndaki kanardlar \xE7eviklik verir ve k\u0131sa mesafede kalk\u0131\u015Fa yard\u0131m eder.","CanardL"],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat\u0131 g\xF6vde i\xE7inde ta\u015F\u0131yabildi\u011Fi i\xE7in radar izi k\xFC\xE7\xFCk kal\u0131r. Gerekirse kanat alt\u0131 da kullan\u0131l\u0131r.","DoorL"],["Burun sens\xF6rleri","Pilot yok","Yer istasyonundan izlenir; kalk\u0131\u015F, ini\u015F ve rota takibini kendi yapar.","Goz"],["Tek jet motoru","E\u011Fik kuyruklar","\u0130lk modeller ses alt\u0131 h\u0131zda u\xE7ar. D\u0131\u015Fa e\u011Fik iki kuyruk radar dalgas\u0131n\u0131 yana sa\xE7ar.","Nozzle"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","14 Aral\u0131k 2022"],["M\xFCrettebat","Yok (insans\u0131z)"],["Uzunluk","14,7 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","10 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8.500 kg"],["Faydal\u0131 y\xFCk","1.500 kg"],["Motor","1 turbofan"]]},AKINCI:{alt:"Y\xFCksek irtifada u\xE7an taarruzi insans\u0131z hava arac\u0131",bas:"Bir g\xFCn boyunca g\xF6kte.",o:[["\xC7ift turboprop","\u0130ki motor","Her kanatta bir turboprop motor var; pervaneler u\xE7a\u011F\u0131 \xF6ne \xE7eker.","PropL"],["Burun alt\u0131 kamera","Gece ve g\xFCnd\xFCz","D\xF6nen kamera k\u0131z\u0131l\xF6tesi de g\xF6r\xFCr. G\xF6vdede radar da ta\u015F\u0131yabilir.","Goz"],["Kanat alt\u0131 istasyonlar","\u2248 1,5 ton y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 bomba ve f\xFCze ta\u015F\u0131r.","Yuk1L"],["Uydu ba\u011Flant\u0131s\u0131","G\xF6r\xFC\u015F \xF6tesi","S\u0131rttaki uydu anteni sayesinde yer istasyonundan \xE7ok uzakta kontrol edilebilir.","Sat"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","6 Aral\u0131k 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"],["Uzunluk","12,2 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.000 kg"],["\u0130rtifa rekoru","\u2248 13.750 m"],["Havada kal\u0131\u015F","\u2248 24 saat"]]},TB2:{alt:"D\xFCnyada en \xE7ok tan\u0131nan T\xFCrk S\u0130HA\u2019s\u0131",bas:"K\xFC\xE7\xFCk, sessiz, her \u015Feyi g\xF6r\xFCr.",o:[["Burun alt\u0131 kamera","Lazerle i\u015Faretler","D\xF6nen kamera g\xFCnd\xFCz ve k\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFC al\u0131r, hedefi lazerle i\u015Faretler.","Goz"],["\u0130tici pervane","Motor arkada","Motor g\xF6vdenin arkas\u0131ndad\u0131r ve pervane u\xE7a\u011F\u0131 iter. B\xF6ylece \xF6ndeki kameran\u0131n g\xF6r\xFC\u015F\xFC a\xE7\u0131k kal\u0131r.","Prop"],["D\xF6rt istasyon","Ak\u0131ll\u0131 m\xFChimmat","Kanat alt\u0131nda d\xF6rt k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.","Mam0L"],["\xC7ift kuyruk kiri\u015Fi","Ters V kuyruk","Kuyruk iki ince kiri\u015F \xFCzerinde durur ve ters V \u015Feklindedir.","ElevL"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","2014"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"],["Uzunluk","6,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 700 kg"],["Faydal\u0131 y\xFCk","\u2248 150 kg"],["Rekor u\xE7u\u015F","27 sa 3 dk"]]},ANKA3:{alt:"Kuyruksuz, jet motorlu insans\u0131z u\xE7an kanat",bas:"Kuyru\u011Fu yok, izi yok.",o:[["U\xE7an kanat","Dikey kuyruk yok","G\xF6vde ve kanat tek par\xE7ad\u0131r. Dikey kuyruk olmad\u0131\u011F\u0131 i\xE7in yandan bakan radar zor g\xF6r\xFCr.",[0,0,-.4]],["S\u0131rttaki hava giri\u015Fi","A\u015Fa\u011F\u0131dan g\xF6r\xFCnmez","Motorun hava giri\u015Fi s\u0131rtta oldu\u011Fu i\xE7in yerdeki radar motorun fan\u0131n\u0131 g\xF6remez.",[0,.55,1.2]],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat g\xF6vdenin i\xE7indeki yuvada ta\u015F\u0131n\u0131r.","DoorL"],["Arka kenar y\xFCzeyleri","Y\xF6n ve yunuslama","U\xE7a\u011F\u0131n y\xF6n\xFCn\xFC kanad\u0131n arka kenar\u0131ndaki hareketli y\xFCzeyler verir.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","28 Aral\u0131k 2023"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.500 kg"],["Faydal\u0131 y\xFCk","\u2248 1.200 kg"],["Havada kal\u0131\u015F","\u2248 10 saat"],["Motor","1 turbofan"]]},AKSUNGUR:{alt:"G\xFCnlerce havada kalabilen deniz karakol S\u0130HA\u2019s\u0131",bas:"\u0130ki g\xFCn boyunca denizin \xFCst\xFCnde.",o:[["\u0130ki dizel motor","Az yak\u0131t","Yak\u0131t\u0131 az harcayan iki motor sayesinde hafif y\xFCkle 50 saate kadar havada kalabilir.","PropL"],["Sonar \u015Famand\u0131ras\u0131","Denizalt\u0131 arama","G\xF6vde alt\u0131ndan b\u0131rak\u0131lan \u015Famand\u0131ralar suyun alt\u0131n\u0131 dinler.","SonoL"],["Alt\u0131 istasyon","\u2248 750 kg y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 m\xFChimmat, g\xF6zetleme podu ya da \u015Famand\u0131ra ta\u015F\u0131r.","Mam1L"],["24 metre kanat","Uzun ve ince","Uzun ince kanat az s\xFCrt\xFCnme yarat\u0131r; uzun s\xFCre havada kalman\u0131n s\u0131rr\u0131 budur.","AilL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","20 Mart 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"],["Uzunluk","\u2248 11,6 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 3.300 kg"],["Faydal\u0131 y\xFCk","\u2248 750 kg"],["Havada kal\u0131\u015F","50 saate kadar"]]}};var Ie=i=>document.querySelector(i),Al=i=>[...document.querySelectorAll(i)],vn=new URLSearchParams(location.search),ti=vn.has("p")?+vn.get("p"):null,Ui=matchMedia("(max-width:820px),(pointer:coarse)").matches,Na=matchMedia("(prefers-reduced-motion:reduce)").matches,ni=["F16",...ei],Vr=["F-16",...Ml.map(i=>i.t.replace("BAYRAKTAR ",""))],cp=[rp,...Ml],El=i=>i.toLowerCase(),hp=()=>{let i=location.hash.slice(1).toLowerCase();return ni.find(e=>El(e)===i)||null},tn=vn.has("site")?vn.get("site"):hp(),su=i=>{let e=document.createElement("div");e.style.cssText="position:fixed;top:0;width:0;height:100"+i,document.body.append(e);let t=e.offsetHeight;return e.remove(),t||innerHeight},Tl=17.9,up=Tl+.9,fp=()=>tn==="F16"?up:tn?tt.END:0,Qi=innerHeight,bl=()=>{Qi=Ui?su("svh"):innerHeight;let i=fp();Ie("#track").style.height=tn?Ui?(i+1)*Qi+(su("lvh")-Qi)+"px":(i+1)*100+"vh":"0px"};bl();"scrollRestoration"in history&&(history.scrollRestoration="manual");var dp=(i,e,t)=>{i.innerHTML=e.map((n,s)=>`<button type="button" aria-pressed="${!s}">${n.t}</button>`).join(""),[...i.children].forEach((n,s)=>n.onclick=()=>t(s))},za=(i,e)=>[...i.children].forEach((t,n)=>t.setAttribute("aria-pressed",e===n));function pp(i){let e=nu[i];za(Ie("#armTabs"),i),Ie("#armBody").innerHTML=`<div><h3>${e.n}</h3><p class="kick">${e.k}</p><p>${e.d}</p></div><dl>${e.s.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join("")}</dl>`}dp(Ie("#armTabs"),nu,pp);pp(0);var ap=-1;function mp(i){if(i===ap)return;ap=i;let e=_l[i];za(Ie("#engTabs"),i),Ie("#engBody").innerHTML=`<div class="row"><h3>${e.n}</h3><span>${e.b}</span></div><p>${e.d}</p>`,Al("#spots .spot").forEach((t,n)=>t.classList.toggle("on",n===i))}var gp=[12.45,13.1,13.85,14.6];Ie("#spots").innerHTML=_l.map(i=>`<button class="spot" type="button" aria-label="${i.n}"><i></i><b>${i.t}</b></button>`).join("");var Gs=i=>scrollTo({top:i*Qi,behavior:Na?"auto":"smooth"});dp(Ie("#engTabs"),_l,i=>Gs(gp[i]));Al("#spots .spot").forEach((i,e)=>i.onclick=()=>Gs(gp[e]));mp(0);var au=[["Tanks","2 yak\u0131t tank\u0131",2660],["Bombs","2 JDAM",1850],["Stores","4 hava-hava f\xFCzesi",490]],Sl={Tanks:1,Bombs:1,Stores:1},vp=()=>{};Ie("#loadBtns").innerHTML=au.map(i=>`<button type="button" aria-pressed="true">${i[1]}</button>`).join("");function xp(){let i=11920+au.reduce((t,n)=>t+(Sl[n[0]]?n[2]:0),0),e=131e3/(i*9.81);Ie("#loadKg").textContent=i.toLocaleString("tr-TR")+" kg",Ie("#loadTw").textContent=e.toFixed(2).replace(".",","),Ie("#loadBar").style.transform=`scaleX(${e/1.3})`,Ie("#loadTip").textContent=e>=1?"\u0130tki a\u011F\u0131rl\u0131ktan b\xFCy\xFCk: dikey t\u0131rman\u0131rken bile h\u0131zlanabilir.":e>.85?"Dengeli y\xFCk: \xE7evik ama dikey t\u0131rman\u0131\u015Fta h\u0131z kaybeder.":"A\u011F\u0131r y\xFCk: menzil ve vuru\u015F g\xFCc\xFC var, \xE7eviklik azald\u0131."}[...Ie("#loadBtns").children].forEach((i,e)=>i.onclick=()=>{let t=au[e][0];Sl[t]^=1,i.setAttribute("aria-pressed",!!Sl[t]),vp(t,!!Sl[t]),xp()});xp();var Ny=["Normal","Gece g\xF6r\xFC\u015F\xFC","Termal"],Ti=+(vn.get("m")||0),ou=i=>{Ti=i%3,Ie("#mode span").textContent=Ny[Ti],document.body.dataset.mode=Ti};Ie("#mode").onclick=()=>ou(Ti+1);ou(Ti);var iu={hero:Ie("#hero").innerHTML,card:Ie("#card").innerHTML,turn:Ie("#turn").innerHTML},ky=i=>`<dl class="nums">${i.map(e=>`<div><dd>${e[1]}</dd><dt>${e[0]}</dt></div>`).join("")}</dl>`,zy={F16:"\u2019y\u0131",KAAN:"\u2019\u0131",HURJET:"\u2019i",HURKUS:"\u2019u",KIZILELMA:"\u2019y\u0131",AKINCI:"\u2019y\u0131",TB2:"\u2019yi",ANKA3:"\u2019\xFC",AKSUNGUR:"\u2019u"},op=i=>Vr[ni.indexOf(i)]+zy[i],es=[],ka=[],ru=-1;function lp(){let i=tn,e=ni.indexOf(i);document.body.dataset.site=i?El(i):"",document.body.classList.toggle("secimde",!i),Ie("#logoAd").textContent=i?Vr[e]==="F-16"?"F-16 VIPER":Vr[e]:"HANGAR",document.title=i?(i==="F16"?"F-16 Viper":cp[e].t)+" \xB7 Hangar":"Hangar \xB7 U\xE7a\u011F\u0131n\u0131 se\xE7";for(let t of Al(".pan"))t.style.opacity=0,t.style.visibility="hidden";if(i==="F16"||!i)Ie("#hero").innerHTML=iu.hero,Ie("#card").innerHTML=iu.card,Ie("#turn").innerHTML=iu.turn,es=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m ve bi\xE7im",2.5],[4.55,"G\xF6rev u\xE7u\u015Fu",5.2],[7.8,"M\xFChimmat",9.1],[9.95,"G\xF6rev ve m\xFCrettebat",11],[12,"M\xFChendislik",12.45],[15,"Teknik \xF6zellikler",16.4],[Tl,"S\u0131ra sende",up]],ka=[["#card",2,3],["#arms",8.45,9.85],["#crew",10.15,11.85],["#load2",10.15,11.85],["#eng",12.1,14.95],["#specs",15.45,17],["#turn",Tl+.12,99]];else{let t=Ml[e-1],n=Hr[i];Ie("#hero").innerHTML=`<p class="mono">${t.k}</p><h1>${t.t.replace("BAYRAKTAR ","")}</h1><p>${n.alt}</p>`,Ie("#card").innerHTML=`<p class="mono">02 \u2014 Tasar\u0131m</p><h2>${n.bas}</h2><p>${t.d}</p>${ky(t.s)}`,Ie("#tkEngTabs").innerHTML=n.o.map((s,r)=>`<button type="button">${String(r+1).padStart(2,"0")}</button>`).join(""),[...Ie("#tkEngTabs").children].forEach((s,r)=>s.onclick=()=>Gs(tt.muh+.45+r*.7)),Ie("#tkSpots").innerHTML=n.o.map((s,r)=>`<button class="spot" type="button" aria-label="${s[0]}"><i></i><b>${String(r+1).padStart(2,"0")}</b></button>`).join(""),[...Ie("#tkSpots").children].forEach((s,r)=>s.onclick=()=>Gs(tt.muh+.45+r*.7)),ru=-1,Ie("#tkSpH").textContent="Rakamlarla "+t.t.replace("BAYRAKTAR ",""),Ie("#tkSpDl").innerHTML=n.tb.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join(""),Ie("#turn").innerHTML=`<h2>S\u0131ra sende.</h2><p>${op(i)} g\xFCn bat\u0131m\u0131nda dar bir vadide u\xE7ur: 14 kap\u0131, tonoz ve takla serbest.</p><div class="btns"><button class="goFly big" type="button">${op(i)} u\xE7ur</button><button class="goSec" type="button">Ba\u015Fka u\xE7ak se\xE7</button><button class="goTop" type="button">Ba\u015Ftan izle</button></div>`,es=[[0,"Giri\u015F",0],[tt.g0-.1,"G\xF6rev u\xE7u\u015Fu",tt.g0+.35],[tt.kart,"Tasar\u0131m",tt.kart+.8],[tt.muh,"M\xFChendislik",tt.muh+.45],[tt.ozl,"\xD6zellikler",tt.ozl+.6],[tt.son,"S\u0131ra sende",tt.END]],ka=[["#card",tt.kart+.35,tt.muh-.15],["#tkGor",tt.g0+.08,tt.g1-.08],["#tkEng",tt.muh+.15,tt.ozl-.05],["#tkSpecs",tt.ozl+.15,tt.son-.05],["#turn",tt.son+.15,99]]}ka=ka.map(([t,n,s])=>({el:Ie(t),a:n,b:s})),Ie("#nav").innerHTML=es.map(t=>`<button type="button" aria-label="${t[1]}"><span>${t[1]}</span></button>`).join(""),[...Ie("#nav").children].forEach((t,n)=>t.onclick=()=>Gs(es[n][2]))}function Oy(i){if(i===ru)return;ru=i;let e=Hr[tn];if(!e)return;za(Ie("#tkEngTabs"),i);let t=e.o[Math.max(0,i)];Ie("#tkEngBody").innerHTML=`<div class="row"><h3>${t[0]}</h3><span>${t[1]}</span></div><p>${t[2]}</p>`,[...Ie("#tkSpots").children].forEach((n,s)=>n.classList.toggle("on",s===i))}var Dn=Math.max(0,ni.indexOf((()=>{try{return localStorage.getItem("site")}catch{}})()||"F16"));Ie("#seList").innerHTML=Vr.map(i=>`<button type="button">${i}</button>`).join("");function lu(){let i=cp[Dn];za(Ie("#seList"),Dn),Ie("#seNo").textContent=`${Dn+1} / ${ni.length}`,Ie("#seAd").textContent=i.t.replace("BAYRAKTAR ",""),Ie("#seKick").textContent=i.k,Ie("#seNums").innerHTML=i.s.map(n=>`<div><dd>${n[1]}</dd><dt>${n[0]}</dt></div>`).join(""),Ie("#seGo").textContent=Vr[Dn]+" sitesini a\xE7";let e=Ie("#seList"),t=e.children[Dn];e.scrollTo({left:t.offsetLeft-e.clientWidth/2+t.clientWidth/2,behavior:"smooth"})}var Gr=i=>{Dn=(Dn+i+ni.length)%ni.length,lu()};[...Ie("#seList").children].forEach((i,e)=>i.onclick=()=>{Dn=e,lu()});Ie("#seL").onclick=()=>Gr(-1);Ie("#seR").onclick=()=>Gr(1);lu();async function Fy(){let i=new ma({canvas:Ie("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:ti!==null});i.toneMapping=Pi,i.shadowMap.enabled=!0,i.shadowMap.type=rh;let e=Y=>Ie("#bar").style.transform=`scaleX(${Y})`,t=()=>new Promise(Y=>setTimeout(Y,0));await Hd(Ui,Y=>e(Y*.6));let n=new On;n.background=new Je("#0b0d11");let s=(Y,Pe,Oe,wt,nt,dt,bn)=>{let Ve=new Ze(new Zt(Y,Pe),new Ut({color:new Je(dt).multiplyScalar(bn),side:2}));Ve.position.set(Oe,wt,nt),Ve.lookAt(0,0,0),n.add(Ve)};s(16,3,0,11,.01,"#fff1da",7),s(3,16,-11,5,3,"#ffd9a6",4),s(18,2.2,3,3,13,"#bcd0ff",2.6),s(18,2.2,-3,4,-13,"#ffcf98",3.2),s(30,30,0,-12,.01,"#2a2622",1);let r=new Ar(i).fromScene(n,.03).texture,a={},o={studio:Xd,runway:Gd,strike:Vd,hangar:Wd,filo:sp},l=Y=>{if(!a[Y]){let Pe=a[Y]=o[Y](Ui);Pe.scene.environment=r,u(Pe.scene)}return a[Y]},c={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},h=new Set,u=Y=>Y.traverse(Pe=>Pe.material&&[].concat(Pe.material).forEach(Oe=>{Oe.isMeshStandardMaterial&&(Oe.userData.e??=Oe.envMapIntensity,h.add(Oe))}));vn.has("dbg")&&(window.A=a);let f=tn==="F16";(f||ti!==null)&&(l("studio"),e(.75),await t(),l("runway"),e(.9),await t()),l("filo"),!f&&tn&&await a.filo.load,(ti!==null||vn.has("bench"))&&(l("strike"),l("hangar"),await a.filo.load);let d=i.getContext(),v=d.getExtension("WEBGL_debug_renderer_info"),_=/Intel|UHD|Iris|Vega/i.test(v?d.getParameter(v.UNMASKED_RENDERER_WEBGL):""),p=new dl(i,new Cn(4,4,{type:Xn,samples:4})),m=new pl(a.filo.scene,a.filo.camera),b=new zr(new Ce(4,4),.42,.62,.9),y=b.setSize.bind(b);b.setSize=(Y,Pe)=>{let Oe=Ui||_?.45:.55;y(Math.round(Y*Oe),Math.round(Pe*Oe))};let g=new kr({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new Ce},uMode:{value:0},uVin:{value:.75},uBul:{value:0},uPrev:{value:null},uMix:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;
      vec3 aces(vec3 c){c*=1.12/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);c=clamp(c,0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      vec3 T(vec2 q){return aces(texture2D(tDiffuse,q).rgb);}
      uniform float uT,uFade,uFlash,uMode,uVin,uBul,uMix;uniform sampler2D uPrev;uniform vec2 uPx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
      float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+1.),f.x),f.y);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0.);
      c=T(v);vec3 a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y));
      vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.30,lo*.92,hi*1.06); // kenar ta\u015F\u0131rmadan keskinle\u015Ftir
      c*=1.-smoothstep(.25,1.05,dot(d,d)*2.2)*uVin;c+=(h(v*700.)-.5)*.014;
      if(uMode>.5){float l=dot(c,vec3(.3,.59,.11));vec2 q=d*vec2(1.,.62);
       if(uMode>2.5){l=pow(clamp(l*1.15,0.,1.),.8);l+=(h(v*500.)-.5)*.05;l*=.97+.03*sin(v.y*700.);c=vec3(l);}
       else if(uMode<1.5){l=pow(clamp(l*1.5,0.,1.),.62);l+=(h(v*500.)-.5)*.13;l*=.93+.07*sin(v.y*900.);c=mix(vec3(0.,.05,.02),vec3(.42,1.,.50),l)*(1.-smoothstep(.36,.60,length(q)));}
       else{l=pow(clamp(l*1.25,0.,1.),.72);c=mix(vec3(.02,.0,.10),vec3(.42,.0,.55),smoothstep(0.,.30,l));c=mix(c,vec3(.95,.25,.12),smoothstep(.25,.55,l));c=mix(c,vec3(1.,.78,.12),smoothstep(.5,.78,l));c=mix(c,vec3(1.,1.,.92),smoothstep(.78,1.,l));}}
      c=mix(c,vec3(1.,.86,.62),uFlash);c*=1.-uFade;if(uMix>.001)c=mix(c,texture2D(uPrev,v).rgb,uMix);gl_FragColor=vec4(c,1.);}`});p.addPass(m),p.addPass(b),g.material.toneMapped=!1,p.addPass(g);let R=null,w=0,D="",J=0,E=new Ce,L=new Ce,G=1,W=1,ie=Math.min(devicePixelRatio,2),z=Math.max(Math.min(ie,1),ie*.8),X=()=>{G=innerWidth,W=Ui?su("lvh"):innerHeight,i.setPixelRatio(ie),i.setSize(G,W,!1),p.setPixelRatio(ie),p.setSize(G,W),g.uniforms.uPx.value.set(1/(G*ie),1/(W*ie)),i.getDrawingBufferSize(E),R&&R.dispose(),R=new Vo(E.x,E.y),g.uniforms.uPrev.value=R,w=0};X(),addEventListener("resize",()=>{if(Ui&&innerWidth===G)return;let Y=scrollY/Qi;bl(),X(),Ui&&scrollTo({top:Y*Qi,behavior:"instant"})});let Q=ti??scrollY/Qi,fe=performance.now(),he=fe,Z="",k=ti!==null||Q>.3||Na?9:-.3,T=0,K=0,B=0,q=-1,ee="",ge=0,j=Dn,F=0,ve=null,Te=!1;vn.has("intro")&&(k=+vn.get("intro"));let _e=Y=>tn!=="F16"?"filo":Y<.85?"studio":Y<4.55?"runway":Y<9.95?"strike":Y<12?"hangar":"studio",$=(Y,Pe=.22,Oe=.28)=>Q<Y?ye(se(Q,Y-Pe,Y)):1-ye(se(Q,Y,Y+Oe)),re=(Y,Pe=!0)=>{let Oe=()=>{tn=Y;try{Y&&localStorage.setItem("site",Y)}catch{}location.hash!==(Y?"#"+El(Y):"")&&history.pushState(null,"",Y?"#"+El(Y):location.pathname+location.search),lp(),bl(),scrollTo({top:0,behavior:"instant"}),Q=0,k=Na?9:-.3,Y==="F16"&&(l("studio"),l("runway")),ee="",fe=performance.now()};if(!Pe||Na){Oe();return}ve=Oe};addEventListener("popstate",()=>{let Y=hp();Y!==tn&&re(Y)});let Ae=Y=>{let Pe=new Set;return Y.traverse(Oe=>Oe.material&&[].concat(Oe.material).forEach(wt=>{for(let nt of["map","bumpMap"])wt[nt]?.image&&Pe.add(wt[nt])})),Pe},be=new Set,ce=new Cn(48,32,{type:Xn,samples:4}),De={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],filo:[()=>a.filo.secim(0,0,1.8,0),...ei.map(Y=>()=>a.filo.site(Y,1,0,1.8,9,Hr[Y].o)),...Array.from({length:32},(Y,Pe)=>()=>a.filo.kare(Pe>>2,((Pe&3)+.3)/4,0,1.8)),()=>a.filo.kare(5,(2+2.65)/4,0,1.8),()=>a.filo.kare(3,3.25/4,0,1.8)]},ke=(Y,Pe,Oe,wt)=>Y.update(Pe,Oe,wt)||0,P=async(Y,Pe)=>{let Oe=l(Y);if(Oe.load&&await Oe.load,await Pe(),Oe.prep)for(let nt=0;nt<8;nt++)Oe.prep(nt),await Pe();i.setRenderTarget(p.renderTarget1);let wt=i.compileAsync(Oe.scene,Oe.camera);i.setRenderTarget(null),await Promise.race([wt.catch(()=>{}),new Promise(nt=>setTimeout(nt,1500))]);for(let nt of Ae(Oe.scene))be.has(nt)||(be.add(nt),i.initTexture(nt),await Pe());for(let nt of De[Y]){if(Te)break;(Z!==Y||Y==="filo"||ti!==null||!document.body.classList.contains("ready"))&&(typeof nt=="function"?nt():ke(Oe,nt,0,1.8),Oe.camera.updateMatrixWorld(),i.setRenderTarget(ce),i.render(Oe.scene,Oe.camera),i.setRenderTarget(null),Y==="filo"&&Oe.yenile()),await Pe()}};ti===null&&!vn.has("fly")&&f&&await Promise.race([(async()=>{await P("studio",t),await P("runway",t)})().catch(console.warn),new Promise(Y=>setTimeout(Y,4e3))]),e(1);let A=()=>new Promise(Y=>window.requestIdleCallback?requestIdleCallback(()=>Y(),{timeout:400}):setTimeout(Y,60));ti===null&&setTimeout(async()=>{for(let Y of f?["strike","hangar","filo"]:["filo","studio","runway","strike","hangar"])await P(Y,A).catch(console.warn);ce.dispose()},2600);let ne=()=>{if(ti===null||++ge<=3)return!1;let Y=Ie("#c"),Pe=new Image;return Pe.src=Y.toDataURL("image/jpeg",.95),Pe.style.cssText="position:fixed;inset:0;width:100vw;height:100vh",Ie("#load").remove(),Y.replaceWith(Pe),!0},Me=0,Se=0,me=Y=>{if(Y=Math.min(4,Y),Y<=Me)return;Me=Y;try{localStorage.setItem("hafif",Y)}catch{}let Pe=Y>=3?0:Y>=1?2:4;for(let Oe of[p.renderTarget1,p.renderTarget2])Oe.samples!==Pe&&(Oe.samples=Pe,Oe.dispose());b.enabled=Y<2,Y>=4&&(z=Math.max(.75,Math.min(ie,1)*.75))};{let Y=0;try{vn.has("tam")&&localStorage.removeItem("hafif"),Y=+(localStorage.getItem("hafif")||0)}catch{}me(Math.max(Y,_?1:0))}let Xe=ie,Le={},Ye=Y=>{Math.abs(Y-ie)>.01&&(ie=Y,X())},Ke=Y=>{if(!(Y>.09||document.hidden)&&(T+=Y,++K===20)){let Pe=T/K*1e3;Pe>20.5&&ie<=z+.01&&++Se>2?(me(Me+1),Se=0):Pe<17&&(Se=0),Pe>20.5&&ie>z?(++B>1||Pe>28)&&(Le[Z]=Math.max(z,ie*(Pe>28?.78:.88)),Ye(Le[Z]),B=0):B=0,T=K=0}},Qe=Y=>{Le[Z]&&!Le[Y]&&(Le[Y]=Math.min(Xe,Le[Z]*1.15)),Z=Y,T=K=B=0,Ye(Le[Y]??Xe)};vp=(Y,Pe)=>a.hangar?.setLoad(Y,Pe);let Ee=Ie("#hud"),vt=Ee.getContext("2d"),Ge={},we=null,$e=0,Be=()=>{let Y=we.st,Pe=(nt,dt)=>(Ge[nt]?1:0)-(Ge[dt]?1:0),Oe=Pe("ArrowRight","ArrowLeft")+Pe("KeyD","KeyA"),wt=Pe("ArrowUp","ArrowDown")+Pe("KeyW","KeyS");(Oe||wt||Be.key)&&(Y.ix=It(Oe,-1,1),Y.iy=It(wt,-1,1),Be.key=!!(Oe||wt)),Y.iz=Pe("KeyE","KeyQ"),Y.ab=!!(Ge.ShiftLeft||Ge.ShiftRight||Ge.Space||Be.ab)},lt=(()=>{try{return localStorage.getItem("ucak")||"F16"}catch{return"F16"}})(),_t=()=>lt==="F16"?"f16-en-iyi":"en-iyi-"+lt,At=()=>{try{return+localStorage.getItem(_t())||0}catch{return 0}},at=Y=>Y.toFixed(1).replace(".",",")+" sn",ze=(Y,Pe,Oe)=>{Ie("#flyMsg h2").textContent=Y,Ie("#flyMsg .say").textContent=Pe,Ie("#flyGo").textContent=Oe,Ie("#flyBest").textContent=At()?"En iyi skorun: "+at(At()):"",Ie("#flyMsg").hidden=!1};Ie("#flyPick").innerHTML=Vr.map(Y=>`<button type="button">${Y}</button>`).join("");let V=async Y=>{lt=Y;try{localStorage.setItem("ucak",Y)}catch{}if(za(Ie("#flyPick"),ni.indexOf(Y)),Y==="F16")we.ucak("F16");else{let Pe=l("filo");Ie("#flyGo").disabled=!0,await Pe.load,we.ucak(Y,Pe.ucak(Y)),u(we.scene),h.forEach(Oe=>Oe.envMapIntensity=Oe.userData.e*c.flight),Ie("#flyGo").disabled=!1}document.body.classList.toggle("noab",!we.tip().ab),Ie("#flyBest").textContent=At()?"En iyi skorun: "+at(At()):"",we.reset(),we.st.mode="hazir"};[...Ie("#flyPick").children].forEach((Y,Pe)=>Y.onclick=()=>{V(ni[Pe]),Y.blur()});let We=Y=>{typeof Y!="string"&&(Y=tn||ni[Dn]),we||(we=Qd(Ui,r),we.scene.environment=r,a.flight=we,u(we.scene),we.cockpit.load.then(()=>{u(we.scene);let Pe=we.cockpit.G;Pe.position.copy(we.camera.position),Pe.visible=!0,i.setRenderTarget(ce),i.render(we.scene,we.camera),i.setRenderTarget(null),Pe.visible=!1}),we.onEnd=Pe=>setTimeout(()=>{if(!Te)return;let Oe=we.st,wt=we.n-Oe.hit,nt=Oe.time+wt*5;if(Pe){let dt=At(),bn=!dt||nt<dt;if(bn)try{localStorage.setItem(_t(),nt)}catch{}ze(bn?"Yeni rekor!":"Parkur bitti",`${Oe.hit}/${we.n} kap\u0131, skor ${at(nt)}`+(wt?" (ka\xE7an her kap\u0131 +5 sn).":".")+(Oe.figur?` ${Oe.figur} fig\xFCr yapt\u0131n.`:""),"Tekrar u\xE7")}else ze("U\xE7a\u011F\u0131 kaybettin",Oe.vrille?"U\xE7ak viteye girdi ve toparlanamad\u0131. Kumanday\u0131 b\u0131rak, burnu a\u015Fa\u011F\u0131 ver, gaz\u0131 a\xE7.":`${Oe.hit} kap\u0131 ge\xE7tin. Vadide al\xE7al ama yere yakla\u015F\u0131nca burnu kald\u0131r.`,"Tekrar dene")},Pe?700:1400)),Te=!0,document.body.classList.add("flying"),we.st.mode="hazir",we.reset(),we.st.mode="hazir",ze("Vadi parkuru",`U\xE7a\u011F\u0131n\u0131 se\xE7. ${we.n} kap\u0131dan ge\xE7, yere \xE7arpma, en k\u0131sa s\xFCrede bitir.`,"Kalk\u0131\u015F"),V(Y),Ie("#flyGo").focus()},He=()=>{a.filo?.yenile?.(),Te=!1,$e=0,document.body.classList.remove("flying","dead"),Ie("#flyMsg").hidden=!0,fe=performance.now()};document.addEventListener("click",Y=>{let Pe=Y.target.closest(".goFly,.goSec,.goTop");Pe&&(Pe.classList.contains("goFly")?We():Pe.classList.contains("goSec")?re(null):Gs(0))}),Ie("#seGo").onclick=()=>re(ni[Dn]),Ie("#seFly").onclick=()=>We(ni[Dn]),Ie("#flyExit").onclick=He,Ie("#flyGo").onclick=()=>{we.reset(),Ie("#flyMsg").hidden=!0,Ie("#flyGo").blur()},Ie("#flyView").onclick=Y=>{we.toggleView(),Y.currentTarget.blur()};for(let[Y,Pe]of[["#flyRoll","tonoz"],["#flyLoop","takla"]])Ie(Y).onpointerdown=Oe=>{Oe.preventDefault(),Oe.stopPropagation(),we?.figur(Pe)};addEventListener("keydown",Y=>{if(Y.code==="KeyV"&&!Y.repeat&&ou(Ti+1),!Te){tn||(Y.code==="ArrowRight"?(Gr(1),Y.preventDefault()):Y.code==="ArrowLeft"?(Gr(-1),Y.preventDefault()):Y.code==="Enter"&&!Y.target.closest("button")&&re(ni[Dn]));return}if(Y.code==="Escape")return He();Y.code==="KeyC"&&!Y.repeat&&we.toggleView(),Y.code==="KeyR"&&!Y.repeat&&we.figur("tonoz"),Y.code==="KeyT"&&!Y.repeat&&we.figur("takla"),Ge[Y.code]=!0,Ie("#flyMsg").hidden&&/Arrow|Space/.test(Y.code)&&Y.preventDefault()}),addEventListener("keyup",Y=>Ge[Y.code]=!1),addEventListener("blur",()=>{for(let Y in Ge)Ge[Y]=!1});let ht=0,rt=null;addEventListener("wheel",Y=>{if(tn||Te)return;let Pe=performance.now();Pe-ht<450||Math.abs(Y.deltaY)+Math.abs(Y.deltaX)<8||(ht=Pe,Gr((Math.abs(Y.deltaX)>Math.abs(Y.deltaY)?Y.deltaX:Y.deltaY)>0?1:-1))},{passive:!0}),addEventListener("pointerdown",Y=>{rt=!tn&&!Te&&!Y.target.closest("button")?Y.clientX:null}),addEventListener("pointerup",Y=>{if(rt===null)return;let Pe=Y.clientX-rt;rt=null,Math.abs(Pe)>45&&Gr(Pe<0?1:-1)});let Ot=0,kt=0,Ht=Ie("#fly");Ht.addEventListener("pointerdown",Y=>{Y.pointerType!=="mouse"&&!Y.target.closest("button")&&(Ot=Y.clientX,kt=Y.clientY)}),Ht.addEventListener("pointermove",Y=>{if(!we||Be.key||Y.target.closest("button"))return;let Pe=Math.min(G,W),Oe=we.st,wt=nt=>Math.sign(nt)*Math.pow(Math.min(1,Math.abs(nt)),1.35);Y.pointerType==="mouse"?(Oe.ix=wt((Y.clientX-G/2)/(Pe*.48)),Oe.iy=wt(-(Y.clientY-W/2)/(Pe*.44))):(Oe.ix=wt((Y.clientX-Ot)/(Pe*.28)),Oe.iy=wt(-(Y.clientY-kt)/(Pe*.28)))}),Ht.addEventListener("pointerup",Y=>{we&&Y.pointerType!=="mouse"&&!Y.target.closest("button")&&(we.st.ix=we.st.iy=0)}),Ht.addEventListener("wheel",Y=>{we.st.thr=It(we.st.thr-Y.deltaY*6e-4),Y.preventDefault()},{passive:!1});let ft=Ie("#flyAb");ft.onpointerdown=Y=>{Be.ab=!0,ft.setPointerCapture(Y.pointerId)},ft.onpointerup=ft.onpointercancel=()=>Be.ab=!1;let Ft=()=>{let Y=Math.min(devicePixelRatio,2);(Ee.width!==G*Y|0||Ee.height!==W*Y|0)&&(Ee.width=G*Y|0,Ee.height=W*Y|0),vt.setTransform(Y,0,0,Y,0,0)},$t=(Y,Pe)=>{let Oe=we.st,wt=G/W;Z!=="flight"&&(Qe("flight"),h.forEach(bn=>bn.envMapIntensity=bn.userData.e*c.flight),m.scene=we.scene,m.camera=we.camera),Be(),we.update(Y,Pe,wt),we.camera.aspect=wt,we.camera.updateProjectionMatrix(),we.camera.updateMatrixWorld(),Pa.uH.value=W*ie*.5/Math.tan(we.camera.fov*Math.PI/360);let nt=g.uniforms,dt=Oe.gk||0;nt.uT.value=Pe%10,nt.uFlash.value=0,nt.uBul.value=0,nt.uVin.value=.75+dt*.9,$e=Oe.mode==="carpti"?Math.min(1,$e+Y/.09):Math.max(0,$e-Y/.6),nt.uFade.value=Math.max($e,dt*.35),document.body.classList.toggle("dead",Oe.mode==="carpti"),nt.uMode.value=Ti,b.strength=.28,p.render(),Ft(),ep(vt,G,W,we,Ti>0),Ie("#flyNum").textContent=Oe.mode==="sayim"?Math.ceil(Oe.count):"",Ie("#flyStat").textContent=`${Oe.hit}/${we.n} kap\u0131 \xB7 ${at(Oe.time)}`,Ie("#flyUyari").textContent=Oe.mode==="ucus"&&Oe.uyari||""},fn=()=>{let Y=performance.now(),Pe=Math.min(.1,(Y-fe)/1e3);fe=Y;let Oe=ti!==null?+(vn.get("t")||3):(Y-he)/1e3;if(Te)return $t(ti!==null?.016:Pe,Oe),ne()?void 0:(Ke(Pe),requestAnimationFrame(fn));ve?(F=Math.min(1,F+Pe/.3),F>=1&&(ve(),ve=null)):F=Math.max(0,F-Pe/.5);let wt=g.uniforms,nt=G/W,dt=0;if(wt.uT.value=Oe%10,!tn){let Fe=l("filo");Z!=="filo"&&(Qe("filo"),h.forEach(st=>st.envMapIntensity=st.userData.e*c.filo),m.scene=Fe.scene,m.camera=Fe.camera);let je=Dn-j;return j+=je*(1-Math.exp(-Pe*5)),Math.abs(je)<.001&&(j=Dn),Fe.camera.userData.pr=ie,Fe.secim(j,Oe,nt,Pe),Fe.camera.aspect=nt,Fe.camera.updateProjectionMatrix(),Fe.camera.updateMatrixWorld(),Pa.uH.value=W*ie*.5/Math.tan(Fe.camera.fov*Math.PI/360),k<9&&(k+=Pe/2.3),wt.uFlash.value=0,wt.uMode.value=Ti,wt.uBul.value=0,wt.uVin.value=.6,wt.uFade.value=Math.max(F,1-ye(It(k*1.6))),b.strength=.12,p.render(),Ie("#seWait").textContent=Dn>0&&!Fe.ready?"U\xE7aklar y\xFCkleniyor\u2026":"",Ie("#seGo").disabled=Dn>0&&!Fe.ready,ne()?void 0:(Ke(Pe),requestAnimationFrame(fn))}let bn=fp(),Ve=ti??It(scrollY/Qi,0,bn);Q+=(Ve-Q)*(Na?1:1-Math.exp(-Pe*6)),Math.abs(Ve-Q)<4e-4&&(Q=Ve),k<9&&!vn.has("intro")&&(k+=Pe/2.3);let qn=_e(Q),Lt=l(qn),C=tn==="F16",te=C?Q<.85:Q<1;qn!==Z&&(Qe(qn),h.forEach(Fe=>Fe.envMapIntensity=Fe.userData.e*c[qn]),m.scene=Lt.scene,m.camera=Lt.camera),Lt.camera.userData.pr=ie,C?te?(Lt.intro(It(k),nt),Lt.jet.show(k<1)):(Lt.jet&&Lt.jet.show(!0),dt=ke(Lt,Q,Oe,nt)):Lt.ready&&(dt=Lt.site(tn,Q,Oe,nt,k,Hr[tn].o)),Lt.camera.aspect=nt,Lt.camera.updateProjectionMatrix(),Lt.camera.updateMatrixWorld(),Pa.uH.value=W*ie*.5/Math.tan(Lt.camera.fov*Math.PI/360);let ae=!C&&(Lt.yer==="gorev"||Lt.yer==="giris");wt.uFlash.value=dt*.85,wt.uMode.value=ae&&Lt.mode&&!Ti?Lt.mode:Ti,wt.uBul.value=C?0:Lt.bulut||0,wt.uFade.value=Math.max(F,C?0:Lt.ready?Lt.fade:1,!C&&k<0?1:0);let ue=C?qn+"|"+[.85,4.55,9.95,12,15,Tl].filter(Fe=>Q>=Fe).length:tn+"|"+Lt.yer+"|"+(Lt.yer==="gorev"?Lt.sah:"");D&&ue!==D&&R&&Oe>.5&&(w=1),D=ue,wt.uMix.value=ye(It(w)),w=Math.max(0,w-Pe/.9),wt.uVin.value=ae?.4:.75,b.strength=C?qn==="hangar"?.1:te?.25:.36:ae?tn==="ANKA3"||tn==="KAAN"?.26:.14:.12,p.render(),w<=0&&R&&++J%5===0&&i.copyFramebufferToTexture(L,R);let le=te&&k>(C?1:.55)?1-ye(se(Q,.15,.6)):0,Re=Ie("#hero");Re.style.opacity=le,Re.style.visibility=le>0?"visible":"hidden",Re.classList.toggle("in",k>(C?1.05:.6));for(let Fe of ka){let je=ml(Q,Fe.a,Fe.b,.22);Fe.el.style.opacity=je,Fe.el.style.visibility=je>.01?"visible":"hidden",Fe.el.style.setProperty("--y",(1-je)*(Q<(Fe.a+Fe.b)/2?26:-26)+"px")}if(C){mp(Q<12.75?0:Q<13.45?1:Q<14.2?2:3);let Fe=ml(Q,12.35,14.9,.2);Ie("#spots").style.opacity=Fe,Ie("#spots").style.visibility=Fe>.01?"visible":"hidden",Fe>.01&&Al("#spots .spot").forEach((je,st)=>{let[pt,ut]=a.studio.project(st,G,W);je.style.transform=`translate(${pt}px,${ut}px)`,je.classList.toggle("off",!a.studio.facing(st))}),Ie("#hedef").style.opacity=0}else{ae&&(Ie("#tkSah").textContent=Lt.sah,Ie("#tkHud").textContent=Lt.hud),Ie("#hedef").style.opacity=ae&&Lt.kilit||0,Ie("#hedef").classList.toggle("on",ae&&(Lt.kilit||0)>.95),Lt.hs>=0&&Oy(Lt.hs);let Fe=ml(Q,tt.muh+.1,tt.ozl-.05,.2),je=Ie("#tkSpots");je.style.opacity=Fe,je.style.visibility=Fe>.01?"visible":"hidden",Fe>.01&&Lt.ready&&[...je.children].forEach((st,pt)=>{let[ut,Vt,Sn]=Lt.nokta(tn,pt,G,W);st.style.transform=`translate(${ut}px,${Vt}px)`,st.classList.toggle("off",!Sn)})}let et=0;if(es.forEach((Fe,je)=>{Q>=Fe[0]&&(et=je)}),et+""!==ee&&(ee=et+"",q=et,[...Ie("#nav").children].forEach((Fe,je)=>Fe.setAttribute("aria-current",je===et)),Ie("#next").textContent=et===0?"A\u015Fa\u011F\u0131 kayd\u0131r":et<es.length-1?es[et+1][1]:"Ba\u015Fa d\xF6n"),Ie("#foot").style.opacity=k>1.3||Q>.5?1:0,vn.has("bench")){let Fe=new Uint8Array(4);d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,Fe);let je=performance.now();for(let st=0;st<30;st++)C?ke(Lt,Q,Oe+st/60,nt):Lt.site(tn,Q,Oe+st/60,nt,9,Hr[tn].o),p.render(),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,Fe);window.BENCH=["p="+Q,((performance.now()-je)/30).toFixed(1)+"ms",i.info.render.calls,G+"x"+W+"@"+ie,d.getParameter(d.RENDERER)];return}ne()||(Ke(Pe),requestAnimationFrame(fn))};Ie("#foot").onclick=()=>Gs(q<es.length-1?es[q+1][2]:0),Ie("#logo").onclick=Y=>{Y.preventDefault(),tn&&re(null)},lp(),bl(),tn&&scrollTo({top:(ti??0)*Qi,behavior:"instant"}),document.body.classList.add("ready"),fe=performance.now(),!(vn.has("fly")&&(We(vn.get("ucak")||void 0),window.FL=we,+vn.get("fly")>0&&(we.debug(+vn.get("fly")),vn.has("v")&&(we.toggleView(),we.cockpit.load.then(()=>{ge=0,fn()})),Ie("#flyMsg").hidden=!0,vn.has("v"))))&&fn()}Fy().catch(i=>{console.error(i),Ie("#load").innerHTML="<p>3D sahne a\xE7\u0131lamad\u0131. Siteyi <b>BASLAT.bat</b> ile a\xE7t\u0131\u011F\u0131ndan ve taray\u0131c\u0131nda WebGL\u2019in a\xE7\u0131k oldu\u011Fundan emin ol.</p>"});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
