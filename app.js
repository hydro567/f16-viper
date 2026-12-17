var Kc="160";var mp=0,iu=1,gp=2;var $f=1,Zc=2,ki=3,Ei=0,vn=1,Jt=2;var bi=0,cr=1,Dn=2,su=3,ru=4,$c=5,ys=100,vp=101,xp=102,au=103,ou=104,yp=200,Jc=201,_p=202,Mp=203,rc=204,ra=205,bp=206,Sp=207,Ep=208,Tp=209,Ap=210,wp=211,Rp=212,Cp=213,Pp=214,Lp=0,Ip=1,Dp=2,mo=3,Up=4,Np=5,kp=6,zp=7,Jf=0,Fp=1,Op=2,Si=0,Bp=1,Hp=2,Gp=3,Vp=4,Wp=5,Xp=6,lu="attached",qp="detached",jf=300,fr=301,dr=302,ac=303,oc=304,Qo=306,Bi=1e3,Hn=1001,aa=1002,on=1003,go=1004;var Jr=1005;var _n=1006,jc=1007;var ts=1008;var es=1009,Yp=1010,Kp=1011,Qc=1012,Qf=1013,ji=1014,Fi=1015,Fn=1016,ed=1017,td=1018,bs=1020,Zp=1021,Zn=1023,$p=1024,Jp=1025,Ss=1026,pr=1027,jp=1028,nd=1029,Qp=1030,id=1031,sd=1033,bl=33776,Sl=33777,El=33778,Tl=33779,cu=35840,hu=35841,uu=35842,fu=35843,rd=36196,du=37492,pu=37496,mu=37808,gu=37809,vu=37810,xu=37811,yu=37812,_u=37813,Mu=37814,bu=37815,Su=37816,Eu=37817,Tu=37818,Au=37819,wu=37820,Ru=37821,Al=36492,Cu=36494,Pu=36495,em=36283,Lu=36284,Iu=36285,Du=36286;var mr=2300,Ts=2301,wl=2302,Uu=2400,Nu=2401,ku=2402,tm=2500;var ad=0,el=1,ba=2,od=3e3,Es=3001,nm=3200,im=3201,ld=0,sm=1,zn="",Ot="srgb",fn="srgb-linear",eh="display-p3",tl="display-p3-linear",vo="linear",$t="srgb",xo="rec709",yo="p3";var Os=7680;var zu=519,rm=512,am=513,om=514,cd=515,lm=516,cm=517,hm=518,um=519,lc=35044;var Fu="300 es",cc=1035,Oi=2e3,_o=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,jr=Math.PI/180,gr=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function un(i,e,t){return Math.max(e,Math.min(t,i))}function th(i,e){return(i%e+e)%e}function fm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dm(i,e,t){return i!==e?(t-i)/(e-i):0}function Qr(i,e,t){return(1-t)*i+t*e}function pm(i,e,t,n){return Qr(i,e,1-Math.exp(-t*n))}function mm(i,e=1){return e-Math.abs(th(i,e*2)-e)}function gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ym(i,e){return i+Math.random()*(e-i)}function _m(i){return i*(.5-Math.random())}function Mm(i){i!==void 0&&(Ou=i);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*jr}function Sm(i){return i*gr}function hc(i){return(i&i-1)===0&&i!==0}function Em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hd={DEG2RAD:jr,RAD2DEG:gr,generateUUID:$n,clamp:un,euclideanModulo:th,mapLinear:fm,inverseLerp:dm,lerp:Qr,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:vm,randInt:xm,randFloat:ym,randFloatSpread:_m,seededRandom:Mm,degToRad:bm,radToDeg:Sm,isPowerOfTwo:hc,ceilPowerOfTwo:Em,floorPowerOfTwo:Mo,setQuaternionFromProperEuler:Tm,normalize:Vt,denormalize:Mi},Ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],_=s[0],p=s[3],m=s[6],b=s[1],y=s[4],g=s[7],R=s[2],w=s[5],D=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*p+o*y+l*w,r[6]=a*m+o*g+l*D,r[1]=c*_+h*b+u*R,r[4]=c*p+h*y+u*w,r[7]=c*m+h*g+u*D,r[2]=f*_+d*b+v*R,r[5]=f*p+d*y+v*w,r[8]=f*m+d*g+v*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Ct;function ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Am(){let i=oa("canvas");return i.style.display="block",i}var Bu={};function ea(i){i in Bu||(Bu[i]=!0,console.warn(i))}var Hu=new Ct().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gu=new Ct().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ua={[fn]:{transfer:vo,primaries:xo,toReference:i=>i,fromReference:i=>i},[Ot]:{transfer:$t,primaries:xo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[tl]:{transfer:vo,primaries:yo,toReference:i=>i.applyMatrix3(Gu),fromReference:i=>i.applyMatrix3(Hu)},[eh]:{transfer:$t,primaries:yo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Gu),fromReference:i=>i.applyMatrix3(Hu).convertLinearToSRGB()}},wm=new Set([fn,tl]),Nt={enabled:!0,_workingColorSpace:fn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!wm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ua[e].toReference,s=Ua[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ua[i].primaries},getTransfer:function(i){return i===zn?vo:Ua[i].transfer}};function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=oa("canvas")),Bs.width=e.width,Bs.height=e.height;let n=Bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rm=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=$n(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cm=0,xn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=_n,a=ts,o=Zn,l=es,c=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=$n(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Es?Ot:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ot?Es:od}set encoding(e){ea("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Es?Ot:zn}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=jf;xn.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,g=(d+1)/2,R=(m+1)/2,w=(h+f)/4,D=(u+_)/4,$=(v+p)/4;return y>g&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=D/n):g>R?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=w/s,r=$/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=D/r,s=$/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-v)*(p-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-v)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ea("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Es?Ot:zn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new So(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fc=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==v){let p=1-o,m=l*f+c*d+h*v+u*_,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),w=Math.atan2(R,m*b);p=Math.sin(p*w)/R,o=Math.sin(o*w)/R}let g=o*b;if(l=l*p+f*g,c=c*p+d*g,h=h*p+v*g,u=u*p+_*g,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-o*d,e[t+2]=c*v+h*d+o*f-l*u,e[t+3]=h*v-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new N,Vu=new ln,Mn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),ka.subVectors(this.max,Hr),Hs.subVectors(e.a,Hr),Gs.subVectors(e.b,Hr),Vs.subVectors(e.c,Hr),Yi.subVectors(Gs,Hs),Ki.subVectors(Vs,Gs),ps.subVectors(Hs,Vs);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-ps.y,ps.x,0];return!Il(t,Hs,Gs,Vs,ka)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Hs,Gs,Vs,ka))?!1:(za.crossVectors(Yi,Ki),t=[za.x,za.y,za.z],Il(t,Hs,Gs,Vs,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pi=[new N,new N,new N,new N,new N,new N,new N,new N],ci=new N,Na=new Mn,Hs=new N,Gs=new N,Vs=new N,Yi=new N,Ki=new N,ps=new N,Hr=new N,ka=new N,za=new N,ms=new N;function Il(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pm=new Mn,Gr=new N,Dl=new N,Gn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Dl)),this.expandByPoint(Gr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new N,Ul=new N,Fa=new N,Zi=new N,Nl=new N,Oa=new N,kl=new N,vr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ul.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Zi.dot(this.direction),l=-Zi.dot(Fa),c=Zi.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ul).addScaledVector(Fa,f),d}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){Nl.subVectors(t,e),Oa.subVectors(n,e),kl.crossVectors(Nl,Oa);let a=this.direction.dot(kl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,e);let l=o*this.direction.dot(Oa.crossVectors(Zi,Oa));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(Zi));if(c<0||l+c>a)return null;let h=-o*Zi.dot(kl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,v=c*h,_=c*u;t[0]=f+_*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,v=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Im)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),$i.crossVectors(n,On),$i.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),$i.crossVectors(n,On)),$i.normalize(),Ba.crossVectors(On,$i),s[0]=$i.x,s[4]=Ba.x,s[8]=On.x,s[1]=$i.y,s[5]=Ba.y,s[9]=On.y,s[2]=$i.z,s[6]=Ba.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],_=n[6],p=n[10],m=n[14],b=n[3],y=n[7],g=n[11],R=n[15],w=s[0],D=s[4],$=s[8],E=s[12],P=s[1],H=s[5],W=s[9],re=s[13],z=s[2],X=s[6],Q=s[10],fe=s[14],ue=s[3],K=s[7],k=s[11],T=s[15];return r[0]=a*w+o*P+l*z+c*ue,r[4]=a*D+o*H+l*X+c*K,r[8]=a*$+o*W+l*Q+c*k,r[12]=a*E+o*re+l*fe+c*T,r[1]=h*w+u*P+f*z+d*ue,r[5]=h*D+u*H+f*X+d*K,r[9]=h*$+u*W+f*Q+d*k,r[13]=h*E+u*re+f*fe+d*T,r[2]=v*w+_*P+p*z+m*ue,r[6]=v*D+_*H+p*X+m*K,r[10]=v*$+_*W+p*Q+m*k,r[14]=v*E+_*re+p*fe+m*T,r[3]=b*w+y*P+g*z+R*ue,r[7]=b*D+y*H+g*X+R*K,r[11]=b*$+y*W+g*Q+R*k,r[15]=b*E+y*re+g*fe+R*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],_=e[7],p=e[11],m=e[15];return v*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],_=e[13],p=e[14],m=e[15],b=u*p*c-_*f*c+_*l*d-o*p*d-u*l*m+o*f*m,y=v*f*c-h*p*c-v*l*d+a*p*d+h*l*m-a*f*m,g=h*_*c-v*u*c+v*o*d-a*_*d-h*o*m+a*u*m,R=v*u*l-h*_*l-v*o*f+a*_*f+h*o*p-a*u*p,w=t*b+n*y+s*g+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return e[0]=b*D,e[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*D,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*m+n*l*m)*D,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*D,e[4]=y*D,e[5]=(h*p*r-v*f*r+v*s*d-t*p*d-h*s*m+t*f*m)*D,e[6]=(v*l*r-a*p*r-v*s*c+t*p*c+a*s*m-t*l*m)*D,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*D,e[8]=g*D,e[9]=(v*u*r-h*_*r-v*n*d+t*_*d+h*n*m-t*u*m)*D,e[10]=(a*_*r-v*o*r+v*n*c-t*_*c-a*n*m+t*o*m)*D,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*D,e[12]=R*D,e[13]=(h*_*s-v*u*s+v*n*f-t*_*f-h*n*p+t*u*p)*D,e[14]=(v*o*s-a*_*s-v*n*l+t*_*l+a*n*p-t*o*p)*D,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,_=a*h,p=a*u,m=o*u,b=l*c,y=l*h,g=l*u,R=n.x,w=n.y,D=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+g)*R,s[2]=(v-y)*R,s[3]=0,s[4]=(d-g)*w,s[5]=(1-(f+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(v+y)*D,s[9]=(p-b)*D,s[10]=(1-(f+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let c=1/r,h=1/a,u=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Oi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,v;if(o===Oi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_o)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Oi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h,v,_;if(o===Oi)v=(a+r)*u,_=-2*u;else if(o===_o)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new N,hi=new ht,Lm=new N(0,0,0),Im=new N(1,1,1),$i=new N,Ba=new N,On=new N,Wu=new ht,Xu=new ln,xr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,qu=new N,Xs=new ln,Ii=new ht,Ha=new N,Vr=new N,Um=new N,Nm=new ln,Yu=new N(1,0,0),Ku=new N(0,1,0),Zu=new N(0,0,1),km={type:"added"},zm={type:"removed"},qt=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new xr,n=new ln,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ct}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Vr,Ha,this.up):Ii.lookAt(Ha,Vr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(km)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new N(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new N,Di=new N,zl=new N,Ui=new N,qs=new N,Ys=new N,$u=new N,Fl=new N,Ol=new N,Bl=new N,Ga=!1,Ms=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Di.subVectors(n,t),zl.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Di),l=ui.dot(zl),c=Di.dot(Di),h=Di.dot(zl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getUV(e,t,n,s,r,a,o,l){return Ga===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ga=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Di.subVectors(e,t),ui.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ui.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Ga===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ga=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,n),Ys.subVectors(r,n),Fl.subVectors(e,n);let l=qs.dot(Fl),c=Ys.dot(Fl);if(l<=0&&c<=0)return t.copy(n);Ol.subVectors(e,s);let h=qs.dot(Ol),u=Ys.dot(Ol);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qs,a);Bl.subVectors(e,r);let d=qs.dot(Bl),v=Ys.dot(Bl);if(v>=0&&d<=v)return t.copy(r);let _=d*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Ys,o);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return $u.subVectors(r,s),o=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector($u,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Nt.workingColorSpace){if(e=th(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return Nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=Cl(e.r),this.g=Cl(e.g),this.b=Cl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Nt.fromWorkingColorSpace(Rn.copy(this),e),Math.round(un(Rn.r*255,0,255))*65536+Math.round(un(Rn.g*255,0,255))*256+Math.round(un(Rn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.fromWorkingColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Ot){Nt.fromWorkingColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Va);let n=Qr(Ji.h,Va.h,t),s=Qr(Ji.s,Va.s,t),r=Qr(Ji.l,Va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Ke;Ke.NAMES=fd;var Fm=0,Un=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=cr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ra,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rc&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new N,Wa=new Ce,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var Ao=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Om=0,Kn=new ht,Gl=new qt,Ks=new N,Bn=new Mn,Wr=new Mn,gn=new N,Pt=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?wo:Ao)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new nt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Bn.min,Wr.min),Bn.expandByPoint(gn),gn.addVectors(Bn.max,Wr.max),Bn.expandByPoint(gn)):(Bn.expandByPoint(Wr.min),Bn.expandByPoint(Wr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(e,c),gn.add(Ks)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let P=0;P<o;P++)c[P]=new N,h[P]=new N;let u=new N,f=new N,d=new N,v=new Ce,_=new Ce,p=new Ce,m=new N,b=new N;function y(P,H,W){u.fromArray(s,P*3),f.fromArray(s,H*3),d.fromArray(s,W*3),v.fromArray(a,P*2),_.fromArray(a,H*2),p.fromArray(a,W*2),f.sub(u),d.sub(u),_.sub(v),p.sub(v);let re=1/(_.x*p.y-p.x*_.y);isFinite(re)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(re),b.copy(d).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(re),c[P].add(m),c[H].add(m),c[W].add(m),h[P].add(b),h[H].add(b),h[W].add(b))}let g=this.groups;g.length===0&&(g=[{start:0,count:n.length}]);for(let P=0,H=g.length;P<H;++P){let W=g[P],re=W.start,z=W.count;for(let X=re,Q=re+z;X<Q;X+=3)y(n[X+0],n[X+1],n[X+2])}let R=new N,w=new N,D=new N,$=new N;function E(P){D.fromArray(r,P*3),$.copy(D);let H=c[P];R.copy(H),R.sub(D.multiplyScalar(D.dot(H))).normalize(),w.crossVectors($,H);let re=w.dot(h[P])<0?-1:1;l[P*4]=R.x,l[P*4+1]=R.y,l[P*4+2]=R.z,l[P*4+3]=re}for(let P=0,H=g.length;P<H;++P){let W=g[P],re=W.start,z=W.count;for(let X=re,Q=re+z;X<Q;X+=3)E(n[X+0]),E(n[X+1]),E(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new Ht(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new ht,gs=new vr,Xa=new Gn,ju=new N,Zs=new N,$s=new N,Js=new N,Vl=new N,qa=new N,Ya=new Ce,Ka=new Ce,Za=new Ce,Qu=new N,ef=new N,tf=new N,$a=new N,Ja=new N,Ze=class extends qt{constructor(e=new Pt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Vl.fromBufferAttribute(u,e),a?qa.addScaledVector(Vl,h):qa.addScaledVector(Vl.sub(t),h))}t.add(qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Xa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Xa,ju)===null||gs.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],m=a[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,R=y;g<R;g+=3){let w=o.getX(g),D=o.getX(g+1),$=o.getX(g+2);s=ja(this,m,e,n,c,h,u,w,D,$),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=v,m=_;p<m;p+=3){let b=o.getX(p),y=o.getX(p+1),g=o.getX(p+2);s=ja(this,a,e,n,c,h,u,b,y,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],m=a[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,R=y;g<R;g+=3){let w=g,D=g+1,$=g+2;s=ja(this,m,e,n,c,h,u,w,D,$),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=v,m=_;p<m;p+=3){let b=p,y=p+1,g=p+2;s=ja(this,a,e,n,c,h,u,b,y,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Bm(i,e,t,n,s,r,a,o){let l;if(e.side===vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ei,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function ja(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Zs),i.getVertexPosition(l,$s),i.getVertexPosition(c,Js);let h=Bm(i,e,t,n,Zs,$s,Js,$a);if(h){s&&(Ya.fromBufferAttribute(s,o),Ka.fromBufferAttribute(s,l),Za.fromBufferAttribute(s,c),h.uv=Ms.getInterpolation($a,Zs,$s,Js,Ya,Ka,Za,new Ce)),r&&(Ya.fromBufferAttribute(r,o),Ka.fromBufferAttribute(r,l),Za.fromBufferAttribute(r,c),h.uv1=Ms.getInterpolation($a,Zs,$s,Js,Ya,Ka,Za,new Ce),h.uv2=h.uv1),a&&(Qu.fromBufferAttribute(a,o),ef.fromBufferAttribute(a,l),tf.fromBufferAttribute(a,c),h.normal=Ms.getInterpolation($a,Zs,$s,Js,Qu,ef,tf,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ms.getNormal(Zs,$s,Js,u.normal),h.face=u}return h}var sn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function v(_,p,m,b,y,g,R,w,D,$,E){let P=g/D,H=R/$,W=g/2,re=R/2,z=w/2,X=D+1,Q=$+1,fe=0,ue=0,K=new N;for(let k=0;k<Q;k++){let T=k*H-re;for(let Y=0;Y<X;Y++){let B=Y*P-W;K[_]=B*b,K[p]=T*y,K[m]=z,c.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[m]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(Y/D),u.push(1-k/$),fe+=1}}for(let k=0;k<$;k++)for(let T=0;T<D;T++){let Y=f+T+X*k,B=f+T+X*(k+1),q=f+(T+1)+X*(k+1),te=f+(T+1)+X*k;l.push(Y,B,te),l.push(B,q,te),ue+=6}o.addGroup(d,ue,E),d+=ue,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Hm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){return i.getRenderTarget()===null?i.outputColorSpace:Nt.workingColorSpace}var wr={clone:yr,merge:In},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ro=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bt=class extends Ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Qs=1,dc=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(js,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Bt(js,Qs,e,t);r.layers=this.layers,this.add(r);let a=new Bt(js,Qs,e,t);a.layers=this.layers,this.add(a);let o=new Bt(js,Qs,e,t);o.layers=this.layers,this.add(o);let l=new Bt(js,Qs,e,t);l.layers=this.layers,this.add(l);let c=new Bt(js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Co=class extends xn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pc=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ea("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Es?Ot:zn),this.texture=new Co(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:bi});r.uniforms.tEquirect.value=t;let a=new Ze(s,r),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=_n),new dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wl=new N,Wm=new N,Xm=new Ct,zi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(Wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xm.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Gn,Qa=new N,la=class{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,a=new zi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],v=s[9],_=s[10],p=s[11],m=s[12],b=s[13],y=s[14],g=s[15];if(n[0].setComponents(l-r,f-c,p-d,g-m).normalize(),n[1].setComponents(l+r,f+c,p+d,g+m).normalize(),n[2].setComponents(l+a,f+h,p+v,g+b).normalize(),n[3].setComponents(l-a,f-h,p-v,g-b).normalize(),n[4].setComponents(l-o,f-u,p-_,g-y).normalize(),t===Oi)n[5].setComponents(l+o,f+u,p+_,g+y).normalize();else if(t===_o)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qm(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let _=0,p=v.length;_<p;_++){let m=v[_];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Yt=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],v=[],_=[],p=[];for(let m=0;m<h;m++){let b=m*f-a;for(let y=0;y<c;y++){let g=y*u-r;v.push(g,-b,0),_.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let y=b+c*m,g=b+c*(m+1),R=b+1+c*(m+1),w=b+1+c*m;d.push(y,g,w),d.push(g,R,w)}this.setIndex(d),this.setAttribute("position",new nt(v,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`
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
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,q0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,yv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Ym,alphahash_pars_fragment:Km,alphamap_fragment:Zm,alphamap_pars_fragment:$m,alphatest_fragment:Jm,alphatest_pars_fragment:jm,aomap_fragment:Qm,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:f0,color_pars_fragment:d0,color_pars_vertex:p0,color_vertex:m0,common:g0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:x0,displacementmap_pars_vertex:y0,displacementmap_vertex:_0,emissivemap_fragment:M0,emissivemap_pars_fragment:b0,colorspace_fragment:S0,colorspace_pars_fragment:E0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:w0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:B0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:I0,fog_pars_fragment:D0,gradientmap_pars_fragment:U0,lightmap_fragment:N0,lightmap_pars_fragment:k0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:H0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:K0,lights_fragment_end:Z0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:_g,packing:Mg,premultiplied_alpha_fragment:bg,project_vertex:Sg,dithering_fragment:Eg,dithering_pars_fragment:Tg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Ig,skinning_pars_vertex:Dg,skinning_vertex:Ug,skinnormal_vertex:Ng,specularmap_fragment:kg,specularmap_pars_fragment:zg,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Vg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:Kg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:Jg,depth_vert:jg,depth_frag:Qg,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:ov,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:vv,meshtoon_vert:xv,meshtoon_frag:yv,points_vert:_v,points_frag:Mv,shadow_vert:bv,shadow_frag:Sv,sprite_vert:Ev,sprite_frag:Tv},Xe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},_i={basic:{uniforms:In([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:In([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:In([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:In([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:In([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:In([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:In([Xe.points,Xe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:In([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:In([Xe.common,Xe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:In([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:In([Xe.sprite,Xe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:In([Xe.common,Xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:In([Xe.lights,Xe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};_i.physical={uniforms:In([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var eo={r:0,b:0,g:0};function Av(i,e,t,n,s,r,a){let o=new Ke(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(p,m){let b=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),b=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Qo)?(h===void 0&&(h=new Ze(new sn(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:yr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(y.colorSpace)!==$t,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new Yt(2,2),new bt({name:"BackgroundMaterial",uniforms:yr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(y.colorSpace)!==$t,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(eo,dd(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:v}}function wv(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(z,X,Q,fe,ue){let K=!1;if(a){let k=_(fe,Q,X);c!==k&&(c=k,d(c.object)),K=m(z,fe,Q,ue),K&&b(z,fe,Q,ue)}else{let k=X.wireframe===!0;(c.geometry!==fe.id||c.program!==Q.id||c.wireframe!==k)&&(c.geometry=fe.id,c.program=Q.id,c.wireframe=k,K=!0)}ue!==null&&t.update(ue,i.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,$(z,X,Q,fe),ue!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ue).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(z){return n.isWebGL2?i.bindVertexArray(z):r.bindVertexArrayOES(z)}function v(z){return n.isWebGL2?i.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function _(z,X,Q){let fe=Q.wireframe===!0,ue=o[z.id];ue===void 0&&(ue={},o[z.id]=ue);let K=ue[X.id];K===void 0&&(K={},ue[X.id]=K);let k=K[fe];return k===void 0&&(k=p(f()),K[fe]=k),k}function p(z){let X=[],Q=[],fe=[];for(let ue=0;ue<s;ue++)X[ue]=0,Q[ue]=0,fe[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Q,attributeDivisors:fe,object:z,attributes:{},index:null}}function m(z,X,Q,fe){let ue=c.attributes,K=X.attributes,k=0,T=Q.getAttributes();for(let Y in T)if(T[Y].location>=0){let q=ue[Y],te=K[Y];if(te===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(te=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(te=z.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;k++}return c.attributesNum!==k||c.index!==fe}function b(z,X,Q,fe){let ue={},K=X.attributes,k=0,T=Q.getAttributes();for(let Y in T)if(T[Y].location>=0){let q=K[Y];q===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(q=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(q=z.instanceColor));let te={};te.attribute=q,q&&q.data&&(te.data=q.data),ue[Y]=te,k++}c.attributes=ue,c.attributesNum=k,c.index=fe}function y(){let z=c.newAttributes;for(let X=0,Q=z.length;X<Q;X++)z[X]=0}function g(z){R(z,0)}function R(z,X){let Q=c.newAttributes,fe=c.enabledAttributes,ue=c.attributeDivisors;Q[z]=1,fe[z]===0&&(i.enableVertexAttribArray(z),fe[z]=1),ue[z]!==X&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,X),ue[z]=X)}function w(){let z=c.newAttributes,X=c.enabledAttributes;for(let Q=0,fe=X.length;Q<fe;Q++)X[Q]!==z[Q]&&(i.disableVertexAttribArray(Q),X[Q]=0)}function D(z,X,Q,fe,ue,K,k){k===!0?i.vertexAttribIPointer(z,X,Q,ue,K):i.vertexAttribPointer(z,X,Q,fe,ue,K)}function $(z,X,Q,fe){if(n.isWebGL2===!1&&(z.isInstancedMesh||fe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ue=fe.attributes,K=Q.getAttributes(),k=X.defaultAttributeValues;for(let T in K){let Y=K[T];if(Y.location>=0){let B=ue[T];if(B===void 0&&(T==="instanceMatrix"&&z.instanceMatrix&&(B=z.instanceMatrix),T==="instanceColor"&&z.instanceColor&&(B=z.instanceColor)),B!==void 0){let q=B.normalized,te=B.itemSize,ge=t.get(B);if(ge===void 0)continue;let j=ge.buffer,O=ge.type,ve=ge.bytesPerElement,we=n.isWebGL2===!0&&(O===i.INT||O===i.UNSIGNED_INT||B.gpuType===Qf);if(B.isInterleavedBufferAttribute){let Ee=B.data,Z=Ee.stride,oe=B.offset;if(Ee.isInstancedInterleavedBuffer){for(let Re=0;Re<Y.locationSize;Re++)R(Y.location+Re,Ee.meshPerAttribute);z.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Re=0;Re<Y.locationSize;Re++)g(Y.location+Re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Re=0;Re<Y.locationSize;Re++)D(Y.location+Re,te/Y.locationSize,O,q,Z*ve,(oe+te/Y.locationSize*Re)*ve,we)}else{if(B.isInstancedBufferAttribute){for(let Ee=0;Ee<Y.locationSize;Ee++)R(Y.location+Ee,B.meshPerAttribute);z.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ee=0;Ee<Y.locationSize;Ee++)g(Y.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ee=0;Ee<Y.locationSize;Ee++)D(Y.location+Ee,te/Y.locationSize,O,q,te*ve,te/Y.locationSize*Ee*ve,we)}}else if(k!==void 0){let q=k[T];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(Y.location,q);break;case 3:i.vertexAttrib3fv(Y.location,q);break;case 4:i.vertexAttrib4fv(Y.location,q);break;default:i.vertexAttrib1fv(Y.location,q)}}}}w()}function E(){W();for(let z in o){let X=o[z];for(let Q in X){let fe=X[Q];for(let ue in fe)v(fe[ue].object),delete fe[ue];delete X[Q]}delete o[z]}}function P(z){if(o[z.id]===void 0)return;let X=o[z.id];for(let Q in X){let fe=X[Q];for(let ue in fe)v(fe[ue].object),delete fe[ue];delete X[Q]}delete o[z.id]}function H(z){for(let X in o){let Q=o[X];if(Q[z.id]===void 0)continue;let fe=Q[z.id];for(let ue in fe)v(fe[ue].object),delete fe[ue];delete Q[z.id]}}function W(){re(),h=!0,c!==l&&(c=l,d(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:W,resetDefaultState:re,dispose:E,releaseStatesOfGeometry:P,releaseStatesOfProgram:H,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function Rv(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,v;if(s)d=i,v="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[v](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_];t.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Cv(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,g=a||e.has("OES_texture_float"),R=y&&g,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:y,floatFragmentTextures:g,floatVertexTextures:R,maxSamples:w}}function Pv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zi,o=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,y=b*4,g=m.clippingState||null;l.value=g,g=h(v,f,y,d);for(let R=0;R!==y;++R)g[R]=t[R];m.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,v!==!0||p===null){let m=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,g=d;y!==_;++y,g+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Lv(i){let e=new WeakMap;function t(a,o){return o===ac?a.mapping=fr:o===oc&&(a.mapping=dr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ac||o===oc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pc(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var is=class extends Ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ar=4,nf=[.125,.215,.35,.446,.526,.582],_s=20,Xl=new is,sf=new Ke,ql=null,Yl=0,Kl=0,xs=(1+Math.sqrt(5))/2,er=1/xs,rf=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,xs,er),new N(0,xs,-er),new N(er,0,xs),new N(-er,0,xs),new N(xs,er,0),new N(-xs,er,0)],_r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ql,Yl,Kl),e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ql=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Fn,format:Zn,colorSpace:fn,depthBuffer:!1},s=af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(r)),this._blurMaterial=Dv(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,n,s){let o=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(sf),h.toneMapping=Si,h.autoClear=!1;let d=new Ut({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),v=new Ze(new sn,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(sf),_=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;to(s,b*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fr||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;to(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rf[(s-1)%rf.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),_=r/v,p=isFinite(r)?1+Math.floor(h*_):_s;p>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${_s}`);let m=[],b=0;for(let D=0;D<_s;++D){let $=D/_,E=Math.exp(-$*$/2);m.push(E),D===0?b+=E:D<p&&(b+=2*E)}for(let D=0;D<m.length;D++)m[D]=m[D]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-n;let g=this._sizeLods[s],R=3*g*(s>y-ar?s-y+ar:0),w=4*(this._cubeSize-g);to(t,R,w,3*g,2*g),l.setRenderTarget(t),l.render(u,Xl)}};function Iv(i){let e=[],t=[],n=[],s=i,r=i-ar+1+nf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ar?l=nf[a-i+ar-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,_=3,p=2,m=1,b=new Float32Array(_*v*d),y=new Float32Array(p*v*d),g=new Float32Array(m*v*d);for(let w=0;w<d;w++){let D=w%3*2/3-1,$=w>2?0:-1,E=[D,$,0,D+2/3,$,0,D+2/3,$+1,0,D,$,0,D+2/3,$+1,0,D,$+1,0];b.set(E,_*v*w),y.set(f,p*v*w);let P=[w,w,w,w,w,w];g.set(P,m*v*w)}let R=new Pt;R.setAttribute("position",new Ht(b,_)),R.setAttribute("uv",new Ht(y,p)),R.setAttribute("faceIndex",new Ht(g,m)),e.push(R),s>ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function af(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dv(i,e,t){let n=new Float32Array(_s),s=new N(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function of(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function lf(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function Uv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ac||l===oc,h=l===fr||l===dr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new _r(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new _r(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kv(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let _=f.morphAttributes[v];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)e.update(f[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let _=d[v];for(let p=0,m=_.length;p<m;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,v=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let y=0,g=b.length;y<g;y+=3){let R=b[y+0],w=b[y+1],D=b[y+2];f.push(R,w,w,D,D,R)}}else if(v!==void 0){let b=v.array;_=v.version;for(let y=0,g=b.length/3-1;y<g;y+=3){let R=y+0,w=y+1,D=y+2;f.push(R,w,w,D,D,R)}}else return;let p=new(ud(f)?wo:Ao)(f,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function zv(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,v){i.drawElements(r,v,o,d*l),t.update(v,r,1)}function u(d,v,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,v,o,d*l,_),t.update(v,r,_)}function f(d,v,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(d[m]/l,v[m]);else{p.multiDrawElementsWEBGL(r,v,0,o,d,0,_);let m=0;for(let b=0;b<_;b++)m+=v[b];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ov(i,e){return i[0]-e[0]}function Bv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Hv(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Wt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==v){let z=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,g=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],$=0;b===!0&&($=1),y===!0&&($=2),g===!0&&($=3);let E=h.attributes.position.count*$,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let H=new Float32Array(E*P*4*v),W=new Eo(H,E,P,v);W.type=Fi,W.needsUpdate=!0;let re=$*4;for(let X=0;X<v;X++){let Q=R[X],fe=w[X],ue=D[X],K=E*P*4*X;for(let k=0;k<Q.count;k++){let T=k*re;b===!0&&(a.fromBufferAttribute(Q,k),H[K+T+0]=a.x,H[K+T+1]=a.y,H[K+T+2]=a.z,H[K+T+3]=0),y===!0&&(a.fromBufferAttribute(fe,k),H[K+T+4]=a.x,H[K+T+5]=a.y,H[K+T+6]=a.z,H[K+T+7]=0),g===!0&&(a.fromBufferAttribute(ue,k),H[K+T+8]=a.x,H[K+T+9]=a.y,H[K+T+10]=a.z,H[K+T+11]=ue.itemSize===4?a.w:1)}}_={count:v,texture:W,size:new Ce(E,P)},r.set(h,_),h.addEventListener("dispose",z)}let p=0;for(let b=0;b<f.length;b++)p+=f[b];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==d){v=[];for(let y=0;y<d;y++)v[y]=[y,0];n[h.id]=v}for(let y=0;y<d;y++){let g=v[y];g[0]=y,g[1]=f[y]}v.sort(Bv);for(let y=0;y<8;y++)y<d&&v[y][1]?(o[y][0]=v[y][0],o[y][1]=v[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Ov);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let g=o[y],R=g[0],w=g[1];R!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+y)!==_[R]&&h.setAttribute("morphTarget"+y,_[R]),p&&h.getAttribute("morphNormal"+y)!==p[R]&&h.setAttribute("morphNormal"+y,p[R]),s[y]=w,m+=w):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let b=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Gv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Po=class extends xn{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ss,h!==Ss&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=ji),n===void 0&&h===pr&&(n=bs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},md=new xn,gd=new Po(1,1);gd.compareFunction=cd;var vd=new Eo,xd=new fc,yd=new Co,cf=[],hf=[],uf=new Float32Array(16),ff=new Float32Array(9),df=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nl(i,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),pn(t,n)}}function Kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),pn(t,n)}}function Zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),pn(t,n)}}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?gd:md;t.setTexture2D(e||r,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yd,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vd,s)}function lx(i){switch(i){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Kv;case 35676:return Zv;case 5124:case 35670:return $v;case 35667:case 35671:return Jv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(i,e){i.uniform1fv(this.addr,e)}function hx(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function fx(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function px(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mx(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gx(i,e){i.uniform1iv(this.addr,e)}function vx(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function yx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function Mx(i,e){i.uniform2uiv(this.addr,e)}function bx(i,e){i.uniform3uiv(this.addr,e)}function Sx(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||md,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xd,r[a])}function Ax(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yd,r[a])}function wx(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vd,r[a])}function Rx(i){switch(i){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return _x;case 36294:return Mx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return wx}}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rx(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function pf(i,e){i.seq.push(e),i.map[e.id]=e}function Cx(i,e,t){let n=i.name,s=n.length;for(Zl.lastIndex=0;;){let r=Zl.exec(n),a=Zl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pf(t,c===void 0?new mc(o,i,e):new gc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new vc(o),pf(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Px=37297,Lx=0;function Ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Dx(i){let e=Nt.getPrimaries(Nt.workingColorSpace),t=Nt.getPrimaries(i),n;switch(e===t?n="":e===yo&&t===xo?n="LinearDisplayP3ToLinearSRGB":e===xo&&t===yo&&(n="LinearSRGBToLinearDisplayP3"),i){case fn:case tl:return[n,"LinearTransferOETF"];case Ot:case eh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function gf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ix(i.getShaderSource(e),a)}else return s}function Ux(i,e){let t=Dx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Nx(i,e){let t;switch(e){case Bp:t="Linear";break;case Hp:t="Reinhard";break;case Gp:t="OptimizedCineon";break;case Vp:t="ACESFilmic";break;case Xp:t="AgX";break;case Wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function kx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(or).join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(or).join(`
`)}function Fx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(Bx,Gx)}var Hx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Gx(i,e){let t=Tt[e];if(t===void 0){let n=Hx.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xc(t)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(Vx,Wx)}function Wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$f?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function qx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case dr:e="ENVMAP_MODE_REFRACTION";break}return e}function Kx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jf:e="ENVMAP_BLENDING_MULTIPLY";break;case Fp:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function Zx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function $x(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xx(t),c=qx(t),h=Yx(t),u=Kx(t),f=Zx(t),d=t.isWebGL2?"":kx(t),v=zx(t),_=Fx(r),p=s.createProgram(),m,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(or).join(`
`),m.length>0&&(m+=`
`),b=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(or).join(`
`),b.length>0&&(b+=`
`)):(m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),b=[d,_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Si?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=xc(a),a=vf(a,t),a=xf(a,t),o=xc(o),o=vf(o,t),o=xf(o,t),a=yf(a),o=yf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let g=y+m+a,R=y+b+o,w=mf(s,s.VERTEX_SHADER,g),D=mf(s,s.FRAGMENT_SHADER,R);s.attachShader(p,w),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function $(W){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(p).trim(),z=s.getShaderInfoLog(w).trim(),X=s.getShaderInfoLog(D).trim(),Q=!0,fe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,D);else{let ue=gf(s,w,"vertex"),K=gf(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+ue+`
`+K)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(z===""||X==="")&&(fe=!1);fe&&(W.diagnostics={runnable:Q,programLog:re,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:b}})}s.deleteShader(w),s.deleteShader(D),E=new ur(s,p),P=Ox(s,p)}let E;this.getUniforms=function(){return E===void 0&&$(this),E};let P;this.getAttributes=function(){return P===void 0&&$(this),P};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,Px)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=D,this}var Jx=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _c(e),t.set(e,n)),n}},_c=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function jx(i,e,t,n,s,r,a){let o=new To,l=new yc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function p(E,P,H,W,re){let z=W.fog,X=re.geometry,Q=E.isMeshStandardMaterial?W.environment:null,fe=(E.isMeshStandardMaterial?t:e).get(E.envMap||Q),ue=fe&&fe.mapping===Qo?fe.image.height:null,K=v[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let k=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,T=k!==void 0?k.length:0,Y=0;X.morphAttributes.position!==void 0&&(Y=1),X.morphAttributes.normal!==void 0&&(Y=2),X.morphAttributes.color!==void 0&&(Y=3);let B,q,te,ge;if(K){let lt=_i[K];B=lt.vertexShader,q=lt.fragmentShader}else B=E.vertexShader,q=E.fragmentShader,l.update(E),te=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);let j=i.getRenderTarget(),O=re.isInstancedMesh===!0,ve=re.isBatchedMesh===!0,we=!!E.map,Ee=!!E.matcap,Z=!!fe,oe=!!E.aoMap,Re=!!E.lightMap,Te=!!E.bumpMap,he=!!E.normalMap,Le=!!E.displacementMap,Ue=!!E.emissiveMap,C=!!E.metalnessMap,A=!!E.roughnessMap,ie=E.anisotropy>0,Ae=E.clearcoat>0,be=E.iridescence>0,me=E.sheen>0,Ve=E.transmission>0,Ie=ie&&!!E.anisotropyMap,We=Ae&&!!E.clearcoatMap,qe=Ae&&!!E.clearcoatNormalMap,Ye=Ae&&!!E.clearcoatRoughnessMap,ae=be&&!!E.iridescenceMap,ct=be&&!!E.iridescenceThicknessMap,He=me&&!!E.sheenColorMap,je=me&&!!E.sheenRoughnessMap,Je=!!E.specularMap,Fe=!!E.specularColorMap,et=!!E.specularIntensityMap,mt=Ve&&!!E.transmissionMap,wt=Ve&&!!E.thicknessMap,tt=!!E.gradientMap,ke=!!E.alphaMap,V=E.alphaTest>0,Be=!!E.alphaHash,Oe=!!E.extensions,ot=!!X.attributes.uv1,Qe=!!X.attributes.uv2,Lt=!!X.attributes.uv3,Dt=Si;return E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=i.toneMapping),{isWebGL2:h,shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:B,fragmentShader:q,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ve,instancing:O,instancingColor:O&&re.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fn,map:we,matcap:Ee,envMap:Z,envMapMode:Z&&fe.mapping,envMapCubeUVHeight:ue,aoMap:oe,lightMap:Re,bumpMap:Te,normalMap:he,displacementMap:f&&Le,emissiveMap:Ue,normalMapObjectSpace:he&&E.normalMapType===sm,normalMapTangentSpace:he&&E.normalMapType===ld,metalnessMap:C,roughnessMap:A,anisotropy:ie,anisotropyMap:Ie,clearcoat:Ae,clearcoatMap:We,clearcoatNormalMap:qe,clearcoatRoughnessMap:Ye,iridescence:be,iridescenceMap:ae,iridescenceThicknessMap:ct,sheen:me,sheenColorMap:He,sheenRoughnessMap:je,specularMap:Je,specularColorMap:Fe,specularIntensityMap:et,transmission:Ve,transmissionMap:mt,thicknessMap:wt,gradientMap:tt,opaque:E.transparent===!1&&E.blending===cr,alphaMap:ke,alphaTest:V,alphaHash:Be,combine:E.combine,mapUv:we&&_(E.map.channel),aoMapUv:oe&&_(E.aoMap.channel),lightMapUv:Re&&_(E.lightMap.channel),bumpMapUv:Te&&_(E.bumpMap.channel),normalMapUv:he&&_(E.normalMap.channel),displacementMapUv:Le&&_(E.displacementMap.channel),emissiveMapUv:Ue&&_(E.emissiveMap.channel),metalnessMapUv:C&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:Ie&&_(E.anisotropyMap.channel),clearcoatMapUv:We&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:He&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:je&&_(E.sheenRoughnessMap.channel),specularMapUv:Je&&_(E.specularMap.channel),specularColorMapUv:Fe&&_(E.specularColorMap.channel),specularIntensityMapUv:et&&_(E.specularIntensityMap.channel),transmissionMapUv:mt&&_(E.transmissionMap.channel),thicknessMapUv:wt&&_(E.thicknessMap.channel),alphaMapUv:ke&&_(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(he||ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:ot,vertexUv2s:Qe,vertexUv3s:Lt,pointsUvs:re.isPoints===!0&&!!X.attributes.uv&&(we||ke),fog:!!z,useFog:E.fog===!0,fogExp2:z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:re.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:Y,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&Nt.getTransfer(E.map.colorSpace)===$t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Jt,flipSided:E.side===vn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Oe&&E.extensions.derivatives===!0,extensionFragDepth:Oe&&E.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(let H in E.defines)P.push(H),P.push(E.defines[H]);return E.isRawShaderMaterial===!1&&(b(P,E),y(P,E),P.push(i.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function b(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapCubeUVHeight),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.morphAttributeCount),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function y(E,P){o.disableAll(),P.isWebGL2&&o.enable(0),P.supportsVertexTextures&&o.enable(1),P.instancing&&o.enable(2),P.instancingColor&&o.enable(3),P.matcap&&o.enable(4),P.envMap&&o.enable(5),P.normalMapObjectSpace&&o.enable(6),P.normalMapTangentSpace&&o.enable(7),P.clearcoat&&o.enable(8),P.iridescence&&o.enable(9),P.alphaTest&&o.enable(10),P.vertexColors&&o.enable(11),P.vertexAlphas&&o.enable(12),P.vertexUv1s&&o.enable(13),P.vertexUv2s&&o.enable(14),P.vertexUv3s&&o.enable(15),P.vertexTangents&&o.enable(16),P.anisotropy&&o.enable(17),P.alphaHash&&o.enable(18),P.batching&&o.enable(19),E.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.skinning&&o.enable(4),P.morphTargets&&o.enable(5),P.morphNormals&&o.enable(6),P.morphColors&&o.enable(7),P.premultipliedAlpha&&o.enable(8),P.shadowMapEnabled&&o.enable(9),P.useLegacyLights&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function g(E){let P=v[E.type],H;if(P){let W=_i[P];H=wr.clone(W.uniforms)}else H=E.uniforms;return H}function R(E,P){let H;for(let W=0,re=c.length;W<re;W++){let z=c[W];if(z.cacheKey===P){H=z,++H.usedTimes;break}}return H===void 0&&(H=new $x(i,P,E,r),c.push(H)),H}function w(E){if(--E.usedTimes===0){let P=c.indexOf(E);c[P]=c[c.length-1],c.pop(),E.destroy()}}function D(E){l.remove(E)}function $(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:R,releaseProgram:w,releaseShaderCache:D,programs:c,dispose:$}}function Qx(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function e1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,v,_,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:_,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function o(u,f,d,v,_,p){let m=a(u,f,d,v,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,v,_,p){let m=a(u,f,d,v,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||e1),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function t1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bf,i.set(n,[a])):s>=r.length?(a=new bf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function n1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ke};break;case"SpotLight":t={position:new N,direction:new N,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function i1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s1=0;function r1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a1(i,e){let t=new n1,n=i1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new ht,o=new ht;function l(h,u){let f=0,d=0,v=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let _=0,p=0,m=0,b=0,y=0,g=0,R=0,w=0,D=0,$=0,E=0;h.sort(r1);let P=u===!0?Math.PI:1;for(let W=0,re=h.length;W<re;W++){let z=h[W],X=z.color,Q=z.intensity,fe=z.distance,ue=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=X.r*Q*P,d+=X.g*Q*P,v+=X.b*Q*P;else if(z.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(z.sh.coefficients[K],Q);E++}else if(z.isDirectionalLight){let K=t.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity*P),z.castShadow){let k=z.shadow,T=n.get(z);T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,s.directionalShadow[_]=T,s.directionalShadowMap[_]=ue,s.directionalShadowMatrix[_]=z.shadow.matrix,g++}s.directional[_]=K,_++}else if(z.isSpotLight){let K=t.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(X).multiplyScalar(Q*P),K.distance=fe,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,s.spot[m]=K;let k=z.shadow;if(z.map&&(s.spotLightMap[D]=z.map,D++,k.updateMatrices(z),z.castShadow&&$++),s.spotLightMatrix[m]=k.matrix,z.castShadow){let T=n.get(z);T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,s.spotShadow[m]=T,s.spotShadowMap[m]=ue,w++}m++}else if(z.isRectAreaLight){let K=t.get(z);K.color.copy(X).multiplyScalar(Q),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),s.rectArea[b]=K,b++}else if(z.isPointLight){let K=t.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity*P),K.distance=z.distance,K.decay=z.decay,z.castShadow){let k=z.shadow,T=n.get(z);T.shadowBias=k.bias,T.shadowNormalBias=k.normalBias,T.shadowRadius=k.radius,T.shadowMapSize=k.mapSize,T.shadowCameraNear=k.camera.near,T.shadowCameraFar=k.camera.far,s.pointShadow[p]=T,s.pointShadowMap[p]=ue,s.pointShadowMatrix[p]=z.shadow.matrix,R++}s.point[p]=K,p++}else if(z.isHemisphereLight){let K=t.get(z);K.skyColor.copy(z.color).multiplyScalar(Q*P),K.groundColor.copy(z.groundColor).multiplyScalar(Q*P),s.hemi[y]=K,y++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xe.LTC_FLOAT_1,s.rectAreaLTC2=Xe.LTC_FLOAT_2):(s.rectAreaLTC1=Xe.LTC_HALF_1,s.rectAreaLTC2=Xe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xe.LTC_FLOAT_1,s.rectAreaLTC2=Xe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Xe.LTC_HALF_1,s.rectAreaLTC2=Xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=v;let H=s.hash;(H.directionalLength!==_||H.pointLength!==p||H.spotLength!==m||H.rectAreaLength!==b||H.hemiLength!==y||H.numDirectionalShadows!==g||H.numPointShadows!==R||H.numSpotShadows!==w||H.numSpotMaps!==D||H.numLightProbes!==E)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=b,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=g,s.directionalShadowMap.length=g,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=g,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+D-$,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=E,H.directionalLength=_,H.pointLength=p,H.spotLength=m,H.rectAreaLength=b,H.hemiLength=y,H.numDirectionalShadows=g,H.numPointShadows=R,H.numSpotShadows=w,H.numSpotMaps=D,H.numLightProbes=E,s.version=s1++)}function c(h,u){let f=0,d=0,v=0,_=0,p=0,m=u.matrixWorldInverse;for(let b=0,y=h.length;b<y;b++){let g=h[b];if(g.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),f++}else if(g.isSpotLight){let R=s.spot[v];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(g.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(g.width*.5,0,0),R.halfHeight.set(0,g.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let R=s.point[d];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(g.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Sf(i,e){let t=new a1(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o1(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Sf(i,e),t.set(r,[l])):a>=o.length?(l=new Sf(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Mc=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
}`;function h1(i,e,t){let n=new la,s=new Ce,r=new Ce,a=new Wt,o=new Mc({depthPacking:im}),l=new bc,c={},h=t.maxTextureSize,u={[Ei]:vn,[vn]:Ei,[Jt]:Jt},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:l1,fragmentShader:c1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Pt;v.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let m=this.type;this.render=function(w,D,$){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),P=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),W=i.state;W.setBlending(bi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let re=m!==ki&&this.type===ki,z=m===ki&&this.type!==ki;for(let X=0,Q=w.length;X<Q;X++){let fe=w[X],ue=fe.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;s.copy(ue.mapSize);let K=ue.getFrameExtents();if(s.multiply(K),r.copy(ue.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,ue.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,ue.mapSize.y=r.y)),ue.map===null||re===!0||z===!0){let T=this.type!==ki?{minFilter:on,magFilter:on}:{};ue.map!==null&&ue.map.dispose(),ue.map=new yn(s.x,s.y,T),ue.map.texture.name=fe.name+".shadowMap",ue.camera.updateProjectionMatrix()}i.setRenderTarget(ue.map),i.clear();let k=ue.getViewportCount();for(let T=0;T<k;T++){let Y=ue.getViewport(T);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),W.viewport(a),ue.updateMatrices(fe,T),n=ue.getFrustum(),g(D,$,ue.camera,fe,this.type)}ue.isPointLightShadow!==!0&&this.type===ki&&b(ue,$),ue.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,P,H)};function b(w,D){let $=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(D,null,$,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(D,null,$,d,_,null)}function y(w,D,$,E){let P=null,H=$.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)P=H;else if(P=$.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let W=P.uuid,re=D.uuid,z=c[W];z===void 0&&(z={},c[W]=z);let X=z[re];X===void 0&&(X=P.clone(),z[re]=X,D.addEventListener("dispose",R)),P=X}if(P.visible=D.visible,P.wireframe=D.wireframe,E===ki?P.side=D.shadowSide!==null?D.shadowSide:D.side:P.side=D.shadowSide!==null?D.shadowSide:u[D.side],P.alphaMap=D.alphaMap,P.alphaTest=D.alphaTest,P.map=D.map,P.clipShadows=D.clipShadows,P.clippingPlanes=D.clippingPlanes,P.clipIntersection=D.clipIntersection,P.displacementMap=D.displacementMap,P.displacementScale=D.displacementScale,P.displacementBias=D.displacementBias,P.wireframeLinewidth=D.wireframeLinewidth,P.linewidth=D.linewidth,$.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let W=i.properties.get(P);W.light=$}return P}function g(w,D,$,E,P){if(w.visible===!1)return;if(w.layers.test(D.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===ki)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld);let re=e.update(w),z=w.material;if(Array.isArray(z)){let X=re.groups;for(let Q=0,fe=X.length;Q<fe;Q++){let ue=X[Q],K=z[ue.materialIndex];if(K&&K.visible){let k=y(w,K,E,P);w.onBeforeShadow(i,w,D,$,re,k,ue),i.renderBufferDirect($,null,re,k,w,ue),w.onAfterShadow(i,w,D,$,re,k,ue)}}}else if(z.visible){let X=y(w,z,E,P);w.onBeforeShadow(i,w,D,$,re,X,null),i.renderBufferDirect($,null,re,X,w,null),w.onAfterShadow(i,w,D,$,re,X,null)}}let W=w.children;for(let re=0,z=W.length;re<z;re++)g(W[re],D,$,E,P)}function R(w){w.target.removeEventListener("dispose",R);for(let $ in c){let E=c[$],P=w.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function u1(i,e,t){let n=t.isWebGL2;function s(){let V=!1,Be=new Wt,Oe=null,ot=new Wt(0,0,0,0);return{setMask:function(Qe){Oe!==Qe&&!V&&(i.colorMask(Qe,Qe,Qe,Qe),Oe=Qe)},setLocked:function(Qe){V=Qe},setClear:function(Qe,Lt,Dt,zt,lt){lt===!0&&(Qe*=zt,Lt*=zt,Dt*=zt),Be.set(Qe,Lt,Dt,zt),ot.equals(Be)===!1&&(i.clearColor(Qe,Lt,Dt,zt),ot.copy(Be))},reset:function(){V=!1,Oe=null,ot.set(-1,0,0,0)}}}function r(){let V=!1,Be=null,Oe=null,ot=null;return{setTest:function(Qe){Qe?ve(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Qe){Be!==Qe&&!V&&(i.depthMask(Qe),Be=Qe)},setFunc:function(Qe){if(Oe!==Qe){switch(Qe){case Lp:i.depthFunc(i.NEVER);break;case Ip:i.depthFunc(i.ALWAYS);break;case Dp:i.depthFunc(i.LESS);break;case mo:i.depthFunc(i.LEQUAL);break;case Up:i.depthFunc(i.EQUAL);break;case Np:i.depthFunc(i.GEQUAL);break;case kp:i.depthFunc(i.GREATER);break;case zp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=Qe}},setLocked:function(Qe){V=Qe},setClear:function(Qe){ot!==Qe&&(i.clearDepth(Qe),ot=Qe)},reset:function(){V=!1,Be=null,Oe=null,ot=null}}}function a(){let V=!1,Be=null,Oe=null,ot=null,Qe=null,Lt=null,Dt=null,zt=null,lt=null;return{setTest:function(G){V||(G?ve(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(G){Be!==G&&!V&&(i.stencilMask(G),Be=G)},setFunc:function(G,Se,De){(Oe!==G||ot!==Se||Qe!==De)&&(i.stencilFunc(G,Se,De),Oe=G,ot=Se,Qe=De)},setOp:function(G,Se,De){(Lt!==G||Dt!==Se||zt!==De)&&(i.stencilOp(G,Se,De),Lt=G,Dt=Se,zt=De)},setLocked:function(G){V=G},setClear:function(G){lt!==G&&(i.clearStencil(G),lt=G)},reset:function(){V=!1,Be=null,Oe=null,ot=null,Qe=null,Lt=null,Dt=null,zt=null,lt=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},v=new WeakMap,_=[],p=null,m=!1,b=null,y=null,g=null,R=null,w=null,D=null,$=null,E=new Ke(0,0,0),P=0,H=!1,W=null,re=null,z=null,X=null,Q=null,fe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,K=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),ue=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),ue=K>=2);let T=null,Y={},B=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),te=new Wt().fromArray(B),ge=new Wt().fromArray(q);function j(V,Be,Oe,ot){let Qe=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(V,Lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<Oe;Dt++)n&&(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)?i.texImage3D(Be,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Qe):i.texImage2D(Be+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Qe);return Lt}let O={};O[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(O[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ve(i.DEPTH_TEST),l.setFunc(mo),Ue(!1),C(iu),ve(i.CULL_FACE),he(bi);function ve(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function we(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function Ee(V,Be){return d[V]!==Be?(i.bindFramebuffer(V,Be),d[V]=Be,n&&(V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Be),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Be)),!0):!1}function Z(V,Be){let Oe=_,ot=!1;if(V)if(Oe=v.get(Be),Oe===void 0&&(Oe=[],v.set(Be,Oe)),V.isWebGLMultipleRenderTargets){let Qe=V.texture;if(Oe.length!==Qe.length||Oe[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Dt=Qe.length;Lt<Dt;Lt++)Oe[Lt]=i.COLOR_ATTACHMENT0+Lt;Oe.length=Qe.length,ot=!0}}else Oe[0]!==i.COLOR_ATTACHMENT0&&(Oe[0]=i.COLOR_ATTACHMENT0,ot=!0);else Oe[0]!==i.BACK&&(Oe[0]=i.BACK,ot=!0);ot&&(t.isWebGL2?i.drawBuffers(Oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Oe))}function oe(V){return p!==V?(i.useProgram(V),p=V,!0):!1}let Re={[ys]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};if(n)Re[au]=i.MIN,Re[ou]=i.MAX;else{let V=e.get("EXT_blend_minmax");V!==null&&(Re[au]=V.MIN_EXT,Re[ou]=V.MAX_EXT)}let Te={[yp]:i.ZERO,[Jc]:i.ONE,[_p]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[Ap]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[bp]:i.DST_ALPHA,[Mp]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Tp]:i.ONE_MINUS_DST_COLOR,[Sp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[Cp]:i.CONSTANT_ALPHA,[Pp]:i.ONE_MINUS_CONSTANT_ALPHA};function he(V,Be,Oe,ot,Qe,Lt,Dt,zt,lt,G){if(V===bi){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),V!==$c){if(V!==b||G!==H){if((y!==ys||w!==ys)&&(i.blendEquation(i.FUNC_ADD),y=ys,w=ys),G)switch(V){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}g=null,R=null,D=null,$=null,E.set(0,0,0),P=0,b=V,H=G}return}Qe=Qe||Be,Lt=Lt||Oe,Dt=Dt||ot,(Be!==y||Qe!==w)&&(i.blendEquationSeparate(Re[Be],Re[Qe]),y=Be,w=Qe),(Oe!==g||ot!==R||Lt!==D||Dt!==$)&&(i.blendFuncSeparate(Te[Oe],Te[ot],Te[Lt],Te[Dt]),g=Oe,R=ot,D=Lt,$=Dt),(zt.equals(E)===!1||lt!==P)&&(i.blendColor(zt.r,zt.g,zt.b,lt),E.copy(zt),P=lt),b=V,H=!1}function Le(V,Be){V.side===Jt?we(i.CULL_FACE):ve(i.CULL_FACE);let Oe=V.side===vn;Be&&(Oe=!Oe),Ue(Oe),V.blending===cr&&V.transparent===!1?he(bi):he(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);let ot=V.stencilWrite;c.setTest(ot),ot&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ie(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(V){W!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),W=V)}function C(V){V!==mp?(ve(i.CULL_FACE),V!==re&&(V===iu?i.cullFace(i.BACK):V===gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),re=V}function A(V){V!==z&&(ue&&i.lineWidth(V),z=V)}function ie(V,Be,Oe){V?(ve(i.POLYGON_OFFSET_FILL),(X!==Be||Q!==Oe)&&(i.polygonOffset(Be,Oe),X=Be,Q=Oe)):we(i.POLYGON_OFFSET_FILL)}function Ae(V){V?ve(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function be(V){V===void 0&&(V=i.TEXTURE0+fe-1),T!==V&&(i.activeTexture(V),T=V)}function me(V,Be,Oe){Oe===void 0&&(T===null?Oe=i.TEXTURE0+fe-1:Oe=T);let ot=Y[Oe];ot===void 0&&(ot={type:void 0,texture:void 0},Y[Oe]=ot),(ot.type!==V||ot.texture!==Be)&&(T!==Oe&&(i.activeTexture(Oe),T=Oe),i.bindTexture(V,Be||O[V]),ot.type=V,ot.texture=Be)}function Ve(){let V=Y[T];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Je(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(V){te.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),te.copy(V))}function mt(V){ge.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ge.copy(V))}function wt(V,Be){let Oe=u.get(Be);Oe===void 0&&(Oe=new WeakMap,u.set(Be,Oe));let ot=Oe.get(V);ot===void 0&&(ot=i.getUniformBlockIndex(Be,V.name),Oe.set(V,ot))}function tt(V,Be){let ot=u.get(Be).get(V);h.get(Be)!==ot&&(i.uniformBlockBinding(Be,ot,V.__bindingPointIndex),h.set(Be,ot))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},T=null,Y={},d={},v=new WeakMap,_=[],p=null,m=!1,b=null,y=null,g=null,R=null,w=null,D=null,$=null,E=new Ke(0,0,0),P=0,H=!1,W=null,re=null,z=null,X=null,Q=null,te.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ve,disable:we,bindFramebuffer:Ee,drawBuffers:Z,useProgram:oe,setBlending:he,setMaterial:Le,setFlipSided:Ue,setCullFace:C,setLineWidth:A,setPolygonOffset:ie,setScissorTest:Ae,activeTexture:be,bindTexture:me,unbindTexture:Ve,compressedTexImage2D:Ie,compressedTexImage3D:We,texImage2D:Je,texImage3D:Fe,updateUBOMapping:wt,uniformBlockBinding:tt,texStorage2D:He,texStorage3D:je,texSubImage2D:qe,texSubImage3D:Ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:ct,scissor:et,viewport:mt,reset:ke}}function f1(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,A){return d?new OffscreenCanvas(C,A):oa("canvas")}function _(C,A,ie,Ae){let be=1;if((C.width>Ae||C.height>Ae)&&(be=Ae/Math.max(C.width,C.height)),be<1||A===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let me=A?Mo:Math.floor,Ve=me(be*C.width),Ie=me(be*C.height);u===void 0&&(u=v(Ve,Ie));let We=ie?v(Ve,Ie):u;return We.width=Ve,We.height=Ie,We.getContext("2d").drawImage(C,0,0,Ve,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Ve+"x"+Ie+")."),We}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return hc(C.width)&&hc(C.height)}function m(C){return o?!1:C.wrapS!==Hn||C.wrapT!==Hn||C.minFilter!==on&&C.minFilter!==_n}function b(C,A){return C.generateMipmaps&&A&&C.minFilter!==on&&C.minFilter!==_n}function y(C){i.generateMipmap(C)}function g(C,A,ie,Ae,be=!1){if(o===!1)return A;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me=A;if(A===i.RED&&(ie===i.FLOAT&&(me=i.R32F),ie===i.HALF_FLOAT&&(me=i.R16F),ie===i.UNSIGNED_BYTE&&(me=i.R8)),A===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.R8UI),ie===i.UNSIGNED_SHORT&&(me=i.R16UI),ie===i.UNSIGNED_INT&&(me=i.R32UI),ie===i.BYTE&&(me=i.R8I),ie===i.SHORT&&(me=i.R16I),ie===i.INT&&(me=i.R32I)),A===i.RG&&(ie===i.FLOAT&&(me=i.RG32F),ie===i.HALF_FLOAT&&(me=i.RG16F),ie===i.UNSIGNED_BYTE&&(me=i.RG8)),A===i.RGBA){let Ve=be?vo:Nt.getTransfer(Ae);ie===i.FLOAT&&(me=i.RGBA32F),ie===i.HALF_FLOAT&&(me=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(me=Ve===$t?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function R(C,A,ie){return b(C,ie)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function w(C){return C===on||C===go||C===Jr?i.NEAREST:i.LINEAR}function D(C){let A=C.target;A.removeEventListener("dispose",D),E(A),A.isVideoTexture&&h.delete(A)}function $(C){let A=C.target;A.removeEventListener("dispose",$),H(A)}function E(C){let A=n.get(C);if(A.__webglInit===void 0)return;let ie=C.source,Ae=f.get(ie);if(Ae){let be=Ae[A.__cacheKey];be.usedTimes--,be.usedTimes===0&&P(C),Object.keys(Ae).length===0&&f.delete(ie)}n.remove(C)}function P(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let ie=C.source,Ae=f.get(ie);delete Ae[A.__cacheKey],a.memory.textures--}function H(C){let A=C.texture,ie=n.get(C),Ae=n.get(A);if(Ae.__webglTexture!==void 0&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(ie.__webglFramebuffer[be]))for(let me=0;me<ie.__webglFramebuffer[be].length;me++)i.deleteFramebuffer(ie.__webglFramebuffer[be][me]);else i.deleteFramebuffer(ie.__webglFramebuffer[be]);ie.__webglDepthbuffer&&i.deleteRenderbuffer(ie.__webglDepthbuffer[be])}else{if(Array.isArray(ie.__webglFramebuffer))for(let be=0;be<ie.__webglFramebuffer.length;be++)i.deleteFramebuffer(ie.__webglFramebuffer[be]);else i.deleteFramebuffer(ie.__webglFramebuffer);if(ie.__webglDepthbuffer&&i.deleteRenderbuffer(ie.__webglDepthbuffer),ie.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ie.__webglMultisampledFramebuffer),ie.__webglColorRenderbuffer)for(let be=0;be<ie.__webglColorRenderbuffer.length;be++)ie.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(ie.__webglColorRenderbuffer[be]);ie.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ie.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let be=0,me=A.length;be<me;be++){let Ve=n.get(A[be]);Ve.__webglTexture&&(i.deleteTexture(Ve.__webglTexture),a.memory.textures--),n.remove(A[be])}n.remove(A),n.remove(C)}let W=0;function re(){W=0}function z(){let C=W;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function X(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function Q(C,A){let ie=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.version>0&&ie.__version!==C.version){let Ae=C.image;if(Ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(ie,C,A);return}}t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+A)}function fe(C,A){let ie=n.get(C);if(C.version>0&&ie.__version!==C.version){te(ie,C,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+A)}function ue(C,A){let ie=n.get(C);if(C.version>0&&ie.__version!==C.version){te(ie,C,A);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+A)}function K(C,A){let ie=n.get(C);if(C.version>0&&ie.__version!==C.version){ge(ie,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+A)}let k={[Bi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},T={[on]:i.NEAREST,[go]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Y={[rm]:i.NEVER,[um]:i.ALWAYS,[am]:i.LESS,[cd]:i.LEQUAL,[om]:i.EQUAL,[hm]:i.GEQUAL,[lm]:i.GREATER,[cm]:i.NOTEQUAL};function B(C,A,ie){if(ie?(i.texParameteri(C,i.TEXTURE_WRAP_S,k[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,k[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,k[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,T[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,T[A.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Hn||A.wrapT!==Hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,w(A.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==on&&A.minFilter!==_n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Y[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Ae=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===on||A.minFilter!==Jr&&A.minFilter!==ts||A.type===Fi&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===Fn&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(C,Ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function q(C,A){let ie=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",D));let Ae=A.source,be=f.get(Ae);be===void 0&&(be={},f.set(Ae,be));let me=X(A);if(me!==C.__cacheKey){be[me]===void 0&&(be[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),be[me].usedTimes++;let Ve=be[C.__cacheKey];Ve!==void 0&&(be[C.__cacheKey].usedTimes--,Ve.usedTimes===0&&P(A)),C.__cacheKey=me,C.__webglTexture=be[me].texture}return ie}function te(C,A,ie){let Ae=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ae=i.TEXTURE_3D);let be=q(C,A),me=A.source;t.bindTexture(Ae,C.__webglTexture,i.TEXTURE0+ie);let Ve=n.get(me);if(me.version!==Ve.__version||be===!0){t.activeTexture(i.TEXTURE0+ie);let Ie=Nt.getPrimaries(Nt.workingColorSpace),We=A.colorSpace===zn?null:Nt.getPrimaries(A.colorSpace),qe=A.colorSpace===zn||Ie===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Ye=m(A)&&p(A.image)===!1,ae=_(A.image,Ye,!1,s.maxTextureSize);ae=Ue(A,ae);let ct=p(ae)||o,He=r.convert(A.format,A.colorSpace),je=r.convert(A.type),Je=g(A.internalFormat,He,je,A.colorSpace,A.isVideoTexture);B(Ae,A,ct);let Fe,et=A.mipmaps,mt=o&&A.isVideoTexture!==!0&&Je!==rd,wt=Ve.__version===void 0||be===!0,tt=R(A,ae,ct);if(A.isDepthTexture)Je=i.DEPTH_COMPONENT,o?A.type===Fi?Je=i.DEPTH_COMPONENT32F:A.type===ji?Je=i.DEPTH_COMPONENT24:A.type===bs?Je=i.DEPTH24_STENCIL8:Je=i.DEPTH_COMPONENT16:A.type===Fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ss&&Je===i.DEPTH_COMPONENT&&A.type!==Qc&&A.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ji,je=r.convert(A.type)),A.format===pr&&Je===i.DEPTH_COMPONENT&&(Je=i.DEPTH_STENCIL,A.type!==bs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=bs,je=r.convert(A.type))),wt&&(mt?t.texStorage2D(i.TEXTURE_2D,1,Je,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Je,ae.width,ae.height,0,He,je,null));else if(A.isDataTexture)if(et.length>0&&ct){mt&&wt&&t.texStorage2D(i.TEXTURE_2D,tt,Je,et[0].width,et[0].height);for(let ke=0,V=et.length;ke<V;ke++)Fe=et[ke],mt?t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Fe.width,Fe.height,He,je,Fe.data):t.texImage2D(i.TEXTURE_2D,ke,Je,Fe.width,Fe.height,0,He,je,Fe.data);A.generateMipmaps=!1}else mt?(wt&&t.texStorage2D(i.TEXTURE_2D,tt,Je,ae.width,ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,He,je,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Je,ae.width,ae.height,0,He,je,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){mt&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,Je,et[0].width,et[0].height,ae.depth);for(let ke=0,V=et.length;ke<V;ke++)Fe=et[ke],A.format!==Zn?He!==null?mt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Fe.width,Fe.height,ae.depth,He,Fe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ke,Je,Fe.width,Fe.height,ae.depth,0,Fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Fe.width,Fe.height,ae.depth,He,je,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ke,Je,Fe.width,Fe.height,ae.depth,0,He,je,Fe.data)}else{mt&&wt&&t.texStorage2D(i.TEXTURE_2D,tt,Je,et[0].width,et[0].height);for(let ke=0,V=et.length;ke<V;ke++)Fe=et[ke],A.format!==Zn?He!==null?mt?t.compressedTexSubImage2D(i.TEXTURE_2D,ke,0,0,Fe.width,Fe.height,He,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ke,Je,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Fe.width,Fe.height,He,je,Fe.data):t.texImage2D(i.TEXTURE_2D,ke,Je,Fe.width,Fe.height,0,He,je,Fe.data)}else if(A.isDataArrayTexture)mt?(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,Je,ae.width,ae.height,ae.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,He,je,ae.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,ae.width,ae.height,ae.depth,0,He,je,ae.data);else if(A.isData3DTexture)mt?(wt&&t.texStorage3D(i.TEXTURE_3D,tt,Je,ae.width,ae.height,ae.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,He,je,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Je,ae.width,ae.height,ae.depth,0,He,je,ae.data);else if(A.isFramebufferTexture){if(wt)if(mt)t.texStorage2D(i.TEXTURE_2D,tt,Je,ae.width,ae.height);else{let ke=ae.width,V=ae.height;for(let Be=0;Be<tt;Be++)t.texImage2D(i.TEXTURE_2D,Be,Je,ke,V,0,He,je,null),ke>>=1,V>>=1}}else if(et.length>0&&ct){mt&&wt&&t.texStorage2D(i.TEXTURE_2D,tt,Je,et[0].width,et[0].height);for(let ke=0,V=et.length;ke<V;ke++)Fe=et[ke],mt?t.texSubImage2D(i.TEXTURE_2D,ke,0,0,He,je,Fe):t.texImage2D(i.TEXTURE_2D,ke,Je,He,je,Fe);A.generateMipmaps=!1}else mt?(wt&&t.texStorage2D(i.TEXTURE_2D,tt,Je,ae.width,ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,je,ae)):t.texImage2D(i.TEXTURE_2D,0,Je,He,je,ae);b(A,ct)&&y(Ae),Ve.__version=me.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ge(C,A,ie){if(A.image.length!==6)return;let Ae=q(C,A),be=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ie);let me=n.get(be);if(be.version!==me.__version||Ae===!0){t.activeTexture(i.TEXTURE0+ie);let Ve=Nt.getPrimaries(Nt.workingColorSpace),Ie=A.colorSpace===zn?null:Nt.getPrimaries(A.colorSpace),We=A.colorSpace===zn||Ve===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let qe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ye=A.image[0]&&A.image[0].isDataTexture,ae=[];for(let ke=0;ke<6;ke++)!qe&&!Ye?ae[ke]=_(A.image[ke],!1,!0,s.maxCubemapSize):ae[ke]=Ye?A.image[ke].image:A.image[ke],ae[ke]=Ue(A,ae[ke]);let ct=ae[0],He=p(ct)||o,je=r.convert(A.format,A.colorSpace),Je=r.convert(A.type),Fe=g(A.internalFormat,je,Je,A.colorSpace),et=o&&A.isVideoTexture!==!0,mt=me.__version===void 0||Ae===!0,wt=R(A,ct,He);B(i.TEXTURE_CUBE_MAP,A,He);let tt;if(qe){et&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Fe,ct.width,ct.height);for(let ke=0;ke<6;ke++){tt=ae[ke].mipmaps;for(let V=0;V<tt.length;V++){let Be=tt[V];A.format!==Zn?je!==null?et?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V,0,0,Be.width,Be.height,je,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V,Fe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V,0,0,Be.width,Be.height,je,Je,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V,Fe,Be.width,Be.height,0,je,Je,Be.data)}}}else{tt=A.mipmaps,et&&mt&&(tt.length>0&&wt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Fe,ae[0].width,ae[0].height));for(let ke=0;ke<6;ke++)if(Ye){et?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ae[ke].width,ae[ke].height,je,Je,ae[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,ae[ke].width,ae[ke].height,0,je,Je,ae[ke].data);for(let V=0;V<tt.length;V++){let Oe=tt[V].image[ke].image;et?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V+1,0,0,Oe.width,Oe.height,je,Je,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V+1,Fe,Oe.width,Oe.height,0,je,Je,Oe.data)}}else{et?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,je,Je,ae[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,je,Je,ae[ke]);for(let V=0;V<tt.length;V++){let Be=tt[V];et?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V+1,0,0,je,Je,Be.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,V+1,Fe,je,Je,Be.image[ke])}}}b(A,He)&&y(i.TEXTURE_CUBE_MAP),me.__version=be.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function j(C,A,ie,Ae,be,me){let Ve=r.convert(ie.format,ie.colorSpace),Ie=r.convert(ie.type),We=g(ie.internalFormat,Ve,Ie,ie.colorSpace);if(!n.get(A).__hasExternalTextures){let Ye=Math.max(1,A.width>>me),ae=Math.max(1,A.height>>me);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,me,We,Ye,ae,A.depth,0,Ve,Ie,null):t.texImage2D(be,me,We,Ye,ae,0,Ve,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,be,n.get(ie).__webglTexture,0,Te(A)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,be,n.get(ie).__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(C,A,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let Ae=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ie||he(A)){let be=A.depthTexture;be&&be.isDepthTexture&&(be.type===Fi?Ae=i.DEPTH_COMPONENT32F:be.type===ji&&(Ae=i.DEPTH_COMPONENT24));let me=Te(A);he(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Ae,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ae,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,Ae,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){let Ae=Te(A);ie&&he(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,i.DEPTH24_STENCIL8,A.width,A.height):he(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let Ae=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let be=0;be<Ae.length;be++){let me=Ae[be],Ve=r.convert(me.format,me.colorSpace),Ie=r.convert(me.type),We=g(me.internalFormat,Ve,Ie,me.colorSpace),qe=Te(A);ie&&he(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,We,A.width,A.height):he(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,We,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,We,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);let Ae=n.get(A.depthTexture).__webglTexture,be=Te(A);if(A.depthTexture.format===Ss)he(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ae,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ae,0);else if(A.depthTexture.format===pr)he(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ae,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ae,0);else throw new Error("Unknown depthTexture format")}function we(C){let A=n.get(C),ie=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");ve(A.__webglFramebuffer,C)}else if(ie){A.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ae]),A.__webglDepthbuffer[Ae]=i.createRenderbuffer(),O(A.__webglDepthbuffer[Ae],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),O(A.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,A,ie){let Ae=n.get(C);A!==void 0&&j(Ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&we(C)}function Z(C){let A=C.texture,ie=n.get(C),Ae=n.get(A);C.addEventListener("dispose",$),C.isWebGLMultipleRenderTargets!==!0&&(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=A.version,a.memory.textures++);let be=C.isWebGLCubeRenderTarget===!0,me=C.isWebGLMultipleRenderTargets===!0,Ve=p(C)||o;if(be){ie.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(o&&A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer[Ie]=[];for(let We=0;We<A.mipmaps.length;We++)ie.__webglFramebuffer[Ie][We]=i.createFramebuffer()}else ie.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Ie=0;Ie<A.mipmaps.length;Ie++)ie.__webglFramebuffer[Ie]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(me)if(s.drawBuffers){let Ie=C.texture;for(let We=0,qe=Ie.length;We<qe;We++){let Ye=n.get(Ie[We]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&he(C)===!1){let Ie=me?A:[A];ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let We=0;We<Ie.length;We++){let qe=Ie[We];ie.__webglColorRenderbuffer[We]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[We]);let Ye=r.convert(qe.format,qe.colorSpace),ae=r.convert(qe.type),ct=g(qe.internalFormat,Ye,ae,qe.colorSpace,C.isXRRenderTarget===!0),He=Te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,ie.__webglColorRenderbuffer[We])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),O(ie.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),B(i.TEXTURE_CUBE_MAP,A,Ve);for(let Ie=0;Ie<6;Ie++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)j(ie.__webglFramebuffer[Ie][We],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,We);else j(ie.__webglFramebuffer[Ie],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);b(A,Ve)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){let Ie=C.texture;for(let We=0,qe=Ie.length;We<qe;We++){let Ye=Ie[We],ae=n.get(Ye);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),B(i.TEXTURE_2D,Ye,Ve),j(ie.__webglFramebuffer,C,Ye,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,0),b(Ye,Ve)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?Ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,Ae.__webglTexture),B(Ie,A,Ve),o&&A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)j(ie.__webglFramebuffer[We],C,A,i.COLOR_ATTACHMENT0,Ie,We);else j(ie.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,Ie,0);b(A,Ve)&&y(Ie),t.unbindTexture()}C.depthBuffer&&we(C)}function oe(C){let A=p(C)||o,ie=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let Ae=0,be=ie.length;Ae<be;Ae++){let me=ie[Ae];if(b(me,A)){let Ve=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ie=n.get(me).__webglTexture;t.bindTexture(Ve,Ie),y(Ve),t.unbindTexture()}}}function Re(C){if(o&&C.samples>0&&he(C)===!1){let A=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],ie=C.width,Ae=C.height,be=i.COLOR_BUFFER_BIT,me=[],Ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(C),We=C.isWebGLMultipleRenderTargets===!0;if(We)for(let qe=0;qe<A.length;qe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let qe=0;qe<A.length;qe++){me.push(i.COLOR_ATTACHMENT0+qe),C.depthBuffer&&me.push(Ve);let Ye=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(Ye===!1&&(C.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),We&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[qe]),Ye===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ve]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ve])),We){let ae=n.get(A[qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,ie,Ae,0,0,ie,Ae,be,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),We)for(let qe=0;qe<A.length;qe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[qe]);let Ye=n.get(A[qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function Te(C){return Math.min(s.maxSamples,C.samples)}function he(C){let A=n.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(C){let A=a.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Ue(C,A){let ie=C.colorSpace,Ae=C.format,be=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===cc||ie!==fn&&ie!==zn&&(Nt.getTransfer(ie)===$t?o===!1?e.has("EXT_sRGB")===!0&&Ae===Zn?(C.format=cc,C.minFilter=_n,C.generateMipmaps=!1):A=bo.sRGBToLinear(A):(Ae!==Zn||be!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),A}this.allocateTextureUnit=z,this.resetTextureUnits=re,this.setTexture2D=Q,this.setTexture2DArray=fe,this.setTexture3D=ue,this.setTextureCube=K,this.rebindTextures=Ee,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=j,this.useMultisampledRTT=he}function d1(i,e,t){let n=t.isWebGL2;function s(r,a=zn){let o,l=Nt.getTransfer(a);if(r===es)return i.UNSIGNED_BYTE;if(r===ed)return i.UNSIGNED_SHORT_4_4_4_4;if(r===td)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Yp)return i.BYTE;if(r===Kp)return i.SHORT;if(r===Qc)return i.UNSIGNED_SHORT;if(r===Qf)return i.INT;if(r===ji)return i.UNSIGNED_INT;if(r===Fi)return i.FLOAT;if(r===Fn)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Zp)return i.ALPHA;if(r===Zn)return i.RGBA;if(r===$p)return i.LUMINANCE;if(r===Jp)return i.LUMINANCE_ALPHA;if(r===Ss)return i.DEPTH_COMPONENT;if(r===pr)return i.DEPTH_STENCIL;if(r===cc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===jp)return i.RED;if(r===nd)return i.RED_INTEGER;if(r===Qp)return i.RG;if(r===id)return i.RG_INTEGER;if(r===sd)return i.RGBA_INTEGER;if(r===bl||r===Sl||r===El||r===Tl)if(l===$t)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===bl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===El)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===bl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===El)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cu||r===hu||r===uu||r===fu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===cu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===du||r===pu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===du)return l===$t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===pu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mu||r===gu||r===vu||r===xu||r===yu||r===_u||r===Mu||r===bu||r===Su||r===Eu||r===Tu||r===Au||r===wu||r===Ru)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===mu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_u)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Su)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Eu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Tu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Au)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wu)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ru)return l===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Al||r===Cu||r===Pu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Al)return l===$t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===em||r===Lu||r===Iu||r===Du)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Al)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Lu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Iu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Du)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bs?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Sc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ec=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,_=t.getContextAttributes(),p=null,m=null,b=[],y=[],g=new Ce,R=null,w=new Bt;w.layers.enable(1),w.viewport=new Wt;let D=new Bt;D.layers.enable(2),D.viewport=new Wt;let $=[w,D],E=new Sc;E.layers.enable(1),E.layers.enable(2);let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=b[B];return q===void 0&&(q=new ta,b[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=b[B];return q===void 0&&(q=new ta,b[B]=q),q.getGripSpace()},this.getHand=function(B){let q=b[B];return q===void 0&&(q=new ta,b[B]=q),q.getHandSpace()};function W(B){let q=y.indexOf(B.inputSource);if(q===-1)return;let te=b[q];te!==void 0&&(te.update(B.inputSource,B.frame,c||a),te.dispatchEvent({type:B.type,data:B.inputSource}))}function re(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",z);for(let B=0;B<b.length;B++){let q=y[B];q!==null&&(y[B]=null,b[B].disconnect(q))}P=null,H=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(g.width,g.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",re),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(g),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new yn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:es,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let q=null,te=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=_.stencil?pr:Ss,te=_.stencil?bs:ji);let j={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new yn(f.textureWidth,f.textureHeight,{format:Zn,type:es,depthTexture:new Po(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let O=e.properties.get(m);O.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function z(B){for(let q=0;q<B.removed.length;q++){let te=B.removed[q],ge=y.indexOf(te);ge>=0&&(y[ge]=null,b[ge].disconnect(te))}for(let q=0;q<B.added.length;q++){let te=B.added[q],ge=y.indexOf(te);if(ge===-1){for(let O=0;O<b.length;O++)if(O>=y.length){y.push(te),ge=O;break}else if(y[O]===null){y[O]=te,ge=O;break}if(ge===-1)break}let j=b[ge];j&&j.connect(te)}}let X=new N,Q=new N;function fe(B,q,te){X.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(te.matrixWorld);let ge=X.distanceTo(Q),j=q.projectionMatrix.elements,O=te.projectionMatrix.elements,ve=j[14]/(j[10]-1),we=j[14]/(j[10]+1),Ee=(j[9]+1)/j[5],Z=(j[9]-1)/j[5],oe=(j[8]-1)/j[0],Re=(O[8]+1)/O[0],Te=ve*oe,he=ve*Re,Le=ge/(-oe+Re),Ue=Le*-oe;q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ue),B.translateZ(Le),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let C=ve+Le,A=we+Le,ie=Te-Ue,Ae=he+(ge-Ue),be=Ee*we/A*C,me=Z*we/A*C;B.projectionMatrix.makePerspective(ie,Ae,be,me,C,A),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function ue(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;E.near=D.near=w.near=B.near,E.far=D.far=w.far=B.far,(P!==E.near||H!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,H=E.far);let q=B.parent,te=E.cameras;ue(E,q);for(let ge=0;ge<te.length;ge++)ue(te[ge],q);te.length===2?fe(E,w,D):E.projectionMatrix.copy(w.projectionMatrix),K(B,E,q)};function K(B,q,te){te===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=gr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let k=null;function T(B,q){if(h=q.getViewerPose(c||a),v=q,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ge=!1;te.length!==E.cameras.length&&(E.cameras.length=0,ge=!0);for(let j=0;j<te.length;j++){let O=te[j],ve=null;if(d!==null)ve=d.getViewport(O);else{let Ee=u.getViewSubImage(f,O);ve=Ee.viewport,j===0&&(e.setRenderTargetTextures(m,Ee.colorTexture,f.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(m))}let we=$[j];we===void 0&&(we=new Bt,we.layers.enable(j),we.viewport=new Wt,$[j]=we),we.matrix.fromArray(O.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(O.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ve.x,ve.y,ve.width,ve.height),j===0&&(E.matrix.copy(we.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ge===!0&&E.cameras.push(we)}}for(let te=0;te<b.length;te++){let ge=y[te],j=b[te];ge!==null&&j!==void 0&&j.update(ge,q,c||a)}k&&k(B,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),v=null}let Y=new pd;Y.setAnimationLoop(T),this.setAnimationLoop=function(B){k=B},this.dispose=function(){}}};function m1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,dd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,y,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g1(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,y){let g=y.program;n.uniformBlockBinding(b,g)}function c(b,y){let g=s[b.id];g===void 0&&(v(b),g=h(b),s[b.id]=g,b.addEventListener("dispose",p));let R=y.program;n.updateUBOMapping(b,R);let w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let y=u();b.__bindingPointIndex=y;let g=i.createBuffer(),R=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],g=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,D=g.length;w<D;w++){let $=Array.isArray(g[w])?g[w]:[g[w]];for(let E=0,P=$.length;E<P;E++){let H=$[E];if(d(H,w,E,R)===!0){let W=H.__offset,re=Array.isArray(H.value)?H.value:[H.value],z=0;for(let X=0;X<re.length;X++){let Q=re[X],fe=_(Q);typeof Q=="number"||typeof Q=="boolean"?(H.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+z,H.__data)):Q.isMatrix3?(H.__data[0]=Q.elements[0],H.__data[1]=Q.elements[1],H.__data[2]=Q.elements[2],H.__data[3]=0,H.__data[4]=Q.elements[3],H.__data[5]=Q.elements[4],H.__data[6]=Q.elements[5],H.__data[7]=0,H.__data[8]=Q.elements[6],H.__data[9]=Q.elements[7],H.__data[10]=Q.elements[8],H.__data[11]=0):(Q.toArray(H.__data,z),z+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,g,R){let w=b.value,D=y+"_"+g;if(R[D]===void 0)return typeof w=="number"||typeof w=="boolean"?R[D]=w:R[D]=w.clone(),!0;{let $=R[D];if(typeof w=="number"||typeof w=="boolean"){if($!==w)return R[D]=w,!0}else if($.equals(w)===!1)return $.copy(w),!0}return!1}function v(b){let y=b.uniforms,g=0,R=16;for(let D=0,$=y.length;D<$;D++){let E=Array.isArray(y[D])?y[D]:[y[D]];for(let P=0,H=E.length;P<H;P++){let W=E[P],re=Array.isArray(W.value)?W.value:[W.value];for(let z=0,X=re.length;z<X;z++){let Q=re[z],fe=_(Q),ue=g%R;ue!==0&&R-ue<fe.boundary&&(g+=R-ue),W.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=g,g+=fe.storage}}}let w=g%R;return w>0&&(g+=R-w),b.__size=g,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ca=class{constructor(e={}){let{canvas:t=Am(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),v=new Int32Array(4),_=null,p=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let y=this,g=!1,R=0,w=0,D=null,$=-1,E=null,P=new Wt,H=new Wt,W=null,re=new Ke(0),z=0,X=t.width,Q=t.height,fe=1,ue=null,K=null,k=new Wt(0,0,X,Q),T=new Wt(0,0,X,Q),Y=!1,B=new la,q=!1,te=!1,ge=null,j=new ht,O=new Ce,ve=new N,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ee(){return D===null?fe:1}let Z=n;function oe(L,ne){for(let ce=0;ce<L.length;ce++){let le=L[ce],ee=t.getContext(le,ne);if(ee!==null)return ee}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kc}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",Be,!1),Z===null){let ne=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&ne.shift(),Z=oe(ne,L),Z===null)throw oe(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Re,Te,he,Le,Ue,C,A,ie,Ae,be,me,Ve,Ie,We,qe,Ye,ae,ct,He,je,Je,Fe,et,mt;function wt(){Re=new Nv(Z),Te=new Cv(Z,Re,e),Re.init(Te),Fe=new d1(Z,Re,Te),he=new u1(Z,Re,Te),Le=new Fv(Z),Ue=new Qx,C=new f1(Z,Re,he,Ue,Te,Fe,Le),A=new Lv(y),ie=new Uv(y),Ae=new qm(Z,Te),et=new wv(Z,Re,Ae,Te),be=new kv(Z,Ae,Le,et),me=new Gv(Z,be,Ae,Le),He=new Hv(Z,Te,C),Ye=new Pv(Ue),Ve=new jx(y,A,ie,Re,Te,et,Ye),Ie=new m1(y,Ue),We=new t1,qe=new o1(Re,Te),ct=new Av(y,A,ie,he,me,f,l),ae=new h1(y,me,Te),mt=new g1(Z,Le,Te,he),je=new Rv(Z,Re,Le,Te),Je=new zv(Z,Re,Le,Te),Le.programs=Ve.programs,y.capabilities=Te,y.extensions=Re,y.properties=Ue,y.renderLists=We,y.shadowMap=ae,y.state=he,y.info=Le}wt();let tt=new Ec(y,Z);this.xr=tt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=Re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(L){L!==void 0&&(fe=L,this.setSize(X,Q,!1))},this.getSize=function(L){return L.set(X,Q)},this.setSize=function(L,ne,ce=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,Q=ne,t.width=Math.floor(L*fe),t.height=Math.floor(ne*fe),ce===!0&&(t.style.width=L+"px",t.style.height=ne+"px"),this.setViewport(0,0,L,ne)},this.getDrawingBufferSize=function(L){return L.set(X*fe,Q*fe).floor()},this.setDrawingBufferSize=function(L,ne,ce){X=L,Q=ne,fe=ce,t.width=Math.floor(L*ce),t.height=Math.floor(ne*ce),this.setViewport(0,0,L,ne)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(k)},this.setViewport=function(L,ne,ce,le){L.isVector4?k.set(L.x,L.y,L.z,L.w):k.set(L,ne,ce,le),he.viewport(P.copy(k).multiplyScalar(fe).floor())},this.getScissor=function(L){return L.copy(T)},this.setScissor=function(L,ne,ce,le){L.isVector4?T.set(L.x,L.y,L.z,L.w):T.set(L,ne,ce,le),he.scissor(H.copy(T).multiplyScalar(fe).floor())},this.getScissorTest=function(){return Y},this.setScissorTest=function(L){he.setScissorTest(Y=L)},this.setOpaqueSort=function(L){ue=L},this.setTransparentSort=function(L){K=L},this.getClearColor=function(L){return L.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(L=!0,ne=!0,ce=!0){let le=0;if(L){let ee=!1;if(D!==null){let ye=D.texture.format;ee=ye===sd||ye===id||ye===nd}if(ee){let ye=D.texture.type,$e=ye===es||ye===ji||ye===Qc||ye===bs||ye===ed||ye===td,st=ct.getClearColor(),rt=ct.getClearAlpha(),gt=st.r,dt=st.g,ft=st.b;$e?(d[0]=gt,d[1]=dt,d[2]=ft,d[3]=rt,Z.clearBufferuiv(Z.COLOR,0,d)):(v[0]=gt,v[1]=dt,v[2]=ft,v[3]=rt,Z.clearBufferiv(Z.COLOR,0,v))}else le|=Z.COLOR_BUFFER_BIT}ne&&(le|=Z.DEPTH_BUFFER_BIT),ce&&(le|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),We.dispose(),qe.dispose(),Ue.dispose(),A.dispose(),ie.dispose(),me.dispose(),et.dispose(),mt.dispose(),Ve.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",lt),tt.removeEventListener("sessionend",G),ge&&(ge.dispose(),ge=null),Se.stop()};function ke(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let L=Le.autoReset,ne=ae.enabled,ce=ae.autoUpdate,le=ae.needsUpdate,ee=ae.type;wt(),Le.autoReset=L,ae.enabled=ne,ae.autoUpdate=ce,ae.needsUpdate=le,ae.type=ee}function Be(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Oe(L){let ne=L.target;ne.removeEventListener("dispose",Oe),ot(ne)}function ot(L){Qe(L),Ue.remove(L)}function Qe(L){let ne=Ue.get(L).programs;ne!==void 0&&(ne.forEach(function(ce){Ve.releaseProgram(ce)}),L.isShaderMaterial&&Ve.releaseShaderCache(L))}this.renderBufferDirect=function(L,ne,ce,le,ee,ye){ne===null&&(ne=we);let $e=ee.isMesh&&ee.matrixWorld.determinant()<0,st=ze(L,ne,ce,le,ee);he.setMaterial(le,$e);let rt=ce.index,gt=1;if(le.wireframe===!0){if(rt=be.getWireframeAttribute(ce),rt===void 0)return;gt=2}let dt=ce.drawRange,ft=ce.attributes.position,Ft=dt.start*gt,Tn=(dt.start+dt.count)*gt;ye!==null&&(Ft=Math.max(Ft,ye.start*gt),Tn=Math.min(Tn,(ye.start+ye.count)*gt)),rt!==null?(Ft=Math.max(Ft,0),Tn=Math.min(Tn,rt.count)):ft!=null&&(Ft=Math.max(Ft,0),Tn=Math.min(Tn,ft.count));let Qt=Tn-Ft;if(Qt<0||Qt===1/0)return;et.setup(ee,le,st,ce,rt);let An,kt=je;if(rt!==null&&(An=Ae.get(rt),kt=Je,kt.setIndex(An)),ee.isMesh)le.wireframe===!0?(he.setLineWidth(le.wireframeLinewidth*Ee()),kt.setMode(Z.LINES)):kt.setMode(Z.TRIANGLES);else if(ee.isLine){let xt=le.linewidth;xt===void 0&&(xt=1),he.setLineWidth(xt*Ee()),ee.isLineSegments?kt.setMode(Z.LINES):ee.isLineLoop?kt.setMode(Z.LINE_LOOP):kt.setMode(Z.LINE_STRIP)}else ee.isPoints?kt.setMode(Z.POINTS):ee.isSprite&&kt.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)kt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else if(ee.isInstancedMesh)kt.renderInstances(Ft,Qt,ee.count);else if(ce.isInstancedBufferGeometry){let xt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,ks=Math.min(ce.instanceCount,xt);kt.renderInstances(Ft,Qt,ks)}else kt.render(Ft,Qt)};function Lt(L,ne,ce){L.transparent===!0&&L.side===Jt&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,jt(L,ne,ce),L.side=Ei,L.needsUpdate=!0,jt(L,ne,ce),L.side=Jt):jt(L,ne,ce)}this.compile=function(L,ne,ce=null){ce===null&&(ce=L),p=qe.get(ce),p.init(),b.push(p),ce.traverseVisible(function(ee){ee.isLight&&ee.layers.test(ne.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),L!==ce&&L.traverseVisible(function(ee){ee.isLight&&ee.layers.test(ne.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights(y._useLegacyLights);let le=new Set;return L.traverse(function(ee){let ye=ee.material;if(ye)if(Array.isArray(ye))for(let $e=0;$e<ye.length;$e++){let st=ye[$e];Lt(st,ce,ee),le.add(st)}else Lt(ye,ce,ee),le.add(ye)}),b.pop(),p=null,le},this.compileAsync=function(L,ne,ce=null){let le=this.compile(L,ne,ce);return new Promise(ee=>{function ye(){if(le.forEach(function($e){Ue.get($e).currentProgram.isReady()&&le.delete($e)}),le.size===0){ee(L);return}setTimeout(ye,10)}Re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Dt=null;function zt(L){Dt&&Dt(L)}function lt(){Se.stop()}function G(){Se.start()}let Se=new pd;Se.setAnimationLoop(zt),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(L){Dt=L,tt.setAnimationLoop(L),L===null?Se.stop():Se.start()},tt.addEventListener("sessionstart",lt),tt.addEventListener("sessionend",G),this.render=function(L,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(ne),ne=tt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,ne,D),p=qe.get(L,b.length),p.init(),b.push(p),j.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),B.setFromProjectionMatrix(j),te=this.localClippingEnabled,q=Ye.init(this.clippingPlanes,te),_=We.get(L,m.length),_.init(),m.push(_),De(L,ne,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(ue,K),this.info.render.frame++,q===!0&&Ye.beginShadows();let ce=p.state.shadowsArray;if(ae.render(ce,L,ne),q===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),ct.render(_,L),p.setupLights(y._useLegacyLights),ne.isArrayCamera){let le=ne.cameras;for(let ee=0,ye=le.length;ee<ye;ee++){let $e=le[ee];vt(_,L,$e,$e.viewport)}}else vt(_,L,ne);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(y,L,ne),et.resetDefaultState(),$=-1,E=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function De(L,ne,ce,le){if(L.visible===!1)return;if(L.layers.test(ne.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ne);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||B.intersectsSprite(L)){le&&ve.setFromMatrixPosition(L.matrixWorld).applyMatrix4(j);let $e=me.update(L),st=L.material;st.visible&&_.push(L,$e,st,ce,ve.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||B.intersectsObject(L))){let $e=me.update(L),st=L.material;if(le&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ve.copy(L.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),ve.copy($e.boundingSphere.center)),ve.applyMatrix4(L.matrixWorld).applyMatrix4(j)),Array.isArray(st)){let rt=$e.groups;for(let gt=0,dt=rt.length;gt<dt;gt++){let ft=rt[gt],Ft=st[ft.materialIndex];Ft&&Ft.visible&&_.push(L,$e,Ft,ce,ve.z,ft)}}else st.visible&&_.push(L,$e,st,ce,ve.z,null)}}let ye=L.children;for(let $e=0,st=ye.length;$e<st;$e++)De(ye[$e],ne,ce,le)}function vt(L,ne,ce,le){let ee=L.opaque,ye=L.transmissive,$e=L.transparent;p.setupLightsView(ce),q===!0&&Ye.setGlobalState(y.clippingPlanes,ce),ye.length>0&&ut(ee,ye,ne,ce),le&&he.viewport(P.copy(le)),ee.length>0&&en(ee,ne,ce),ye.length>0&&en(ye,ne,ce),$e.length>0&&en($e,ne,ce),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ut(L,ne,ce,le){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;let ye=Te.isWebGL2;ge===null&&(ge=new yn(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")?Fn:es,minFilter:ts,samples:ye?4:0})),y.getDrawingBufferSize(O),ye?ge.setSize(O.x,O.y):ge.setSize(Mo(O.x),Mo(O.y));let $e=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(re),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear();let st=y.toneMapping;y.toneMapping=Si,en(L,ce,le),C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge);let rt=!1;for(let gt=0,dt=ne.length;gt<dt;gt++){let ft=ne[gt],Ft=ft.object,Tn=ft.geometry,Qt=ft.material,An=ft.group;if(Qt.side===Jt&&Ft.layers.test(le.layers)){let kt=Qt.side;Qt.side=vn,Qt.needsUpdate=!0,Nn(Ft,ce,le,Tn,Qt,An),Qt.side=kt,Qt.needsUpdate=!0,rt=!0}}rt===!0&&(C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge)),y.setRenderTarget($e),y.setClearColor(re,z),y.toneMapping=st}function en(L,ne,ce){let le=ne.isScene===!0?ne.overrideMaterial:null;for(let ee=0,ye=L.length;ee<ye;ee++){let $e=L[ee],st=$e.object,rt=$e.geometry,gt=le===null?$e.material:le,dt=$e.group;st.layers.test(ce.layers)&&Nn(st,ne,ce,rt,gt,dt)}}function Nn(L,ne,ce,le,ee,ye){L.onBeforeRender(y,ne,ce,le,ee,ye),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ee.onBeforeRender(y,ne,ce,le,L,ye),ee.transparent===!0&&ee.side===Jt&&ee.forceSinglePass===!1?(ee.side=vn,ee.needsUpdate=!0,y.renderBufferDirect(ce,ne,le,ee,L,ye),ee.side=Ei,ee.needsUpdate=!0,y.renderBufferDirect(ce,ne,le,ee,L,ye),ee.side=Jt):y.renderBufferDirect(ce,ne,le,ee,L,ye),L.onAfterRender(y,ne,ce,le,ee,ye)}function jt(L,ne,ce){ne.isScene!==!0&&(ne=we);let le=Ue.get(L),ee=p.state.lights,ye=p.state.shadowsArray,$e=ee.state.version,st=Ve.getParameters(L,ee.state,ye,ne,ce),rt=Ve.getProgramCacheKey(st),gt=le.programs;le.environment=L.isMeshStandardMaterial?ne.environment:null,le.fog=ne.fog,le.envMap=(L.isMeshStandardMaterial?ie:A).get(L.envMap||le.environment),gt===void 0&&(L.addEventListener("dispose",Oe),gt=new Map,le.programs=gt);let dt=gt.get(rt);if(dt!==void 0){if(le.currentProgram===dt&&le.lightsStateVersion===$e)return Mt(L,st),dt}else st.uniforms=Ve.getUniforms(L),L.onBuild(ce,st,y),L.onBeforeCompile(st,y),dt=Ve.acquireProgram(st,rt),gt.set(rt,dt),le.uniforms=st.uniforms;let ft=le.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ft.clippingPlanes=Ye.uniform),Mt(L,st),le.needsLights=ai(L),le.lightsStateVersion=$e,le.needsLights&&(ft.ambientLightColor.value=ee.state.ambient,ft.lightProbe.value=ee.state.probe,ft.directionalLights.value=ee.state.directional,ft.directionalLightShadows.value=ee.state.directionalShadow,ft.spotLights.value=ee.state.spot,ft.spotLightShadows.value=ee.state.spotShadow,ft.rectAreaLights.value=ee.state.rectArea,ft.ltc_1.value=ee.state.rectAreaLTC1,ft.ltc_2.value=ee.state.rectAreaLTC2,ft.pointLights.value=ee.state.point,ft.pointLightShadows.value=ee.state.pointShadow,ft.hemisphereLights.value=ee.state.hemi,ft.directionalShadowMap.value=ee.state.directionalShadowMap,ft.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ft.spotShadowMap.value=ee.state.spotShadowMap,ft.spotLightMatrix.value=ee.state.spotLightMatrix,ft.spotLightMap.value=ee.state.spotLightMap,ft.pointShadowMap.value=ee.state.pointShadowMap,ft.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.currentProgram=dt,le.uniformsList=null,dt}function _t(L){if(L.uniformsList===null){let ne=L.currentProgram.getUniforms();L.uniformsList=ur.seqWithValue(ne.seq,L.uniforms)}return L.uniformsList}function Mt(L,ne){let ce=Ue.get(L);ce.outputColorSpace=ne.outputColorSpace,ce.batching=ne.batching,ce.instancing=ne.instancing,ce.instancingColor=ne.instancingColor,ce.skinning=ne.skinning,ce.morphTargets=ne.morphTargets,ce.morphNormals=ne.morphNormals,ce.morphColors=ne.morphColors,ce.morphTargetsCount=ne.morphTargetsCount,ce.numClippingPlanes=ne.numClippingPlanes,ce.numIntersection=ne.numClipIntersection,ce.vertexAlphas=ne.vertexAlphas,ce.vertexTangents=ne.vertexTangents,ce.toneMapping=ne.toneMapping}function ze(L,ne,ce,le,ee){ne.isScene!==!0&&(ne=we),C.resetTextureUnits();let ye=ne.fog,$e=le.isMeshStandardMaterial?ne.environment:null,st=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fn,rt=(le.isMeshStandardMaterial?ie:A).get(le.envMap||$e),gt=le.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,dt=!!ce.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),ft=!!ce.morphAttributes.position,Ft=!!ce.morphAttributes.normal,Tn=!!ce.morphAttributes.color,Qt=Si;le.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Qt=y.toneMapping);let An=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,kt=An!==void 0?An.length:0,xt=Ue.get(le),ks=p.state.lights;if(q===!0&&(te===!0||L!==E)){let Pn=L===E&&le.id===$;Ye.setState(le,L,Pn)}let Gt=!1;le.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==ks.state.version||xt.outputColorSpace!==st||ee.isBatchedMesh&&xt.batching===!1||!ee.isBatchedMesh&&xt.batching===!0||ee.isInstancedMesh&&xt.instancing===!1||!ee.isInstancedMesh&&xt.instancing===!0||ee.isSkinnedMesh&&xt.skinning===!1||!ee.isSkinnedMesh&&xt.skinning===!0||ee.isInstancedMesh&&xt.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&xt.instancingColor===!1&&ee.instanceColor!==null||xt.envMap!==rt||le.fog===!0&&xt.fog!==ye||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==Ye.numPlanes||xt.numIntersection!==Ye.numIntersection)||xt.vertexAlphas!==gt||xt.vertexTangents!==dt||xt.morphTargets!==ft||xt.morphNormals!==Ft||xt.morphColors!==Tn||xt.toneMapping!==Qt||Te.isWebGL2===!0&&xt.morphTargetsCount!==kt)&&(Gt=!0):(Gt=!0,xt.__version=le.version);let oi=xt.currentProgram;Gt===!0&&(oi=jt(le,ne,ee));let zs=!1,qn=!1,Fr=!1,tn=oi.getUniforms(),Ri=xt.uniforms;if(he.useProgram(oi.program)&&(zs=!0,qn=!0,Fr=!0),le.id!==$&&($=le.id,qn=!0),zs||E!==L){tn.setValue(Z,"projectionMatrix",L.projectionMatrix),tn.setValue(Z,"viewMatrix",L.matrixWorldInverse);let Pn=tn.map.cameraPosition;Pn!==void 0&&Pn.setValue(Z,ve.setFromMatrixPosition(L.matrixWorld)),Te.logarithmicDepthBuffer&&tn.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&tn.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,qn=!0,Fr=!0)}if(ee.isSkinnedMesh){tn.setOptional(Z,ee,"bindMatrix"),tn.setOptional(Z,ee,"bindMatrixInverse");let Pn=ee.skeleton;Pn&&(Te.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),tn.setValue(Z,"boneTexture",Pn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ee.isBatchedMesh&&(tn.setOptional(Z,ee,"batchingTexture"),tn.setValue(Z,"batchingTexture",ee._matricesTexture,C));let Ci=ce.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0&&Te.isWebGL2===!0)&&He.update(ee,ce,oi),(qn||xt.receiveShadow!==ee.receiveShadow)&&(xt.receiveShadow=ee.receiveShadow,tn.setValue(Z,"receiveShadow",ee.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Ri.envMap.value=rt,Ri.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),qn&&(tn.setValue(Z,"toneMappingExposure",y.toneMappingExposure),xt.needsLights&&yi(Ri,Fr),ye&&le.fog===!0&&Ie.refreshFogUniforms(Ri,ye),Ie.refreshMaterialUniforms(Ri,le,fe,Q,ge),ur.upload(Z,_t(xt),Ri,C)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(ur.upload(Z,_t(xt),Ri,C),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&tn.setValue(Z,"center",ee.center),tn.setValue(Z,"modelViewMatrix",ee.modelViewMatrix),tn.setValue(Z,"normalMatrix",ee.normalMatrix),tn.setValue(Z,"modelMatrix",ee.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Pn=le.uniformsGroups;for(let Fs=0,Or=Pn.length;Fs<Or;Fs++)if(Te.isWebGL2){let Ia=Pn[Fs];mt.update(Ia,oi),mt.bind(Ia,oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return oi}function yi(L,ne){L.ambientLightColor.needsUpdate=ne,L.lightProbe.needsUpdate=ne,L.directionalLights.needsUpdate=ne,L.directionalLightShadows.needsUpdate=ne,L.pointLights.needsUpdate=ne,L.pointLightShadows.needsUpdate=ne,L.spotLights.needsUpdate=ne,L.spotLightShadows.needsUpdate=ne,L.rectAreaLights.needsUpdate=ne,L.hemisphereLights.needsUpdate=ne}function ai(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,ne,ce){Ue.get(L.texture).__webglTexture=ne,Ue.get(L.depthTexture).__webglTexture=ce;let le=Ue.get(L);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ce===void 0,le.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,ne){let ce=Ue.get(L);ce.__webglFramebuffer=ne,ce.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(L,ne=0,ce=0){D=L,R=ne,w=ce;let le=!0,ee=null,ye=!1,$e=!1;if(L){let rt=Ue.get(L);rt.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(Z.FRAMEBUFFER,null),le=!1):rt.__webglFramebuffer===void 0?C.setupRenderTarget(L):rt.__hasExternalTextures&&C.rebindTextures(L,Ue.get(L.texture).__webglTexture,Ue.get(L.depthTexture).__webglTexture);let gt=L.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&($e=!0);let dt=Ue.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(dt[ne])?ee=dt[ne][ce]:ee=dt[ne],ye=!0):Te.isWebGL2&&L.samples>0&&C.useMultisampledRTT(L)===!1?ee=Ue.get(L).__webglMultisampledFramebuffer:Array.isArray(dt)?ee=dt[ce]:ee=dt,P.copy(L.viewport),H.copy(L.scissor),W=L.scissorTest}else P.copy(k).multiplyScalar(fe).floor(),H.copy(T).multiplyScalar(fe).floor(),W=Y;if(he.bindFramebuffer(Z.FRAMEBUFFER,ee)&&Te.drawBuffers&&le&&he.drawBuffers(L,ee),he.viewport(P),he.scissor(H),he.setScissorTest(W),ye){let rt=Ue.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+ne,rt.__webglTexture,ce)}else if($e){let rt=Ue.get(L.texture),gt=ne||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,rt.__webglTexture,ce||0,gt)}$=-1},this.readRenderTargetPixels=function(L,ne,ce,le,ee,ye,$e){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&$e!==void 0&&(st=st[$e]),st){he.bindFramebuffer(Z.FRAMEBUFFER,st);try{let rt=L.texture,gt=rt.format,dt=rt.type;if(gt!==Zn&&Fe.convert(gt)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ft=dt===Fn&&(Re.has("EXT_color_buffer_half_float")||Te.isWebGL2&&Re.has("EXT_color_buffer_float"));if(dt!==es&&Fe.convert(dt)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(dt===Fi&&(Te.isWebGL2||Re.has("OES_texture_float")||Re.has("WEBGL_color_buffer_float")))&&!ft){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=L.width-le&&ce>=0&&ce<=L.height-ee&&Z.readPixels(ne,ce,le,ee,Fe.convert(gt),Fe.convert(dt),ye)}finally{let rt=D!==null?Ue.get(D).__webglFramebuffer:null;he.bindFramebuffer(Z.FRAMEBUFFER,rt)}}},this.copyFramebufferToTexture=function(L,ne,ce=0){let le=Math.pow(2,-ce),ee=Math.floor(ne.image.width*le),ye=Math.floor(ne.image.height*le);C.setTexture2D(ne,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ce,0,0,L.x,L.y,ee,ye),he.unbindTexture()},this.copyTextureToTexture=function(L,ne,ce,le=0){let ee=ne.image.width,ye=ne.image.height,$e=Fe.convert(ce.format),st=Fe.convert(ce.type);C.setTexture2D(ce,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ce.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ce.unpackAlignment),ne.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,le,L.x,L.y,ee,ye,$e,st,ne.image.data):ne.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,le,L.x,L.y,ne.mipmaps[0].width,ne.mipmaps[0].height,$e,ne.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,le,L.x,L.y,$e,st,ne.image),le===0&&ce.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(L,ne,ce,le,ee=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=L.max.x-L.min.x+1,$e=L.max.y-L.min.y+1,st=L.max.z-L.min.z+1,rt=Fe.convert(le.format),gt=Fe.convert(le.type),dt;if(le.isData3DTexture)C.setTexture3D(le,0),dt=Z.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)C.setTexture2DArray(le,0),dt=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,le.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,le.unpackAlignment);let ft=Z.getParameter(Z.UNPACK_ROW_LENGTH),Ft=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Tn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Qt=Z.getParameter(Z.UNPACK_SKIP_ROWS),An=Z.getParameter(Z.UNPACK_SKIP_IMAGES),kt=ce.isCompressedTexture?ce.mipmaps[ee]:ce.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,kt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,kt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,L.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,L.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,L.min.z),ce.isDataTexture||ce.isData3DTexture?Z.texSubImage3D(dt,ee,ne.x,ne.y,ne.z,ye,$e,st,rt,gt,kt.data):ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(dt,ee,ne.x,ne.y,ne.z,ye,$e,st,rt,kt.data)):Z.texSubImage3D(dt,ee,ne.x,ne.y,ne.z,ye,$e,st,rt,gt,kt),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,ft),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ft),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Tn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Qt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,An),ee===0&&le.generateMipmaps&&Z.generateMipmap(dt),he.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?C.setTextureCube(L,0):L.isData3DTexture?C.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?C.setTexture2DArray(L,0):C.setTexture2D(L,0),he.unbindTexture()},this.resetState=function(){R=0,w=0,D=null,he.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===eh?"display-p3":"srgb",t.unpackColorSpace=Nt.workingColorSpace===tl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ot?Es:od}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Es?Ot:fn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Tc=class extends ca{};Tc.prototype.isWebGL1Renderer=!0;var Lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cn=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new N,As=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ha=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,Xr=new N,nr=new N,ir=new N,sr=new Ce,qr=new Ce,_d=new ht,no=new N,Yr=new N,io=new N,Ef=new Ce,$l=new Ce,Tf=new Ce,Io=class extends qt{constructor(e=new ha){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mr(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new As(n,3,0,!1)),tr.setAttribute("uv",new As(n,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),_d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;so(no.set(-.5,-.5,0),ir,a,nr,s,r),so(Yr.set(.5,-.5,0),ir,a,nr,s,r),so(io.set(.5,.5,0),ir,a,nr,s,r),Ef.set(0,0),$l.set(1,0),Tf.set(1,1);let o=e.ray.intersectTriangle(no,Yr,io,!1,Xr);if(o===null&&(so(Yr.set(-.5,.5,0),ir,a,nr,s,r),$l.set(0,1),o=e.ray.intersectTriangle(no,io,Yr,!1,Xr),o===null))return;let l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Ms.getInterpolation(Xr,no,Yr,io,Ef,$l,Tf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function so(i,e,t,n,s,r){sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*sr.x-s*sr.y,qr.y=s*sr.x+r*sr.y):qr.copy(sr),i.copy(e),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(_d)}var Af=new N,wf=new Wt,Rf=new Wt,v1=new N,Cf=new ht,ro=new N,Jl=new Gn,Pf=new ht,jl=new vr,Do=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lu,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jl.copy(this.boundingSphere),Jl.applyMatrix4(s),e.ray.intersectsSphere(Jl)!==!1&&(Pf.copy(s).invert(),jl.copy(e.ray).applyMatrix4(Pf),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wf.fromBufferAttribute(s.attributes.skinIndex,e),Rf.fromBufferAttribute(s.attributes.skinWeight,e),Af.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Rf.getComponent(r);if(a!==0){let o=wf.getComponent(r);Cf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(v1.copy(Af).applyMatrix4(Cf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},ua=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ac=class extends xn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=on,h=on,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lf=new ht,x1=new ht,Uo=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:x1;Lf.multiplyMatrices(o,t[r]),Lf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ac(t,e,e,Zn,Fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ua),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Jn=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new ht,If=new ht,ao=[],Df=new Mn,y1=new ht,Kr=new Ze,Zr=new Gn,fi=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Df.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Zr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),If.multiplyMatrices(n,rr),Kr.matrixWorld=If,Kr.raycast(e,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,t.push(l)}ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ws=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uf=new N,Nf=new N,kf=new ht,Ql=new vr,oo=new Gn,br=class extends qt{constructor(e=new Pt,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uf.fromBufferAttribute(t,s-1),Nf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uf.distanceTo(Nf);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,e.ray.intersectsSphere(oo)===!1)return;kf.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new N,h=new N,u=new N,f=new N,d=this.isLineSegments?2:1,v=n.index,p=n.attributes.position;if(v!==null){let m=Math.max(0,a.start),b=Math.min(v.count,a.start+a.count);for(let y=m,g=b-1;y<g;y+=d){let R=v.getX(y),w=v.getX(y+1);if(c.fromBufferAttribute(p,R),h.fromBufferAttribute(p,w),Ql.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let $=e.ray.origin.distanceTo(f);$<e.near||$>e.far||t.push({distance:$,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),b=Math.min(p.count,a.start+a.count);for(let y=m,g=b-1;y<g;y+=d){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),Ql.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},zf=new N,Ff=new N,Sr=class extends br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zf.fromBufferAttribute(t,s),Ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zf.distanceTo(Ff);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},No=class extends br{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fa=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Of=new ht,wc=new vr,lo=new Gn,co=new N,Hi=class extends qt{constructor(e=new Pt,t=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;Of.copy(s).invert(),wc.copy(e.ray).applyMatrix4(Of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,_=d;v<_;v++){let p=c.getX(v);co.fromBufferAttribute(u,p),Bf(co,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,_=d;v<_;v++)co.fromBufferAttribute(u,v),Bf(co,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bf(i,e,t,n,s,r,a){let o=wc.distanceSqToPoint(i);if(o<t){let l=new N;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ko=class extends xn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=on,this.minFilter=on,this.generateMipmaps=!1,this.needsUpdate=!0}};var ss=class extends xn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ce:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],a=[],o=new N,l=new ht;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(un(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},da=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Ce,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rc=class extends da{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ho=new N,ec=new ih,tc=new ih,nc=new ih,Rs=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),c=ho);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ho),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,_,p),tc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,_,p),nc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,_,p)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),tc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ec.calc(l),tc.calc(l),nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _1(i,e){let t=1-i;return t*t*e}function M1(i,e){return 2*(1-i)*i*e}function b1(i,e){return i*i*e}function na(i,e,t,n){return _1(i,e)+M1(i,t)+b1(i,n)}function S1(i,e){let t=1-i;return t*t*t*e}function E1(i,e){let t=1-i;return 3*t*t*i*e}function T1(i,e){return 3*(1-i)*i*i*e}function A1(i,e){return i*i*i*e}function ia(i,e,t,n,s){return S1(i,e)+E1(i,t)+T1(i,n)+A1(i,s)}var zo=class extends jn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends jn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y),ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends jn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends jn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends jn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hf(o,l.x,c.x,h.x,u.x),Hf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:Rs,CubicBezierCurve:zo,CubicBezierCurve3:Cc,EllipseCurve:da,LineCurve:Fo,LineCurve3:Pc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Bo,SplineCurve:Ho}),Ic=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lc[s.type]().fromJSON(s))}return this}},pa=class extends Ic{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fo(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oo(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new zo(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new da(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dc=class i extends Pt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=un(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,f=new Ce,d=new N,v=new N,_=new N,p=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(v)}for(let b=0;b<=t;b++){let y=n+b*h*s,g=Math.sin(y),R=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*g,u.y=e[w].y,u.z=e[w].x*R,a.push(u.x,u.y,u.z),f.x=b/t,f.y=w/(e.length-1),o.push(f.x,f.y);let D=l[3*w+0]*g,$=l[3*w+1],E=l[3*w+0]*R;c.push(D,$,E)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let g=y+b*e.length,R=g,w=g+e.length,D=g+e.length+1,$=g+1;r.push(R,w,$),r.push(D,$,w)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Go=class i extends Dc{constructor(e=1,t=1,n=4,s=8){let r=new pa;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Er=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,_=[],p=n/2,m=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function b(){let g=new N,R=new N,w=0,D=(t-e)/n;for(let $=0;$<=r;$++){let E=[],P=$/r,H=P*(t-e)+e;for(let W=0;W<=s;W++){let re=W/s,z=re*l+o,X=Math.sin(z),Q=Math.cos(z);R.x=H*X,R.y=-P*n+p,R.z=H*Q,u.push(R.x,R.y,R.z),g.set(X,D,Q).normalize(),f.push(g.x,g.y,g.z),d.push(re,1-P),E.push(v++)}_.push(E)}for(let $=0;$<s;$++)for(let E=0;E<r;E++){let P=_[E][$],H=_[E+1][$],W=_[E+1][$+1],re=_[E][$+1];h.push(P,H,re),h.push(H,W,re),w+=6}c.addGroup(m,w,0),m+=w}function y(g){let R=v,w=new Ce,D=new N,$=0,E=g===!0?e:t,P=g===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,p*P,0),f.push(0,P,0),d.push(.5,.5),v++;let H=v;for(let W=0;W<=s;W++){let z=W/s*l+o,X=Math.cos(z),Q=Math.sin(z);D.x=E*Q,D.y=p*P,D.z=E*X,u.push(D.x,D.y,D.z),f.push(0,P,0),w.x=X*.5+.5,w.y=Q*.5*P+.5,d.push(w.x,w.y),v++}for(let W=0;W<s;W++){let re=R+W,z=H+W;g===!0?h.push(z,z+1,re):h.push(z+1,z,re),$+=3}c.addGroup(m,$,g===!0?1:2),m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ma=class i extends Kt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uc=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new N,g=new N,R=new N;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],g),d(t[w+2],R),l(y,g,R,b)}function l(b,y,g,R){let w=R+1,D=[];for(let $=0;$<=w;$++){D[$]=[];let E=b.clone().lerp(g,$/w),P=y.clone().lerp(g,$/w),H=w-$;for(let W=0;W<=H;W++)W===0&&$===w?D[$][W]=E:D[$][W]=E.clone().lerp(P,W/H)}for(let $=0;$<w;$++)for(let E=0;E<2*(w-$)-1;E++){let P=Math.floor(E/2);E%2===0?(f(D[$][P+1]),f(D[$+1][P]),f(D[$][P])):(f(D[$][P+1]),f(D[$+1][P+1]),f(D[$+1][P]))}}function c(b){let y=new N;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(b),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let b=new N;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let g=p(b)/2/Math.PI+.5,R=m(b)/Math.PI+.5;a.push(g,1-R)}v(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],g=a[b+2],R=a[b+4],w=Math.max(y,g,R),D=Math.min(y,g,R);w>.9&&D<.1&&(y<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){let g=b*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function v(){let b=new N,y=new N,g=new N,R=new N,w=new Ce,D=new Ce,$=new Ce;for(let E=0,P=0;E<r.length;E+=9,P+=6){b.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),g.set(r[E+6],r[E+7],r[E+8]),w.set(a[P+0],a[P+1]),D.set(a[P+2],a[P+3]),$.set(a[P+4],a[P+5]),R.copy(b).add(y).add(g).divideScalar(3);let H=p(R);_(w,P+0,b,H),_(D,P+2,y,H),_($,P+4,g,H)}}function _(b,y,g,R){R<0&&b.x===1&&(a[y]=b.x-1),g.x===0&&g.z===0&&(a[y]=R/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ga=class extends pa{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new pa().fromJSON(s))}return this}},w1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Md(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=I1(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let v=t;v<s;v+=t)u=i[v],f=i[v+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return va(r,a,t,o,l,d,0),a}};function Md(i,e,t,n,s){let r,a;if(s===V1(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Gf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Gf(r,i[r],i[r+1],a);return a&&il(a,a.next)&&(ya(a),a=a.next),a}function Cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(il(t,t.next)||nn(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(i,e,t,n,s,r,a){if(!i)return;!a&&r&&z1(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?C1(i,n,s,r):R1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=P1(Cs(i),e,t),va(i,e,t,n,s,r,2)):a===2&&L1(i,e,t,n,s,r):va(Cs(i),e,t,n,s,r,1);break}}}function R1(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&lr(s,o,r,l,a,c,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function C1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Nc(d,v,e,t,n),b=Nc(_,p,e,t,n),y=i.prevZ,g=i.nextZ;for(;y&&y.z>=m&&g&&g.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&lr(o,h,l,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=_&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&lr(o,h,l,u,c,f,g.x,g.y)&&nn(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=_&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&lr(o,h,l,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=b;){if(g.x>=d&&g.x<=_&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&lr(o,h,l,u,c,f,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function P1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!il(s,r)&&bd(s,n,n.next,r)&&xa(s,r)&&xa(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ya(n),ya(n.next),n=i=r),n=n.next}while(n!==i);return Cs(n)}function L1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B1(a,o)){let l=Sd(a,o);a=Cs(a,a.next),l=Cs(l,l.next),va(a,e,t,n,s,r,0),va(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function I1(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Md(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(O1(c));for(s.sort(D1),r=0;r<s.length;r++)t=U1(s[r],t);return t}function D1(i,e){return i.x-e.x}function U1(i,e){let t=N1(i,e);if(!t)return e;let n=Sd(t,i);return Cs(n,n.next),Cs(t,t.next)}function N1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&lr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),xa(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&k1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function k1(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function z1(i,e,t,n){let s=i;do s.z===0&&(s.z=Nc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F1(s)}function F1(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Nc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function O1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function B1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!H1(i,e)&&(xa(i,e)&&xa(e,i)&&G1(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||il(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function il(i,e){return i.x===e.x&&i.y===e.y}function bd(i,e,t,n){let s=fo(nn(i,e,t)),r=fo(nn(i,e,n)),a=fo(nn(t,n,i)),o=fo(nn(t,n,e));return!!(s!==r&&a!==o||s===0&&uo(i,t,e)||r===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fo(i){return i>0?1:i<0?-1:0}function H1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xa(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function G1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sd(i,e){let t=new kc(i.i,i.x,i.y),n=new kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gf(i,e,t,n){let s=new kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function V1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var sa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vf(e),Wf(n,e);let a=e.length;t.forEach(Vf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Wf(n,t[l]);let o=w1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Vo=class i extends Uc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Wo=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new N,v=new Ce;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let b=m+p,y=b,g=b+n+1,R=b+n+2,w=b+1;o.push(y,g,w),o.push(g,R,w)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xo=class i extends Pt{constructor(e=new ga([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,v=f.holes;sa.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=v.length;p<m;p++){let b=v[p];sa.isClockWise(b)===!0&&(v[p]=b.reverse())}let _=sa.triangulateShape(d,v);for(let p=0,m=v.length;p<m;p++){let b=v[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=_.length;p<m;p++){let b=_[p],y=b[0]+u,g=b[1]+u,R=b[2]+u;n.push(y,g,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return W1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function W1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ti=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,d=[],v=[],_=[],p=[];for(let m=0;m<=n;m++){let b=[],y=m/n,g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let R=0;R<=t;R++){let w=R/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(w+g,1-y),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=h[m][b+1],g=h[m][b],R=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&d.push(y,g,w),(m!==n-1||l<Math.PI)&&d.push(g,R,w)}this.setIndex(d),this.setAttribute("position",new nt(v,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let _=v/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let _=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,b=(s+1)*d+v;a.push(_,p,b),a.push(p,m,b)}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tr=class i extends Pt{constructor(e=new Bo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ce,h=new N,u=[],f=[],d=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function _(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),b(),m()}function p(y){h=e.getPointAt(y/t,h);let g=a.normals[y],R=a.binormals[y];for(let w=0;w<=s;w++){let D=w/s*Math.PI*2,$=Math.sin(D),E=-Math.cos(D);l.x=E*g.x+$*R.x,l.y=E*g.y+$*R.y,l.z=E*g.z+$*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let R=(s+1)*(y-1)+(g-1),w=(s+1)*y+(g-1),D=(s+1)*y+g,$=(s+1)*(y-1)+g;v.push(R,w,$),v.push(w,D,$)}}function b(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)c.x=y/t,c.y=g/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var qo=class extends Un{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var rn=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ld,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function po(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function X1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function q1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Xf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Ed(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nu:r=e,o=2*t-n;break;case ku:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:a=e,l=2*n-t;break;case ku:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,m=-f*p+2*f*_-f*v,b=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*v+1,y=(-1-d)*p+(1.5+d)*_+.5*v,g=d*p-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+y*a[l+R]+g*a[u+R];return r}},Fc=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Oc=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&X1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ts;var as=class extends ei{};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=mr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends ei{};Yo.prototype.ValueTypeName="color";var Gi=class extends ei{};Gi.prototype.ValueTypeName="number";var Bc=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ai=class extends ei{InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.DefaultInterpolation=Ts;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends ei{};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=mr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends ei{};Vi.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t=-1,n,s=tm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=$n(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(K1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=q1(l);l=Xf(l,1,h),c=Xf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,v,_){if(d.length!==0){let p=[],m=[];Ed(d,p,m,v),p.length!==0&&_.push(new u(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let _=0;_<f[v].morphTargets.length;_++)d[f[v].morphTargets[_]]=-1;for(let _ in d){let p=[],m=[];for(let b=0;b!==f[v].morphTargets.length;++b){let y=f[v];p.push(y.time),m.push(y.morphTarget===_?1:0)}s.push(new Gi(".morphTargetInfluence["+_+"]",p,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Vi,d+".position",f,"pos",s),n(Ai,d+".quaternion",f,"rot",s),n(Vi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Y1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return Yo;case"quaternion":return Ai;case"bool":case"boolean":return as;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function K1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Y1(i.type);if(i.times===void 0){let t=[],n=[];Ed(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Hc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},Z1=new Hc,Wi=class{constructor(e){this.manager=e!==void 0?e:Z1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Gc=class extends Error{constructor(e,t){super(e),this.response=t}},_a=class extends Wi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ni[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,v=d!==0,_=0,p=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:g})=>{if(y)m.close();else{_+=g.byteLength;let R=new ProgressEvent("progress",{lengthComputable:v,loaded:_,total:d});for(let w=0,D=h.length;w<D;w++){let $=h[w];$.onProgress&&$.onProgress(R)}m.enqueue(g),b()}})}}});return new Response(p)}else throw new Gc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(v=>d.decode(v))}}}).then(c=>{Qi.add(e,c);let h=Ni[e];delete Ni[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Vc=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=oa("img");function l(){h(),Qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Zo=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new xn,a=new Vc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ar=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ti=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ic=new ht,qf=new N,Yf=new N,Ma=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yf),t.updateMatrixWorld(),ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wc=class extends Ma{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ls=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kf=new ht,$r=new N,sc=new N,Xc=class extends Ma{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$r.setFromMatrixPosition(e.matrixWorld),n.position.copy($r),sc.copy(n.position),sc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sc),n.updateMatrixWorld(),s.makeTranslation(-$r.x,-$r.y,-$r.z),Kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf)}},ni=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qc=class extends Ma{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},an=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ls=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$o=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Jo=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(e,l),r.manager.itemStart(e)}};var jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Zf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Zf(){return(typeof performance>"u"?Date:performance).now()}var sh="\\[\\]\\.:\\/",$1=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",J1="[^"+sh.replace("\\.","")+"]",j1=/((?:WC+[\/:])*)/.source.replace("WC",rh),Q1=/(WCOD+)?/.source.replace("WCOD",J1),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),ny=new RegExp("^"+j1+Q1+ey+ty+"$"),iy=["material","materials","bones","map"],Yc=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($1,"")}static parseTrackName(e){let t=ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Yc;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);var sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sy=new is(-1,1,1,-1,0,1),ah=class extends Pt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},ry=new ah,Cr=class{constructor(e){this._mesh=new Ze(ry,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pr=class extends di{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wr.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Cr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Sa=class extends di{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rl=class extends di{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(sl),this.copyPass.material.blending=bi,this.clock=new jo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(a instanceof Sa?n=!0:a instanceof rl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ol=class extends di{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ke}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Td={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Lr=class i extends di{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,a,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new yn(r,a,{type:Fn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new yn(r,a,{type:Fn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Td;this.highPassUniforms=wr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sl;this.copyUniforms=wr.clone(h.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ke,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new Cr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Lr.BlurDirectionX=new Ce(1,0);Lr.BlurDirectionY=new Ce(0,1);var At=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pe=(i,e,t)=>i+(e-i)*t,se=(i,e,t)=>At((i-e)/(t-e)),Me=i=>i*i*(3-2*i);var cs=i=>1-Math.pow(1-i,3),ll=(i,e,t,n=.18)=>Math.min(Me(se(i,e,e+n)),1-Me(se(i,t-n,t)));function bn(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hn(i,e){if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=Me(se(i,e[t-1][0],e[t][0])),s=e[t-1][1],r=e[t][1];return Array.isArray(s)?s.map((a,o)=>pe(a,r[o],n)):pe(s,r,n)}return e[e.length-1][1]}function Sn(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new ss(r);return n&&(a.colorSpace=Ot),s&&(a.wrapS=a.wrapT=Bi),a.anisotropy=8,a}var Ea={uH:{value:800}};function pi(i,{soft:e=1,fog:t=0}={}){let n=new Pt,s=i.length,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new Ke;i.forEach((u,f)=>{r.set(u.p,f*3),l.set(u.c||"#ffd9a0").multiplyScalar(u.i||1),a.set([l.r,l.g,l.b],f*3),o[f]=u.s||1}),n.setAttribute("position",new Ht(r,3)),n.setAttribute("color",new Ht(a,3)),n.setAttribute("size",new Ht(o,1));let c=new bt({transparent:!0,depthWrite:!1,blending:Dn,uniforms:{uH:Ea.uH,uSoft:{value:e},uFog:{value:t},uI:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}",fragmentShader:"varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}"}),h=new Hi(n,c);return h.frustumCulled=!1,h}var Ir=(i,e,t=1,n=-.05)=>{let s=bn(t),r=[];for(;r.length<i;){let a=pe(n,1,s()),o=s()*6.283,l=Math.sqrt(1-a*a);r.push({p:[Math.cos(o)*l*e,a*e,Math.sin(o)*l*e],s:e*(.0022+.003*s()*s()),i:.25+.75*s()*s(),c:s()<.2?"#ffd9b0":s()<.3?"#b9cdff":"#ffffff"})}return r};function Dr(i){let e=new Set;i.traverse(t=>{if(!t.isMesh||e.has(t.geometry))return;let n=t.geometry,s=n.userData;if(e.add(n),!s.s)return;let r=(a,o)=>{let l=n.attributes[a];if(!l)return;let c=l.array,h=l.itemSize,u=new Float32Array(c.length);for(let f=0;f<c.length;f++)u[f]=o(c[f],f%h);n.setAttribute(a,new Ht(u,h))};r("position",a=>a*s.s),r("normal",a=>a/127),s.uv&&r("uv",(a,o)=>s.uv[o]+a/65535*s.uv[2+o]),n.boundingSphere=n.boundingBox=null,n.computeBoundingSphere()})}function oh(i,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ba||e===el){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ba)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var fs=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new wh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ls.extractUrlBase(e);a=ls.resolveURL(c,this.path)}else a=ls.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _a(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pd){try{a[It.KHR_BINARY_GLTF]=new Rh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[It.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case It.KHR_MATERIALS_UNLIT:a[u]=new fh;break;case It.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ch(r,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:a[u]=new Ph;break;case It.KHR_MESH_QUANTIZATION:a[u]=new Lh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ay(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uh=class{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new an(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ni(h),c.distance=u;break;case"spot":c=new Ls(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,us(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},fh=class{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},dh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(o,o)}return Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ot)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(o[0],o[1],o[2],fn),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ot)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Eh=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Th=class{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ah=class{constructor(e){this.name=It.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},wh=class{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let v of u){let _=new ht,p=new N,m=new ln,b=new N(1,1,1),y=new fi(v.geometry,v.material,f);for(let g=0;g<f;g++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,g),l.SCALE&&b.fromBufferAttribute(l.SCALE,g),y.setMatrixAt(g,_.compose(p,m,b));for(let g in l)if(g==="_COLOR_0"){let R=l[g];y.instanceColor=new Jn(R.array,R.itemSize,R.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&v.geometry.setAttribute(g,l[g]);qt.prototype.copy.call(y,v),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Pd="glTF",Ta=12,Ad={JSON:1313821514,BIN:5130562},Rh=class{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Ad.JSON){let c=new Uint8Array(e,Ta+a,o);this.content=n.decode(c)}else if(l===Ad.BIN){let c=Ta+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Dh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Dh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ur[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let v in d.attributes){let _=d.attributes[v],p=l[v];p!==void 0&&(_.normalized=p)}u(d)},o,c,fn,f)})})}},Ph=class{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Lh=class{constructor(){this.name=It.KHR_MESH_QUANTIZATION}},cl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,v=e*c,_=v-c,p=-2*d+3*f,m=d-f,b=1-p,y=m-f+u;for(let g=0;g!==o;g++){let R=a[_+g+o],w=a[_+g+l]*h,D=a[v+g+o],$=a[v+g]*h;r[g]=b*R+y*w+p*D+m*$}return r}},oy=new ln,Ih=class extends cl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return oy.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wd={9728:on,9729:_n,9984:go,9985:jc,9986:Jr,9987:ts},Rd={33071:Hn,33648:aa,10497:Bi},lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ly={CUBICSPLINE:void 0,LINEAR:Ts,STEP:mr},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function Is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function uy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fy(i){let e,t=i.extensions&&i.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hh(t.attributes):e=i.indices+":"+hh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hh(i.targets[n]);return e}function hh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var py=new ht,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ay,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new Zo(this.options.manager):this.textureLoader=new Jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _a(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Is(r,o,s),us(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ls.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=lh[s.type],o=Ur[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ht(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=lh[s.type],c=Ur[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,_,p;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(b);y||(_=new c(o,m*d,s.count*d/h),y=new Mr(_,d/h),t.cache.add(b,y)),p=new As(y,l,f%d/h,v)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),p=new Ht(_,l,v);if(s.sparse!==void 0){let m=lh.SCALAR,b=Ur[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,R=new b(a[1],y,s.sparse.count*m),w=new c(a[2],g,s.sparse.count*l);o!==null&&(p=new Ht(p.array.slice(),p.itemSize,p.normalized));for(let D=0,$=R.length;D<$;D++){let E=R[D];if(p.setX(E,w[D*l]),l>=2&&p.setY(E,w[D*l+1]),l>=3&&p.setZ(E,w[D*l+2]),l>=4&&p.setW(E,w[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=wd[f.magFilter]||_n,h.minFilter=wd[f.minFilter]||ts,h.wrapS=Rd[f.wrapS]||Bi,h.wrapT=Rd[f.wrapT]||Bi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(_){let p=new xn(_);p.needsUpdate=!0,f(p)}),t.load(ls.resolveURL(u,r.path),v,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||dy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[It.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new fa,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ws,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[It.KHR_MATERIALS_UNLIT]){let u=s[It.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],fn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ot)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Jt);let h=r.alphaMode||ch.OPAQUE;if(h===ch.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ch.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new Ke().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),us(u,r),t.associations.set(u,{materials:e}),r.extensions&&Is(s,u,r),u})}createUniqueName(e){let t=Xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Cd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=fy(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[It.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Cd(new Pt,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?cy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,v=h.length;d<v;d++){let _=h[d],p=a[d],m,b=c[d];if(p.mode===si.TRIANGLES||p.mode===si.TRIANGLE_STRIP||p.mode===si.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Do(_,b):new Ze(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===si.TRIANGLE_STRIP?m.geometry=oh(m.geometry,el):p.mode===si.TRIANGLE_FAN&&(m.geometry=oh(m.geometry,ba));else if(p.mode===si.LINES)m=new Sr(_,b);else if(p.mode===si.LINE_STRIP)m=new br(_,b);else if(p.mode===si.LINE_LOOP)m=new No(_,b);else if(p.mode===si.POINTS)m=new Hi(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&uy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),us(m,r),p.extensions&&Is(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,v=u.length;d<v;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Is(s,u[0],r),u[0];let f=new St;r.extensions&&Is(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,v=u.length;d<v;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(hd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new ht;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Uo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],v=s.samplers[d.sampler],_=d.target,p=_.node,m=s.parameters!==void 0?s.parameters[v.input]:v.input,b=s.parameters!==void 0?s.parameters[v.output]:v.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(v),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],v=u[2],_=u[3],p=u[4],m=[];for(let b=0,y=f.length;b<y;b++){let g=f[b],R=d[b],w=v[b],D=_[b],$=p[b];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let E=n._createAnimationTracks(g,R,w,D,$);if(E)for(let P=0;P<E.length;P++)m.push(E[P])}return new Ko(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,py)});for(let d=0,v=u.length;d<v;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ua:c.length>1?h=new St:c.length===1?h=c[0]:h=new qt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),us(h,r),r.extensions&&Is(n,h,r),r.matrix!==void 0){let u=new ht;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new St;n.name&&(r.name=s.createUniqueName(n.name)),us(r,n),n.extensions&&Is(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Un||f instanceof xn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];hs[r.path]===hs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(hs[r.path]){case hs.weights:c=Gi;break;case hs.rotation:c=Ai;break;case hs.position:case hs.scale:c=Vi;break;default:switch(n.itemSize){case 1:c=Gi;break;case 2:case 3:default:c=Vi;break}break}let h=s.interpolation!==void 0?ly[s.interpolation]:Ts,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let v=new c(l[f]+"."+hs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ai?Ih:cl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function my(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=Uh(Ur[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let _=Uh(Ur[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Cd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Dh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Nt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Nt.workingColorSpace}" not supported.`),us(i,e),my(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hy(i,e.targets,t):i})}var wa=4e3,kh=5200,mi=(i,e)=>[(5-i)*200,(e+1)*200],Aa=(i,e)=>[2e3+(5+i)*200,(e+1)*200],gy=(i,e)=>[(i+1)*200,3200+(3.6-e)*200],vy=(i,e)=>[(15-i)*200,4200+(3.6-e)*200];function zh(i,e,t,n,s="#fff",r="#d3132b"){i.fillStyle=s,i.beginPath(),i.arc(e-n*.35,t,n,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.1,t,n*.8,0,7),i.fill(),i.fillStyle=s,i.beginPath();for(let a=0;a<5;a++){let o=Math.PI+a*4*Math.PI/5;i.lineTo(e+n*.82+Math.cos(o)*n*.5,t+Math.sin(o)*n*.5)}i.fill()}function Ds(i,[e,t],n){for(let[s,r]of[[1,"#b3182b"],[.68,"#e9e6e0"],[.36,"#b3182b"]])i.fillStyle=r,i.beginPath(),i.arc(e,t,n*s,0,7),i.fill()}function xy(i,e){let t=bn(16),n=(f,d)=>{i.beginPath(),d.forEach((v,_)=>i[_?"lineTo":"moveTo"](...f(...v))),i.closePath()},s=(f,d,v=2.2,_=.55)=>{i.strokeStyle=e?`rgba(0,0,0,${Math.min(1,_*1.6)})`:`rgba(18,22,26,${_})`,i.lineWidth=e?v*1.5:v,i.beginPath(),d.forEach((p,m)=>i[m?"lineTo":"moveTo"](...f(...p))),i.stroke(),i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(20,24,28,.30)";for(let p=1;p<d.length;p++){let m=f(...d[p-1]),b=f(...d[p]),y=b[0]-m[0],g=b[1]-m[1],R=Math.hypot(y,g);if(!(R<60))for(let w=8;w<R;w+=13){let D=m[0]+y*w/R-g/R*7,$=m[1]+g*w/R+y/R*7;i.fillRect(D-1,$-1,2.2,2.2)}}},r=(f,d,v,_,p,m,b)=>s(f,[[d,v],[_,v],[_,p],[d,p],[d,v]],m,b),a=[mi,Aa],o=[gy,vy],l=f=>{f(1),f(-1)};if(e)i.fillStyle="#808080",i.fillRect(0,0,wa,kh);else{let f="#8e989f",d="#737d85",v="#4f585f";i.fillStyle=d,i.fillRect(0,0,2e3,3200),i.fillStyle=f,i.fillRect(2e3,0,2e3,3200),i.fillStyle=d,i.fillRect(0,3200,wa,2e3),i.fillStyle=v,n(mi,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12],[-1.1,12],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]),i.fill();for(let _ of o)i.fillStyle=v,n(_,[[4.6,3.6],[4.9,.3],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]),i.fill(),i.fillStyle=f,n(_,[[-1,-.3],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]),i.fill();i.fillStyle="rgba(70,76,82,.55)";for(let _ of a)n(_,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]),i.fill();for(let _ of o)n(_,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]),i.fill();for(let _=0;_<2600;_++){let p=t()*wa,m=t()*kh,b=20+t()*120,y=i.createRadialGradient(p,m,0,p,m,b),g=t()<.5?"255,255,255":"0,0,0";y.addColorStop(0,`rgba(${g},${.012+.03*t()})`),y.addColorStop(1,`rgba(${g},0)`),i.fillStyle=y,i.fillRect(p-b,m-b,2*b,2*b)}for(let _=0;_<900;_++){let p=t()<.7,m=t()*wa,b=p?t()*3e3:3200+t()*2e3,y=40+t()*260,g=.03+.07*t(),R=p?i.createLinearGradient(0,b,0,b+y):i.createLinearGradient(m,0,m+(b<4200?y:-y),0);R.addColorStop(0,`rgba(20,20,20,${g})`),R.addColorStop(1,"rgba(20,20,20,0)"),i.fillStyle=R,p?i.fillRect(m,b,2+t()*9,y):i.fillRect(b<4200?m:m-y,b,y,2+t()*6)}for(let _ of a){let[p,m]=_(0,12.1),b=i.createLinearGradient(0,m,0,m+420);b.addColorStop(0,"rgba(25,22,20,0)"),b.addColorStop(1,"rgba(25,22,20,.55)"),i.fillStyle=b,i.fillRect(p-230,m,460,460)}}let c=f=>10.12-(4.72-f)*.839,h=f=>11.12+(4.72-f)*.015;for(let f of a)l(d=>{s(f,[[d*1.15,c(1.15)+.5],[d*4.7,c(4.7)+.16]],3.4,.8),s(f,[[d*1.3,h(1.3)-.78],[d*3.55,h(3.55)-.46],[d*3.55,h(3.55)]],3.6,.85),s(f,[[d*1.3,h(1.3)-.78],[d*1.3,h(1.3)]],3.6,.85);for(let v of[1.9,2.5,3.1,3.75,4.35])s(f,[[d*v,c(v)+.3],[d*v,h(v)-.6]],1.8,.4);for(let v of[.36,.56])s(f,[[d*1.2,c(1.2)+3.9*v],[d*4.65,c(4.65)+1*v]],1.8,.38);r(f,d*2.05,9.3,d*2.4,9.75,2,.45),r(f,d*2.65,9.9,d*3,10.2,2,.45),s(f,[[d*1.12,12.7],[d*2.7,13.75]],1.8,.4),s(f,[[d*1.1,13.6],[d*2.72,14.05]],1.8,.4),s(f,[[d*1.9,12.75],[d*1.9,14.2]],1.6,.35),s(f,[[d*.62,4.4],[d*.8,7.2],[d*.88,11.6]],2,.5),s(f,[[d*.45,11.9],[d*1.05,11.9]],2.6,.6),s(f,[[d*.52,12.6],[d*1.05,12.6],[d*1.05,14]],3,.7)});for(let f of[1.95,2.6,5.4,6.2,7.1,8,8.9,9.8,10.7,11.6,12.5,13.15]){let d=f<3?.55:.9;for(let v of a)s(v,[[-d,f],[d,f]],f==1.95?3.4:2.1,f==1.95?.8:.5);for(let v of o)s(v,[[f,1],[f,-1.4]],f==1.95?3.4:2.1,f==1.95?.8:.5)}for(let f of[-.28,.28])s(mi,[[f,6.1],[f,12.4]],2,.45),s(Aa,[[f,5.2],[f,12.8]],2,.45);for(let[f,d,v,_]of[[-.2,6.5,.2,7],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])r(mi,f,d,v,_,2,.5);for(let[f,d,v,_]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])r(Aa,f,d,v,_,2,.5);r(mi,-.11,8.9,.11,9.35,3,.8);for(let f of o){s(f,[[2,.02],[5.6,.02]],2,.45),s(f,[[2,-.3],[4.6,-.38]],2,.4),s(f,[[6,-.55],[12.5,-.35]],2,.4);for(let[d,v,_,p]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7,-.8,7.8,-1]])r(f,d,v,_,p,2,.5);s(f,[[12.15,1],[13,2.98]],3.6,.85),s(f,[[10.5,1.2],[13.4,1.2]],2,.5),s(f,[[11.35,2.1],[13.5,2.1]],1.8,.4),s(f,[[12.1,2.72],[13.6,2.72]],2.4,.55),s(f,[[10.6,1.15],[12.6,2.95]],1.8,.4)}if(e)return;let u=(f,d,v,_,p,m="#1d2226",b="center",y=0)=>{i.save(),i.translate(...f(d,v)),i.rotate(y),i.fillStyle=m,i.font=`700 ${p}px "Arial Narrow",Arial,sans-serif`,i.textAlign=b,i.textBaseline="middle",i.fillText(_,0,0),i.restore()};for(let f of o){let[d,v]=f(12.62,2.42),_=170,p=112;i.save(),i.translate(d,v),i.fillStyle="#c8102e",i.fillRect(-_/2,-p/2,_,p),zh(i,-8,0,30,"#fff","#c8102e"),i.restore(),u(f,12.05,1.62,"93-0669",62,"#23292e"),u(f,11.75,1.36,"T\xDCRK HAVA KUVVETLER\u0130",24,"#23292e"),Ds(i,f(8.6,-.28),52),u(f,6.1,-.98,"669",64,"#2a3035"),u(f,3.1,.2,"KURTARMA \u25B8",20,"#d8b13a"),u(f,6.6,-.62,"D\u0130KKAT \xB7 HAVA ALI\u011EI",17,"#a52a2a"),i.fillStyle="#a3262c";let[m,b]=f(5.62,-1.4);i.fillRect(m-5,b,10,130)}Ds(i,mi(3.35,10.15),88),Ds(i,mi(-3.35,10.15),88),Ds(i,Aa(3.35,10.15),88),Ds(i,Aa(-3.35,10.15),88),i.strokeStyle="rgba(220,215,200,.5)",i.lineWidth=4,i.strokeRect(mi(.16,0)[0],mi(0,8.82)[1],64,122),u(mi,2.2,9.15,"BASMAYIN",18,"#23292e"),u(mi,-2.2,9.15,"BASMAYIN",18,"#23292e")}function Ld(i,e){let t=document.createElement("canvas");t.width=wa*i,t.height=kh*i;let n=t.getContext("2d");n.scale(i,i),xy(n,e);let s=new ss(t);return s.flipY=!1,s.anisotropy=8,e||(s.colorSpace=Ot),s}var Ra;async function Id(i,e){Ra=(await new fs().loadAsync("assets/f16.glb",a=>a.total&&e?.(a.loaded/a.total))).scene,Dr(Ra);let n=Ld(i?.5:.75,!1),s=Ld(.5,!0),r=new Set;Ra.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0;let o=a.material;r.has(o)||(r.add(o),o.name==="Body"&&(o.color.set("#fff"),o.map=n,o.bumpMap=s,o.bumpScale=1.2,o.roughness=.46,o.metalness=.3),o.name==="Glass"&&(o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);
#include <opaque_fragment>`)},o.transparent=!0,o.depthWrite=!1,o.side=Jt,o.envMapIntensity=2.2),(o.name==="Nozzle"||o.name==="NozzleIn")&&(o.side=Jt))}),Ra.traverse(a=>{a.isMesh&&a.material.name==="Glass"&&(a.castShadow=!1,a.renderOrder=3)})}var Fh=()=>new bt({transparent:!0,depthWrite:!1,side:Jt,blending:Dn,uniforms:{uT:{value:0},uP:{value:0}},vertexShader:"varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=.55+.45*cos(l*34.-.6);vec3 c=mix(vec3(1.,.55,.22),vec3(.35,.35,1.),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.32,.08),smoothstep(.3,1.,l));
    float a=f*pow(1.-l,1.5)*(.6+dia*1.5*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});function ri({gear:i=!0,tanks:e=!0,bombs:t=!0,flame:n=!1}={}){let s=Ra.clone(!0),r={};s.traverse(o=>{o.name&&(r[o.name]??=o)}),r.Gear.visible=i,r.Tanks.visible=e,r.Bombs.visible=t;let a=new St;if(a.add(s),a.n=r,n){let o=r.Burner.material.clone();r.Burner.material=o,o.emissive.set("#ff5a14");let l=(f,d,v)=>{let _=new Kt(f,d,v,32,24,!0);return _.translate(0,-v/2,0),_},c=new Ze(l(.4,.1,6.5),Fh()),h=new Ze(l(.26,.03,4.2),c.material);for(let f of[c,h])f.rotation.x=Math.PI/2,f.position.z=-6.7,f.renderOrder=5,a.add(f);let u=new ni("#ff8a3c",0,60,1.7);u.position.set(0,.3,-9.5),a.add(u),a.burn=(f,d)=>{c.material.uniforms.uP.value=f,c.material.uniforms.uT.value=d,c.visible=h.visible=f>.01,o.emissiveIntensity=.4+f*5,u.intensity=f*95*(1+.06*Math.sin(d*60))},a.burn(0,0)}return a.show=o=>{for(let l of a.children)l.isLight?o||(l.intensity=0):l.visible=o&&(!l.material?.uniforms?.uP||l.material.uniforms.uP.value>.01)},a}function Dd(i){let e=new Cn;e.background=new Ke("#05070d"),e.fog=new Lo("#080b13",.0021),e.environmentIntensity=.1;let t=bn(4),n=23,s=new St;s.scale.z=-1,e.add(s);let r=Sn(i?1536:2304,i?2048:3072,(T,Y,B)=>{let q=Y/1536;T.scale(q,q),Y/=q,B/=q,T.fillStyle="#8b8b88",T.fillRect(0,0,Y,B);for(let te=0;te<22e3;te++){let ge=t()<.5?0:255;T.fillStyle=`rgba(${ge},${ge},${ge},${.02+.04*t()})`;let j=.5+t()*t()*9;T.fillRect(t()*Y,t()*B,j,j)}for(let te=0;te<10;te++)for(let ge=0;ge<8;ge++)T.fillStyle=`rgba(${t()<.5?"20,20,24":"230,230,225"},${.02+.06*t()})`,T.fillRect(ge*Y/8,te*B/10,Y/8,B/10);T.strokeStyle="rgba(25,25,28,.7)",T.lineWidth=2.5;for(let te=1;te<8;te++)T.beginPath(),T.moveTo(te*Y/8,0),T.lineTo(te*Y/8,B),T.stroke();for(let te=0;te<10;te++)T.beginPath(),T.moveTo(0,te*B/10),T.lineTo(Y,te*B/10),T.stroke();for(let te=0;te<26;te++){let ge=t()*Y,j=t()*B,O=t()*6.28;T.strokeStyle="rgba(15,15,17,.8)",T.lineWidth=1+t()*2,T.beginPath(),T.moveTo(ge,j);for(let ve=0;ve<22;ve++)O+=(t()-.5)*1.1,ge+=Math.cos(O)*13,j+=Math.sin(O)*13,T.lineTo(ge,j);T.stroke()}for(let te=0;te<70;te++){let ge=Y/2+(t()-.5)*Y*.3,j=T.createLinearGradient(0,0,0,B);j.addColorStop(0,"rgba(10,10,12,.0)"),j.addColorStop(.5,`rgba(10,10,12,${.1*t()})`),j.addColorStop(1,"rgba(10,10,12,0)"),T.fillStyle=j,T.fillRect(ge,0,4+t()*16,B)}T.fillStyle="rgba(232,232,226,.92)",T.fillRect(Y*.035,0,Y*.022,B),T.fillRect(Y*.943,0,Y*.022,B),T.fillRect(Y/2-10,0,20,B*.55)},{repeat:!0});r.repeat.set(1,40);let a=Sn(1024,1024,(T,Y,B)=>{T.fillStyle="#3b3d3a",T.fillRect(0,0,Y,B);for(let q=0;q<26e3;q++){let te=t()*90|0;T.fillStyle=`rgba(${te},${te+4},${te},.35)`,T.fillRect(t()*Y,t()*B,1+t()*3,1+t()*6)}},{repeat:!0});a.repeat.set(90,130);let o=(T,Y,B,q,te,ge=700)=>{let j=new Ze(new Yt(T,Y),B);return j.rotation.x=-Math.PI/2,j.position.set(q,te,ge),j.receiveShadow=!0,s.add(j),j},l=T=>new rn(T);o(1800,2600,l({map:a,roughness:1}),0,-.06),o(n*2,2400,l({map:r,bumpMap:r,bumpScale:1.5,roughness:.72}),0,0);let c=r.clone();c.repeat.set(3,10),o(120,620,l({map:c,roughness:.8,color:"#a9a9a9"}),-118,-.03,60);let h=l({map:a,color:"#8f9294",roughness:1});o(9,2400,h,n+4.5,-.02),o(9,2400,h,-n-4.5,-.02);let u=l({color:"#d9d9d4",roughness:.7});for(let T=0;T<12;T++){let Y=T<6?-20+T*3:5+(T-6)*3;o(1.7,34,u,Y,.015,330)}let f=[];for(let T=-480;T<1500;T+=30)for(let Y of[-n-1.4,n+1.4])f.push({p:[Y,.42,T],s:T>900?2.2:1.5,c:T>900?"#ffb13d":"#fff0cf",i:1.4});for(let T=-21;T<=21;T+=3)f.push({p:[T,.5,1500],s:5,c:"#ff2d1f",i:2});for(let T=-480;T<1500;T+=45)f.push({p:[-60,.4,T],s:1,c:"#3f74ff",i:1.6});let d=new fi(new Kt(.1,.16,.36,8),l({color:"#222"}),140),v=new ht,_=0;for(let T=-480;T<1500&&_<140;T+=30)for(let Y of[-n-1.4,n+1.4])d.setMatrixAt(_++,v.makeTranslation(Y,.18,T));d.count=_,s.add(d);let p=l({color:"#14171b",roughness:.75,metalness:.3}),m=l({color:"#22262c",roughness:.6,metalness:.5}),b=(T,Y,B,q,te,ge,j=p)=>{let O=new Ze(new sn(T,Y,B),j);return O.position.set(q,te,ge),s.add(O),O};for(let T of[-150,-85,-20,45,110,190,270]){b(.35,19,.35,-64,9.5,T),b(3,.5,.6,-64,19,T);for(let Y of[-1,1])f.push({p:[-63.6,19,T+Y*.9],s:8,c:"#ffb54d",i:1.5})}let y=Sn(512,64,(T,Y,B)=>{T.fillStyle="#000",T.fillRect(0,0,Y,B);for(let q=0;q<3;q++)for(let te=0;te<32;te++)t()<.72&&(T.fillStyle=t()<.8?"#ffae45":"#ffe2ac",T.globalAlpha=.4+.6*t(),T.fillRect(te*16+3,q*21+5,10,11))});for(let[T,Y]of[[-120,46],[-60,46],[10,54],[86,46]]){b(34,8,Y,-132,4,T);let B=new Ze(new Kt(17.2,17.2,Y+1,28,1,!1,0,Math.PI),m);B.rotation.set(Math.PI/2,0,Math.PI/2,"YXZ"),B.rotation.set(-Math.PI/2,0,0),B.geometry.rotateY(-Math.PI/2),B.scale.z=.42,B.position.set(-132,8,T),s.add(B),f.push({p:[-114.6,7,T],s:5,c:"#ffd9a0",i:1})}let g=b(16,11,78,-128,5.5,178);g.material=[0,1,2,3,4,5].map(T=>T==0?new Ut({map:y}):p);for(let T of[250,266,290]){let Y=new Ze(new Kt(5,5,12,20),l({color:"#8b97a8",roughness:.5}));Y.position.set(-110,6,T),s.add(Y),f.push({p:[-104,11,T],s:2,c:"#cfe0ff",i:1})}let R=new St,w=(T,Y,B)=>{let q=new Ze(T,Y);q.position.y=B,R.add(q)};w(new Kt(2.6,3.4,27,12),p,13.5),w(new Kt(5.2,3.4,2,12),m,28),w(new Kt(5.6,4.9,3.4,12),new Ut({color:"#5a4526"}),30.6),w(new Kt(5.9,5.9,.6,12),m,32.6),w(new Kt(.1,.1,7,6),p,36),R.position.set(-100,0,134),s.add(R),f.push({p:[-100,39.6,134],s:7,c:"#ff2a1a",i:1.6},{p:[-95,30.6,134],s:9,c:"#ffd08a",i:.7});let D=new ws({color:"#7d8ea8"}),$=[];for(let T=0;T<9;T++){let Y=3.2*(1-T/11),B=3.2*(1-(T+1)/11),q=T*3.4,te=[[-1,-1],[1,-1],[1,1],[-1,1]];te.forEach((ge,j)=>{let O=te[(j+1)%4];$.push(ge[0]*Y,q,ge[1]*Y,ge[0]*B,q+3.4,ge[1]*B,ge[0]*Y,q,ge[1]*Y,O[0]*B,q+3.4,O[1]*B,ge[0]*Y,q,ge[1]*Y,O[0]*Y,q,O[1]*Y)})}let E=new Pt;E.setAttribute("position",new nt($,3));let P=new Sr(E,D);P.position.set(-88,0,420),s.add(P),f.push({p:[-88,32,420],s:9,c:"#ff3524",i:1.6});for(let T=0;T<2;T++){let Y=new ga;Y.moveTo(-1600,-5);for(let te=-1600;te<=1600;te+=40)Y.lineTo(te,14+T*16+22*Math.abs(Math.sin(te*.004+T*2))+9*Math.sin(te*.013+T)+t()*5);Y.lineTo(1600,-5);let B=new Xo(Y),q=new Ut({color:T?"#0b101a":"#070a11",fog:!1,side:2});for(let[te,ge,j]of[[-620-T*60,400,Math.PI/2],[0,1900+T*80,Math.PI]]){let O=new Ze(B,q);O.position.set(te,0,ge),O.rotation.y=j,s.add(O)}}let H=pi(f,{fog:.0016});s.add(H);let W=pi(Ir(900,2600,7,.02));e.add(W),e.add(new ti("#5b76a8","#0b0c10",.5));let re=new an("#9db8ea",1.15);re.castShadow=!0,re.shadow.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(re.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:120}),re.shadow.bias=-6e-4,re.shadow.normalBias=.04,e.add(re,re.target);let z=[];for(let T=0;T<3;T++){let Y=new Ls("#ffd9a6",3e3,150,.82,.95,1.6);e.add(Y,Y.target),z.push(Y)}let X=ri({flame:!0});e.add(X);let Q=new Ls("#ffe2b0",260,90,.3,.8,1.5);Q.position.set(0,-1.3,2.4),Q.target.position.set(0,-3.2,26),X.add(Q,Q.target);let fe=pi([{p:[0,-1.45,2.25],s:1.5,c:"#ffe6bd",i:1.8},{p:[4.8,0,-2.5],s:.45,c:"#ff2a1a",i:1.4},{p:[-4.8,0,-2.5],s:.45,c:"#22ff66",i:1.4},{p:[0,2.98,-6.2],s:.4,c:"#ffffff",i:1}]);X.add(fe);let ue=new an("#ffdcae",.55);ue.position.set(30,14,10),e.add(ue);let K=new Bt(34,1,.1,6e3),k=new N;return{scene:e,camera:K,update(T,Y,B){let q=T<2?pe(-230,0,cs(se(T,.8,2.05))):hn(T,[[2,0],[2.9,9]])+900*Math.pow(se(T,2.85,4.5),2.5),te=se(T,3.55,4.5),ge=1.92+150*Math.pow(te,2.3),j=Me(se(T,3.4,3.75))*.2+Me(se(T,3.75,4.3))*.2;X.position.set(0,ge-Math.sin(j)*1.2*(1-te),-q),X.rotation.set(-j,Math.PI,0,"YXZ");let O=Me(se(T,2.85,3.1));X.burn(O,Y),X.n.Gear.scale.y=1-Me(se(T,3.95,4.25)),X.n.Gear.visible=T<4.25;let ve=O*(1-te)*.05,we=he=>Math.sin(Y*he)*Math.sin(Y*he*1.7+1),Ee=hn(T,[[.8,[31,3.2,22]],[2,[17.5,2.7,13.5]],[2.9,[15.5,2.2,17]],[3.35,[13,2,26]],[3.9,[17,3,250]],[4.5,[24,16,520]]]),Z=B<1?1.45:1;K.position.set(Ee[0]*Z+we(31)*ve,Ee[1]+we(37)*ve,-Ee[2]);let oe=B<1?0:1,Re=hn(T,[[.8,-4],[2,3.2*oe],[2.9,3*oe],[3.4,0]]),Te=hn(T,[[.8,-16],[2,-4.6*oe],[2.9,-3.6*oe],[3.3,0]]);k.set(Re*.2,ge-.1+hn(T,[[2,B<1?-1.6:.35],[3.2,.6],[4.2,0]]),-q-Te),K.lookAt(k),K.fov=(B<1?50:34)+hn(T,[[2.9,0],[3.6,9],[4.5,4]]),re.position.set(26,38,-q+22),re.target.position.set(0,0,-q),z.forEach((he,Le)=>{let Ue=(Math.round(q/65)+Le-1)*65;he.position.set(-60,21,-Ue),he.target.position.set(-4,0,-Ue-4),he.intensity=3e3*(1-se(Math.abs(Ue-q),50,98))*(1-se(q,280,420))})}}}var yy=i=>{let e=[0,3,-4,2,6,-3,1,5,-5,3,-2,4,0],t=19,n=i/t+6+60,s=Math.floor(n),r=n-s;return pe(e[s%13],e[(s+1)%13],r)+.35*Math.sin(i*1.3)+.16*Math.sin(i*2.9)};function Ud(i){let e=new Cn;e.background=new Ke("#040508"),e.environmentIntensity=.22;let t=bn(77),n={value:0},s={value:0},r=340,a=pi(Ir(1100,3e3,3,-1));e.add(a);let o=[new St,new St];e.add(...o);let l=15,c=Sn(i?2048:4096,i?2048:4096,(oe,Re)=>{let Te=Re/260;oe.scale(Te,Te),oe.translate(130,130),oe.fillStyle="#101216",oe.fillRect(-130,-130,260,260);for(let he=0;he<5e3;he++)oe.fillStyle=`rgba(${t()<.5?"0,0,0":"120,125,135"},.05)`,oe.fillRect(t()*260-130,t()*260-130,t()*2,t()*2);oe.fillStyle="#191c22";for(let he of[-1,1])for(let Le of[-1,1])oe.fillRect(he>0?l:-130,Le>0?l:-130,130-l,130-l);oe.strokeStyle="rgba(150,155,165,.5)",oe.lineWidth=.25;for(let he of[-1,1])for(let Le of[-1,1])oe.strokeRect(he>0?l:-130,Le>0?l:-130,130-l,130-l);oe.fillStyle="rgba(190,195,205,.55)";for(let he=l+7;he<130;he+=6)for(let Le of[-1,1])for(let Ue of[-7,7])oe.fillRect(Le*he-1.3,Ue-.12,2.6,.24),oe.fillRect(Ue-.12,Le*he-1.3,.24,2.6);oe.fillStyle="rgba(225,175,60,.6)";for(let he of[-1,1])for(let Le of[-.35,.35])oe.fillRect(he>0?l+5:-130,Le-.1,125-l,.2),oe.fillRect(Le-.1,he>0?l+5:-130,.2,125-l);oe.fillStyle="rgba(200,204,212,.62)";for(let he=-l+1.5;he<l-1;he+=2)for(let Le of[-1,1])oe.fillRect(he,Le*(l+2.5)-1.6,1,3.2),oe.fillRect(Le*(l+2.5)-1.6,he,3.2,1)}),h=new bt({side:2,uniforms:{map:{value:c},uVis:n,uHot:{value:0}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform sampler2D map;uniform float uVis,uHot;void main(){vec2 u=w.xz/260.+.5;vec3 c=texture2D(map,vec2(u.x,1.-u.y)).rgb;float lamp=0.;vec2 q=abs(w.xz);vec2 c1=vec2(mod(q.x-18.,32.)-0.,0.);
      float d=min(abs(q.y-17.),abs(q.x-17.));lamp=exp(-d*.10);c*=vec3(.75,.85,1.1)*.8+vec3(1.,.62,.2)*lamp*1.3;float r=length(w.xz);c+=vec3(1.,.32,.06)*uHot*exp(-r*.035)*.7;c=mix(c,vec3(.05,.05,.055),smoothstep(120.,130.,max(q.x,q.y)));gl_FragColor=vec4(c*uVis*exp(-r*.004),1.);}`}),u=Sn(2048,256,(oe,Re,Te)=>{let he=["#5b5f69","#33363d","#8a6a4c","#c08a58","#7d4a32","#a8643e","#d9a873","#6e3d2a","#93553a","#3b2a26","#241b1c"];he.forEach((Le,Ue)=>{oe.fillStyle=Le,oe.beginPath(),oe.moveTo(0,Te);for(let C=0;C<=Re;C+=16)oe.lineTo(C,Ue*Te/he.length+(Ue?7*Math.sin(C*.018+Ue)+5*Math.sin(C*.05+Ue*3):0));oe.lineTo(Re,Te),oe.fill()});for(let Le=0;Le<9e3;Le++)oe.fillStyle=`rgba(${t()<.5?"0,0,0":"255,220,180"},${.05+.12*t()})`,oe.fillRect(t()*Re,t()*Te,1+t()*7,1+t()*2);for(let Le=0;Le<260;Le++)oe.fillStyle=`rgba(20,14,12,${.2+.4*t()})`,oe.beginPath(),oe.ellipse(t()*Re,t()*Te,2+t()*6,1+t()*3,t(),0,7),oe.fill()},{repeat:!0}),f=new bt({side:2,uniforms:{map:{value:u},uHot:h.uniforms.uHot,uT:s,uG:{value:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform sampler2D map;uniform float uHot,uT,uG;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float d=vU.y;vec3 c=texture2D(map,vec2(vU.x,1.-d)).rgb;c*=mix(1.05,.28,d)*(.55+uHot*1.2);
      float v=abs(n(vU*vec2(150.,7.))-.5)+.35*abs(n(vU*vec2(330.,15.))-.5);float lava=smoothstep(.055,.0,v)*smoothstep(.5,.95,d)+1.6*smoothstep(.95,.98,d);
      c+=vec3(1.,.09,.035)*lava*(1.5+.35*sin(uT*2.+vU.x*70.));c+=vec3(1.,.3,.05)*uHot*smoothstep(.2,1.,d)*.5;gl_FragColor=vec4(c*uG,1.);}`});o.forEach((oe,Re)=>{let Te=Re?1:-1,he=700,Le=[],Ue=[],C=[],A=[],ie=[],Ae=8;for(let Ie=0;Ie<=he;Ie++){let We=pe(-r,r,Ie/he),qe=yy(We);if(Le.push(We,0,qe,We,0,Te*r),Ie<he){let Ye=Ie*2;Ue.push(Ye,Ye+1,Ye+2,Ye+1,Ye+3,Ye+2)}for(let Ye=0;Ye<=Ae;Ye++){let ae=Ye/Ae;if(C.push(We,-ae*26,qe-Te*ae*(2.4+1.3*Math.sin(We*.16+Ye*.5)+.22*Math.sin(We*1.7+Ye))),A.push(We/90,ae),Ie<he&&Ye<Ae){let ct=Ie*(Ae+1)+Ye,He=ct+Ae+1;ie.push(ct,He,ct+1,ct+1,He,He+1)}}}let be=new Pt;be.setAttribute("position",new nt(Le,3)),be.setIndex(Ue),oe.add(new Ze(be,h));let me=new Pt;me.setAttribute("position",new nt(C,3)),me.setAttribute("uv",new nt(A,2)),me.setIndex(ie);let Ve=new Ze(me,f);oe.add(Ve),oe.wall=Ve});let d=new bt({uniforms:{uVis:n,uHot:h.uniforms.uHot},vertexShader:"attribute float seed;varying vec3 w,n;varying float vS,vH;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;vS=seed;vH=(instanceMatrix*vec4(0.,.5,0.,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:`varying vec3 w,n;varying float vS,vH;uniform float uVis,uHot;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 c=vec3(.012,.014,.02);if(n.y<.5){float u=abs(n.x)>.5?w.z:w.x;vec2 g=vec2(u/1.9,w.y/3.2);vec2 f=fract(g),i=floor(g);float r=h(vec3(i,vS+n.x*3.+n.z*7.));
        float on=step(.30,r)*step(.10,h(vec3(i.y,vS,n.x)));float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.74);
        vec3 wc=mix(vec3(1.,.27,.025),vec3(1.,.46,.09),h(vec3(i.yx,vS)));if(w.y>3.4&&w.y<vH-1.5)c+=wc*m*on*(.35+.75*r);
        if(w.y<3.2){c+=vec3(1.,.80,.5)*step(.5,h(vec3(floor(u/8.),vS,n.x)))*step(.6,w.y)*1.3;}}
        else{c=vec3(.018,.02,.027);}
        float d=length(w.xz);c+=vec3(1.,.3,.06)*uHot*exp(-d*.03)*(n.y<.5?.5:.12);gl_FragColor=vec4(c*uVis,1.);}`}),v=[[],[]],_=(oe,Re,Te,he)=>{let Le=2;for(let Ue=0;Ue<Le;Ue++)for(let C=0;C<Le;C++){if(t()<.12&&Ue+C>0)continue;let A=20+t()*5,ie=20+t()*5,Ae=(t()<.25?46:16)+t()*38;v[he>0?1:0].push([Te*(oe+13+Ue*27),he*(Re+13+C*27),A,ie,Ae])}};for(let oe=0;oe<4;oe++)for(let Re=0;Re<3;Re++)for(let Te of[-1,1])for(let he of[-1,1])_(21+oe*84,21+Re*84,Te,he);let p=new sn(1,1,1);p.translate(0,.5,0);let m=new ht;v.forEach((oe,Re)=>{let Te=p.clone(),he=new fi(Te,d,oe.length);Te.setAttribute("seed",new Jn(new Float32Array(oe.map(()=>t()*50)),1)),oe.forEach((Le,Ue)=>he.setMatrixAt(Ue,m.makeScale(Le[2],Le[4],Le[3]).setPosition(Le[0],0,Le[1]))),he.frustumCulled=!1,o[Re].add(he)});let b=[[],[]],y=[];for(let oe=18;oe<230;oe+=26)for(let Re of[-1,1])for(let Te of[-1,1])b[Te>0?1:0].push({p:[Re*oe,8,Te*17.5],s:6.2,c:"#ffc233",i:.95}),oe>20&&b[Te>0?1:0].push({p:[Re*17.5,8,Te*oe],s:6.2,c:"#ffc233",i:.95});let g=b.map((oe,Re)=>{let Te=pi(oe,{soft:1.5});return o[Re].add(Te),Te});for(let oe=0;oe<36;oe++)y.push({v:6+t()*7,o:t()*400,l:t()<.5?1:-1,ax:t()<.6});let R=[0,1].map(oe=>{let Re=pi(Array.from({length:y.length*2},(Te,he)=>({p:[0,-999,0],s:2.2,c:he%2?"#ff2a18":"#fff1d6",i:1.1})));return o[oe].add(Re),Re});e.add(new ti("#6d8ac0","#1b1714",.35));let w=new an("#b8cdf5",3.2);w.position.set(3,9,5),e.add(w);let D=new an("#e9dcc8",1.5);D.position.set(9,-5,8),e.add(D);let $=620,E=ri({gear:!1,flame:!0});e.add(E);let P=pi([{p:[4.8,0,-2.5],s:.6,c:"#ff2a1a",i:1.6},{p:[-4.8,0,-2.5],s:.6,c:"#22ff66",i:1.6},{p:[0,2.98,-6.2],s:.5,c:"#ffffff",i:1.2}]);E.add(P);let H=E.n.JDAM_L,W=new St,re=H.clone(!0);re.position.set(-3.02,.56,2.25),W.add(re),e.add(W);let z=new ni("#cfe0ff",18,14,2);e.add(z);let X=new Ze(new Yt(1,1),new bt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Dn,uniforms:{uA:{value:0},uT:s},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uA,uT;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.;a*=.5;}return s;}
      void main(){float r=length(v);float q=b(v*2.6+b(v*3.+uA*2.)*1.6-uA);float d=smoothstep(1.,.05,r+q*.75-.15);float heat=d*(1.-uA*.75);vec3 c=mix(vec3(.5,.06,.01),vec3(1.,.45,.06),smoothstep(.15,.5,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.6,1.,heat));gl_FragColor=vec4(c*heat*2.*(1.-smoothstep(.55,1.,uA)),1.);}`}));X.rotation.x=-Math.PI/2,X.position.y=8,X.renderOrder=8,e.add(X);let Q=(oe,Re)=>{let Te=new Ze(new Wo(1-Re,1,128),new Ut({color:oe,transparent:!0,depthWrite:!1,depthTest:!1,blending:Dn}));return Te.rotation.x=-Math.PI/2,Te.position.y=30,Te.renderOrder=9,e.add(Te),Te},fe=Q("#ffa52e",.07),ue=Q("#e8dcc2",.13),K=i?120:260,k=new fi(new sn(1,1,1),new rn({color:"#7a5a40",roughness:.9,emissive:"#ff6a1a",emissiveIntensity:.5}),K),T=Array.from({length:K},()=>({a:t()*6.28,v:14+t()*60,u:40+t()*105,s:.3+t()*1.3,r:t()*9,k:.4+t()}));k.frustumCulled=!1,e.add(k);let Y=Sn(512,512,(oe,Re)=>{for(let Te=0;Te<90;Te++){let he=t()*6.28,Le=t()*150,Ue=Re/2+Math.cos(he)*Le,C=Re/2+Math.sin(he)*Le*.7,A=30+t()*80,ie=oe.createRadialGradient(Ue,C,0,Ue,C,A);ie.addColorStop(0,"rgba(150,170,205,.10)"),ie.addColorStop(1,"rgba(150,170,205,0)"),oe.fillStyle=ie,oe.fillRect(0,0,Re,Re)}}),B=Array.from({length:16},(oe,Re)=>{let Te=new Io(new ha({map:Y,transparent:!0,depthWrite:!1,opacity:.5,rotation:t()*6}));return Te.scale.setScalar(130+t()*130),Te.position.set((t()-.5)*240,330+t()*130,(t()-.5)*200),e.add(Te),Te}),q=new Bt(42,1,.1,8e3),te=new ln,ge=new ln,j=new qt,O=new ht,ve=new N(0,1,0),we=new N,Ee=new N,Z=new xr;return ge.setFromEuler(Z.set(-Math.PI/2,0,0)),{scene:e,camera:q,update(oe,Re,Te){s.value=Re;let he=5.45,Le=7.75,Ue=pe(-70,46,se(oe,4.55,he))+620*Math.pow(se(oe,he,6.7),1.5);E.position.set(0,$+Math.sin(Re*.8)*.12+90*Math.pow(se(oe,he,6.7),2),Ue),E.rotation.set(-.05-.3*se(oe,he+.1,6.4),0,.1*Math.sin(Re*.5)+.5*Me(se(oe,he+.1,6.2)),"YXZ"),E.burn(.25+.75*Me(se(oe,he+.05,he+.4)),Re),E.show(oe<6.8);let C=se(oe,he,Le),A=Math.pow(C,1.25);E.n.JDAM_L.visible=oe<he,W.visible=oe>=he&&oe<Le,z.intensity=W.visible?18:0,Ee.set(pe(3.02,0,Me(se(C,0,.3))),pe($-.56,2,A),pe(43.75,0,Me(se(C,0,.55)))),W.position.copy(Ee),W.rotation.set(Me(se(C,0,.33))*Math.PI/2,0,0),W.rotateZ(C*9),W.updateMatrix(),z.position.set(1.5,1.5,-3).applyMatrix4(W.matrix);let ie=Te<1?1.7:1,Ae=Me(se(oe,he-.05,he+.55)),be=pe(13*ie,0,Me(se(oe,he,he+.75))),me=Math.max(Ee.y+pe(-7,13*ie,Ae)*1,132*(Te<1?1.15:1)),Ve=hn(oe,[[4.55,[13,-6,26]],[he,[12,-3.6,8]]]),Ie=oe<he?we.set(Ve[0]*ie,$+Ve[1]*ie,Ue+Ve[2]):we.set(pe(12*ie,0,Me(se(oe,he,6.1))),pe($-3.6*ie,me,Me(se(oe,he,6.05))),pe(54,Ee.z*.96,Me(se(oe,he,6.1))));q.position.copy(Ie),j.position.copy(Ie);let We=oe<he?E.position:Ee;O.lookAt(Ie,oe<he?new N(0,$-.4,Ue-.5):Ee,ve),te.setFromRotationMatrix(O),q.quaternion.slerpQuaternions(te,ge,Me(se(oe,he+.12,6.1)));let qe=se(oe,Le,Le+.95),Ye=cs(se(oe,Le+.1,Le+.9)),ae=(1-qe)*(qe>0?1:0)*1.6;q.position.x+=Math.sin(Re*71)*ae,q.position.z+=Math.sin(Re*83+1)*ae,q.rotation.z+=.02*Math.sin(Re*.2);let ct=(Te<1?49:i?42:33)*Ye;return o[0].position.z=-ct,o[1].position.z=ct,o.forEach(He=>He.wall.visible=Ye>0),n.value=Me(se(oe,5.95,6.7))*pe(1,.5,Ye),h.uniforms.uHot.value=qe>0?Math.pow(1-qe,1.3)*2+.12:0,f.uniforms.uG.value=Me(se(Ye,0,.3)),g.forEach(He=>He.material.uniforms.uI.value=Me(se(oe,6.1,6.9))*pe(1,0,se(Ye,.1,.5))),R.forEach((He,je)=>{let Je=He.geometry.attributes.position;He.material.uniforms.uI.value=n.value*(1-se(Ye,0,.3)),y.forEach((Fe,et)=>{let mt=((Fe.o+Re*Fe.v)%400-200)*Fe.l,wt=Fe.l*(Fe.ax?3.6:-3.6),tt=Math.abs(mt)<200;for(let ke=0;ke<2;ke++){let V=mt+(ke?-2.3:2.3)*Fe.l,Be=Fe.ax?V:wt,Oe=Fe.ax?wt:V;Je.setXYZ(et*2+ke,Be,tt&&Oe>0==(je==1)?.8:-999,Oe)}}),Je.needsUpdate=!0}),X.visible=qe>0&&qe<1,X.material.uniforms.uA.value=qe,X.scale.setScalar(30+95*cs(qe)),[[fe,0,62],[ue,.06,104]].forEach(([He,je,Je])=>{let Fe=se(qe,je,.75+je);He.visible=Fe>0&&Fe<1,He.scale.setScalar(Math.max(.01,Je*cs(Fe))),He.material.opacity=.75*(1-Fe)}),k.visible=qe>0&&qe<1,k.visible&&(T.forEach((He,je)=>{let Je=qe*1.5;j.position.set(Math.cos(He.a)*He.v*Je,He.u*Je-38*Je*Je,Math.sin(He.a)*He.v*Je*.8),j.rotation.set(He.r+Je*9*He.k,He.r*2+Je*7,0),j.scale.set(He.s*1.5,He.s*.6,He.s).multiplyScalar(1-se(qe,.75,1)),j.updateMatrix(),k.setMatrixAt(je,j.matrix)}),k.instanceMatrix.needsUpdate=!0),B.forEach(He=>{He.material.opacity=.09*Me(se(oe,5.6,6))*At(Math.abs(q.position.y-He.position.y)/30)*At(oe<7.2?1:0)}),a.material.uniforms.uI.value=1-Me(se(oe,6,6.6)),q.fov=Te<1?56:42,qe>0&&qe<.12?1-qe/.12:0}}}function Nd(i){let e=new Cn;e.background=new Ke("#1b2029");let t=bn(9),n=O=>new rn(O),s=new St;e.add(s);let r=(O,ve,we,Ee,Z,oe,Re,Te=!0,he=s)=>{let Le=new Ze(new sn(O,ve,we),Re);return Le.position.set(Ee,Z,oe),Le.castShadow=Te,Le.receiveShadow=!0,he.add(Le),Le},a=(O,ve,we,Ee,Z,oe,Re,Te=s,he=20)=>{let Le=new Ze(new Kt(O,ve,we,he),Re);return Le.position.set(Ee,Z,oe),Le.castShadow=Le.receiveShadow=!0,Te.add(Le),Le},o=n({color:"#e2a90c",roughness:.42,metalness:.2}),l=n({color:"#343c49",roughness:.55,metalness:.55}),c=n({color:"#16181b",roughness:.7}),h=n({color:"#c01f1c",roughness:.35}),u=n({color:"#d9d9d4",roughness:.5}),f=n({color:"#e4561a",roughness:.6}),d=n({color:"#7b828b",roughness:.5,metalness:.4}),v=Sn(1024,512,(O,ve,we)=>{for(let Ee=0;Ee<64;Ee++){let Z=O.createLinearGradient(Ee*16,0,Ee*16+16,0);Z.addColorStop(0,"#5d6675"),Z.addColorStop(.3,"#aab2be"),Z.addColorStop(.6,"#98a1ae"),Z.addColorStop(1,"#4d5563"),O.fillStyle=Z,O.fillRect(Ee*16,0,16,we)}for(let Ee=0;Ee<500;Ee++)O.fillStyle=`rgba(30,30,35,${.02+.05*t()})`,O.fillRect(t()*ve,t()*we,2+t()*8,30+t()*160);O.fillStyle="rgba(20,24,30,.5)",O.fillRect(0,we*.5,ve,3)},{repeat:!0});v.repeat.set(7,2);let _=n({map:v,bumpMap:v,bumpScale:4,roughness:.5,metalness:.35});r(110,20,.4,0,10,-17,_,!1),r(.4,20,60,40,10,10,_,!1);for(let O=-44;O<=40;O+=8.2)r(.5,20,.7,O,10,-16.4,l),r(.9,.5,1,O,.25,-16.3,o,!1);for(let O of[5.2,13.6])r(110,.28,.3,0,O,-16.5,O<6?o:l,!1);r(110,.16,.2,0,5.7,-16.5,o,!1);for(let O=-40;O<=40;O+=8.2)r(.3,.4,60,O,18.5,8,l,!1);for(let O=-14;O<30;O+=6)r(110,.25,.25,0,17.8,O,l,!1);let p=new St;p.name="crane",s.add(p),r(60,1,.6,8,11.6,-8,o,!0,p),r(60,1,.6,8,11.6,-5.4,o,!0,p),r(3,1.1,3.4,15,12.3,-6.7,c,!0,p),r(.7,.9,30,28,12.5,2,o,!0,p),a(.04,.04,3.4,15,9.9,-6.7,c,p,6),a(.22,.14,.6,15,8,-6.7,o,p);for(let O=-24;O<30;O+=9)r(5.4,.12,.5,O,16.6,-3,new Ut({color:"#fff3d8"}),!1);let m=Sn(2048,512,(O,ve)=>{O.textBaseline="middle",O.fillStyle="rgba(226,230,236,.80)",O.font="700 170px Arial,sans-serif",O.fillText("5. ANA JET \xDCSS\xDC \xB7 MERZ\u0130FON",20,170,ve-40),O.fillStyle="rgba(226,169,12,.85)",O.font="700 92px Arial,sans-serif",O.fillText("BAKIM HANGARI 04  \xB7  G\u0130R\u0130\u015E \u0130ZNE TAB\u0130D\u0130R",24,350,ve-60)}),b=new Ze(new Yt(30,7.5),n({map:m,transparent:!0,roughness:.7}));b.position.set(-9,9.6,-15.98),s.add(b);let y=Sn(2048,2048,(O,ve,we)=>{O.fillStyle="#8d8a82",O.fillRect(0,0,ve,we);for(let Ee=0;Ee<9e3;Ee++){let Z=t()<.5?0:255;O.fillStyle=`rgba(${Z},${Z},${Z},.03)`,O.fillRect(t()*ve,t()*we,2+t()*12,2+t()*12)}O.strokeStyle="rgba(40,38,35,.6)",O.lineWidth=2;for(let Ee=0;Ee<=8;Ee++)O.beginPath(),O.moveTo(Ee*ve/8,0),O.lineTo(Ee*ve/8,we),O.moveTo(0,Ee*we/8),O.lineTo(ve,Ee*we/8),O.stroke();for(let Ee=0;Ee<40;Ee++){O.strokeStyle=`rgba(20,18,16,${.05+.1*t()})`,O.lineWidth=5+t()*8,O.beginPath();let Z=t()*6;O.arc(t()*ve,t()*we,60+t()*260,Z,Z+1),O.stroke()}}),g=new Ze(new Yt(90,60),n({map:y,roughness:.3,metalness:.08,transparent:!0,opacity:.8}));g.rotation.x=-Math.PI/2,g.position.set(0,0,12),g.receiveShadow=!0,g.renderOrder=-1,e.add(g);let R=(O,ve,we,Ee,Z)=>{let oe=new Ze(new Yt(O,ve),Z);oe.rotation.x=-Math.PI/2,oe.position.set(we,.012,Ee),oe.receiveShadow=!0,e.add(oe)},w=n({color:"#d9a310",roughness:.45});R(60,.14,4,-8.5,w),R(60,.14,4,9.5,w),R(40,.12,4,0,w),R(1.6,1.1,-7.4,4.6,n({color:"#8d1f1d",roughness:.6}));let D=new St;e.add(D);let $=(...O)=>r(...O,!0,D),E=(O,ve,we,Ee)=>{for(let Z of ve)for(let oe of we)a(Ee,Ee,.22,Z,Ee,oe,c,O).rotation.x=Math.PI/2},P=new St;P.position.set(11.8,0,6),P.rotation.y=2.5,D.add(P),r(2.5,1,1.4,0,.95,0,o,!0,P),r(1.1,.35,1.2,-.5,1.6,0,o,!0,P),r(.8,.5,.02,.5,1.05,.71,c,!0,P);for(let O=0;O<4;O++)r(.06,.35,.02,-.9+O*.16,1,.71,c,!0,P);E(P,[-.85,.85],[-.62,.62],.28),a(.04,.04,1.6,1.9,.55,0,c,P,8).rotation.z=1.2;let H=(O,ve,we)=>{$(1.5,1.05,.7,O,.68,ve,we);for(let Ee=0;Ee<4;Ee++)$(1.4,.02,.02,O,.35+Ee*.22,ve+.36,c);$(1.6,.06,.8,O,1.23,ve,d)};H(-2.5,-13.6,h),H(-.6,-13.6,h),H(8.4,-14,o);let W=new St;W.position.set(2.6,0,-11.8),D.add(W),r(3.4,.7,1.7,0,.75,0,u,!0,W),r(1.3,.7,1.5,-.5,1.4,0,u,!0,W),r(1.32,.45,1.35,-.5,1.45,0,c,!0,W),E(W,[-1.1,1.1],[-.8,.8],.36);for(let O of[13.5,-6,20])a(.2,.2,.9,O,.6,-15.4,h,D),a(.06,.06,.3,O,1.2,-15.4,c,D,8);for(let[O,ve]of[[-9.2,8.2],[-6.4,-5.5],[10.2,9.2],[-10.6,-2.5]])a(.03,.2,.62,O,.35,ve,f,D),a(.115,.15,.13,O,.38,ve,u,D),$(.5,.05,.5,O,.025,ve,f);let re=new St;re.position.set(17.2,0,-6.5),D.add(re);for(let O of[-.8,.8])for(let ve of[-.7,.7])a(.05,.05,3.2,O,1.6,ve,o,re,8);r(1.8,.1,1.6,0,2.3,0,d,!0,re);for(let O of[2.8,3.2])for(let ve of[-.7,.7])a(.04,.04,1.6,0,O,ve,o,re,8).rotation.z=Math.PI/2;for(let O=0;O<7;O++)r(.5,.06,1.2,-1-O*.2,2.1-O*.32,0,o,!0,re);let z=new Rs([[10.8,.9,5.6],[9.6,.1,5.2],[7.6,.05,4.6],[5.6,.05,3],[3.4,.06,1.8],[2.6,.7,.7]].map(O=>new N(...O))),X=new Ze(new Tr(z,60,.045,8),c);X.castShadow=!0,D.add(X);let Q=ri();Q.position.set(1.8,1.92,0),Q.rotation.y=Math.PI/2,e.add(Q);for(let O of[.62,-.12])for(let ve of[-1.18,1.18])$(.16,.14,.35,O,.07,ve,o);let fe=O=>(O.traverse(ve=>{ve.isMesh&&(ve.castShadow=ve.receiveShadow=!1)}),O),ue=new St;ue.scale.y=-1,ue.add(fe(Q.clone(!0))),i||ue.add(fe(s.clone(!0)),fe(D.clone(!0))),e.add(ue);let K=ue.getObjectByName("crane");e.add(new ti("#a9bedd","#4b4236",.55));let k=new an("#ffdfa6",4.6);k.position.set(17,21,17),k.target.position.set(1,0,-1),k.castShadow=!0;let T=i?1024:2048;k.shadow.mapSize.set(T,T),Object.assign(k.shadow.camera,{left:-30,right:30,top:22,bottom:-22,near:1,far:75}),k.shadow.bias=-4e-4,k.shadow.normalBias=.03,e.add(k,k.target);let Y=(O,ve,we)=>{let Ee=new Ze(new Yt(O,ve),new Ut({side:2,colorWrite:!1,depthWrite:!1}));Ee.castShadow=!0,Ee.position.copy(k.position).lerp(k.target.position,.22),Ee.lookAt(k.position),Ee.translateX(we),e.add(Ee)};Y(30,60,-23.5),Y(1.1,60,2.2),Y(1.1,60,13);let B=new ni("#9fc0ff",60,50,1.5);B.position.set(-10,7,10),e.add(B);let q=!1,te=new Bt(36,1,.1,200),ge=new N,j={};return ue.children[0].traverse(O=>{O.name&&(j[O.name]??=O)}),{scene:e,camera:te,setLoad(O,ve){Q.n[O].visible=j[O].visible=ve,k.shadow.needsUpdate=!0},update(O,ve,we){let Ee=we<1,Z=hn(O,Ee?[[9.8,[17,5,27.5]],[12.1,[12.4,3.7,25]]]:[[9.8,[4.2,3,17.5]],[12.1,[.6,2.3,14.5]]]);te.position.set(Z[0]+Math.sin(ve*.3)*.08,Z[1]+Math.sin(ve*.23)*.05,Z[2]);let oe=hn(O,Ee?[[9.8,[2,-1.5,0]],[12.1,[1.6,-1.2,0]]]:[[9.8,[-2.2,2.4,-2]],[12.1,[-2,2.2,-2]]]);te.lookAt(ge.set(...oe)),te.fov=Ee?50:40,q||(q=!0,k.shadow.autoUpdate=!1,k.shadow.needsUpdate=!0),p.position.x=pe(3,-3,(O-9.8)/2.2),K&&(K.position.x=p.position.x)}}}var _y=[[2.6,.1,-1.2],[0,1.15,3.1],[0,-.95,2.9],[0,.3,-6.4]];function kd(){let i=new Cn;i.background=new Ke("#0b0b0d");let e=ri({gear:!1,flame:!0}),t=new St;t.add(e),i.add(t);let n=new an("#fff0d8",2.1),s=new an("#ffc88c",1.5),r=new an("#86a5d8",.9);i.add(n,s,r),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:70}),n.shadow.normalBias=.03,n.shadow.bias=-4e-4;let a=new Bt(30,1,.1,600),o=new N,l=c=>{e.n.Tanks.visible=e.n.Bombs.visible=c};return{scene:i,camera:a,jet:e,intro(c,h){n.position.set(8,14,18),s.position.set(-14,3,-8),r.position.set(-8,-6,10),l(!0),t.position.set(pe(-5,1.6,Me(c)),pe(4,1.9,c)+Math.sin(c*5)*.6,pe(-210,36,Math.pow(c,.82)*.55+Math.pow(c,4)*.45)),t.rotation.set(.03,0,pe(-.34,.16,Me(c))),e.rotation.set(0,0,0),e.burn(.5,c*3),a.position.set(0,0,30),a.lookAt(0,.8,0),a.fov=h<1?44:30},update(c,h,u){let f=u<1;if(l(!1),c<15){n.position.set(6,20,-9),s.position.set(-16,7,7),r.position.set(4,-10,9);let d=hn(c-12,[[.55,0],[.9,1],[1.3,1],[1.65,2],[2.05,2],[2.4,3]]),v=hn(d,[[0,0],[1,-.5],[2,-2.35],[3,-.35]]),_=hn(d,[[0,0],[1,.12],[2,.18],[3,-.5]]);t.rotation.set(0,Math.PI/2+_,0),t.position.set(0,0,0),e.rotation.set(0,0,v+.02*Math.sin(h*.6)),e.burn(Me(se(d,2.4,3))*.9,h);let p=hn(d,[[0,34],[1,29],[2,29],[3,31]])*(f?1.75:1),m=1-cs(se(c,11.9,12.45)),b=f?0:-4.6,y=f?5.4:0;a.up.set(0,0,-1),a.position.set(b,p+m*26,y),a.lookAt(b,0,y),a.up.set(0,1,0),a.fov=f?38:30}else{n.position.set(5,16,12),s.position.set(-12,5,-10),r.position.set(0,-8,8);let d=Me(se(c,15,16.1));t.rotation.set(0,Math.PI/2,0),e.rotation.set(0,0,-.06+.04*Math.sin(h*.5)),e.burn(.55,h),t.position.set(pe(-24,f?2:9.2,d)+Math.sin(h*.4)*.12,(f?6.6:5.4)+Math.sin(h*.7)*.08,0);let v=se(c,16.9,17.9);e.burn(.55+.45*Me(se(v,0,.4)),h),t.position.x+=70*v*v*v,t.position.y+=5*v*v,e.rotation.x=-.25*Me(v),a.position.set(0,.4,f?52:32),a.lookAt(0,f?0:.2,0),a.fov=30}},facing(c){return c===3?!0:(o.set(0,c===2?-1:1,0).transformDirection(e.matrixWorld),o.y>.25)},project(c,h,u){return o.set(..._y[c]),e.localToWorld(o),o.project(a),[(o.x*.5+.5)*h,(-o.y*.5+.5)*u]}}}var zd=-28*Math.PI/180,Oh=.145,Bh=.15,Hh=[];for(let i=0;i<8;i++){let e=Math.PI/2*i/7;Hh.push([Oh-.045+.045*Math.cos(e),Bh-.045+.045*Math.sin(e)])}var My=[...Hh,...Hh.slice().reverse().map(([i,e])=>[-i,e]),[-Oh+.02,-Bh],[Oh-.02,-Bh]].map(([i,e])=>new N(i,-.012+e*Math.cos(zd),.6+e*Math.sin(zd)));function Fd(i,e,t,n){let s=new St;s.visible=!1,i.add(s);let r=new N,a=n?.625:1,o=(K,k)=>{let T=Sn(K*a|0,k*a|0,()=>{});return T.image.getContext("2d").scale(a,a),T.flipY=!1,T.colorSpace=zn,T.generateMipmaps=!1,T.minFilter=_n,{t:T,g:T.image.getContext("2d"),w:K,h:k}},l=o(512,512),c=o(512,512),h=o(512,108),u={},f=1,d=-1,v=!1,_=new fs().loadAsync("assets/cockpit.glb").then(K=>{Dr(K.scene),K.scene.traverse(k=>{if(k.name&&(u[k.name]??=k),!k.isMesh)return;let T=k.material,Y=T.name;T.envMap=e,T.envMapIntensity=.35,k.frustumCulled=!1;let B={C_MfdL:l,C_MfdR:c,C_Ded:h}[Y];B&&(k.material=new Ut({map:B.t,side:2}),k.material.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));`)}),(Y==="C_Glass"||Y==="C_GlassEdge")&&(T.depthWrite=!1,T.side=2,k.renderOrder=6,T.envMapIntensity=.5,T.roughness=Y==="C_Glass"?.12:.55)}),s.add(K.scene),v=!0}).catch(K=>console.error("Kokpit y\xFCklenemedi",K)),p=[[-.4,.46,-.17,.4],[0,.47,-.17,.4],[.35,.455,-.185,.36],[.65,.42,-.205,.265],[.95,.345,-.235,.12],[1.25,.235,-.28,-.08],[1.5,.1,-.33,-.3]],m=K=>{let k=0;for(;k<5&&p[k+1][0]<K;)k++;let T=(K-p[k][0])/(p[k+1][0]-p[k][0]);return[1,2,3].map(Y=>{let B=p[Math.max(0,k-1)][Y],q=p[k][Y],te=p[k+1][Y],ge=p[Math.min(6,k+2)][Y];return Y<3?q+(te-q)*T:.5*(2*q+(te-B)*T+(2*B-5*q+4*te-ge)*T*T+(3*q-B-3*te+ge)*T*T*T)})},b=[],y=[],g=56,R=56;for(let K=0;K<=g;K++){let k=-.4+1.9*K/g,[T,Y,B]=m(k),q=Y+.036;for(let te=0;te<=R;te++){let ge=(te/R-.5)*Math.PI;if(b.push((T+.006)*Math.sin(ge)*(1+.05*Math.cos(ge)),q+(B-q)*Math.cos(ge),k),K<g&&te<R){let j=K*(R+1)+te;y.push(j,j+1,j+R+1,j+1,j+R+2,j+R+1)}}}let w=new Pt;w.setAttribute("position",new nt(b,3)),w.setIndex(y),w.computeVertexNormals();let D=new N(-.42,.2,.88).normalize(),$=new ln,E={sun:{value:new N},up:{value:new N}},P=new Ze(w,new bt({side:Jt,transparent:!0,depthWrite:!1,blending:$c,blendSrc:Jc,blendDst:ra,uniforms:E,vertexShader:"varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p,n;uniform vec3 sun,up;float h(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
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
      gl_FragColor=vec4(r+vec3(.055,.038,.016)*al,al);}`}));P.frustumCulled=!1,P.renderOrder=5,s.add(P);let H=(K,k)=>{let T=K.g;return T.globalAlpha=1,T.fillStyle="#020504",T.fillRect(0,0,K.w,K.h),T.strokeStyle=T.fillStyle=k,T.lineWidth=3,T.font='700 25px "JetBrains Mono",monospace',T.textBaseline="middle",T.textAlign="center",T},W=(K,...k)=>{K.beginPath();for(let T=0;T<k.length;T+=2)K[T?"lineTo":"moveTo"](k[T],k[T+1]);K.stroke()},re="#5dff8c",z="#62e6ff",X="#ffb53d";function Q(K,k){let T=H(l,re),Y=K.st;T.fillText("CRM",92,26),T.fillText("RWS",175,26),T.fillText("NORM",265,26),T.fillText("OVRD",355,26),T.fillText("CNTL",440,26),T.fillText("SWAP",75,488),T.fillText("FCR",170,488),T.fillText("HSD",345,488),T.fillText("DCLT",440,488),T.textAlign="left",T.fillText("2,5",16,110),T.fillText("KM",16,138),T.fillText("A",16,230),T.fillText("4B",16,290);let B=70,q=62,te=384,ge=384;T.globalAlpha=.4,T.strokeRect(B,q,te,ge);for(let O=1;O<4;O++)W(T,B+te*O/4,q+ge-14,B+te*O/4,q+ge),W(T,B,q+ge*O/4,B+14,q+ge*O/4);T.globalAlpha=1;let j=B+te/2+te/2*Math.sin(k*1.9);T.globalAlpha=.75,W(T,j,q,j,q+ge),T.globalAlpha=1,T.save(),T.translate(B+te/2,q+ge/2),T.rotate(-Y.roll),T.translate(0,At(Y.pitch*57.3*4,-120,120)),W(T,-105,14,-105,0,-32,0),W(T,32,0,105,0,105,14),T.restore(),K.gates.forEach((O,ve)=>{if(ve<Y.next)return;let we=O.x-K.pos.x,Ee=O.z-K.pos.z,Z=Math.hypot(we,Ee),oe=Math.atan2(we,Ee)-Y.yaw;if(oe=Math.atan2(Math.sin(oe),Math.cos(oe)),Z>2500||Math.abs(oe)>1.05)return;let Re=B+te/2-oe/1.05*te/2,Te=q+ge-Z/2500*ge;ve===Y.next&&(T.strokeStyle=T.fillStyle=X,T.beginPath(),T.arc(Re,Te,15,0,7),T.stroke(),W(T,Re,Te-15,Re,Te-34),T.textAlign="center",T.fillText(Math.round(O.y/10),Re,Te+32),T.strokeStyle=T.fillStyle=re),T.fillRect(Re-7,Te-7,14,14)}),l.t.needsUpdate=!0}function fe(K){let k=H(c,z),T=K.st,Y=.155,B=256,q=330;k.fillText("DEP",92,26),k.fillText("DCPL",180,26),k.fillText("NORM",285,26),k.fillText("CNTL",430,26),k.fillText("SWAP",75,488),k.fillText("FCR",170,488),k.fillText("HSD",345,488),k.fillText("DCLT",440,488),k.save(),k.beginPath(),k.rect(0,46,512,420),k.clip(),k.globalAlpha=.35;for(let ve of[95,190,285])k.beginPath(),k.arc(B,q,ve,0,7),k.stroke();k.globalAlpha=1;let te=Math.cos(T.yaw),ge=Math.sin(T.yaw),j=(ve,we)=>{let Ee=ve-K.pos.x,Z=we-K.pos.z;return[B-(Ee*te-Z*ge)*Y,q-(Ee*ge+Z*te)*Y]},O=Math.floor((K.pos.z-900)/60)*60;for(let[ve,we,Ee]of[[0,"#1d4f86",20],[95,"#2f7d52",3],[-95,"#2f7d52",3]]){k.strokeStyle=we,k.lineWidth=Ee,k.beginPath();for(let Z=0;Z<52;Z++){let oe=O+Z*60;k[Z?"lineTo":"moveTo"](...j(t(oe)+ve,oe))}k.stroke()}k.lineWidth=3,K.gates.forEach((ve,we)=>{let[Ee,Z]=j(ve.x,ve.z);k.strokeStyle=k.fillStyle=we===T.next?X:ve.st>0?re:ve.st<0?"#ff4a33":"#dfe8ea",we===T.next&&(k.setLineDash([9,8]),W(k,B,q,Ee,Z),k.setLineDash([])),k.beginPath(),k.arc(Ee,Z,9,0,7),we<T.next?k.fill():k.stroke(),k.fillText(we+1,Ee+24,Z)}),k.restore(),k.strokeStyle=z,k.lineWidth=4,W(k,B,q-22,B,q+20),W(k,B-18,q,B+18,q),W(k,B-9,q+17,B+9,q+17),c.t.needsUpdate=!0}function ue(K){let k=H(h,re),T=K.st;k.font='700 36px "JetBrains Mono",monospace',k.textAlign="left",k.fillText(`KAPI ${String(Math.min(T.next+1,K.n)).padStart(2,"0")}/${K.n}`,18,32),k.fillText("S\xDCRE "+T.time.toFixed(1).replace(".",","),18,78),k.textAlign="right",k.fillText((T.spd/340).toFixed(2).replace(".",",")+" M",494,32),k.fillText(T.hit+" TAMAM",494,78),h.t.needsUpdate=!0}return{G:s,load:_,get ready(){return v},update(K,k,T){let Y=K.st;$.copy(s.quaternion).invert(),E.sun.value.copy(D).applyQuaternion($),E.up.value.set(0,1,0).applyQuaternion($),d<0?(Q(K,k),fe(K),ue(K),d=0):(f+=T)>(n?.07:.035)&&(f=0,[()=>Q(K,k),()=>fe(K),()=>ue(K)][d=(d+1)%3]()),u.Stick&&u.Stick.rotation.set(-Y.sy*.13,0,Y.sx*.13),u.Throttle&&(u.Throttle.position.z=(u.Throttle.userData.z??=u.Throttle.position.z)-.02+Y.thr*.04+(Y.ab?.02:0))},glass(K,k,T){return My.map(Y=>(r.copy(Y).applyMatrix4(s.matrixWorld).project(K),[(r.x+1)*k/2,(1-r.y)*T/2]))}}}var ul=14,Vd=520,hl=-500,N_=ul*Vd+500,Od=36,gi=i=>230*Math.sin(i*.0011)+120*Math.sin(i*.0026+1),by=(i,e,t)=>{let n=At((t-i)/(e-i));return n*n*(3-2*n)};function Bd(i,e){let t=Math.abs(i-gi(e)),n=by(60,430,t),s=1-Math.abs(Math.sin(i*.0061+1.3*Math.sin(e*.0037))),r=1-Math.abs(Math.sin(e*.0083+1.1*Math.sin(i*.0049)+2));return n*(95+190*s*r+120*s+26*Math.sin(i*.021+e*.013)+11*Math.sin(i*.047-e*.039))+1.6*Math.sin(i*.05)*Math.sin(e*.043)-2}var Hd=`float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y;float c=230.*sin(z*.0011)+120.*sin(z*.0026+1.);float w=ss(60.,430.,abs(x-c));
 float r=1.-abs(sin(x*.0061+1.3*sin(z*.0037))),q=1.-abs(sin(z*.0083+1.1*sin(x*.0049)+2.));
 return w*(95.+190.*r*q+120.*r+26.*sin(x*.021+z*.013)+11.*sin(x*.047-z*.039))+1.6*sin(x*.05)*sin(z*.043)-2.;}`,Gh=new N(-.42,.2,.88).normalize(),Gd="vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.40,.17),vec3(.30,.22,.34),smoothstep(0.,.22,h));c=mix(c,vec3(.035,.06,.15),smoothstep(.12,.75,h));float m=max(dot(d,s),0.);return c+vec3(1.,.5,.18)*pow(m,9.)*.55+vec3(1.,.75,.4)*pow(m,90.)*.8;}";function Wd(i,e){let t=new Cn,n=new Bt(58,1,.06,9e3),s=new Ze(new Ti(7e3,32,20),new bt({side:vn,depthWrite:!1,uniforms:{s:{value:Gh}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 s;${Gd}void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c+=vec3(8.,5.5,3.)*smoothstep(.9993,.9997,dot(n,s));gl_FragColor=vec4(c,1.);}`}));t.add(s);let r=i?30:22,a=i?110:170,o=i?140:230,l=new Yt(a*r,o*r,a,o);l.rotateX(-Math.PI/2);let c=new bt({uniforms:{off:{value:new Ce},s:{value:Gh},eye:{value:new N},t:{value:0}},vertexShader:`uniform vec2 off;varying vec3 w;${Hd}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 s,eye;uniform float t;${Hd}${Gd}
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      void main(){vec2 p=w.xz;float e=5.,h=H(p);vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float dist=length(eye-w),nr=exp(-dist*.0045),nm=exp(-dist*.0014);vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr);g=clamp((g-.5)*1.7+.5,0.,1.);n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.5*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.75*nr+vec3(n2(q*4.+3.)-.5,0.,n2(q*4.+7.)-.5)*.5*nr);vec3 v=normalize(eye-w);vec3 c;
      if(h<.0){vec3 wn=normalize(vec3((n2(p*.07+t*.5)-.5)*.04+(n2(p*vec2(.5,1.1)+t*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-t*2.)-.5)*.12*nr,1.,(n2(p*.07-t*.4+4.)-.5)*.04+(n2(p*vec2(.9,.6)-t*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.01,.02,.03),sky(r,s),f);c+=vec3(3.,1.6,.7)*pow(max(dot(r,s),0.),260.);}
      else{vec3 rock=mix(vec3(.20,.13,.10),vec3(.34,.24,.18),g),grass=mix(vec3(.065,.075,.035),vec3(.12,.11,.05),g),snow=vec3(.75,.78,.85);
      c=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(150.,240.,h+g*50.)));c*=.82+.18*smoothstep(.3,.6,fract(h*.045+g*.35));c=mix(c,snow,smoothstep(255.,330.,h+g*55.)*smoothstep(.45,.75,n.y));
      float l=max(dot(n,s),0.);c=c*(vec3(2.5,1.35,.72)*l+vec3(.20,.24,.40)*(.55+.45*n.y)+vec3(.26,.13,.07)*max(-n.z,0.)*.5);}
      vec3 hz=sky(normalize(vec3(-v.x,.03,-v.z)),s);c=mix(c,hz*.92,1.-exp(-pow(dist*.00036,1.5)));gl_FragColor=vec4(c,1.);}`}),h=new Ze(l,c);h.frustumCulled=!1,t.add(h),t.add(new ti("#7f8fc0","#5a3a26",.9));let u=new an("#ffb070",3.4);u.position.copy(Gh),t.add(u);let f=new an("#8fa6dd",.9);f.position.set(.4,.6,-1),t.add(f);let d=ri({gear:!1,tanks:!1,bombs:!1,flame:!0}),v=d;v.rotation.order="YXZ",t.add(v);let _={F16:{v0:190,mn:130,mx:255,ab:85,d:21},KAAN:{v0:200,mn:140,mx:270,ab:95,d:25,goz:[0,1.62,5.4]},HURJET:{v0:175,mn:120,mx:230,ab:70,d:18,goz:[0,1.32,2.8]},HURKUS:{v0:110,mn:75,mx:150,ab:0,d:16,goz:[0,1.48,.6]},KIZILELMA:{v0:170,mn:120,mx:230,ab:0,d:20,goz:[0,-.8,5.5],iha:1},AKINCI:{v0:95,mn:65,mx:125,ab:0,d:28,goz:[0,-1.35,2.9],iha:1},TB2:{v0:72,mn:50,mx:95,ab:0,d:17,goz:[0,-.7,1.95],iha:1},ANKA3:{v0:150,mn:110,mx:200,ab:0,d:17,goz:[0,-.55,2.75],iha:1},AKSUNGUR:{v0:85,mn:60,mx:110,ab:0,d:32,goz:[0,-1.1,4.15],iha:1}},p=_.F16,m=new Ps(Od,1.1,8,56),b=[];for(let j=0;j<ul;j++){let O=(j+1)*Vd,ve=62+34*Math.sin(j*1.9)+(j%4===3?45:0),we=gi(O)+28*Math.sin(j*2.6),Ee=new Ze(m,new Ut({color:"#ff9d2e",transparent:!0}));Ee.position.set(we,ve,O),Ee.rotation.y=Math.atan2(gi(O+20)-gi(O-20),40),t.add(Ee),b.push({m:Ee,x:we,y:ve,z:O,st:0})}let y={F16:[4.3,1.05],KAAN:[4,1.05],HURJET:[3.7,1],HURKUS:[2.8,.85],KIZILELMA:[3.2,.9],AKINCI:[1.1,.42],TB2:[1.4,.55],ANKA3:[2.4,.7],AKSUNGUR:[1,.4]};for(let j in _)[_[j].rr,_[j].pr]=y[j];let g={on:!1,mode:"hazir",view:0,ix:0,iy:0,iz:0,sx:0,sy:0,sz:0,spd:190,thr:.45,ab:!1,time:0,hit:0,next:0,yaw:0,pitch:0,roll:0,g:1,gk:0,count:0,shake:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""},R=new N,w=new N,D=new N,$=new N,E=new N,P=new ln,H=new ln,W=new N,re=new N,z=new N(0,1,0),X=new N(1,0,0),Q=new N(0,1,0),fe=new N(0,0,1),ue=(j,O)=>P.multiply(H.setFromAxisAngle(j,O)),K=(j,O)=>P.premultiply(H.setFromAxisAngle(j,O)),k=()=>{w.copy(fe).applyQuaternion(P),W.copy(Q).applyQuaternion(P),re.set(-1,0,0).applyQuaternion(P),g.pitch=Math.asin(At(w.y,-1,1)),g.yaw=Math.atan2(w.x,w.z),g.roll=Math.atan2(-re.y,W.y)},T=j=>{P.setFromAxisAngle(Q,j),k()},Y=()=>At((p.v0-p.mn*.55)/(p.mx-p.mn*.55)),B=()=>{Object.assign(g,{mode:"sayim",count:3,spd:p.v0,thr:Y(),ab:!1,time:0,hit:0,next:0,g:1,gk:0,sx:0,sy:0,sz:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""}),R.set(gi(hl),80,hl),T(Math.atan2(gi(hl+50)-gi(hl),50)),b.forEach(j=>{j.st=0,j.m.material.color.set("#ff9d2e"),j.m.material.opacity=1}),D.set(R.x,R.y+6,R.z-30),z.set(0,1,0)},q=Fd(t,e,gi,i),te={scene:t,camera:n,st:g,pos:R,gates:b,reset:B,n:ul,cockpit:q,toggleView(){g.view^=1},tip:()=>p,ucak(j,O){t.remove(v),v=O||d,p=_[j],v.rotation.order="YXZ",t.add(v)},figur(j){g.mode!=="ucus"||g.fig||g.vrille||(g.fig={k:j,a:0,y:Math.sign(g.sx)||1})},update(j,O,ve){c.uniforms.t.value=O,g.ab=g.ab&&p.ab>0,g.mode==="sayim"&&(g.count-=j,g.count<=0&&(g.mode="ucus"));let we=g.mode==="ucus",Ee=we||g.mode==="sayim",Z=Le=>1-Math.exp(-j*Le);g.sx+=((we?g.ix:0)-g.sx)*Z(8),g.sy+=((we?g.iy:0)-g.sy)*Z(7),g.sz+=((we?g.iz:0)-g.sz)*Z(5);let oe=pe(p.mn*.55,p.mx,g.thr)+(g.ab?p.ab:0);if(Ee){k();let Le=p.mn*.7,Ue=At((g.spd-Le*.8)/(p.v0-Le*.8),.12,1.25);g.stall+=((g.spd<Le?1:0)-g.stall)*Z(3);let C=g.sx*p.rr*Ue,A=g.sy*p.pr*Ue,ie=g.sz*.45*Ue;if(g.fig){let me=g.fig;if(me.k==="tonoz"){let Ve=Math.PI*2/1.15;C=me.y*Ve,A=.08,me.a+=Ve*j}else{let Ve=p.pr*Math.max(Ue,.75)*1.05;A=Ve,C*=.2,me.a+=Ve*j}me.a>=Math.PI*2&&(g.fig=null,g.figur++)}else Math.abs(g.sx)<.06&&Math.abs(g.roll)<1.4&&!g.vrille&&(C-=g.roll*1.1*Ue);if(g.vrille){g.vt+=j;let me=Math.abs(g.sx)<.25&&Math.abs(g.sy)<.35&&Math.abs(g.sz)<.3&&(g.thr>.6||g.ab);g.vrille=me?Math.max(0,g.vrille-j*.55):Math.min(1,g.vrille+j*.3),K(Q,g.vd*2.6*(.4+.6*g.vrille)*j);let Ve=-1.05,Ie=E.crossVectors(w,Q);Ie.lengthSq()>1e-4&&K(Ie.normalize(),(Ve-g.pitch)*1.8*j),ue(fe,(g.vd*.5-g.roll)*1.2*j),g.spd+=(48-g.spd)*Z(.8)*g.vrille,R.y-=j*(26+40*g.vrille),g.vrille<=0&&(g.vrille=0,g.spd=Math.max(g.spd,p.mn*.9))}else if(ue(X,-A*j),ue(fe,C*j),ue(Q,-ie*j),k(),K(Q,-Math.sin(g.roll)*Math.cos(g.pitch)*.62*Math.min(1,Ue)*j),g.stall>.05){let me=E.copy(re).normalize();P.premultiply(H.setFromAxisAngle(me,g.stall*1.2*Math.cos(g.pitch)*j*(W.y>0?-1:1))),g.stall>.6&&we&&!g.fig&&(Math.abs(g.sx)>.5||Math.abs(g.sz)>.5||Math.abs(g.roll)>1.2)&&(g.vrille=.6,g.vt=0,g.vd=Math.sign(g.sx||g.sz||g.roll))}P.normalize(),k(),g.spd+=(oe-g.spd)*Z(oe>g.spd?.7:.4)-9.81*w.y*.85*j-Math.abs(A)*g.spd*.05*j,g.spd=Math.max(g.spd,22);let Ae=1+A*g.spd/9.81*.42*Math.min(1,Ue)+(g.vrille?-.6:0);g.g+=(At(Ae,-3,10.5)-g.g)*Z(4),g.gk=At(g.gk+(g.g>7.6?(g.g-7.6)*.22:g.g<-1.8?(-1.8-g.g)*.3:-.55)*j,0,1);let be=R.z;if(g.vrille?R.addScaledVector(w,g.spd*j*.35):R.addScaledVector(w,g.spd*j*(g.mode==="sayim"?.35:1)),R.y>900&&(R.y=900),g.uyari=g.vrille?"V\u0130TE \xB7 KUMANDAYI BIRAK, GAZ A\xC7":g.stall>.4?"STALL \xB7 HIZ D\xDC\u015E\xDCK":g.gk>.25?"Y\xDCKSEK G":"",we){g.time+=j;let me=b[g.next];if(me&&be<me.z&&R.z>=me.z){let Ve=Math.hypot(R.x-me.x,R.y-me.y)<Od+3;me.st=Ve?1:-1,Ve&&g.hit++,me.m.material.color.set(Ve?"#4dff8e":"#ff3322"),g.next++}g.next>=ul?(g.mode="bitti",te.onEnd?.(!0)):R.y-1.2<Math.max(Bd(R.x,R.z),0)&&(g.mode="carpti",g.shake=1,te.onEnd?.(!1))}}else g.mode==="bitti"&&(R.addScaledVector(w,g.spd*j),R.y+=30*j,g.gk=Math.max(0,g.gk-j));v.position.copy(R),v.quaternion.copy(P),v.burn(g.ab?1:.12+.2*g.thr,O),b.forEach((Le,Ue)=>{let C=Ue===g.next?1+.035*Math.sin(O*6):1;Le.m.scale.setScalar(C),Le.m.material.opacity=Le.st?.5:Ue===g.next?1:.4,Le.m.visible=Ue>=g.next-1&&Ue<g.next+4}),v.updateMatrixWorld(!0),g.shake*=Math.exp(-j*2.5);let Re=(g.ab?.06:.015)+g.shake*3+g.stall*.08+g.vrille*.12+Math.max(0,g.g-6)*.012,Te=q.G.visible=!!(g.view&&q.ready&&g.mode!=="carpti"&&v===d),he=!!(g.view&&v!==d&&g.mode!=="carpti");if(v.show(!Te&&!(he&&p.iha)&&g.mode!=="carpti"),v.kontrol?.(-g.sx*.35,g.sy*.3),v.ic?.(he),Te)q.G.position.copy(R),q.G.quaternion.copy(v.quaternion),q.G.updateMatrixWorld(!0),q.update(te,O,j),n.position.copy(E.set(-g.sx*.018,-(g.g-1)*.0022+Math.sin(O*61)*Re*.012,0).applyMatrix4(q.G.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI-g.sx*.07),n.rotateX(-.135),n.rotateZ(g.sx*.03),n.fov=60;else if(he)n.position.copy(E.set(...p.goz).applyMatrix4(v.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI),n.rotateX(p.iha?-.06:-.03),n.fov=p.iha?48:64;else if(g.mode==="carpti")n.position.y+=j*9,n.up.set(0,1,0),n.lookAt(R);else{z.lerp(g.vrille?Q:W,Z(g.fig?1.2:2.6)).normalize(),$.copy(R).addScaledVector(w,-(p.d+g.spd*.02)).addScaledVector(z,5.2),D.lerp($,Z(7));let Le=D.distanceTo(R),Ue=p.d*2+2;Le>Ue&&D.sub(R).multiplyScalar(Ue/Le).add(R),D.y=Math.max(D.y,Math.max(Bd(D.x,D.z),0)+3),n.position.copy(D),n.position.x+=Math.sin(O*53)*Re,n.position.y+=Math.sin(O*47)*Re,n.up.copy(z),$.copy(R).addScaledVector(w,40),n.lookAt($),n.fov=56+(g.spd-p.v0)*.06*190/p.v0}ve<1&&(n.fov+=Te?24:16),h.material.uniforms.off.value.set(Math.round(R.x/r)*r,Math.round((R.z+o*r*.36)/r)*r),c.uniforms.eye.value.copy(n.position),s.position.copy(n.position)}};te.bore=()=>E.copy(ge()).project(n);let ge=()=>new N().copy(R).addScaledVector(w,3e3);return te.debug=j=>{B(),R.set(gi(j),75,j),T(Math.atan2(gi(j+50)-gi(j),50)),ue(fe,.5),k(),g.next=b.findIndex(O=>O.z>j),g.mode="ucus",g.ix=g.sx=.4,g.ab=!0,g.spd=300,D.copy(R).add(new N(-Math.sin(g.yaw)*24,6,-Math.cos(g.yaw)*24))},B(),g.mode="hazir",te}function Xd(i,e,t,n,s){let r=n.st,a=e<700,o=s?"#f2fff5":n.cockpit.G.visible?"#58ff8a":"#7dffa0",l=Math.min(1.15,Math.max(.72,e/1300)),c=e/2,h=t/2,u=c,f=h,d=null,v=0,_=0;if(i.clearRect(0,0,e,t),r.mode==="carpti"||r.mode==="hazir")return;let p=n.cockpit.G.visible,m=t/2/Math.tan(n.camera.fov*Math.PI/360)*Math.tan(Math.PI/180);if(i.save(),p){d=n.cockpit.glass(n.camera,e,t);let H=d.map(z=>z[0]),W=d.map(z=>z[1]);v=(Math.max(...H)-Math.min(...H))/2,_=(Math.max(...W)-Math.min(...W))/2,i.beginPath(),d.forEach((z,X)=>i[X?"lineTo":"moveTo"](...z)),i.closePath(),i.clip();let re=n.bore();c=(re.x+1)*e/2,h=(1-re.y)*t/2,l=v/(a?188:215),u=(Math.max(...H)+Math.min(...H))/2,f=(Math.max(...W)+Math.min(...W))/2+_*.08}i.strokeStyle=i.fillStyle=o,i.lineWidth=p?1.9:1.6,i.shadowColor="rgba(0,24,10,1)",i.shadowBlur=p?7:4,i.font=`700 ${(p?15:13)*l}px "JetBrains Mono",monospace`,i.textBaseline="middle";let b=(...H)=>{i.beginPath();for(let W=0;W<H.length;W+=2)i[W?"lineTo":"moveTo"](H[W],H[W+1]);i.stroke()},y=p?v*.5:a?e*.34:270*l,g=p?_*.56:190*l;i.save(),i.beginPath(),i.rect(c-y*.75,h-g,y*1.5,g*2),i.clip(),i.translate(c,h),i.rotate(-r.roll);let R=p?m:8.2*l,w=r.pitch*57.3;for(let H=-40;H<=40;H+=5){let W=(w-H)*R;if(p&&H&&H%10||Math.abs(W)>g*1.2)continue;let re=H?62*l:y*.7,z=34*l;if(i.setLineDash(H<0?[7,5]:[]),b(-re-z,W,-z,W),b(z,W,re+z,W),i.setLineDash([]),H){let X=H>0?6:-6;b(-re-z,W,-re-z,W+X),b(re+z,W,re+z,W+X),i.textAlign="left",i.fillText(Math.abs(H),re+z+6,W)}}i.restore(),i.beginPath(),i.arc(c,h,7*l,0,7),i.stroke(),b(c-18*l,h,c-7*l,h),b(c+7*l,h,c+18*l,h),b(c,h-7*l,c,h-14*l);let D=(H,W,re,z,X,Q)=>{i.save(),i.beginPath(),i.rect(H-90,h-g*.8,180,g*1.6),i.clip();let fe=Math.floor(W/re)*re;i.textAlign=X<0?"right":"left";for(let k=-6;k<=6;k++){let T=fe+k*re,Y=h+(W-T)/re*z;if(T<0||Math.abs(Y-h)<14*l)continue;let B=T/re%2===0;b(H,Y,H+X*(B?12:7),Y),B&&i.fillText(Math.round(T),H+X*17,Y)}i.restore(),i.textAlign=X<0?"right":"left";let ue=H+X*8,K=58*l;i.strokeRect(X<0?ue-K:ue,h-12*l,K,24*l),i.fillText(Math.round(W),H+X*16,h+1),i.textAlign="center",i.fillText(Q,H+X*(p?18:34)*l,h+g*.8+14)};c=u,h=f,D(c-y,r.spd*3.6,50,34*l,-1,"KM/S"),D(c+y,n.pos.y,50,34*l,1,"METRE");let $=(-r.yaw*57.3%360+360)%360,E=h-g-22*l;i.textAlign="center";for(let H=-30;H<=30;H+=5){let W=Math.round($/5)*5+H,re=c+(W-$)*5.2*l;b(re,E,re,E-(W%10?5:9)),W%10===0&&Math.abs(re-c)>33*l&&i.fillText(String((W%360+360)%360/10|0).padStart(2,"0"),re,E-18*l)}if(i.strokeRect(c-20*l,E-30*l,40*l,20*l),i.fillText(String(Math.round($)%360).padStart(3,"0"),c,E-19*l),i.textAlign="left",i.fillText(r.g.toFixed(1)+" G",c-y-74*l,h-g*.8-8),i.fillText(r.ab?"ART YAKICI":"GAZ %"+Math.round(r.thr*100),c-y-74*l,h+g*.8+36),p){let H=n.bore();c=(H.x+1)*e/2,h=(1-H.y)*t/2}let P=n.gates[r.next];if(P){let H=P.m.position.clone(),W=H.distanceTo(n.pos);H.applyMatrix4(n.camera.matrixWorldInverse);let re=H.z<0;H.applyMatrix4(n.camera.projectionMatrix);let z=H.x*e/2+e/2-c,X=-H.y*t/2+t/2-h;re||(z=-z,X=-X);let Q=p?v*.8:e*.4,fe=p?_*.7:t*.36,ue=!re||Math.abs(z)>Q||Math.abs(X)>fe;if(ue){let T=Math.max(Math.abs(z)/Q,Math.abs(X)/fe,.001);z/=T,X/=T}i.strokeStyle=i.fillStyle="#ffc04a",i.shadowColor="rgba(40,20,0,.9)";let K=c+z,k=h+X;ue?(i.save(),i.translate(K,k),i.rotate(Math.atan2(X,z)),i.beginPath(),i.moveTo(14,0),i.lineTo(-8,9),i.lineTo(-8,-9),i.fill(),i.restore()):i.strokeRect(K-13*l,k-13*l,26*l,26*l),i.textAlign="center",i.fillText(Math.round(W)+" m",K,k+27*l)}i.restore(),i.shadowBlur=0}function qd(i){i.customProgramCacheKey=()=>"panel3",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
roughnessFactor=clamp(roughnessFactor+.14*pKir+.12*pCiz-.04,.04,1.);`)},i.needsUpdate=!0}var fl=null,Vh=i=>{let e=document.createElement("canvas");e.width=256,e.height=208;let t=e.getContext("2d");i(t,256,208);let n=new ss(e);return n.colorSpace=Ot,n.anisotropy=4,n};function Sy(){if(fl)return fl;let i=(s,r,a=0,o={})=>new rn({color:s,roughness:r,metalness:a,...o}),e=Vh((s,r,a)=>{s.fillStyle="#050807",s.fillRect(0,0,r,a),s.fillStyle="#1d3a63",s.fillRect(14,14,r-28,(a-28)/2),s.fillStyle="#5a3a1c",s.fillRect(14,a/2,r-28,(a-28)/2),s.strokeStyle="#e8f2ff",s.lineWidth=2,s.beginPath(),s.moveTo(14,a/2),s.lineTo(r-14,a/2),s.stroke();for(let o=-3;o<=3;o++){if(!o)continue;let l=a/2-o*18;s.beginPath(),s.moveTo(r/2-22,l),s.lineTo(r/2+22,l),s.stroke()}s.strokeStyle="#ffd23a",s.lineWidth=4,s.beginPath(),s.moveTo(r/2-46,a/2),s.lineTo(r/2-14,a/2),s.lineTo(r/2,a/2+10),s.lineTo(r/2+14,a/2),s.lineTo(r/2+46,a/2),s.stroke(),s.fillStyle="#0b0f0d",s.fillRect(14,40,36,a-80),s.fillRect(r-50,40,36,a-80),s.fillStyle="#7dff9a",s.font="bold 13px monospace",s.fillText("420",17,a/2+5),s.fillText("9.8",r-47,a/2+5),s.strokeStyle="#3c4a44",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12),s.fillStyle="#9aa6a0";for(let o=0;o<5;o++)s.fillRect(28+o*44,0,16,5),s.fillRect(28+o*44,a-5,16,5)}),t=Vh((s,r,a)=>{s.fillStyle="#030605",s.fillRect(0,0,r,a),s.strokeStyle="#2fb35a",s.lineWidth=1.5;for(let o of[30,60,90])s.beginPath(),s.arc(r/2,a-30,o,Math.PI*1.12,Math.PI*1.88),s.stroke();s.strokeStyle="#1d5f35";for(let o=0;o<9;o++)s.beginPath(),s.moveTo(20+o*27,20),s.lineTo(10+o*29,a-20),s.stroke();s.fillStyle="#ff4d3a",s.beginPath(),s.moveTo(150,70),s.lineTo(158,84),s.lineTo(142,84),s.fill(),s.fillStyle="#ffd23a",s.beginPath(),s.moveTo(r/2,a-40),s.lineTo(r/2+8,a-24),s.lineTo(r/2-8,a-24),s.fill(),s.fillStyle="#7dff9a",s.font="bold 12px monospace",s.fillText("HDG 274",12,20),s.fillText("RNG 40",r-70,20),s.strokeStyle="#3c4a44",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12)}),n=Vh((s,r,a)=>{s.clearRect(0,0,r,a),s.strokeStyle="#7dffa0",s.fillStyle="#7dffa0",s.lineWidth=2.5,s.beginPath(),s.arc(r/2,a/2,10,0,7),s.stroke();for(let o=-2;o<=2;o++){let l=a/2+o*34;s.beginPath(),s.moveTo(r/2-70,l),s.lineTo(r/2-24,l),s.moveTo(r/2+24,l),s.lineTo(r/2+70,l),s.stroke()}s.font="bold 15px monospace",s.fillText("420",8,a/2+5),s.fillText("9800",r-50,a/2+5),s.fillText("274",r/2-14,18)});return fl={kask:i("#d8dbd6",.3,.05),vizor:i("#3a2c12",.06,.95,{envMapIntensity:1.8}),maske:i("#26282a",.55),hortum:i("#2f3330",.6),boyun:i("#4f5538",.9),tulum:i("#4d5439",.92),yelek:i("#3e4330",.85),kemer:i("#1d1e1b",.7),eldiven:i("#2c2721",.75),koltuk:i("#24272b",.6,.2),sari:i("#e8b51e",.45),panel:i("#1b1d20",.55,.15),siper:i("#121315",.75),ufuk:new Ut({map:e,toneMapped:!1}),harita:new Ut({map:t,toneMapped:!1}),hud:new Ut({map:n,transparent:!0,opacity:.85,blending:Dn,depthWrite:!1,toneMapped:!1,side:Jt}),cam:new rn({color:"#9fd8b0",transparent:!0,opacity:.12,roughness:.05,metalness:.2,depthWrite:!1,side:Jt})},fl}var Wh=(i,e)=>new Go(i,e,6,14);function Yd(i,e,t,n,s){let r=n.clone().sub(t),a=new Ze(Wh(s,Math.max(.01,r.length()-s*2)),e);return a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new N(0,1,0),r.normalize()),i.add(a),a}function Ey(i){let e=new St,t=(a,o,l)=>new N(a,o,l),n=(a,o,l,c,h)=>{let u=new Ze(a,o);return u.position.set(l,c,h),e.add(u),u};n(new Ti(.135,32,24),i.kask,0,0,0).scale.set(1,1.04,1.1),n(new Ps(.13,.012,8,32,Math.PI*1.2),i.kask,0,.005,.01).rotation.set(Math.PI/2+.25,0,Math.PI*.4),n(new Ti(.143,32,16,Math.PI/2-1.05,2.1,.95,.68),i.vizor,0,0,.005).scale.set(1,1.04,1.1);let s=n(new Kt(.04,.062,.085,18),i.maske,0,-.08,.125);s.rotation.x=Math.PI/2-.35,e.add(new Ze(new Tr(new Rs([t(0,-.1,.16),t(.05,-.2,.16),t(.1,-.33,.1),t(.12,-.42,.06)]),20,.016,8),i.hortum)),n(new Kt(.06,.07,.12,14),i.boyun,0,-.17,-.01),n(Wh(.16,.2),i.tulum,0,-.43,-.04).scale.set(1.12,1,.62),n(Wh(.165,.12),i.yelek,0,-.39,-.02).scale.set(1.16,.95,.68);for(let a of[-.085,.085]){let o=n(new sn(.045,.42,.02),i.kemer,a,-.4,.1);o.rotation.z=a>0?-.12:.12}n(new sn(.3,.04,.03),i.kemer,0,-.55,.09),n(new Kt(.035,.035,.02,16),i.koltuk,0,-.55,.11).rotation.x=Math.PI/2;for(let a of[-1,1]){let o=t(.2*a,-.3,-.03),l=t(.25*a,-.52,.14),c=t(.13*a,-.6,.32);Yd(e,i.tulum,o,l,.047),Yd(e,i.tulum,l,c,.042),n(new Ti(.045,12,10),i.eldiven,c.x,c.y,c.z+.02)}n(new sn(.32,.34,.12),i.koltuk,0,-.05,-.22);let r=n(new Ps(.06,.012,8,20,Math.PI),i.sari,0,.13,-.2);return r.rotation.x=-.3,n(new sn(.38,.5,.1),i.koltuk,0,-.48,-.26),e}function Ty(i){let e=new St,t=(r,a,o,l,c)=>{let h=new Ze(r,a);return h.position.set(o,l,c),e.add(h),h};t(new sn(.64,.26,.06),i.panel,0,0,0),t(new Yt(.17,.138),i.ufuk,-.15,-.01,-.031).rotation.y=Math.PI,t(new Yt(.17,.138),i.harita,.15,-.01,-.031).rotation.y=Math.PI;for(let r=0;r<6;r++)t(new Kt(.008,.008,.012,8),r%2?i.sari:i.kemer,-.05+r*.02,-.1,-.035).rotation.x=Math.PI/2;return t(new sn(.7,.035,.2),i.siper,0,.145,.06),t(new Yt(.13,.11),i.hud,0,.24,.03).rotation.set(-.25,Math.PI,0),t(new Yt(.15,.13),i.cam,0,.24,.031).rotation.set(-.25,Math.PI,0),e.rotation.x=.28,e}function Kd(i){let e=Sy(),t=[],n=[];i.updateMatrixWorld(!0);let s=new ht().copy(i.matrixWorld).invert(),r=new ht,a=new N;if(i.traverse(l=>{if(!l.isMesh)return;let c=l.material.name;if((c==="Helmet"||c==="Suit"||c==="Visor")&&n.push(l),c!=="Helmet")return;r.multiplyMatrices(s,l.matrixWorld);let h=l.geometry.attributes.position;for(let u=0;u<h.count;u++)t.push(a.fromBufferAttribute(h,u).applyMatrix4(r).clone())}),!t.length)return 0;t.sort((l,c)=>l.z-c.z);let o=[[t[0]]];for(let l=1;l<t.length;l++)t[l].z-t[l-1].z>.3&&o.push([]),o.at(-1).push(t[l]);for(let l of n)l.visible=!1;for(let l of o){let c=new Mn().setFromPoints(l),h=c.getCenter(new N),u=(c.max.x-c.min.x)/2/.135,f=Ey(e);f.position.copy(h),f.scale.setScalar(u),i.add(f);let d=Ty(e);d.position.copy(h).add(new N(0,-.33,.5).multiplyScalar(u)),d.scale.setScalar(u),i.add(d);for(let v of[f,d])v.traverse(_=>{_.isMesh&&(_.castShadow=_.material!==e.hud&&_.material!==e.cam,_.receiveShadow=!0)})}return o.length}var Vn=["KAAN","HURJET","HURKUS","KIZILELMA","AKINCI","TB2","ANKA3","AKSUNGUR"],it={gir:1.05,g0:2.8,gl:1.6};it.g1=it.g0+it.gl*4;it.muh=it.g1;it.ozl=it.muh+2.8;it.son=it.ozl+1.3;it.END=it.son+.9;var Et=(i,e,t)=>new N(i,e,t),vi=i=>new Ke(i),Ay={KAAN:{c:"#69737b",c2:"#535c64",hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,"KAAN",.62,"#cfd6da"],[16.6,1.25,"TUSA\u015E",.34,"#2a3035"]],ro:[4.7,14,.62],zik:1},HURJET:{c:"#b9bfc3",c2:"#8d969c",serit:["#b3182b",-.02,.1],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2],fs:.9,yan:[[8.2,-.42,"H\xDCRJET",.42,"#20262b"],[11.6,1.25,"TUSA\u015E",.28,"#20262b"]],ro:[3.1,8.5,.42]},HURKUS:{c:"#dcdedd",c2:"#c3c7c8",serit:["#b3182b",-.12,.16],burun:["#b3182b",1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,"H\xDCRKU\u015E",.3,"#20262b"]],ro:[3.6,4.75,.36]},KIZILELMA:{c:"#565d63",c2:"#444a50",hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,"KIZILELMA",.36,"#d9dee0"]],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},AKINCI:{c:"#c9ced1",c2:"#aab2b7",hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,"BAYRAKTAR AKINCI",.3,"#20262b"]],ro:[5.2,4.7,.34]},TB2:{c:"#cdd2d4",c2:"#b2b9bd",hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2,.06,"BAYRAKTAR TB2",.17,"#20262b"]],ro:[4.6,2.72,.17]},ANKA3:{c:"#4c545b",c2:"#3d444a",hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},AKSUNGUR:{c:"#d5d8d8",c2:"#b9bfc1",hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,"AKSUNGUR",.3,"#20262b"],[11.7,1.02,"TUSA\u015E",.2,"#20262b"]],ro:[7.6,4.95,.3]}};function wy(i,[e,t,n,s],r){let a=Ay[i],o=Math.max(e,t)+1,l=t+1+2*n,c=r/o,h=bn(i.length*31+i.charCodeAt(0));return Sn(r,Math.round(l*c),u=>{u.scale(c,c);let f=(m,b)=>[e/2+.5-m,b+.5],d=(m,b)=>[m+.5,t+1+s-b],v=(m,b)=>[t+.5-m,t+1+n+s-b];u.fillStyle=a.c,u.fillRect(0,0,o,l);let _=(m,b,y=.018,g=.5)=>{u.strokeStyle=`rgba(16,20,24,${g})`,u.lineWidth=Math.max(y,1.15/c),u.beginPath(),b.forEach((R,w)=>u[w?"lineTo":"moveTo"](...m(...R))),u.stroke()};for(let m=0;m<150;m++){let b=h()*o,y=h()*(t+1),g=.02+.05*h();u.fillStyle=h()<.5?`rgba(255,255,255,${g})`:`rgba(0,0,0,${g})`,u.fillRect(b,y,.3+h()*1.2,.3+h()*1)}for(let m=0;m<900;m++){let b=h()*o,y=h()*l,g=.1+h()*.8,R=u.createRadialGradient(b,y,0,b,y,g),w=h()<.5?"255,255,255":"0,0,0";R.addColorStop(0,`rgba(${w},${.015+.035*h()})`),R.addColorStop(1,`rgba(${w},0)`),u.fillStyle=R,u.fillRect(b-g,y-g,2*g,2*g)}for(let m=0;m<420;m++){let b=h()<.6,y=h()*o,g=b?h()*t:t+1+h()*2*n,R=.2+h()*1.3,w=.04+.1*h(),D=b?0:g<t+1+n?R:-R,$=u.createLinearGradient(y,g,y+D,b?g+R:g);$.addColorStop(0,`rgba(24,22,20,${w})`),$.addColorStop(1,"rgba(24,22,20,0)"),u.fillStyle=$,b?u.fillRect(y,g,.012+h()*.04,R):u.fillRect(Math.min(y,y+D),g,R,.012+h()*.035)}let p=u.createLinearGradient(e/2-.9,0,e/2+1.9,0);if(p.addColorStop(0,a.c2+"00"),p.addColorStop(.5,a.c2),p.addColorStop(1,a.c2+"00"),u.fillStyle=p,u.fillRect(e/2-.9,1.5,2.8,t),a.burun){u.fillStyle=a.burun[0],u.fillRect(0,0,o,.5+a.burun[1]);for(let m of[d,v]){let b=m(-1,s),y=m(a.burun[1],s-n);u.fillRect(Math.min(b[0],y[0]),b[1],Math.abs(b[0]-y[0]),n)}}if(a.serit)for(let m of[d,v])u.fillStyle=a.serit[0],u.beginPath(),[[.2,a.serit[1]],[t*.6,a.serit[1]+a.serit[2]],[t,a.serit[1]+1.1],[t,a.serit[1]+.85],[t*.6,a.serit[1]-a.serit[2]*.8],[.2,a.serit[1]-a.serit[2]*.7]].forEach((b,y)=>u[y?"lineTo":"moveTo"](...m(...b))),u.fill();for(let m of[d,v]){if(a.fin){let[b,y]=m(...a.fin),g=a.fs,R=g*.66;u.save(),u.translate(b,y),u.fillStyle="#c8102e",u.fillRect(-g/2,-R/2,g,R),zh(u,-g*.05,0,g*.18,"#fff","#c8102e"),u.restore()}for(let[b,y,g,R,w]of a.yan)u.save(),u.translate(...m(b,y)),u.fillStyle=w,u.font='700 100px "Arial Narrow",Arial,sans-serif',u.scale(R/100,R/100),u.textAlign="center",u.textBaseline="middle",u.fillText(g,0,0),u.restore();if(a.elma){let[b,y]=m(a.elma[0],a.elma[1]),g=a.elma[2];u.fillStyle="#c8202e",u.beginPath(),u.arc(b-g*.28,y,g*.62,0,7),u.arc(b+g*.28,y,g*.62,0,7),u.fill(),u.strokeStyle="#c8202e",u.lineWidth=g*.16,u.beginPath(),u.moveTo(b,y-g*.4),u.lineTo(b+g*.18,y-g*1.05),u.stroke()}}for(let m of[1,-1])Ds(u,f(m*a.ro[0],a.ro[1]),a.ro[2])})}var Us="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}",Xh="uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}";function Zd(i){let e=new Cn,t=new Bt(32,1,.1,3e4),n={uTop:{value:vi("#123")},uHor:{value:vi("#456")},uSun:{value:Et(0,1,0)},uSunC:{value:vi("#fff")},uT:{value:0},uCir:{value:0}},s=new Ze(new Ti(2e4,40,24),new bt({side:vn,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uCir;${Us}${Xh}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-9,e.add(s);let r=pi(Ir(i?500:1100,15e3,5,-.02));e.add(r);let a={...n,uK:{value:0},uOff:{value:new Ce},uA:{value:vi("#000")},uB:{value:vi("#fff")},uEye:{value:Et(0,0,0)},uFog:{value:4e-4},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0},uHalka:{value:Et(0,0,0)},uDz:{value:0}},o=new Er(18e3,64);o.rotateX(-Math.PI/2);let l=new Ze(o,new bt({uniforms:a,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater,uDz;uniform vec3 uHalka;${Us}${Xh}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,l.renderOrder=-8,e.add(l);let c=new St;e.add(c),[[5200,520,.62,0],[3600,330,.4,40]].forEach(([M,x,S,U])=>{let I=[],J=[],de=bn(9+U),xe=Array.from({length:7},()=>de()*6.28);for(let Ge=0;Ge<=360;Ge++){let at=Ge/360*Math.PI*2,yt=0;for(let Rt=0;Rt<7;Rt++)yt+=Math.sin(at*(3+Rt*Rt*1|0)+xe[Rt])/(1+Rt*.8);let pt=x*(.45+.24*yt);I.push(Math.cos(at)*M,-60,Math.sin(at)*M,Math.cos(at)*M,Math.max(10,pt),Math.sin(at)*M),Ge<360&&J.push(Ge*2,Ge*2+1,Ge*2+2,Ge*2+1,Ge*2+3,Ge*2+2)}let _e=new Pt;_e.setAttribute("position",new nt(I,3)),_e.setIndex(J);let Ne=new Ze(_e,new bt({side:2,uniforms:{...n,uA:a.uA,f:{value:S}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${Us}${Xh}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));Ne.renderOrder=-7,c.add(Ne)});let h=new an("#fff",3),u=new ti("#9ab","#543",.6),f=new an("#9bd",.6),d=new ni("#ff8a3c",0,70,1.7);e.add(h,h.target,u,f,d),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160}),h.shadow.bias=-5e-4,h.shadow.normalBias=.03;let v=new Ze(new Yt(60,60),new qo({opacity:.55}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,e.add(v);let _={},p={},m=new Set,b=[],y=[],g={scene:e,camera:t,ready:!1,fade:0,mode:0,hud:"",sah:"",kilit:0,uzak:0},R=M=>M.replace(/\.?\d{3}$/,""),w=Et(1,0,0),D=new ln,$=M=>{let x={g:new St,n:{},prop:[],disc:[],r:M};return M.traverse(S=>{let U=R(S.name);x.n[U]??=S,/^Prop[LR]?$/.test(U)&&x.prop.push(S),/Disc/.test(S.name)&&S.isMesh&&x.disc.push(S),S.userData.p0=S.position.clone(),S.userData.q0=S.quaternion.clone(),S.userData.v0=S.visible}),x.g.add(M),x.g.visible=!1,x},E=M=>M.r.traverse(x=>{let S=x.userData;S.p0&&(x.position.copy(S.p0),x.quaternion.copy(S.q0),x.visible=S.v0)}),P={KAAN:[[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7],HURJET:[[[0,0,-6.1]],.35,5],KIZILELMA:[[[0,.02,-6.4]],.38,5.5]},H=M=>{let x=P[M.r.name];if(x){M.fm=Fh(),M.alev=[];for(let[S,U,F]of x[0])for(let[I,J]of[[1,1],[.62,.66]]){let de=new Kt(x[1]*I,x[1]*.22*I,x[2]*J,28,20,!0);de.translate(0,-x[2]*J/2,0);let xe=new Ze(de,M.fm);xe.rotation.x=Math.PI/2,xe.position.set(S,U,F),xe.renderOrder=5,M.g.add(xe),M.alev.push(xe)}}},W=M=>{let x=$(_[M].r.clone(!0)),S=[];x.r.traverse(F=>S.push(F));let U=0;return _[M].r.traverse(F=>{let I=S[U++].userData;I.p0=F.userData.p0.clone(),I.q0=F.userData.q0.clone(),I.v0=F.userData.v0}),E(x),H(x),g.prep(Vn.indexOf(M)),x},re=M=>(p[M]||(p[M]=W(M),e.add(p[M].g)),p[M].g.visible=!0,fe(p[M],1),p[M]);g.load=new fs().loadAsync("assets/filo.glb?v=9d6a3e80").then(M=>{let x=M.scene;Dr(x),x.traverse(S=>{if(!S.isMesh)return;let U=S.material;S.castShadow=S.receiveShadow=!0,m.add(U),U.userData.e===void 0&&(U.userData.e=1),U.name==="Glass"&&(S.castShadow=!1,S.renderOrder=3,U.transparent=!0,U.opacity=.45,U.depthWrite=!1,U.side=Jt,U.userData.e=2.4),U.name==="Disc"&&(S.castShadow=S.receiveShadow=!1,S.renderOrder=4,U.transparent=!0,U.depthWrite=!1,U.side=Jt,U.opacity=.13),/^Nozzle/.test(U.name)&&(U.side=Jt),(U.name==="Dark"||U.name==="Cockpit"||U.name==="Tub")&&(U.side=Jt),/^Nav|Beacon|Form/.test(U.name)&&(S.castShadow=!1)});for(let S of m)/^Body_/.test(S.name)&&qd(S),S.name==="Beacon"&&b.push(S),S.name==="Form"&&y.push(S);return[...x.children].forEach(S=>{Kd(S);let U=_[S.name]=$(S);e.add(U.g),H(U)}),z(),g.ready=!0,g}),g.prep=M=>{let x=Vn[M],S=_[x];S.tex||(S.tex=wy(x,S.r.userData.a,i?1024:2048),S.tex.flipY=!1,S.r.traverse(U=>{U.isMesh&&/^Body/.test(U.material.name)&&(U.material.map=S.tex,U.material.color.set("#fff"),U.material.roughness=.5,U.material.metalness=.22,U.material.needsUpdate=!0)}))};function z(){let M=Sn(512,i?2048:3696,(x,S,U)=>{let F=S/32,I=bn(3);x.scale(F,U/231),x.fillStyle="#33373b",x.fillRect(0,0,32,231);for(let J=0;J<2600;J++)x.fillStyle=`rgba(${I()<.5?"0,0,0":"170,175,180"},${.03+.06*I()})`,x.fillRect(I()*32,I()*231,.2+I()*2,.2+I()*3);x.fillStyle="rgba(235,235,225,.85)",x.fillRect(1.2,0,.18,231),x.fillRect(17,44,.18,180);for(let J=2;J<215;J+=6)x.fillRect(7.85,J,.3,3.6);x.strokeStyle="rgba(235,235,225,.8)",x.lineWidth=.22;for(let J of[66,92,118,144,170,196])x.beginPath(),x.ellipse(8,J,4.2,4.2,0,0,7),x.stroke(),x.font="700 3px Arial",x.fillText(String((J-40)/26|0),11.6,J+5);x.save(),x.translate(22.5,18),x.rotate(Math.PI),x.font='700 7px "Arial Narrow",Arial',x.textAlign="center",x.fillText("L400",0,0),x.restore()});M.flipY=!1,_.ANADOLU.r.traverse(x=>{x.isMesh&&x.material.name==="ShipDeck"&&(x.material.map=M,x.material.color.set("#fff"),x.material.needsUpdate=!0)}),_.ANADOLU.g.position.y=20}g.ucak=M=>{let x=W(M);x.g.visible=!0,x.g.rotation.order="YXZ";let S=x.g,U=!0;return S.burn=(F,I)=>{x.fm&&(x.fm.uniforms.uP.value=F,x.fm.uniforms.uT.value=I,x.alev.forEach(J=>J.visible=U&&F>.01)),x.prop.forEach((J,de)=>J.rotation.z=(de?-1:1)*I*30),x.disc.forEach(J=>J.visible=U)},S.show=F=>{U=F,x.r.visible=F,x.alev&&x.alev.forEach(I=>I.visible=F&&I.visible)},S.kontrol=(F,I)=>Q(x,F,0,I,F*.4),S.ic=F=>{x.n.Canopy&&(x.n.Canopy.visible=!F)},fe(x,1,M==="AKINCI"||M==="AKSUNGUR"),S};let X=(M,x)=>{M&&M.quaternion.copy(M.userData.q0).multiply(D.setFromAxisAngle(w,x))},Q=(M,x,S,U,F)=>{let I=M.n;if(I.AilL)X(I.AilL,x),X(I.AilR,-x);else if(I.ElevL&&!I.StabL&&M.r.name==="ANKA3"){X(I.ElevL,U+x),X(I.ElevR,U-x);return}X(I.FlapL,-S),X(I.FlapR,-S);for(let J of["StabL","StabR","ElevL","ElevR","Elev"])X(I[J],U);X(I.CanardL,-U*.8),X(I.CanardR,-U*.8);for(let J of["Rud","RudL","RudR"])X(I[J],F)},fe=(M,x,S=!1)=>{let U=M.n;X(U.GearN0,-x*1.6);for(let[F,I]of[["GearM0",1],["GearM1",-1]]){let J=U[F];J&&(S?X(J,-x*1.6):(J.quaternion.copy(J.userData.q0),J.rotateZ(-I*x*1.5)))}for(let F of["GearN0","GearM0","GearM1"])U[F]&&(U[F].visible=x<.98)},ue=(M,x)=>X(M.n.Canopy,x*(M.r.name==="HURKUS"?1.25:-.62)),K=(M,x)=>{M.n.DoorL.rotation.z=x*1.75,M.n.DoorR.rotation.z=-x*1.75},k=(M,x,S)=>{M.prop.forEach((U,F)=>U.rotation.z=(F?-1:1)*S*x),M.disc.forEach(U=>{U.visible=x>8,U.material.opacity=.13})},T=(M,x,S)=>{M.aci=(M.aci||0)+S*x*34,M.prop.forEach((U,F)=>U.rotation.z=(F?-1:1)*M.aci),M.disc.forEach(U=>{U.visible=x>.35,U.material.opacity=.13*Math.min(1,x)})},Y=(M,x,S)=>{let U=M.fm.uniforms;U.uP.value=x,U.uT.value=S,M.alev.forEach(F=>F.visible=x>.01);for(let F of["Burner","BurnerL"])M.n[F]&&(M.n[F].material.emissive.set("#ff5a14"),M.n[F].material.emissiveIntensity=.3+x*5)},B=(M,x)=>{let S=M.g.rotation;M.rz!==void 0&&x>0?(M.vr=pe(M.vr,(S.z-M.rz)/x,.12),M.vp=pe(M.vp,(S.x-M.rx)/x,.12)):M.vr=M.vp=0,M.rz=S.z,M.rx=S.x,Q(M,At(-M.vr*.55,-.38,.38)+(M.ail||0),M.flap||0,At(-M.vp*1.1,-.32,.32)+(M.el||0),(M.rud||0)+At(M.vr*.12,-.15,.15))},q=Et(0,0,0),te=Et(0,0,0),ge=Et(0,0,0),j=Et(0,0,0),O=new ht,ve=Et(0,0,0),we=()=>innerHeight*(t.userData.pr||1)*.5/Math.tan(t.fov*Math.PI/360),Ee=(M,x)=>x.set(58*Math.cos(M),26*Math.sin(2*M),9*Math.sin(M)),Z=(M,x)=>x.set(-58*Math.sin(M),52*Math.cos(2*M),9*Math.cos(M)).normalize(),oe=M=>{Z(M,q);let x=Math.cos(M);return te.set(-q.y,q.x,0).multiplyScalar(x*1.6).add(ge.set(0,0,Math.pow(Math.abs(Math.sin(M)),2)*.95+.05)).addScaledVector(q,-te.dot(q)).normalize(),ve.crossVectors(te,q).normalize(),O.makeBasis(ve,te,q)},Re=M=>{oe(M),Ee(M,j)},Te=70,he=M=>{let x=Math.cos(M),S=Math.sin(M);j.set(0,Te*(1-x),Te*S),q.set(0,S,x),te.set(0,x,-S),ve.crossVectors(te,q),O.makeBasis(ve,te,q)},Le=new bt({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}",fragmentShader:"varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}"}),Ue=(M,x)=>{let S=[],U=[],F=[],I=bn(4);for(let xe=0;xe<3;xe++)for(let _e=0;_e<x;_e++){let Ne=_e/x*Math.PI*2;M(Ne),j.addScaledVector(ve,[2.6,0,-2.6][xe]).addScaledVector(q,-7),S.push(j.x+(I()-.5)*.5,j.y+(I()-.5)*.5,j.z+(I()-.5)*.5),U.push(...xe===1?[.93,.94,.96]:[.8,.035,.06]),F.push(Ne,I())}let J=new Pt;J.setAttribute("position",new nt(S,3)),J.setAttribute("color",new nt(U,3)),J.setAttribute("a",new nt(F,2));let de=new Hi(J,Le.clone());return de.frustumCulled=!1,de.renderOrder=2,de.visible=!1,e.add(de),de},C=Ue(Re,i?700:1500),A=Ue(he,i?500:1e3),ie=(M,x)=>{M.visible=!0,M.material.uniforms.uA.value=x%(Math.PI*2)+Math.PI*2,M.material.uniforms.uH.value=we()},Ae=new Ze(new Er(60,60,Math.PI/2-.95,1.9),new bt({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:n.uT,uI:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}"}));Ae.rotation.x=Math.PI/2,e.add(Ae);let be=new Ze(new Yt(260,260),new bt({transparent:!0,depthWrite:!1,side:2,blending:Dn,uniforms:{uT:n.uT,uI:{value:0}},vertexShader:"varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));be.rotation.x=-Math.PI/2,be.position.y=-1.1,e.add(be);let me=new St;e.add(me);let Ve=new rn({color:"#b9bcb8",roughness:.8,emissive:"#8a8a86",emissiveIntensity:.8}),Ie=new St;me.add(Ie),[[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(M=>{let x=new Ze(new sn(M[0],M[1],M[2]),Ve);x.position.set(M[3],M[4],M[5]),x.castShadow=x.receiveShadow=!0,Ie.add(x)});let We=bn(12),qe=new fi(new Vo(1,1),new rn({color:"#3b4426",roughness:1}),i?160:320);for(let M=0;M<qe.count;M++){let x=We()*6.28,S=66+We()*150,U=.7+We()*1.9;qe.setMatrixAt(M,O.makeScale(U*1.2,U,U*1.2).setPosition(Math.cos(x)*S,U*.5,Math.sin(x)*S))}qe.castShadow=!0,qe.frustumCulled=!1,me.add(qe);let Ye=new bt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},uSu:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float k,uSu;${Us}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6)*(1.-uSu);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);c=mix(c,vec3(.86,.9,.94)*(.7+.25*f),uSu);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}),ae=[0,1,2].map(()=>{let M=new Ze(new Yt(1,1),Ye.clone());return M.renderOrder=6,M.visible=!1,e.add(M),M}),ct=(M,x,S,U,F=0)=>{let I=ae[M];if(I.visible=S>0&&S<1,!I.visible)return;let J=I.material.uniforms;J.k.value=S,J.uSu.value=F;let de=pe(U*.22,U,Math.sqrt(S));I.scale.set(de,de,1),I.position.copy(x),I.position.y+=de*.36},He=240,je=new Pt;{let M=new Float32Array(He*3),x=new Float32Array(He),S=new Float32Array(He*3),U=bn(77);for(let F=0;F<He;F++)x[F]=F/(He-1),S[F*3]=U(),S[F*3+1]=U(),S[F*3+2]=U();je.setAttribute("position",new Ht(M,3)),je.setAttribute("u",new Ht(x,1)),je.setAttribute("r",new Ht(S,3))}let Je=new bt({transparent:!0,depthWrite:!1,uniforms:{A:{value:Et(0,0,0)},B:{value:Et(0,0,1)},uC:{value:vi("#fff")},uW:{value:1},uS:{value:2},uAl:{value:.5},uH:{value:800}},vertexShader:"attribute float u;attribute vec3 r;uniform vec3 A,B;uniform float uW,uS,uH;varying float v;void main(){float o=1.-u;vec3 q=mix(A,B,u)+(r-.5)*uS*(.12+o*o*1.8)+vec3(0.,o*o*uS*.25,0.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;v=u;gl_PointSize=clamp(uW*(.6+o*2.4)*uH/-m.z,1.,260.);}",fragmentShader:"uniform vec3 uC;uniform float uAl;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*uAl*smoothstep(0.,.35,v)*(.4+.6*v);if(a<.004)discard;gl_FragColor=vec4(uC*(1.05-.2*gl_PointCoord.y),a);}"}),Fe=[0,1,2,3].map(()=>{let M=new Hi(je,Je.clone());return M.frustumCulled=!1,M.visible=!1,M.renderOrder=2,e.add(M),M}),et=(M,x,S,U="#fff",F=1,I=2,J=.5)=>{let de=Fe[M];de.visible=J>.005;let xe=de.material.uniforms;xe.A.value.copy(x),xe.B.value.copy(S),xe.uC.value.set(U),xe.uW.value=F,xe.uS.value=I,xe.uAl.value=J,xe.uH.value=we()},mt=new Ze(new Kt(1.1,3.7,7.5,56,8,!0).rotateX(Math.PI/2),new bt({transparent:!0,depthWrite:!1,side:2,uniforms:{uK:{value:0},uT:n.uT},vertexShader:"varying vec2 q;varying vec3 n,vv;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 q;varying vec3 n,vv;uniform float uK,uT;${Us}void main(){float f=fb(vec2(q.x*16.,q.y*3.-uT*7.));float e=pow(1.-abs(dot(n,vv)),1.4);float a=uK*smoothstep(0.,.3,q.y)*smoothstep(1.,.55,q.y)*(.3+.7*f)*(.35+e);gl_FragColor=vec4(vec3(.96,.97,1.),a*.8);}`}));mt.renderOrder=4,mt.visible=!1,e.add(mt);let wt=new St;{let M=new rn({color:"#8d959b",roughness:.6}),x=new rn({color:"#2d3237",roughness:.7}),S=(F,I,J,de,xe,_e,Ne=M)=>{let Ge=new Ze(new sn(F,I,J),Ne);Ge.position.set(de,xe,_e),Ge.castShadow=!0,wt.add(Ge)};S(5,2.4,20,0,.5,-1),S(3.6,2.2,6,0,2.8,-3),S(3.8,.35,6.4,0,4,-3,x),S(.25,4.5,.25,0,6,-3.6,x),S(2.4,.2,.2,0,7.6,-3.6,x);let U=new Ze(new ma(3.5,6,4).rotateY(Math.PI/4).rotateX(Math.PI/2),M);U.scale.set(.72,.48,1),U.position.set(0,.6,12),wt.add(U)}e.add(wt),wt.visible=!1;let tt=new St;{tt.add(new Ze(new Kt(.12,.12,.9,12),new rn({color:"#c9c19a",roughness:.6})));let M=new Ze(new ma(1.4,.8,16,1,!0),new rn({color:"#e8742c",roughness:.8,side:2}));M.position.y=3.4,tt.add(M),tt.add(new Ze(new Kt(.01,1.2,3,8,1,!0),new Ut({color:"#ddd",wireframe:!0})).translateY(1.6))}e.add(tt),tt.visible=!1;let ke={KAAN:{t:"#12275c",h:"#d08a68",s:[.8,.13,.5],sc:"#ffc394",i:4.2,z:2,a:"#2a3566",b:"#f3ab8c",y:-420,f:9e-5,st:.5,e:.95,hm:1.5,cir:.3},HURJET:{t:"#0f4c9e",h:"#8fc0e6",s:[.45,.62,.64],sc:"#fff4dc",i:4,z:3,a:"#4d5b2d",b:"#a89a5e",y:-320,f:22e-5,st:0,e:.8,hm:1.3,cir:.55,dag:1},HURKUS:{t:"#3d6ca8",h:"#f3c08a",s:[.8,.2,.42],sc:"#ffd29a",i:4.2,z:3,a:"#39451f",b:"#8d8a4a",y:0,f:3e-4,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},KIZILELMA:{t:"#2a4a78",h:"#e8a878",s:[.74,.22,.5],sc:"#ffc896",i:4.6,z:1,a:"#04222f",b:"#e9ddd0",y:0,f:22e-5,st:0,e:.9,hm:1.4,cir:.7,gemi:1},AKINCI:{t:"#061a44",h:"#7fb2de",s:[.55,.45,-.55],sc:"#fff2dc",i:4.2,z:2,a:"#5f7da6",b:"#f4f3ee",y:-900,f:9e-5,st:.25,e:.7,hm:1.1,cir:0},TB2:{t:"#4a7fb5",h:"#d8c9a8",s:[-.5,.5,.5],sc:"#ffeac4",i:3.8,z:3,a:"#5a5a30",b:"#b59f68",y:-700,f:22e-5,st:0,e:.7,hm:1.2,cir:.5},ANKA3:{t:"#03060d",h:"#16263d",s:[.5,.55,-.6],sc:"#8fb0e8",i:2.8,z:2,a:"#04070f",b:"#1c2a42",y:-500,f:18e-5,st:1,e:.6,hm:.9,cir:0},AKSUNGUR:{t:"#205a9c",h:"#b8d4e6",s:[0,1,0],sc:"#fff",i:3,z:1,a:"#052a3c",b:"#e8eef0",y:-260,f:2e-4,st:0,e:.6,hm:1,cir:.5}},V={t:"#1d3566",h:"#e9a173",s:[.75,.1,-.62],sc:"#ffb37a",i:3.6,z:3,a:"#3a4220",b:"#8a7f4a",y:0,f:3e-4,st:.12,e:.7,hm:.9,cir:.5,pist:1,dag:1},Be={t:"#2f68ac",h:"#bcd6ec",s:[.5,.6,.5],sc:"#fff3df",i:4,z:3,a:"#45522a",b:"#9c925a",y:0,f:3e-4,st:0,e:.75,hm:1.25,cir:.5,pist:1,dag:1},Oe={t:"#22305e",h:"#f08a4e",s:[-.8,.08,.5],sc:"#ff9a58",i:3,z:3,a:"#2f3a1c",b:"#7d6f40",y:0,f:35e-5,st:.25,e:.6,hm:.8,cir:.6,pist:1,dag:1},ot={t:"#1e5a9e",h:"#b7d3ea",s:[.4,.7,.5],sc:"#fff6e8",i:4,z:1,a:"#063247",b:"#eef3f5",y:-260,f:2e-4,st:0,e:.8,hm:1.2,cir:.5},Qe={t:"#02050f",h:"#10203d",s:[-.4,.35,.6],sc:"#a9c0ff",i:1.5,z:2,a:"#0b1426",b:"#41557a",y:-800,f:12e-5,st:1,e:.35,hm:.55,cir:0},Lt=[[-.35,"#02040c","#0a1426","#7f9fd8",.9,1],[-.08,"#0b1636","#3a2c48","#ff8a5a",1,.7],[.04,"#24407a","#f08a4e","#ff9a58",2.6,.15],[.22,"#2f68ac","#f0c79a","#ffd9a8",3.8,0],[.6,"#1a56a6","#a9cde8","#fff4e2",4.2,0]],Dt="",zt=0,lt=0,G=0,Se=0,De=0,vt=vi(),ut=vi(),en=Et(0,0,0),Nn=(M,x)=>{let S={...ke[M],...x};n.uTop.value.set(S.t),n.uHor.value.set(S.h),n.uSunC.value.set(S.sc),h.color.set(S.sc),h.intensity=S.i,en.set(...S.s).normalize(),n.uCir.value=S.cir,a.uK.value=S.z,a.uA.value.set(S.a),a.uB.value.set(S.b),a.uFog.value=S.f,l.position.y=S.y,r.material.uniforms.uI.value=S.st,r.visible=S.st>0,u.intensity=S.hm,u.color.set(S.t).lerp(vi("#fff"),.35),u.groundColor.set(S.b).multiplyScalar(.55),f.intensity=.55,f.position.set(-S.s[0],.35,-S.s[2]),f.color.set(S.h),a.uPist.value=S.pist||0,a.uGemi.value=S.gemi||0,a.uAtis.value=0,a.uKrater.value=0,a.uHalka.value.set(0,0,0),a.uDz.value=0,c.visible=!!S.dag,c.position.y=S.y,v.visible=!!S.pist,v.position.y=.02,Se=S.st>.6,s.visible=l.visible=!0,e.background=null,An.visible=kt.visible=Ft.visible=!1,ft.visible=!0,v.material.opacity=.55;for(let F of[...Vn,"ANADOLU"])_[F].g.visible=F===M||F==="ANADOLU"&&!!S.gemi;for(let F in p)p[F].g.visible=!1;for(let F of[C,A,Ae,be,me,mt,wt,tt,...ae,...Fe])F.visible=!1;d.intensity=0,d.color.set("#ff8a3c");for(let F of m)F.envMapIntensity=F.userData.e*S.e;zt=lt=0,De=0;let U=_[M];E(U),U.uu=U.rz=void 0,U.ail=U.flap=U.el=U.rud=0,U.g.position.set(0,0,0),U.g.rotation.set(0,0,0,"YXZ"),M!=="TB2"&&fe(U,1,M==="AKINCI"||M==="AKSUNGUR"),U.alev&&Y(U,0,0)},jt=(M,x,S,U,F,I,J)=>{t.up.set(0,1,0),t.position.set(M,Math.max(x,l.position.y+.7),S),t.lookAt(U,F,I),t.fov=J},_t=(M,x,S,U=0,F=0,I=0,J=32)=>jt(U+Math.sin(M)*Math.cos(x)*S,F+Math.sin(x)*S,I+Math.cos(M)*Math.cos(x)*S,U,F,I,J),Mt=(M,x,S)=>Math.sin(Math.PI*se(M,x,S)),ze=(M,x)=>hn(M,x),yi=(M,x,S,U,F)=>{let I=se(x,F.k0,F.k1),J=F.vr*(Math.pow(I,1.15)+Math.max(0,x-F.k1)*.8);lt+=U*J+Math.max(0,x-(M.uu??x))*F.L*(x>F.k0?1:0),M.uu=x;let de=Math.pow(se(x,F.k1,1),1.5)*F.h,xe=Me(se(x,F.k1-.07,F.k1+.03))*F.b*(1-.35*se(x,.85,1));return M.g.position.set(0,F.y+de+(de<.05&&I>0?Math.sin(S*31)*.006:0)+Math.sin(xe)*F.mg*(1-se(de,0,3)),0),M.g.rotation.set(-xe,0,.03*Math.sin(S*.8)*se(de,2,20),"YXZ"),fe(M,Me(se(x,F.k1+.1,F.k1+.25)),F.geri),M.flap=(F.fl??.3)*(1-Me(se(x,F.k1+.2,F.k1+.35))),{v:J,h:de}},ai=(M,x,S,U,F)=>{let I=F.td,J=se(x,0,I),de=F.H*Math.pow(1-J,1.4),xe=x<I?F.va:F.va*(1-Me(se(x,I,I+.36)));lt+=U*xe+Math.max(0,x-(M.uu??x))*F.L*(xe/F.va),M.uu=x;let _e=x<I?pe(.02,F.b,Me(se(x,I-.14,I))):F.b*(1-Me(se(x,I+.03,I+.13)));M.g.position.set(0,F.y+de+Math.sin(_e)*F.mg*(1-se(de,0,3)),0),M.g.rotation.set(-_e,0,.05*Math.sin(S*.9)*(1-J),"YXZ"),fe(M,1-Me(se(x,0,.12)),F.geri),M.flap=.45*(1-Me(se(x,.88,1))),d.color.set("#fff3dc"),d.position.set(0,F.y+de-.6,F.on),d.intensity=x<I+.25?70:0;let Ne=.5*Mt(x,I-.005,I+.14);for(let[Ge,at]of[[0,F.gx],[1,-F.gx]])et(Ge,ge.set(at,.4,-F.mg-9),j.set(at,.3,-F.mg),"#cfcfcf",1.1,1.6,Ne);return{v:xe,h:de,yer:x>=I}},L=M=>Math.round(M*3.6)+" km/sa",ne=(M,x,S,U,F)=>{let I=x>.4&&x<.86;if(g.mode=I?3:0,g.kilit=I?.35+.65*Me(se(x,.46,.54)):0,M.g.visible=!I,me.visible=I,g.uzak=Math.max(1-Math.abs(x-.4)/.025,1-Math.abs(x-.86)/.025,0),l.position.y=I?0:-700,a.uAtis.value=I?1:0,a.uFog.value=I?12e-5:22e-5,!I)return lt+=F*36,k(M,30,S),M.g.position.set(0,Math.sin(S*.6)*.12,0),M.g.rotation.set(-.03,0,-.12+.05*Math.sin(S*.4),"YXZ"),M.n.Goz.rotation.y=.4*Math.sin(S*.7),x<.5?_t(ze(x,[[0,1],[.25,.2],[.4,.12]]),ze(x,[[0,.22],[.25,-.08],[.4,-.16]]),ze(x,[[0,13.5],[.25,9],[.36,3.4],[.4,1]])*(x<.34?U:1),0,ze(x,[[0,.1],[.3,-.1],[.38,-.46]]),ze(x,[[0,0],[.28,.6],[.38,1.95]]),34):_t(2.6+.2*se(x,.86,1),.2,12.5*U,0,.1,0,34),x<.3?"Burnun alt\u0131ndaki kamera d\xF6n\xFCyor":"Kamera g\xF6r\xFCnt\xFCs\xFCne ge\xE7iliyor";zt=lt=0;let J=.06*S+x*1.2,de=se(x,.64,.84),xe=de>0;return _t(J,.62,430,0,1.5,0,pe(13,7,Me(se(x,.42,.56)))*(U>1?1.5:1)),t.position.x+=Math.sin(S*2.3)*.25,t.position.y+=Math.sin(S*3.1)*.2,Ie.visible=!xe,a.uKrater.value=Me(se(de,0,.25)),ct(0,ge.set(0,0,0),de,62),g.parla=xe?Math.max(0,1-de/.09):0,xe?"\u0130sabet":x>.54?"Lazerle i\u015Faretlendi":"Hedef aran\u0131yor"},ce=0,le=9,ee=()=>Me(At(le/1.2)),ye=(M,x)=>pe(M,x,ee()),$e={KAAN:["Gece pisti",{...Oe,t:"#0a1230",h:"#c2603a",sc:"#ff8a50",i:1.6,st:.5,hm:.45},(M,x,S,U,F)=>{fe(M,0),M.g.position.set(0,2.3,0),ue(M,0);let I=.55+.2*Math.sin(S*1.7)*Math.sin(S*.9);return Y(M,I*.6,S),d.color.set("#ff7a30"),d.position.set(0,2.6,-12),d.intensity=90+60*I,_t(ye(3.05,2.55)-1.6*Me(x)+.04*Math.sin(S*.13),ye(.02,.05)+.06*x,ye(24,34)*U+10*x,0,2.6+3.5*(1-x),-2*x,ye(46,34)),""}],HURJET:["\u015Eafak ge\xE7i\u015Fi",V,(M,x,S,U,F)=>(lt+=F*120,M.g.position.set(0,40+Math.sin(S*.6)*.3,0),M.g.rotation.set(-.03,0,-.35+.05*Math.sin(S*.5),"YXZ"),Y(M,.45,S),_t(ye(.25,.55)+1.1*x+.03*Math.sin(S*.17),ye(-.05,.04),ye(22,30)*U,0,41.5+2*(1-x),0,ye(44,32)),"")],HURKUS:["Pervane",V,(M,x,S,U,F)=>(fe(M,0),M.g.position.set(0,1.78,0),ue(M,1),T(M,ye(.15,1),F),_t(ye(.05,.35)+1.7*x+.03*Math.sin(S*.2),ye(.04,.08),ye(10,15)*U+4*x,0,1.9+1.5*(1-x),ye(2.5,0),ye(48,34)),"")],KIZILELMA:["Deniz \xFCst\xFC",{gemi:0},(M,x,S,U,F)=>(lt+=F*260,M.g.position.set(0,14+Math.sin(S*.7)*.25,0),M.g.rotation.set(-.02,0,.06*Math.sin(S*.45),"YXZ"),Y(M,.5,S),_t(ye(-.15,.35)+2.2*x,ye(-.06,.02)+.05*x,ye(22,30)*U+6*x,0,15+2*(1-x),0,ye(46,32)),"")],AKINCI:["Bulutlar\u0131n \xFCst\xFC",{...ke.AKINCI,s:[-.85,.06,-.5],sc:"#ffa060",h:"#f0a878",t:"#1a2a5c",i:3},(M,x,S,U,F)=>(lt+=F*60,fe(M,1,!0),M.g.position.set(0,Math.sin(S*.5)*.3,0),M.g.rotation.set(-.02,0,.05*Math.sin(S*.3),"YXZ"),T(M,1,F),_t(ye(2.2,1.6)-1.2*x+.03*Math.sin(S*.1),ye(.02,.1)+.1*x,ye(22,34)*U+10*x,0,2+3*(1-x),0,ye(42,32)),"")],TB2:["G\xFCn bat\u0131m\u0131",{...Oe,y:-600,pist:0,dag:0},(M,x,S,U,F)=>(lt+=F*36,k(M,30,S),M.g.position.set(0,Math.sin(S*.6)*.12,0),M.g.rotation.set(-.03,0,-.1+.05*Math.sin(S*.4),"YXZ"),M.n.Goz.rotation.y=.5*Math.sin(S*.5),_t(ye(.4,.7)+1.6*x,ye(-.2,-.08)+.1*x,ye(11,17)*U+4*x,0,1.4*(1-x),ye(1.5,0),ye(46,34)),"")],ANKA3:["Y\u0131ld\u0131zlar\u0131n alt\u0131nda",Qe,(M,x,S,U,F)=>(lt+=F*180,M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.02,0,.04*Math.sin(S*.35),"YXZ"),M.alev&&Y(M,.35,S),_t(ye(.5,.9)+1.5*x,ye(-.45,-.22)+.2*x,ye(22,32)*U+8*x,0,2.5*(1-x),0,ye(46,34)),"")],AKSUNGUR:["Okyanus",ot,(M,x,S,U,F)=>(lt+=F*55,fe(M,1,!0),M.g.position.set(0,Math.sin(S*.5)*.25,0),M.g.rotation.set(-.02,0,.08+.05*Math.sin(S*.35),"YXZ"),T(M,1,F),_t(ye(-1.9,-1.4)+1.2*x+.03*Math.sin(S*.12),ye(0,.08)+.06*x,ye(32,44)*U+10*x,0,2+3*(1-x),0,ye(42,32)),"")]},st={KAAN:[["Kalk\u0131\u015F",V,(M,x,S,U,F)=>{ue(M,1-Me(se(x,.02,.14)));let I=Me(se(x,.14,.22)),J=Me(se(x,.24,.3));Y(M,I*.22+J*.78,S);let de=yi(M,x,S,F,{y:2.3,vr:82,k0:.26,k1:.6,h:70,b:.19,mg:4.4,L:650});return d.position.set(0,M.g.position.y,-13),d.intensity=I*60+J*120,_t(ze(x,[[0,.72],[.22,1.3],[.5,2.2],[.75,2.75],[1,3]]),ze(x,[[0,.05],[.5,.05],[1,.1]]),ze(x,[[0,16],[.22,21],[.6,27],[1,36]])*U,0,M.g.position.y-.4,0,34),x<.14?"Kanopi kapan\u0131yor":x<.25?"\u0130ki motor \xE7al\u0131\u015F\u0131yor":de.h<.5?"Art yak\u0131c\u0131yla kalk\u0131\u015F ko\u015Fusu, "+L(de.v):"Tak\u0131mlar g\xF6vdeye \xE7ekiliyor"}],["Kol u\xE7u\u015Fu",{t:"#0e3d86",h:"#9cc4e8",s:[.35,.7,.6],sc:"#fff6e6",i:4.2,z:2,a:"#7d98c0",b:"#f6f6f2",y:-700,f:8e-5,st:0,e:.9,hm:1.3,cir:.4},(M,x,S,U,F)=>{let I=re("KAAN");lt+=F*230,Y(M,.3,S),Y(I,.3,S);let J=ze(x,[[.45,0],[.58,-.9],[.84,-.9],[.97,0]]),de=Me(se(x,.04,.4)),xe=pe(-46,-15,de),_e=pe(-13,-2.6,de),Ne=pe(-70,-14,de),Ge=Math.cos(J),at=Math.sin(J);return zt+=F*J*80,M.g.position.set(0,Math.sin(S*.6)*.2,0),M.g.rotation.set(-.03,0,J,"YXZ"),I.g.position.set(xe*Ge-_e*at,xe*at+_e*Ge+Math.sin(S*.6+1)*.25,Ne),I.g.rotation.set(-.03,0,J+.08*Math.sin(S*.9)*(1-de),"YXZ"),B(I,F),_t(ze(x,[[0,2.75],[.4,2.4],[.65,1.9],[1,1.3]]),ze(x,[[0,.16],[.5,.26],[1,.12]]),ze(x,[[0,52],[.4,46],[1,56]])*U,-7,ze(x,[[.4,-1],[.6,4],[.9,4],[1,0]]),-8,34),x<.4?"Kanat adam\u0131 sa\u011Fdan yakla\u015F\u0131yor":x<.5?"\u0130kili kol d\xFCzeni":"Birlikte sola d\xF6n\xFC\u015F"}],["Silah yuvas\u0131",{},(M,x,S,U,F)=>{lt+=F*260;let I=x,J=ze(I,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),de=Me(se(I,.38,.48))*(1-Me(se(I,.7,.78))),xe=Math.pow(se(I,.84,1),2.2);M.g.position.set(0,Math.sin(S*.7)*.15,xe*190),M.g.rotation.set(-.04-.16*Me(se(I,.84,.95)),0,J+Math.sin(S*.5)*.04,"YXZ"),K(M,de);let _e=se(I,.52,.7);return[["Gok",0],["Gok2",.18]].forEach(([Ne,Ge])=>{let at=M.n[Ne],yt=at.userData.p0,pt=At((_e-Ge)/(1-Ge));at.position.y=yt.y-3.2*Me(se(pt,0,.35))-pt*1.5,at.position.z=yt.z+Math.pow(se(pt,.28,1),2)*130}),Y(M,.28+.72*Me(se(I,.8,.9)),S),d.position.set(0,0,-13+xe*190),d.intensity=40+120*se(I,.8,.9),_t(ze(I,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(S*.15)*.03,ze(I,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),ze(I,[[0,30],[.45,25],[.7,27],[1,34]])*U,0,0,0,32),I<.38?"Ters u\xE7u\u015Fa d\xF6n\xFCyor":I<.74?"G\xF6vde i\xE7i silah yuvas\u0131 "+(de>.5?"a\xE7\u0131k, f\xFCzeler b\u0131rak\u0131ld\u0131":"a\xE7\u0131l\u0131yor"):"Art yak\u0131c\u0131 devrede"}],["Ses h\u0131z\u0131",{t:"#020b26",h:"#4f7fbf",s:[-.5,.25,.8],sc:"#ffe8c8",i:4,z:2,a:"#40567e",b:"#c9d6e8",y:-1500,f:5e-5,st:.6,e:.8,hm:1,cir:0},(M,x,S,U,F)=>{lt+=F*560;let I=ze(x,[[0,.9],[.15,.97],[.33,1.02],[.45,1.12],[.92,1.8]]),J=Me(se(I,.955,.99))*(1-Me(se(I,1.03,1.1)));Y(M,1,S),d.position.set(0,0,-13),d.intensity=160,M.g.position.set(0,Math.sin(S*.9)*.1,0),M.g.rotation.set(-.02,0,Math.PI*2*Me(se(x,.62,.8)),"YXZ"),mt.visible=J>.01,mt.material.uniforms.uK.value=J,mt.position.set(0,0,1.2),mt.rotation.copy(M.g.rotation),_t(ze(x,[[0,.45],[.3,1.1],[.5,1.9],[.75,2.6],[1,2.95]]),ze(x,[[0,.05],[.4,.12],[1,.17]]),ze(x,[[0,30],[.3,17],[.5,18],[1,34]])*U,0,0,0,32);let de=J*.12;return t.position.x+=Math.sin(S*47)*de,t.position.y+=Math.sin(S*53)*de,g.parla=Mt(x,.3,.38)*.5,"Mach "+I.toFixed(2).replace(".",",")+(J>.3?", ses duvar\u0131nda buhar konisi":I>1.03?", sesten h\u0131zl\u0131":"")}]],HURJET:[["\u0130ki ki\u015Filik kokpit",{},(M,x,S,U,F)=>{lt+=F*140,M.g.position.set(0,Math.sin(S*.7)*.08,0),M.g.rotation.set(-.02,0,.04*Math.sin(S*.4),"YXZ"),Y(M,.3,S);let I=[[0,[3.4,.5,11],[0,.2,6]],[.33,[2.3,1.5,5.6],[0,.9,3.3]],[.66,[-2,1.9,1.3],[0,.95,2.1]],[1,[-6,3.4,-9],[0,.6,1]]],J=xe=>ze(x,I.map(_e=>[_e[0],_e[1][xe]])),de=xe=>ze(x,I.map(_e=>[_e[0],_e[2][xe]]));return jt(J(0)*U,J(1)*(U>1?1.2:1),J(2)*(U>1?1.25:1),de(0),de(1),de(2),40),x<.4?"\xD6nde \xF6\u011Frenci pilot":x<.72?"Arkada e\u011Fitmen, daha y\xFCksekte oturur":"Tek motor, art yak\u0131c\u0131l\u0131"}],["Dumanla sekiz",{},(M,x,S,U,F)=>{lt+=F*20;let I=S*.62+x*5+.4;oe(I),M.g.quaternion.setFromRotationMatrix(O),Ee(I,M.g.position),ie(C,I),Y(M,.35,S),d.position.copy(M.g.position).addScaledVector(q,-8),d.intensity=12;let J=Me(se(x,.3,.62))*(1-.12*Me(se(x,.8,1))),de=M.g.position,xe=pe(34,U>1?265:168,J);return De=J,jt(pe(de.x+10,0,J)+Math.sin(S*.1)*2,pe(de.y-5,-22,J),pe(de.z+xe,xe,J),pe(de.x,0,J),pe(de.y,2,J),pe(de.z,0,J),pe(34,42,J)),J<.5?"K\u0131rm\u0131z\u0131 beyaz duman a\xE7\u0131ld\u0131":"G\xF6ky\xFCz\xFCne sekiz \xE7iziyor"}],["Takla",{t:"#1c4f9a",h:"#f2c79a",s:[.85,.25,.35],sc:"#ffdcb0",i:4,y:-260},(M,x,S,U,F)=>{let I=S*.5+x*4.2;return he(I),M.g.quaternion.setFromRotationMatrix(O),M.g.position.copy(j),ie(A,I),Y(M,.55,S),d.position.copy(j).addScaledVector(q,-8),d.intensity=20,jt(pe(250,190,x)*U,pe(40,95,x),pe(150,-60,x),0,Te,0,40),"K\u0131rm\u0131z\u0131 beyaz takla, \xE7ap\u0131 "+Te*2+" metre"}],["Al\xE7ak ge\xE7i\u015F",Be,(M,x,S,U,F)=>{let I,J,de=0,xe=0,_e=130;if(x<.4)I=-520+x/.4*520,J=16;else if(x<.56){let Ge=(x-.4)/.16*Math.PI/2;I=_e*Math.sin(Ge),J=16+_e*(1-Math.cos(Ge)),de=Ge}else I=_e,J=16+_e+(x-.56)*650,de=Math.PI/2,xe=Me(se(x,.62,.94))*Math.PI*4;M.g.position.set(0,J,I),M.g.rotation.set(-de,0,xe,"YXZ"),Y(M,x>.38?1:.35,S),d.position.copy(M.g.position).add(ge.set(0,0,-7).applyQuaternion(M.g.quaternion)),d.intensity=x>.38?130:30;let Ne=M.g.position;return jt(38*U,2.2+Math.max(0,Ne.y-120)*.9,48,Ne.x,Ne.y,Ne.z,pe(42,26,Me(se(x,.5,1)))),x<.4?"Pistin 16 metre \xFCst\xFCnden ge\xE7i\u015F":x<.56?"Art yak\u0131c\u0131, dikine \xE7eki\u015F":"Dikine t\u0131rman\u0131rken tonoz"}]],HURKUS:[["Motor ve kalk\u0131\u015F",{},(M,x,S,U,F)=>{let I=x,J=se(I,.24,.56),de=Me(se(I,.07,.2)),xe=62*Math.pow(J,1.2);lt+=F*xe+Math.max(0,I-(M.uu??I))*900*J,M.uu=I;let _e=Math.pow(se(I,.56,1),1.5)*46,Ne=Me(se(I,.5,.6))*(.17-.05*se(I,.8,1));return ue(M,1-Me(se(I,0,.08))),M.g.position.set(0,1.78+_e+(J>0&&_e<.01?Math.sin(S*31)*.008:0),0),M.g.rotation.set(-Ne,0,.03*Math.sin(S*.8)*se(_e,2,20)-.22*Me(se(I,.82,1)),"YXZ"),_e<.4&&(M.g.position.y+=Math.sin(Ne)*.35),fe(M,Me(se(I,.68,.84))),M.flap=.25*(1-Me(se(I,.72,.86))),T(M,de,F),_t(ze(I,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),ze(I,[[0,.05],[.5,.06],[.75,0],[1,-.02]]),ze(I,[[0,11.5],[.3,16],[.56,17],[1,21]])*U,0,1.5+_e*.985,0,36),I<.08?"Kanopi kapan\u0131yor":I<.24?de<.95?"Motor \xE7al\u0131\u015F\u0131yor":"Kalk\u0131\u015Fa haz\u0131r":_e<.3?"H\u0131z "+L(xe):"\u0130rtifa "+Math.round(_e)+" m"}],["Akrobasi",{y:-300,pist:0,s:[.7,.3,.5]},(M,x,S,U,F)=>{lt+=F*75,T(M,1,F);let I=Math.PI*2*Me(se(x,.08,.34)),J=se(x,.42,.92)*Math.PI*2,de=40;M.g.position.set(0,de*(1-Math.cos(J))+Math.sin(S*.7)*.2,de*Math.sin(J)),M.g.rotation.set(-J,0,I,"YXZ");let xe=Me(se(x,.34,.46)),_e=M.g.position;return _t(pe(ze(x,[[0,2.5],[.34,2]]),1.57,xe),pe(.12,.08,xe),pe(22,96,xe)*U,0,pe(_e.y,de,xe),pe(_e.z,0,xe),pe(34,42,xe)),x<.36?"Tonoz: kanat\xE7\u0131klar tam a\xE7\u0131k":"Takla"}],["Roket at\u0131\u015F\u0131",{y:0,pist:0,s:[.6,.55,.45]},(M,x,S,U,F)=>{me.visible=!0,Ie.visible=x<.6,a.uAtis.value=1,a.uKrater.value=Me(se(x,.6,.7)),T(M,1,F);let I=Math.min(x,.55)*700,J=M.g.position;J.set(0,170-.311*I,-520+.95*I);let de=-.32;if(x>.55){let Ne=x-.55;J.z+=Ne*300,J.y+=Ne*Ne*900,de=pe(-.32,.35,Me(se(x,.55,.75)))}M.g.rotation.set(-de,0,0,"YXZ");let xe=se(x,.42,.6);if(x>.42){M.n.CiritL.visible=M.n.CiritR.visible=!1;let Ne=j.set(0,170-.311*294,-520+.95*294);for(let[Ge,at]of[[0,2.2],[1,-2.2]]){let yt=ge.set(at*(1-xe),pe(Ne.y-1,1,xe),pe(Ne.z,0,xe));et(Ge,Et(at,Ne.y-1,Ne.z),yt,"#e7e3dc",1,2.4,.55*(1-Me(se(x,.8,1))))}d.position.set(0,pe(Ne.y,1,xe),pe(Ne.z,0,xe)),d.intensity=xe<1?60:0}ct(0,ge.set(0,0,0),se(x,.6,.86),70),ct(1,j.set(7,0,4),se(x,.62,.9),48),g.parla=Mt(x,.6,.64)*.6;let _e=Me(se(x,.45,.58));return jt(pe(J.x-16*U,150*U,_e),pe(J.y+5,26,_e),pe(J.z-20*U,-70,_e),pe(J.x,0,_e),pe(J.y-2,8,_e),pe(J.z+12,-20,_e),pe(38,40,_e)),x<.42?"Hedefe dal\u0131\u015F":x<.6?"C\u0130R\u0130T roketleri ate\u015Flendi":"\u0130sabet"}],["\u0130ni\u015F",Oe,(M,x,S,U,F)=>{let I=ai(M,x,S,F,{y:1.78,va:42,H:30,td:.5,b:.12,mg:.35,L:500,on:4,gx:1.5});return T(M,1-.6*se(x,.6,1),F),ue(M,Me(se(x,.88,1))),_t(ze(x,[[0,.3],[.5,.85],[1,1.7]]),ze(x,[[0,.03],[.5,.06],[1,.12]]),ze(x,[[0,26],[.5,17],[1,13]])*U,0,1.5+I.h*.95,0,36),I.yer?I.v>2?"Tekerlekler pistte, "+L(I.v):"Kanopi a\xE7\u0131l\u0131yor":"Flaplar ve tak\u0131mlar a\xE7\u0131k, "+Math.round(I.h)+" m"}]],KIZILELMA:[["Gemiden kalk\u0131\u015F",{},(M,x,S,U,F)=>{let I=x,J=se(I,.14,.56),de=152*(1-Math.pow(J,1.9)),xe=se(I,.56,1),_e=-de,Ne=20+1.95,Ge=0,at=de+1;if(at<44){let pt=1-at/44;Ne+=5.2*pt*pt,Ge=Math.atan(10.4*pt/44)}xe>0&&(_e=xe*210+xe*xe*260,Ne+=xe*48-11*Math.sin(Math.min(1,xe*3)*Math.PI)*.12,Ge=pe(.235,.12,Me(xe))),M.g.position.set(8,Ne,_e),M.g.rotation.set(-Ge,0,-.35*Me(se(xe,.35,.8)),"YXZ"),fe(M,Me(se(xe,.12,.42)),!0),M.flap=.3*(1-xe);let yt=.12+.88*Me(se(I,.08,.2));if(Y(M,yt,S),d.position.set(8,Ne+.4,_e-9.5),d.intensity=yt*80,I<.36){let pt=Me(se(I,0,.36));jt(8+pe(13,-5,pt)*U,Ne+pe(1.4,3.4,pt)*U,_e+pe(17,-21,pt)*U,8,Ne+.3,_e+pe(0,9,pt),38)}else{let pt=Me(se(I,.36,.62)),Rt=Me(se(I,.55,.7)),Yn=pe(8-5*U,44,pt),Br=pe(Ne+3.4*U,31,pt),li=pe(_e-21*U,34,pt),ds=1+.45*se(I,.8,1);jt(pe(Yn,8+19*U*ds,Rt),pe(Br,Ne+4,Rt),pe(li,_e+17*U*ds,Rt),8,pe(Ne,Ne+.3,Rt),_e+pe(9*(1-pt),0,Rt),pe(38,36,pt))}return xe>0?"U\xE7u\u015F g\xFCvertesinden ayr\u0131ld\u0131":J>0?"Kalk\u0131\u015F ko\u015Fusu, "+Math.round(de)+" m kald\u0131":"TCG Anadolu g\xFCvertesi (temsili)"}],["KAAN ile kol u\xE7u\u015Fu",{z:1,a:"#073a52",b:"#eef3f5",y:-220,gemi:0,s:[.5,.6,.55],sc:"#fff2e0",t:"#1d5aa0",h:"#b9d4ea"},(M,x,S,U,F)=>{let I=re("KAAN");lt+=F*210,Y(M,.25,S),Y(I,.3,S);let J=Me(se(x,.05,.45));return M.g.position.set(pe(-34,-17,J),pe(-9,-1.5,J)+Math.sin(S*.7)*.2,pe(-60,-11,J)),M.g.rotation.set(-.03,0,.25*Math.sin(Math.PI*se(x,.1,.45)),"YXZ"),I.g.position.set(0,Math.sin(S*.6)*.2,0),I.g.rotation.set(-.03,0,.03*Math.sin(S*.5),"YXZ"),B(I,F),_t(ze(x,[[0,2.8],[.45,2.6],[.75,3.5],[1,4.1]]),ze(x,[[0,.2],[.5,.3],[1,.14]]),ze(x,[[0,58],[.5,46],[1,44]])*U,-8,0,-5,34),x<.45?"Pilotlu KAAN\u2019\u0131n kanad\u0131na giriyor":"\u0130nsanl\u0131 ve insans\u0131z birlikte (temsili)"}],["Deniz \xFCst\xFCnde al\xE7ak u\xE7u\u015F",{z:1,a:"#04222f",b:"#e9ddd0",y:-12,gemi:0,s:[.7,.12,.55]},(M,x,S,U,F)=>(lt+=F*300,Y(M,.6,S),M.g.position.set(0,Math.sin(S*1.3)*.15,0),M.g.rotation.set(-.02,0,.05*Math.sin(S*.6),"YXZ"),et(0,Et(0,-10.6,-80),Et(0,-10.9,-7),"#e6edf2",2.4,7,.38),et(1,Et(3,-10.9,-60),Et(1.2,-11.1,-9),"#dfe7ee",1.4,4,.25),_t(ze(x,[[0,.55],[.5,1.5],[1,2.6]]),ze(x,[[0,-.02],[.5,.03],[1,.08]]),ze(x,[[0,22],[.5,15],[1,26]])*U,0,-1,0,34),"Dalgalar\u0131n 12 metre \xFCst\xFCnde")],["Keskin d\xF6n\xFC\u015F",{z:2,a:"#2a3566",b:"#f3ab8c",y:-600,gemi:0,st:.3},(M,x,S,U,F)=>{lt+=F*240;let I=ze(x,[[.15,0],[.3,-1.35],[.8,-1.35],[.95,0]]),J=Me(se(x,.28,.38))*(1-Me(se(x,.78,.9)));zt+=F*J*120,M.g.position.set(0,Math.sin(S*.8)*.15,0),M.g.rotation.set(-.06-J*.12,0,I,"YXZ"),M.el=J*.28,Y(M,.4+J*.6,S),M.g.updateMatrixWorld();for(let[de,xe]of[[0,1],[1,-1]]){let _e=M.g.localToWorld(j.set(5*xe,0,-4.4));et(de,ge.copy(_e).add(te.set(0,0,-55)),_e,"#fff",.7,.8,.45*J)}return _t(ze(x,[[0,2.9],[.3,2.6],[.7,2.1],[1,1.6]]),ze(x,[[0,.15],[.4,.35],[1,.2]]),ze(x,[[0,30],[.5,26],[1,32]])*U,0,0,0,34),J>.5?"Keskin d\xF6n\xFC\u015F, kanat u\xE7lar\u0131nda buhar":"Kanard y\xFCzeyleri burnu \xE7eviriyor"}]],AKINCI:[["Kalk\u0131\u015F",V,(M,x,S,U,F)=>{let I=Me(se(x,0,.2));T(M,I,F);let J=yi(M,x,S,F,{y:1.9,vr:55,k0:.2,k1:.62,h:40,b:.12,mg:2.4,L:420,geri:!0});return M.n.Goz.rotation.y=.5*Math.sin(S*.5),_t(ze(x,[[0,.55],[.3,1.1],[.6,1.9],[1,2.6]]),ze(x,[[0,.08],[.6,.06],[1,.1]]),ze(x,[[0,24],[.4,28],[1,38]])*U,0,M.g.position.y,0,36),x<.2?"Pervaneler d\xF6n\xFCyor":J.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(J.v):"Tak\u0131mlar motor g\xF6vdelerine \xE7ekiliyor"}],["Rekor irtifa",{},(M,x,S,U,F)=>{let I=x;return lt+=F*70,k(M,26,S),M.g.position.set(0,Math.sin(S*.5)*.25,0),M.g.rotation.set(-.035,0,.1*Math.sin(S*.22)+ze(I,[[.3,0],[.5,-.16],[.75,0]]),"YXZ"),M.n.Goz.rotation.y=1.3*Math.sin(S*.5),Ae.visible=!0,Ae.position.set(0,.1,5.2),Ae.material.uniforms.uI.value=Me(se(I,.36,.5)),_t(ze(I,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(S*.2),ze(I,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),ze(I,[[0,22],[.4,25],[.65,40],[1,26]])*U,0,.4,ze(I,[[.3,0],[.62,9],[1,0]]),32),(I>.36&&I<.8?"Radar \xF6n\xFCn\xFC tar\u0131yor \xB7 ":"")+"\u0130rtifa "+Math.round(pe(9e3,13752,Me(se(I,.05,.8)))).toLocaleString("tr-TR")+" m"+(I>.8?" (rekor)":"")}],["F\xFCze at\u0131\u015F\u0131",{y:-900},(M,x,S,U,F)=>{lt+=F*70,k(M,26,S),M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),M.g.updateMatrixWorld();let I=M.n.Yuk0L,J=I.userData.p0,de=se(x,.22,.4),xe=se(x,.38,1);I.position.set(J.x,J.y-4.5*de*de-xe*8,J.z+Math.pow(xe,1.7)*1100);let _e=I.getWorldPosition(Et(0,0,0));if(xe>0){let Ge=I.parent.localToWorld(Et(J.x,J.y-4.5,J.z));et(0,Ge,_e,"#e9e6e0",1.3,3,.5),d.position.copy(_e),d.intensity=70}let Ne=Me(se(x,.38,.62));return _t(pe(ze(x,[[0,2.2],[.3,1.4]]),3.02,Ne),ze(x,[[0,.12],[.35,.04],[1,.1]]),pe(ze(x,[[0,28],[.3,18]]),46,Ne)*U,pe(0,_e.x,Ne),pe(0,_e.y,Ne),pe(0,_e.z,Ne),34),x<.22?"Kanat alt\u0131nda uzun menzilli f\xFCze":x<.4?"F\xFCze b\u0131rak\u0131ld\u0131":"Motoru ate\u015Flendi (temsili)"}],["Gece devriyesi",Qe,(M,x,S,U,F)=>(lt+=F*70,k(M,26,S),M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.03,0,.06*Math.sin(S*.25),"YXZ"),M.n.Goz.rotation.y=Math.sin(S*.3),_t(pe(-.6,-2.5,Me(x))+.02*Math.sin(S*.2),ze(x,[[0,.1],[.5,.22],[1,.08]]),ze(x,[[0,30],[.5,24],[1,32]])*U,0,.4,0,32),"U\xE7u\u015Fun "+Math.round(pe(14,24,x))+". saati, \xE7akar \u0131\u015F\u0131klar yan\u0131yor")]],TB2:[["Kalk\u0131\u015F",Be,(M,x,S,U,F)=>{let I=Me(se(x,0,.16));T(M,I,F);let J=yi(M,x,S,F,{y:.98,vr:34,k0:.16,k1:.55,h:30,b:.1,mg:.55,L:300,fl:.3});return _t(ze(x,[[0,.9],[.3,1.4],[.6,2.2],[1,2.7]]),ze(x,[[0,.1],[.6,.08],[1,.14]]),ze(x,[[0,11],[.4,14],[1,22]])*U,0,M.g.position.y,0,36),x<.16?"\u0130tici pervane d\xF6n\xFCyor":J.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(J.v):"Yer kontrol istasyonundan y\xF6netiliyor"}],["Devriye",{},(M,x,S,U,F)=>ne(M,x*.4,S,U,F)],["Kamera g\xF6r\xFCnt\xFCs\xFC",{},(M,x,S,U,F)=>ne(M,.4+x*.46,S,U,F)],["\u0130ni\u015F",Oe,(M,x,S,U,F)=>{T(M,1-.7*se(x,.6,1),F);let I=ai(M,x,S,F,{y:.98,va:30,H:24,td:.52,b:.1,mg:.55,L:300,on:1.5,gx:.55});return _t(ze(x,[[0,.35],[.5,1],[1,2.1]]),ze(x,[[0,.05],[.5,.08],[1,.16]]),ze(x,[[0,15],[.5,11],[1,10]])*U,0,.7+I.h*.95,0,36),I.yer?"Pistte, "+L(I.v):"Otomatik ini\u015F, "+Math.round(I.h)+" m"}]],ANKA3:[["U\xE7an kanat",{t:"#123f86",h:"#a7c8e8",s:[.3,.8,.4],sc:"#fff4e4",i:4.2,z:2,a:"#6d88b2",b:"#f2f2ee",y:-650,f:1e-4,st:0,e:.85,hm:1.3,cir:.4},(M,x,S,U,F)=>(lt+=F*120,M.g.position.set(0,Math.sin(S*.6)*.1,0),M.g.rotation.set(-.02,0,.3*Math.sin(x*Math.PI*2),"YXZ"),K(M,0),_t(pe(-.4,2.7,Me(x)),ze(x,[[0,.45],[.5,1],[1,.35]]),ze(x,[[0,20],[.5,24],[1,19]])*U,0,0,0,34),x<.5?"Dikey kuyruk yok, y\xF6n\xFC arka kenardaki y\xFCzeyler verir":"Hava giri\u015Fi s\u0131rtta, a\u015Fa\u011F\u0131dan g\xF6r\xFCnmez")],["Radar dalgalar\u0131",{},(M,x,S,U,F)=>{let I=x;return lt+=F*120,M.g.position.set(0,Math.sin(S*.6)*.1,0),M.g.rotation.set(-.02,0,.07*Math.sin(S*.35),"YXZ"),K(M,0),be.visible=!0,be.material.uniforms.uI.value=Me(se(I,.22,.38))*(1-Me(se(I,.86,.97))),_t(ze(I,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),ze(I,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),ze(I,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*U,0,0,ze(I,[[.3,0],[.6,7],[.85,5],[1,0]]),34),I<.25?"Gece, kuyruksuz g\xF6vde":"Radar dalgalar\u0131 yana sa\xE7\u0131l\u0131yor"}],["Al\xE7ak irtifa",{t:"#24407a",h:"#f0a060",s:[.8,.12,-.4],sc:"#ffb070",i:3.4,z:3,a:"#3a3a22",b:"#8c7a50",y:-55,f:4e-4,st:.1,e:.6,hm:.8,cir:.5,dag:1},(M,x,S,U,F)=>{lt+=F*230;let I=.55*Math.sin(S*.9+x*6);return zt+=F*I*80,M.g.position.set(0,Math.sin(S*.9)*1.2,0),M.g.rotation.set(-.02,0,I,"YXZ"),_t(ze(x,[[0,2.8],[.5,2.3],[1,.5]]),ze(x,[[0,.06],[.5,.16],[1,.05]]),ze(x,[[0,22],[.5,18],[1,26]])*U,0,0,0,36),"Yere 55 metre: radar\u0131n alt\u0131nda"}],["\u0130\xE7 yuvadan bomba",{t:"#24497f",h:"#e9b98c",s:[.5,.4,.6],sc:"#ffd9b0",i:3.8,z:3,a:"#4a5030",b:"#a3956a",y:-420,f:25e-5,st:0,e:.7,hm:1.1,cir:.5,dag:1},(M,x,S,U,F)=>{let I=M.g.position;I.set(0,Math.sin(S*.6)*.1,x*500),M.g.rotation.set(-.02,0,0,"YXZ"),K(M,Me(se(x,.08,.18))*(1-Me(se(x,.42,.52))));let J=M.n.Bomb,de=J.userData.p0,xe=se(x,.2,.72);J.position.set(de.x,de.y-420*xe*xe,de.z-xe*40),J.rotation.x=xe*.5,M.g.updateMatrixWorld();let _e=J.getWorldPosition(Et(0,0,0)),Ne=Et(0,-420,.72*500+de.z-40);ct(0,Ne,se(x,.72,.97),150),ct(1,Et(10,-420,Ne.z+8),se(x,.74,.99),100),g.parla=Mt(x,.72,.76)*.5;let Ge=Me(se(x,.3,.62)),at=x<.72?_e:Ne;return jt(pe(I.x+16*U,60*U,Ge),pe(I.y+3,I.y-80,Ge),pe(I.z-6,I.z-60,Ge),pe(I.x,at.x,Ge),pe(I.y,at.y,Ge),pe(I.z,at.z,Ge),pe(34,30,Ge)),x<.2?"G\xF6vde i\xE7i yuva a\xE7\u0131l\u0131yor":x<.72?"Bomba d\xFC\u015F\xFCyor":"Hedef vuruldu"}]],AKSUNGUR:[["Kalk\u0131\u015F",V,(M,x,S,U,F)=>{let I=Me(se(x,0,.2));T(M,I,F);let J=yi(M,x,S,F,{y:1.8,vr:48,k0:.2,k1:.62,h:40,b:.1,mg:3.1,L:420,geri:!0});return M.n.Goz.rotation.y=.4*Math.sin(S*.5),_t(ze(x,[[0,.6],[.3,1.1],[.6,1.9],[1,2.6]]),ze(x,[[0,.1],[.6,.07],[1,.12]]),ze(x,[[0,26],[.4,30],[1,40]])*U,0,M.g.position.y,0,36),x<.2?"\u0130ki dizel motor \xE7al\u0131\u015F\u0131yor":J.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(J.v):"Tak\u0131mlar kiri\u015Flere \xE7ekiliyor"}],["50 saat",{},(M,x,S,U,F)=>{let I=x;lt+=F*55,k(M,26,S);let J=At(I*1.12-.05)*50,de=(J+8)%24,xe=(de-6)/12*Math.PI,_e=Math.sin(xe)*.95;M.g.position.set(0,Math.sin(S*.5)*.2,0),M.g.rotation.set(-.03,0,.08*Math.sin(S*.25),"YXZ"),M.n.Goz.rotation.y=Math.sin(S*.4);let Ne=1;for(;Ne<Lt.length-1&&_e>Lt[Ne][0];)Ne++;let Ge=Lt[Ne-1],at=Lt[Ne],yt=At((_e-Ge[0])/(at[0]-Ge[0]));n.uTop.value.set(Ge[1]).lerp(vt.set(at[1]),yt),n.uHor.value.set(Ge[2]).lerp(vt.set(at[2]),yt),ut.set(Ge[3]).lerp(vt.set(at[3]),yt);let pt=_e<-.05;Se=pt,en.set(Math.cos(xe)*.8*(pt?-1:1),pt?.5:Math.max(_e,.03),.55).normalize(),n.uSunC.value.copy(ut).multiplyScalar(pt?.25:1),h.color.copy(ut),h.intensity=pe(Ge[4],at[4],yt),r.visible=!0,r.material.uniforms.uI.value=pe(Ge[5],at[5],yt),u.color.copy(n.uTop.value).lerp(vt.set("#fff"),.2),u.intensity=pe(.45,1.1,At(_e+.4));for(let Rt of m)Rt.envMapIntensity=Rt.userData.e*pe(.22,.65,At(_e*2+.5));return a.uA.value.set("#052a3c").multiplyScalar(pe(.15,1,At(_e*2+.5))),a.uB.value.set("#e8eef0").multiplyScalar(pe(.1,1,At(_e*2+.5))),_t(pe(.75,-.65,Me(I))+.02*Math.sin(S*.2),ze(I,[[0,.1],[.5,.24],[1,.06]]),ze(I,[[0,29],[.5,32],[1,26]])*U,0,.5,-.5,32),"U\xE7u\u015Fun "+Math.round(J)+". saati, yerel saat "+String(Math.floor(de)).padStart(2,"0")+".00"}],["Denizalt\u0131 arama",{...ot,y:-300,s:[.3,.5,-.7],t:"#3d5a7a",h:"#c4ccd2",sc:"#f2f0ea",i:3},(M,x,S,U,F)=>{k(M,26,S);let I=M.g.position;I.set(0,Math.sin(S*.5)*.2,x*700-150),M.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),M.g.updateMatrixWorld();let J=M.n.SonoL,de=Et(J.userData.p0.x,-1,.15*700-150+J.userData.p0.z),xe=se(x,.15,.55);J.visible=x<.15,tt.visible=x>=.15&&xe<1;let _e=tt.position.set(de.x,de.y-299*(1-Math.pow(1-xe,1.7)),de.z+18*xe);tt.children[1].visible=xe>.08;let Ne=Math.max(0,(x-.55)*42);ct(0,Et(_e.x,-300,_e.z),se(x,.55,.66),16,1),a.uHalka.value.set(_e.x,_e.z,x>.55?Ne:0),a.uDz.value=Me(se(x,.72,.92));let Ge=Me(se(x,.12,.3)),at=Me(se(x,.5,.7)),yt=Et(pe(I.x,_e.x,Ge),pe(I.y,_e.y,Ge),pe(I.z,_e.z,Ge));return at>0&&(yt.y=pe(yt.y,-300,at),yt.x+=20*at,yt.z-=20*at),jt(yt.x+pe(pe(24,-14,Ge),60,at)*U,yt.y+pe(pe(6,8,Ge),150,at),yt.z+pe(pe(-26,22,Ge),-160,at)*U,yt.x,yt.y,yt.z,pe(36,42,at)),x<.15?"Sonar \u015Famand\u0131ras\u0131 b\u0131rak\u0131l\u0131yor":x<.55?"Para\u015F\xFCtle denize iniyor":x<.72?"Sonar suyun alt\u0131n\u0131 dinliyor":"Denizalt\u0131 izi bulundu (temsili)"}],["Hedef tekne",{...ot,s:[.6,.35,.6],t:"#1d4f8e",h:"#e7c6a0",sc:"#ffe2bc"},(M,x,S,U,F)=>{k(M,26,S);let I=M.g.position;I.set(0,Math.sin(S*.5)*.2,x*400-180),M.g.rotation.set(-.03,0,.04*Math.sin(S*.3),"YXZ"),M.g.updateMatrixWorld();let J=Et(30,-260,520-x*60);wt.visible=x<.57,wt.position.copy(J),wt.rotation.y=Math.PI,et(1,Et(J.x,-259.5,J.z+70),Et(J.x,-259.6,J.z+12),"#eef3f5",1.6,5,.3*(x<.57?1:0));let de=M.n.Mam0L,xe=de.userData.p0,_e=se(x,.25,.56),Ne=de.parent.localToWorld(Et(xe.x,xe.y,xe.z));x>=.25&&(de.visible=!1);let Ge=Et(0,0,0);if(x>.25){let Rt=Et(xe.x*1,-.6,-80+xe.z);Ge.set(pe(Rt.x,J.x,_e),pe(Rt.y,J.y+2,Math.pow(_e,1.4)),pe(Rt.z,J.z,_e)),et(0,Rt,Ge,"#e7e3dc",1,2.2,.5*(1-Me(se(x,.75,1)))),_e<1&&(d.position.copy(Ge),d.intensity=60)}ct(0,J,se(x,.56,.86),60),ct(1,Et(J.x+6,-260,J.z-4),se(x,.57,.9),55,1),g.parla=Mt(x,.56,.6)*.5;let at=Me(se(x,.22,.4)),yt=Me(se(x,.5,.62)),pt=x<.25?I:Ge.y?Ge:J;if(x<.25)_t(2.3,.12,36*U,I.x,I.y,I.z,34);else{let Rt=Me(se(x,.25,.32)),Yn=j.copy(Ge).lerp(J,.82);jt(pe(I.x+30,J.x+90*U,Rt),pe(I.y+10,J.y+28,Rt),pe(I.z-40,J.z+80,Rt),pe(I.x,Yn.x,Rt),pe(I.y,Yn.y,Rt),pe(I.z,Yn.z,Rt),pe(34,46,Rt))}return x<.25?"Hedef tekne tespit edildi":x<.56?"Ak\u0131ll\u0131 m\xFChimmat yolda":"\u0130sabet"}]]},rt=i?40:72,gt=new $o().copy(new Yt(1,1));gt.instanceCount=rt;{let M=new Float32Array(rt*4),x=new Float32Array(rt),S=bn(31);for(let U=0;U<rt;U++)M[U*4]=(S()-.5)*1800,M[U*4+1]=-90+S()*230,M[U*4+2]=(S()-.5)*3600,M[U*4+3]=60+S()*130,x[U]=S();gt.setAttribute("o",new Jn(M,4)),gt.setAttribute("r",new Jn(x,1))}let dt={uSh:{value:Et(0,0,0)},uL:{value:1},uSunC:n.uSunC,uHor:n.uHor,uTop:n.uTop,uT:n.uT},ft=new Ze(gt,new bt({transparent:!0,depthWrite:!1,uniforms:dt,vertexShader:`attribute vec4 o;attribute float r;uniform vec3 uSh;varying vec2 v;varying float a,sd;
      void main(){vec3 c=o.xyz;c.x=mod(c.x-uSh.x+900.,1800.)-900.;c.z=mod(c.z-uSh.z+1800.,3600.)-1800.;c.y+=uSh.y;float s=o.w;
      vec4 m=modelViewMatrix*vec4(c,1.);m.xy+=position.xy*s*vec2(1.7,1.);v=uv;sd=r;float d=-m.z;
      a=smoothstep(s*.25,s*1.2,d)*smoothstep(1800.,1100.,abs(c.z))*smoothstep(900.,600.,abs(c.x))*smoothstep(s*.45+18.,s*.8+40.,length(c));gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying float a,sd;uniform vec3 uSunC,uHor,uTop;uniform float uL,uT;${Us}
      void main(){vec2 q=v*2.-1.;float n=fb(q*1.6+sd*17.+vec2(uT*.01,0.))*.62+fb(q*4.2+sd*5.)*.38;float d=length(q*vec2(1.,1.25)-vec2(0.,.1));
      float al=smoothstep(1.,.3,d+(n-.5)*1.05)*a*.8;if(al<.01)discard;float lit=clamp(.45+q.y*.5+(n-.5)*.7,0.,1.);
      vec3 c=mix(uHor*.62+uTop*.1,uSunC*1.05+uTop*.06,lit)*uL;gl_FragColor=vec4(c,al);}`}));ft.frustumCulled=!1,ft.renderOrder=1,ft.visible=!1,e.add(ft);let Ft=ri({gear:!0,tanks:!1,bombs:!1,flame:!0});Ft.visible=!1,e.add(Ft);let Tn=vi("#0b0b0d"),Qt={uEye:{value:Et(0,0,0)},uCx:{value:new Ce},uL:{value:1},uBg:{value:Tn},uYan:{value:1}},An=new Ze(new Er(160,96).rotateX(-Math.PI/2),new bt({uniforms:Qt,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec3 uEye,uBg;uniform vec2 uCx;uniform float uL,uYan;${Us}
      void main(){vec2 p=w.xz,d=p-uCx;float r=length(d);vec3 v=normalize(uEye-w);
      vec3 b=vec3(.10,.104,.112)*(.62+.38*n2(p*.3))*(.9+.1*n2(p*2.7))*(.94+.06*n2(p*13.));
      vec2 g=abs(fract(p/6.)-.5)*6.;float fw=.02+length(uEye-w)*.0016;b*=1.-.38*smoothstep(fw+.03,.0,min(g.x,g.y));
      float tr=abs(length(d)-15.);b=mix(b,vec3(.30,.24,.12),smoothstep(.09+fw,.02,tr)*.9);b*=1.+.18*step(r,15.);
      float pool=exp(-r*r/(2.*20.*20.))+.25*exp(-r*r/(2.*55.*55.));
      vec3 R=reflect(-v,vec3(0.,1.,0.));vec2 q=p+R.xz*(18./max(R.y,.06))-uCx;float s=0.;
      for(int i=-1;i<=1;i++){float x=q.x-float(i)*7.5;s+=smoothstep(1.7,.35,abs(x))*smoothstep(28.,21.,abs(q.y));}
      float fr=.05+.55*pow(1.-max(v.y,0.),4.);float bl=.55+.45*n2(p*1.3);
      vec3 c=b*(.12+1.25*pool)*uL+vec3(1.,.94,.84)*s*fr*bl*uL*uYan;
      gl_FragColor=vec4(mix(c,uBg,smoothstep(38.,130.,r)),1.);}`}));An.renderOrder=-8,An.visible=!1,e.add(An);let kt=new St;for(let M of[-7.5,0,7.5]){let x=new Ze(new sn(1.1,.2,46),new Ut({color:vi("#fff1dc").multiplyScalar(6)}));x.position.set(M,18,0),kt.add(x)}kt.visible=!1,e.add(kt);let xt=["F16",...Vn],ks=44,Gt=M=>M==="F16"?Ft:_[M]?.g,oi={},zs=M=>{let x=Gt(M);if(M!=="F16"){let S=_[M];E(S),S.ail=S.flap=S.el=S.rud=0,M!=="TB2"&&fe(S,0,M==="AKINCI"||M==="AKSUNGUR"),S.alev&&Y(S,0,0),S.disc.forEach(U=>U.visible=!1)}else Ft.burn(0,0);x.position.set(0,0,0),x.rotation.set(0,0,0,"YXZ"),x.updateMatrixWorld(!0)},qn=M=>{if(oi[M])return oi[M];zs(M);let x=Gt(M),S=new Mn;x.traverse(I=>{I.isMesh&&I.visible&&!I.material.uniforms&&S.expandByObject(I,!1)});let U=M==="F16"?[9.96,15.06]:_[M].r.userData.a,F=Math.max(U[0],U[1])*.5;return oi[M]={y:-S.min.y,R:F,c:Et(0,(S.max.y+S.min.y)/2,(S.min.z+S.max.z)/2)}},Fr="",tn=Et(0,0,0),Ri=Et(0,0,0),Ci=Et(0,0,0),Pn=M=>{if(Dt!=="vit"+M){Dt="vit"+M,Fr=M;for(let x of[...Vn,"ANADOLU"])_[x]&&(_[x].g.visible=!1);for(let x in p)p[x].g.visible=!1;for(let x of[C,A,Ae,be,me,mt,wt,tt,ft,...ae,...Fe])x.visible=!1;s.visible=l.visible=c.visible=r.visible=!1,e.background=Tn,An.visible=!0,kt.visible=!1,Ft.visible=!1,g.mode=g.kilit=g.uzak=g.parla=0,De=0,zt=lt=0,v.visible=!0,v.position.y=.015,v.material.opacity=.7,h.color.set("#fff1de"),u.color.set("#9aa6b8"),u.groundColor.set("#2a2622"),f.color.set("#9cb8ff"),d.color.set("#ffd9a8"),d.intensity=0;for(let x of m)x.envMapIntensity=x.userData.e*1.05;if(M&&M!=="*"){let x=Gt(M);x&&(zs(M),x.visible=!0)}}},Fs=(M,x,S,U)=>{h.intensity=3.4*x,f.intensity=2.2*S,u.intensity=.32*Math.max(x,.15),Qt.uL.value=U,Qt.uYan.value=U,h.target.position.copy(M),h.position.copy(M).add(tn.set(9,20,15)),f.position.set(M.x-12,M.y+7,M.z-16),v.position.x=M.x,v.position.z=M.z,Qt.uCx.value.set(M.x,M.z),An.position.set(M.x,0,M.z),kt.position.set(M.x,0,M.z),Qt.uEye.value.copy(t.position)},Or=(M,x)=>M<x?0:M<x+.03?1:M<x+.06?.12:M<x+.1?.9:M<x+.13?.3:1,Ia=(M,x,S)=>{!M||!S||Q(M,.32*S*Math.sin(x*2.1),.35*S*(.5+.5*Math.sin(x*.8)),.26*S*Math.sin(x*1.6+1),.3*S*Math.sin(x*1.2+2))},Qh=M=>{let x=M%1.3<.07||(M+.22)%1.3<.06?Se?9:5:.15;for(let S of b)S.emissiveIntensity=x;for(let S of y)S.emissiveIntensity=Se?1.8:.15},eu=(M,x,S,U,F,I,J,de)=>{t.up.set(0,1,0),t.position.set(M.x+Math.sin(x)*Math.cos(S)*U,Math.max(.45,M.y+Math.sin(S)*U),M.z+Math.cos(x)*Math.cos(S)*U),t.lookAt(M),t.fov=F,t.setViewOffset(de,1,-I*de,J,de,1)},_l={};g.secim=(M,x,S,U)=>{Pn("*");let F=Math.round(M),I=S<1;xt.forEach((yt,pt)=>{let Rt=Gt(yt);if(!Rt)return;if(!(Math.abs(pt-M)<1.25)){Rt.visible=!1;return}let Br=qn(yt);if(Rt.visible=!0,_l[yt]=(_l[yt]??0)+(pt===F?U*.2:0),Rt.position.set(pt*ks,Br.y,0),Rt.rotation.set(0,.5+_l[yt],0,"YXZ"),yt==="F16")Ft.burn(0,x);else{let li=_[yt];li.prop.length&&T(li,0,U),li.n.Goz&&(li.n.Goz.rotation.y=.5*Math.sin(x*.6+pt))}});let J=At(Math.floor(M),0,xt.length-1),de=Math.min(J+1,xt.length-1),xe=M-J,_e=yt=>Gt(yt)?qn(yt):{R:7.5,c:Et(0,0,0),y:2},Ne=_e(xt[J]),Ge=_e(xt[de]),at=pe(Ne.R,Ge.R,xe);return Ci.set(M*ks,pe(Ne.c.y+Ne.y,Ge.c.y+Ge.y,xe)*.85,0),eu(Ci,.62+.06*Math.sin(x*.17),.12+.02*Math.sin(x*.23),at*(I?3.3:2.05)+2,I?40:30,I?0:.13,I?.2:.16,S),Fs(Ci,1,1,1),Qh(x),Se=0,0};let Da={},Ml={},hp=(M,x)=>{if(Da[M])return Da[M];zs(M);let S=_[M],U=qn(M);return S.g.updateMatrixWorld(!0),Da[M]=x.map(I=>{let J;if(Array.isArray(I[3]))J=Et(...I[3]);else{let Ne=S.n[I[3]],Ge=new Mn;Ne.traverse(at=>{at.isMesh&&Ge.expandByObject(at,!1)}),J=Ge.isEmpty()?Ne.getWorldPosition(Et(0,0,0)):Ge.getCenter(Et(0,0,0))}let de=J.clone().sub(U.c),xe=Math.atan2(de.x,de.z);Math.abs(de.x)<U.R*.3&&(xe+=de.z>0?.75:-.75);let _e=de.y<-.4?-.12:de.y>.4?.42:.16;return{L:J,az:xe,el:_e,T:U.c.clone().lerp(J,.5)}})},up=(M,x)=>{if(Ml[M])return Ml[M];let S=qn(M),U=S.c,F=hp(M,x),I=[[0,[.85,.12,3.3,30,0,U.x,U.y,U.z]],[.9,[1,.14,3.4,30,0,U.x,U.y,U.z]],[1.55,[-1.3,.14,3.25,30,.17,U.x,U.y,U.z]],[2.3,[-1.6,.1,3.1,30,.17,U.x,U.y,U.z]],[2.8,[-2.1,.08,2.6,32,0,U.x,U.y,U.z]]],J=-2.1,de=Ne=>{for(;Ne-J>Math.PI;)Ne-=Math.PI*2;for(;Ne-J<-Math.PI;)Ne+=Math.PI*2;return J=Ne,Ne},xe=it.muh;I.push([xe,[de(F[0].az),F[0].el,2.3,30,.15,...F[0].T.toArray()]]),F.forEach((Ne,Ge)=>{let at=de(Ne.az);I.push([xe+.35+Ge*.7,[at,Ne.el,1.75,30,.15,...Ne.T.toArray()]],[xe+.6+Ge*.7,[at+.08,Ne.el,1.7,30,.15,...Ne.T.toArray()]])});let _e=de(-1.55);return I.push([it.ozl+.25,[_e,.09,3.3,30,.2,U.x,U.y,U.z]],[it.ozl+1.1,[_e+.15,.11,3.2,30,.2,U.x,U.y,U.z]],[it.son+.25,[de(.6),.04,2.9,32,0,U.x,U.y*.9,U.z]],[it.END,[de(.8),.08,2.8,32,0,U.x,U.y*.9,U.z]]),Ml[M]=I},Dy=-1;g.site=(M,x,S,U,F,I)=>{let J=At(S-G,0,.1),de=U<1,xe=1-Me(se(Math.abs(x-it.gir),.01,.08));for(let kn=0;kn<=4;kn++)xe=Math.max(xe,1-Me(se(Math.abs(x-(it.g0+kn*it.gl)),.01,.08)));if(g.bulut=0,g.hs=-1,g.ofs=de?0:.05,x<it.gir){g.yer="giris",g.ofs=0,le=F;let kn=tu(Vn.indexOf(M),$e[M],"gir"+M,At(x/it.gir),S,U,0);return t.setViewOffset(U,1,0,de?.08:0,U,1),kn}if(x>=it.g0&&x<it.g1){g.yer="gorev";let kn=Math.min(3,Math.floor((x-it.g0)/it.gl)),dp=(x-it.g0)/it.gl-kn,pp=g.kare(Vn.indexOf(M),(kn+dp)/4,S,U);return g.fade=g.uzak,pp}G=S,g.yer="vitrin",g.fade=0,Pn(M);let _e=_[M],Ne=qn(M),Ge=_e.g,at=Vn.indexOf(M);g.prep(at);let yt=up(M,I),pt=hn(x,yt),Rt=Ci.set(pt[5],pt[6],pt[7]);Ge.position.set(0,Ne.y,0),Ge.rotation.set(0,0,0,"YXZ"),Ge.updateMatrixWorld(!0),Rt.y+=Ne.y;let Yn=0,Br=de?0:pt[4];eu(Rt,pt[0]+.02*Math.sin(S*.21),pt[1]+.012*Math.sin(S*.27),pt[2]*Ne.R*(de?1.55:1),pt[3]+(de?12:0),Br,de?x<it.muh?.14:.2:-.02-.1*(1-Me(se(x,.5,1.3))),U),Yn>0&&(t.position.y+=Yn*Ne.R*.5,t.fov+=Yn*14);let li=x<.6?F:9;Fs(Rt,Or(li,.12),Or(li,.34),Or(li,.5));let ds=Me(se(x,it.son-.1,it.son+.5)),fp=x<1.2?Me(se(li,.6,.9))*(1-se(x,.7,1.2)):ds;if(_e.ail=_e.flap=_e.el=_e.rud=0,Q(_e,0,0,0,0),Ia(_e,S,fp),_e.n.Canopy&&ue(_e,1-ds),_e.alev){let kn=Math.max(ds*.3,Yn*.9);Y(_e,kn,S)}_e.prop.length&&T(_e,Math.max(ds,Yn),J),_e.n.Goz&&(_e.n.Goz.rotation.y=.6*Math.sin(S*.5));let nu=I.findIndex(kn=>kn[3]==="DoorL");if(_e.n.DoorL&&nu>=0){let kn=1-Math.abs(x-(it.muh+.45+nu*.7))/.55;K(_e,Me(At(kn*1.8)))}return x>=it.muh-.1&&x<it.ozl&&(g.hs=At(Math.round((x-it.muh-.45)/.7),0,3)),Qh(S),Se=0,0},g.nokta=(M,x,S,U)=>{let F=Da[M]?.[x];if(!F)return[-99,-99,!1];let I=_[M].g;tn.copy(F.L),I.localToWorld(tn);let J=Ri.copy(t.position);I.worldToLocal(J);let de=qn(M),xe=J.sub(de.c).normalize().dot(Ci.copy(F.L).sub(de.c).normalize())>-.1;return tn.project(t),[(tn.x*.5+.5)*S,(-tn.y*.5+.5)*U,xe]},g.bolum=4,g.kare=(M,x,S,U)=>{let F=Vn[M],I=st[F],J=x*I.length,de=Math.min(I.length-1,Math.floor(J)),xe=J-de;return g.sah=`${de+1}/${I.length} \xB7 ${I[de][0]}`,tu(M,I[de],F+de,xe,S,U,1)};let tu=(M,x,S,U,F,I,J)=>{let de=At(F-G,0,.1);G=F;let xe=Vn[M],_e=_[xe];g.prep(M),Dt!==S&&(Nn(xe,x[1]),Dt=S,g.mode=g.kilit=g.uzak=g.parla=0),g.hud=x[2](_e,U,F,I<1?1.75:1,de),B(_e,de);let Ne=_e.g.position;n.uT.value=F,n.uSun.value.copy(en),a.uOff.value.set(zt,lt),a.uEye.value.copy(t.position),s.position.copy(t.position),r.position.copy(t.position),l.position.x=t.position.x,l.position.z=t.position.z;let Ge=xe==="TB2"&&me.visible&&!_e.g.visible;h.target.position.copy(Ge?ge.set(0,0,0):Ne),h.position.copy(h.target.position).addScaledVector(en,70),v.position.x=Ne.x,v.position.z=Ne.z,c.position.x=t.position.x,c.position.z=t.position.z;for(let pt of ae)pt.visible&&pt.quaternion.copy(t.quaternion);let at=F%1.3<.07||(F+.22)%1.3<.06?Se?9:5:.15;for(let pt of b)pt.emissiveIntensity=at;for(let pt of y)pt.emissiveIntensity=Se?1.8:.15;ft.visible=!g.mode&&Dt!=="",dt.uSh.value.set(zt,Math.max(0,l.position.y+210),lt),dt.uL.value=Se?.22:Math.min(1,h.intensity/3.5);let yt=I<1;return t.setViewOffset(I,1,yt?0:-(g.ofs??.15)*I*(1-.35*De),yt?.17:-.02,I,1),g.fade=J?g.uzak:0,g.parla||0};return g.yenile=()=>{Dt=""},g}var qh=[{t:"GBU-31",n:"GBU-31 JDAM",k:"HASSAS G\xDCD\xDCM K\u0130TL\u0130 BOMBA",d:"Standart 925 kg s\u0131n\u0131f\u0131 Mk 84 g\xF6vdesine tak\u0131lan kuyruk kiti, serbest d\xFC\u015Fen bombay\u0131 g\xFCd\xFCml\xFC m\xFChimmata \xE7evirir. B\u0131rak\u0131ld\u0131ktan sonra koordinata kendi y\xF6nelir; gece, bulut ve toz etkilemez.",s:[["Kapasite","2 adet"],["A\u011F\u0131rl\u0131k","\u2248 925 kg"],["G\xFCd\xFCm","GPS / INS"],["Menzil","\u2248 28 km"]]},{t:"AIM-120",n:"AIM-120 AMRAAM",k:"G\xD6R\xDC\u015E \xD6TES\u0130 HAVA-HAVA F\xDCZES\u0130",d:"Kendi radar\u0131n\u0131 ta\u015F\u0131r. Son a\u015Famada hedefi kendisi izledi\u011Fi i\xE7in pilot at\u0131\u015Ftan sonra d\xF6n\xFCp uzakla\u015Fabilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 160 kg"],["G\xFCd\xFCm","Aktif radar"],["H\u0131z","\u2248 Mach 4"]]},{t:"AIM-9X",n:"AIM-9X Sidewinder",k:"KISA MENZ\u0130L, ISI G\xDCD\xDCML\xDC",d:"Yak\u0131n hava muharebesi i\xE7in. K\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFCleyici ba\u015Fl\u0131\u011F\u0131 kaska ba\u011Fl\u0131 ni\u015Fang\xE2hla \xE7al\u0131\u015F\u0131r; pilot ba\u015F\u0131n\u0131 \xE7evirip bakt\u0131\u011F\u0131 hedefe kilitlenebilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 85 kg"],["G\xFCd\xFCm","K\u0131z\u0131l\xF6tesi"],["Uzunluk","3,02 m"]]},{t:"M61A1",n:"M61A1 Vulcan",k:"G\xD6VDE \u0130\xC7\u0130 20 MM TOP",d:"Kokpitin hemen arkas\u0131nda, sol tarafa g\xF6m\xFCl\xFC alt\u0131 namlulu d\xF6ner top. Namlular s\u0131rayla ate\u015Flendi\u011Fi i\xE7in y\xFCksek at\u0131\u015F h\u0131z\u0131nda bile a\u015F\u0131r\u0131 \u0131s\u0131nmaz.",s:[["Mermi","511 adet"],["At\u0131\u015F h\u0131z\u0131","6.000 / dk"],["Kalibre","20 mm"],["Namlu","6, d\xF6ner"]]}],dl=[{t:"S-01",n:"G\xF6vdeyle kayna\u015Fan kanat",b:"40\xB0 ok a\xE7\u0131s\u0131",d:"Kanat g\xF6vdeye keskin bir k\xF6\u015Feyle de\u011Fil, yumu\u015Fak bir ge\xE7i\u015Fle ba\u011Flan\u0131r. \xD6ne uzanan strake\u2019ler y\xFCksek h\xFCcum a\xE7\u0131s\u0131nda girdap \xFCretir, bu girdaplar kanat \xFCst\xFCndeki ak\u0131\u015F\u0131 tutar. Sonu\xE7: dar d\xF6n\xFC\u015Fte fazladan ta\u015F\u0131ma."},{t:"S-02",n:"Kabarc\u0131k kanopi",b:"360\xB0 g\xF6r\xFC\u015F",d:"Pilotun \xF6n\xFCn\xFC kesen bir \xE7er\xE7eve yok. Koltuk 30\xB0 geriye yat\u0131k, kumanda kolu sa\u011F yan konsolda. \u0130kisi birlikte pilotun 9 g alt\u0131nda bilincini ve kontrol\xFCn\xFC korumas\u0131na yard\u0131m eder."},{t:"S-03",n:"Kar\u0131n alt\u0131 hava al\u0131\u011F\u0131",b:"Sabit geometri",d:"Al\u0131k g\xF6vdenin alt\u0131nda oldu\u011Fu i\xE7in burun yukar\u0131 kalkt\u0131\u011F\u0131nda bile motor d\xFCzg\xFCn hava al\u0131r. Hareketli par\xE7as\u0131 olmad\u0131\u011F\u0131 i\xE7in hafiftir ve bak\u0131m\u0131 kolayd\u0131r."},{t:"S-04",n:"Tek motor, art yak\u0131c\u0131",b:"131 kN itki",d:"F110-GE-129 turbofan, hafif y\xFCkl\xFC bir F-16\u2019y\u0131 kendi a\u011F\u0131rl\u0131\u011F\u0131ndan fazla itkiyle iter. A\xE7\u0131l\u0131p kapanan l\xFCle, art yak\u0131c\u0131 devreye girince geni\u015Fler."}],pl=[{t:"KAAN",k:"Pilotlu \xB7 5. nesil sava\u015F u\xE7a\u011F\u0131",d:"TUSA\u015E\u2019\u0131n geli\u015Ftirdi\u011Fi \xE7ift motorlu sava\u015F u\xE7a\u011F\u0131. F\xFCzelerini g\xF6vde i\xE7inde ta\u015F\u0131r; kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in radarda daha az iz b\u0131rak\u0131r.",s:[["\u0130lk u\xE7u\u015F","\u015Eubat 2024"],["Azami h\u0131z","Mach 1,8"],["Uzunluk","\u2248 21 m"]]},{t:"H\xDCRJET",k:"Pilotlu \xB7 Jet e\u011Fitim u\xE7a\u011F\u0131",d:"Pilot adaylar\u0131n\u0131 F-16 ve KAAN\u2019a haz\u0131rlamak i\xE7in tasarlanan, sesten h\u0131zl\u0131 ve iki ki\u015Filik jet. Hafif taarruz g\xF6revi de yapabilir.",s:[["\u0130lk u\xE7u\u015F","Nisan 2023"],["Azami h\u0131z","Mach 1,4"],["Uzunluk","13,6 m"]]},{t:"H\xDCRKU\u015E",k:"Pilotlu \xB7 Temel e\u011Fitim u\xE7a\u011F\u0131",d:"1.600 beygirlik turboprop motorlu, iki ki\u015Filik e\u011Fitim u\xE7a\u011F\u0131. Ad\u0131n\u0131, kendi u\xE7a\u011F\u0131n\u0131 yapan havac\u0131 Vecihi H\xFCrku\u015F\u2019tan al\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2013"],["Azami h\u0131z","574 km/sa"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"]]},{t:"KIZILELMA",k:"\u0130nsans\u0131z \xB7 Jet motorlu sava\u015F u\xE7a\u011F\u0131",d:"Baykar\u2019\u0131n jet motorlu insans\u0131z sava\u015F u\xE7a\u011F\u0131. TCG Anadolu gibi k\u0131sa pistli gemilerden kalk\u0131p inebilecek \u015Fekilde tasarland\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2022"],["Kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8,5 ton"],["Uzunluk","14,7 m"]]},{t:"AKINCI",k:"\u0130nsans\u0131z \xB7 Taarruzi \u0130HA (T\u0130HA)",d:"\xC7ift turboprop motorlu, y\xFCksek irtifada u\xE7an b\xFCy\xFCk bir S\u0130HA. Testte 45.118 feet\u2019e, yani yakla\u015F\u0131k 13.750 metreye \xE7\u0131kt\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2019"],["Havada kal\u0131\u015F","24 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"]]},{t:"BAYRAKTAR TB2",k:"\u0130nsans\u0131z \xB7 Silahl\u0131 \u0130HA (S\u0130HA)",d:"T\xFCrkiye\u2019nin en tan\u0131nan S\u0130HA\u2019s\u0131. Burnunun alt\u0131ndaki kamera hedefi bulur ve lazerle i\u015Faretler, d\xF6rt ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2014"],["Rekor u\xE7u\u015F","27 sa 3 dk"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"]]},{t:"ANKA-3",k:"\u0130nsans\u0131z \xB7 U\xE7an kanat",d:"TUSA\u015E\u2019\u0131n kuyru\u011Fu olmayan jet motorlu insans\u0131z u\xE7a\u011F\u0131. D\xFCz g\xF6vdesi radar dalgalar\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana sa\xE7ar.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2023"],["Havada kal\u0131\u015F","10 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"]]},{t:"AKSUNGUR",k:"\u0130nsans\u0131z \xB7 Deniz karakol ve S\u0130HA",d:"\u0130ki dizel motoruyla g\xFCnlerce havada kalabilen TUSA\u015E S\u0130HA\u2019s\u0131. Denizalt\u0131 arama \u015Famand\u0131ras\u0131 da ta\u015F\u0131yabilir.",s:[["\u0130lk u\xE7u\u015F","Mart 2019"],["Havada kal\u0131\u015F","50 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"]]}],$d={t:"F-16 VIPER",k:"Pilotlu \xB7 4. nesil sava\u015F u\xE7a\u011F\u0131",s:[["\u0130lk u\xE7u\u015F","1974"],["Azami h\u0131z","Mach 2"],["\xDCretilen","4.600+"]]},Nr={KAAN:{alt:"T\xFCrkiye\u2019nin be\u015Finci nesil sava\u015F u\xE7a\u011F\u0131",bas:"Radarda g\xF6lge kadar iz.",o:[["G\xF6vde i\xE7i silah yuvas\u0131","Kapaklar sadece at\u0131\u015Fta a\xE7\u0131l\u0131r","F\xFCzeler g\xF6vdenin alt\u0131ndaki kapaklar\u0131n arkas\u0131nda ta\u015F\u0131n\u0131r. Kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in u\xE7ak radara \xE7ok daha k\xFC\xE7\xFCk g\xF6r\xFCn\xFCr.","DoorL"],["Tek par\xE7a kanopi","Geni\u015F ekranl\u0131 kokpit","Pilotun \xF6n\xFCnde \xE7er\xE7eve yok. G\xF6stergelerin yerini geni\u015F bir dokunmatik ekran ve kaska yans\u0131yan ni\u015Fang\xE2h al\u0131r.","Canopy"],["E\u011Fik \xE7ift kuyruk","Gizlilik geometrisi","\u0130ki dikey kuyruk d\u0131\u015Fa do\u011Fru e\u011Fiktir. D\xFCz ve e\u011Fik y\xFCzeyler radar dalgas\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana yans\u0131t\u0131r.","RudL"],["\xC7ift motor","\u0130ki art yak\u0131c\u0131","Prototiplerde iki F110 turbofan kullan\u0131l\u0131yor; ileride yerli motorla u\xE7mas\u0131 planlan\u0131yor.","BurnerL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","21 \u015Eubat 2024"],["M\xFCrettebat","1 pilot"],["Motor","2 \xD7 F110 (prototip)"],["Uzunluk","\u2248 21 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 14 m"],["Azami h\u0131z","Mach 1,8 (hedef)"],["Silahlar","G\xF6vde i\xE7inde ve kanat alt\u0131nda"]]},HURJET:{alt:"Sesten h\u0131zl\u0131 jet e\u011Fitim u\xE7a\u011F\u0131",bas:"Pilotlar burada sesi ge\xE7er.",o:[["Kademeli iki koltuk","Arka koltuk daha y\xFCksekte","E\u011Fitmen arkada, \xF6\u011Frenciden y\xFCksekte oturur ve onun omzunun \xFCst\xFCnden ileriyi g\xF6r\xFCr.","Canopy"],["Tek motor","F404 turbofan","Art yak\u0131c\u0131l\u0131 tek motor u\xE7a\u011F\u0131 sesten h\u0131zl\u0131 u\xE7urur. Ayn\u0131 motor ailesi ba\u015Fka e\u011Fitim ve sava\u015F u\xE7aklar\u0131nda da kullan\u0131l\u0131yor.","Nozzle"],["Kanat ucu raylar\u0131","Silahl\u0131 e\u011Fitim","Kanat u\xE7lar\u0131ndaki raylar ve kanat alt\u0131 istasyonlarla silahl\u0131 e\u011Fitim ve hafif taarruz g\xF6revi yapabilir.","RailL"],["Yatay kuyruk","Burnu kald\u0131ran y\xFCzey","Kuyruktaki hareketli y\xFCzeyler burnu kald\u0131r\u0131p indirir; manevra e\u011Fitiminin b\xFCy\xFCk k\u0131sm\u0131 bunlarla yap\u0131l\u0131r.","StabL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","25 Nisan 2023"],["M\xFCrettebat","2 (\xF6\u011Frenci, e\u011Fitmen)"],["Motor","1 \xD7 F404"],["Uzunluk","13,6 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 9,8 m"],["Azami h\u0131z","Mach 1,4"],["Servis tavan\u0131","\u2248 13.700 m"]]},HURKUS:{alt:"TUSA\u015E\u2019\u0131n tasarlad\u0131\u011F\u0131 ilk e\u011Fitim u\xE7a\u011F\u0131",bas:"Her pilotun ilk okulu.",o:[["Turboprop motor","1.600 beygir","PT6A-68T motoru burundaki pervaneyi \xE7evirir. Pilot aday\u0131 jete ge\xE7meden \xF6nce burada u\xE7may\u0131 \xF6\u011Frenir.","Prop"],["\u0130ki ki\u015Filik kokpit","F\u0131rlatma koltuklar\u0131","\xD6\u011Frenci \xF6nde, e\u011Fitmen arkada oturur. \u0130ki koltuk da yerdeyken bile \xE7al\u0131\u015Fabilen f\u0131rlatma koltu\u011Fudur.","Canopy"],["Kanat alt\u0131 istasyonlar","H\xDCRKU\u015E-C","Silahl\u0131 C modeli kanat alt\u0131nda C\u0130R\u0130T roketi ve k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131yabilir.","MamL"],["Kuyruk","Akrobasiye dayan\u0131kl\u0131","G\xF6vde ve kuyruk, takla ve tonoz gibi akrobasi manevralar\u0131n\u0131n y\xFCklerine g\xF6re tasarland\u0131.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","29 A\u011Fustos 2013"],["M\xFCrettebat","2"],["Motor","PT6A-68T, 1.600 shp"],["Uzunluk","\u2248 11 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"],["Azami h\u0131z","574 km/sa"],["Servis tavan\u0131","\u2248 10.500 m"]]},KIZILELMA:{alt:"Gemiden kalkabilen insans\u0131z sava\u015F u\xE7a\u011F\u0131",bas:"Kokpiti yok, cesareti var.",o:[["Kanardlar","\xD6ndeki k\xFC\xE7\xFCk kanatlar","Burnun arkas\u0131ndaki kanardlar \xE7eviklik verir ve k\u0131sa mesafede kalk\u0131\u015Fa yard\u0131m eder.","CanardL"],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat\u0131 g\xF6vde i\xE7inde ta\u015F\u0131yabildi\u011Fi i\xE7in radar izi k\xFC\xE7\xFCk kal\u0131r. Gerekirse kanat alt\u0131 da kullan\u0131l\u0131r.","DoorL"],["Burun sens\xF6rleri","Pilot yok","Yer istasyonundan izlenir; kalk\u0131\u015F, ini\u015F ve rota takibini kendi yapar.","Goz"],["Tek jet motoru","E\u011Fik kuyruklar","\u0130lk modeller ses alt\u0131 h\u0131zda u\xE7ar. D\u0131\u015Fa e\u011Fik iki kuyruk radar dalgas\u0131n\u0131 yana sa\xE7ar.","Nozzle"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","14 Aral\u0131k 2022"],["M\xFCrettebat","Yok (insans\u0131z)"],["Uzunluk","14,7 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","10 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8.500 kg"],["Faydal\u0131 y\xFCk","1.500 kg"],["Motor","1 turbofan"]]},AKINCI:{alt:"Y\xFCksek irtifada u\xE7an taarruzi insans\u0131z hava arac\u0131",bas:"Bir g\xFCn boyunca g\xF6kte.",o:[["\xC7ift turboprop","\u0130ki motor","Her kanatta bir turboprop motor var; pervaneler u\xE7a\u011F\u0131 \xF6ne \xE7eker.","PropL"],["Burun alt\u0131 kamera","Gece ve g\xFCnd\xFCz","D\xF6nen kamera k\u0131z\u0131l\xF6tesi de g\xF6r\xFCr. G\xF6vdede radar da ta\u015F\u0131yabilir.","Goz"],["Kanat alt\u0131 istasyonlar","\u2248 1,5 ton y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 bomba ve f\xFCze ta\u015F\u0131r.","Yuk1L"],["Uydu ba\u011Flant\u0131s\u0131","G\xF6r\xFC\u015F \xF6tesi","S\u0131rttaki uydu anteni sayesinde yer istasyonundan \xE7ok uzakta kontrol edilebilir.","Sat"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","6 Aral\u0131k 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"],["Uzunluk","12,2 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.000 kg"],["\u0130rtifa rekoru","\u2248 13.750 m"],["Havada kal\u0131\u015F","\u2248 24 saat"]]},TB2:{alt:"D\xFCnyada en \xE7ok tan\u0131nan T\xFCrk S\u0130HA\u2019s\u0131",bas:"K\xFC\xE7\xFCk, sessiz, her \u015Feyi g\xF6r\xFCr.",o:[["Burun alt\u0131 kamera","Lazerle i\u015Faretler","D\xF6nen kamera g\xFCnd\xFCz ve k\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFC al\u0131r, hedefi lazerle i\u015Faretler.","Goz"],["\u0130tici pervane","Motor arkada","Motor g\xF6vdenin arkas\u0131ndad\u0131r ve pervane u\xE7a\u011F\u0131 iter. B\xF6ylece \xF6ndeki kameran\u0131n g\xF6r\xFC\u015F\xFC a\xE7\u0131k kal\u0131r.","Prop"],["D\xF6rt istasyon","Ak\u0131ll\u0131 m\xFChimmat","Kanat alt\u0131nda d\xF6rt k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.","Mam0L"],["\xC7ift kuyruk kiri\u015Fi","Ters V kuyruk","Kuyruk iki ince kiri\u015F \xFCzerinde durur ve ters V \u015Feklindedir.","ElevL"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","2014"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"],["Uzunluk","6,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 700 kg"],["Faydal\u0131 y\xFCk","\u2248 150 kg"],["Rekor u\xE7u\u015F","27 sa 3 dk"]]},ANKA3:{alt:"Kuyruksuz, jet motorlu insans\u0131z u\xE7an kanat",bas:"Kuyru\u011Fu yok, izi yok.",o:[["U\xE7an kanat","Dikey kuyruk yok","G\xF6vde ve kanat tek par\xE7ad\u0131r. Dikey kuyruk olmad\u0131\u011F\u0131 i\xE7in yandan bakan radar zor g\xF6r\xFCr.",[0,0,-.4]],["S\u0131rttaki hava giri\u015Fi","A\u015Fa\u011F\u0131dan g\xF6r\xFCnmez","Motorun hava giri\u015Fi s\u0131rtta oldu\u011Fu i\xE7in yerdeki radar motorun fan\u0131n\u0131 g\xF6remez.",[0,.55,1.2]],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat g\xF6vdenin i\xE7indeki yuvada ta\u015F\u0131n\u0131r.","DoorL"],["Arka kenar y\xFCzeyleri","Y\xF6n ve yunuslama","U\xE7a\u011F\u0131n y\xF6n\xFCn\xFC kanad\u0131n arka kenar\u0131ndaki hareketli y\xFCzeyler verir.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","28 Aral\u0131k 2023"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.500 kg"],["Faydal\u0131 y\xFCk","\u2248 1.200 kg"],["Havada kal\u0131\u015F","\u2248 10 saat"],["Motor","1 turbofan"]]},AKSUNGUR:{alt:"G\xFCnlerce havada kalabilen deniz karakol S\u0130HA\u2019s\u0131",bas:"\u0130ki g\xFCn boyunca denizin \xFCst\xFCnde.",o:[["\u0130ki dizel motor","Az yak\u0131t","Yak\u0131t\u0131 az harcayan iki motor sayesinde hafif y\xFCkle 50 saate kadar havada kalabilir.","PropL"],["Sonar \u015Famand\u0131ras\u0131","Denizalt\u0131 arama","G\xF6vde alt\u0131ndan b\u0131rak\u0131lan \u015Famand\u0131ralar suyun alt\u0131n\u0131 dinler.","SonoL"],["Alt\u0131 istasyon","\u2248 750 kg y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 m\xFChimmat, g\xF6zetleme podu ya da \u015Famand\u0131ra ta\u015F\u0131r.","Mam1L"],["24 metre kanat","Uzun ve ince","Uzun ince kanat az s\xFCrt\xFCnme yarat\u0131r; uzun s\xFCre havada kalman\u0131n s\u0131rr\u0131 budur.","AilL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","20 Mart 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"],["Uzunluk","\u2248 11,6 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 3.300 kg"],["Faydal\u0131 y\xFCk","\u2248 750 kg"],["Havada kal\u0131\u015F","50 saate kadar"]]}};var Pe=i=>document.querySelector(i),yl=i=>[...document.querySelectorAll(i)],mn=new URLSearchParams(location.search),Wn=mn.has("p")?+mn.get("p"):null,wi=matchMedia("(max-width:820px),(pointer:coarse)").matches,Ca=matchMedia("(prefers-reduced-motion:reduce)").matches,Xn=["F16",...Vn],zr=["F-16",...pl.map(i=>i.t.replace("BAYRAKTAR ",""))],ep=[$d,...pl],vl=i=>i.toLowerCase(),tp=()=>{let i=location.hash.slice(1).toLowerCase();return Xn.find(e=>vl(e)===i)||null},Zt=mn.has("site")?mn.get("site"):tp(),Kh=i=>{let e=document.createElement("div");e.style.cssText="position:fixed;top:0;width:0;height:100"+i,document.body.append(e);let t=e.offsetHeight;return e.remove(),t||innerHeight},xl=17.9,np=xl+.9,ip=()=>Zt==="F16"?np:Zt?it.END:0,Xi=innerHeight,ml=()=>{Xi=wi?Kh("svh"):innerHeight;let i=ip();Pe("#track").style.height=Zt?wi?(i+1)*Xi+(Kh("lvh")-Xi)+"px":(i+1)*100+"vh":"0px"};ml();"scrollRestoration"in history&&(history.scrollRestoration="manual");var sp=(i,e,t)=>{i.innerHTML=e.map((n,s)=>`<button type="button" aria-pressed="${!s}">${n.t}</button>`).join(""),[...i.children].forEach((n,s)=>n.onclick=()=>t(s))},La=(i,e)=>[...i.children].forEach((t,n)=>t.setAttribute("aria-pressed",e===n));function rp(i){let e=qh[i];La(Pe("#armTabs"),i),Pe("#armBody").innerHTML=`<div><h3>${e.n}</h3><p class="kick">${e.k}</p><p>${e.d}</p></div><dl>${e.s.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join("")}</dl>`}sp(Pe("#armTabs"),qh,rp);rp(0);var Jd=-1;function ap(i){if(i===Jd)return;Jd=i;let e=dl[i];La(Pe("#engTabs"),i),Pe("#engBody").innerHTML=`<div class="row"><h3>${e.n}</h3><span>${e.b}</span></div><p>${e.d}</p>`,yl("#spots .spot").forEach((t,n)=>t.classList.toggle("on",n===i))}var op=[12.45,13.1,13.85,14.6];Pe("#spots").innerHTML=dl.map(i=>`<button class="spot" type="button" aria-label="${i.n}"><i></i><b>${i.t}</b></button>`).join("");var Ns=i=>scrollTo({top:i*Xi,behavior:Ca?"auto":"smooth"});sp(Pe("#engTabs"),dl,i=>Ns(op[i]));yl("#spots .spot").forEach((i,e)=>i.onclick=()=>Ns(op[e]));ap(0);var $h=[["Tanks","2 yak\u0131t tank\u0131",2660],["Bombs","2 JDAM",1850],["Stores","4 hava-hava f\xFCzesi",490]],gl={Tanks:1,Bombs:1,Stores:1},lp=()=>{};Pe("#loadBtns").innerHTML=$h.map(i=>`<button type="button" aria-pressed="true">${i[1]}</button>`).join("");function cp(){let i=11920+$h.reduce((t,n)=>t+(gl[n[0]]?n[2]:0),0),e=131e3/(i*9.81);Pe("#loadKg").textContent=i.toLocaleString("tr-TR")+" kg",Pe("#loadTw").textContent=e.toFixed(2).replace(".",","),Pe("#loadBar").style.transform=`scaleX(${e/1.3})`,Pe("#loadTip").textContent=e>=1?"\u0130tki a\u011F\u0131rl\u0131ktan b\xFCy\xFCk: dikey t\u0131rman\u0131rken bile h\u0131zlanabilir.":e>.85?"Dengeli y\xFCk: \xE7evik ama dikey t\u0131rman\u0131\u015Fta h\u0131z kaybeder.":"A\u011F\u0131r y\xFCk: menzil ve vuru\u015F g\xFCc\xFC var, \xE7eviklik azald\u0131."}[...Pe("#loadBtns").children].forEach((i,e)=>i.onclick=()=>{let t=$h[e][0];gl[t]^=1,i.setAttribute("aria-pressed",!!gl[t]),lp(t,!!gl[t]),cp()});cp();var Ry=["Normal","Gece g\xF6r\xFC\u015F\xFC","Termal"],xi=+(mn.get("m")||0),Jh=i=>{xi=i%3,Pe("#mode span").textContent=Ry[xi],document.body.dataset.mode=xi};Pe("#mode").onclick=()=>Jh(xi+1);Jh(xi);var Yh={hero:Pe("#hero").innerHTML,card:Pe("#card").innerHTML,turn:Pe("#turn").innerHTML},Cy=i=>`<dl class="nums">${i.map(e=>`<div><dd>${e[1]}</dd><dt>${e[0]}</dt></div>`).join("")}</dl>`,Py={F16:"\u2019y\u0131",KAAN:"\u2019\u0131",HURJET:"\u2019i",HURKUS:"\u2019u",KIZILELMA:"\u2019y\u0131",AKINCI:"\u2019y\u0131",TB2:"\u2019yi",ANKA3:"\u2019\xFC",AKSUNGUR:"\u2019u"},jd=i=>zr[Xn.indexOf(i)]+Py[i],qi=[],Pa=[],Zh=-1;function Qd(){let i=Zt,e=Xn.indexOf(i);document.body.dataset.site=i?vl(i):"",document.body.classList.toggle("secimde",!i),Pe("#logoAd").textContent=i?zr[e]==="F-16"?"F-16 VIPER":zr[e]:"HANGAR",document.title=i?(i==="F16"?"F-16 Viper":ep[e].t)+" \xB7 Hangar":"Hangar \xB7 U\xE7a\u011F\u0131n\u0131 se\xE7";for(let t of yl(".pan"))t.style.opacity=0,t.style.visibility="hidden";if(i==="F16"||!i)Pe("#hero").innerHTML=Yh.hero,Pe("#card").innerHTML=Yh.card,Pe("#turn").innerHTML=Yh.turn,qi=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m ve bi\xE7im",2.5],[4.55,"G\xF6rev u\xE7u\u015Fu",5.2],[7.8,"M\xFChimmat",9.1],[9.95,"G\xF6rev ve m\xFCrettebat",11],[12,"M\xFChendislik",12.45],[15,"Teknik \xF6zellikler",16.4],[xl,"S\u0131ra sende",np]],Pa=[["#card",2,3],["#arms",8.45,9.85],["#crew",10.15,11.85],["#load2",10.15,11.85],["#eng",12.1,14.95],["#specs",15.45,17],["#turn",xl+.12,99]];else{let t=pl[e-1],n=Nr[i];Pe("#hero").innerHTML=`<p class="mono">${t.k}</p><h1>${t.t.replace("BAYRAKTAR ","")}</h1><p>${n.alt}</p>`,Pe("#card").innerHTML=`<p class="mono">01 \u2014 Tasar\u0131m</p><h2>${n.bas}</h2><p>${t.d}</p>${Cy(t.s)}`,Pe("#tkEngTabs").innerHTML=n.o.map((s,r)=>`<button type="button">${String(r+1).padStart(2,"0")}</button>`).join(""),[...Pe("#tkEngTabs").children].forEach((s,r)=>s.onclick=()=>Ns(it.muh+.45+r*.7)),Pe("#tkSpots").innerHTML=n.o.map((s,r)=>`<button class="spot" type="button" aria-label="${s[0]}"><i></i><b>${String(r+1).padStart(2,"0")}</b></button>`).join(""),[...Pe("#tkSpots").children].forEach((s,r)=>s.onclick=()=>Ns(it.muh+.45+r*.7)),Zh=-1,Pe("#tkSpH").textContent="Rakamlarla "+t.t.replace("BAYRAKTAR ",""),Pe("#tkSpDl").innerHTML=n.tb.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join(""),Pe("#turn").innerHTML=`<h2>S\u0131ra sende.</h2><p>${jd(i)} g\xFCn bat\u0131m\u0131nda dar bir vadide u\xE7ur: 14 kap\u0131, tonoz ve takla serbest.</p><div class="btns"><button class="goFly big" type="button">${jd(i)} u\xE7ur</button><button class="goSec" type="button">Ba\u015Fka u\xE7ak se\xE7</button><button class="goTop" type="button">Ba\u015Ftan izle</button></div>`,qi=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m",1.75],[it.g0-.2,"G\xF6rev u\xE7u\u015Fu",it.g0+.35],[it.muh,"M\xFChendislik",it.muh+.45],[it.ozl,"\xD6zellikler",it.ozl+.6],[it.son,"S\u0131ra sende",it.END]],Pa=[["#card",1.2,2.4],["#tkGor",it.g0+.08,it.g1-.08],["#tkEng",it.muh+.15,it.ozl-.05],["#tkSpecs",it.ozl+.15,it.son-.05],["#turn",it.son+.15,99]]}Pa=Pa.map(([t,n,s])=>({el:Pe(t),a:n,b:s})),Pe("#nav").innerHTML=qi.map(t=>`<button type="button" aria-label="${t[1]}"><span>${t[1]}</span></button>`).join(""),[...Pe("#nav").children].forEach((t,n)=>t.onclick=()=>Ns(qi[n][2]))}function Ly(i){if(i===Zh)return;Zh=i;let e=Nr[Zt];if(!e)return;La(Pe("#tkEngTabs"),i);let t=e.o[Math.max(0,i)];Pe("#tkEngBody").innerHTML=`<div class="row"><h3>${t[0]}</h3><span>${t[1]}</span></div><p>${t[2]}</p>`,[...Pe("#tkSpots").children].forEach((n,s)=>n.classList.toggle("on",s===i))}var En=Math.max(0,Xn.indexOf((()=>{try{return localStorage.getItem("site")}catch{}})()||"F16"));Pe("#seList").innerHTML=zr.map(i=>`<button type="button">${i}</button>`).join("");function jh(){let i=ep[En];La(Pe("#seList"),En),Pe("#seNo").textContent=`${En+1} / ${Xn.length}`,Pe("#seAd").textContent=i.t.replace("BAYRAKTAR ",""),Pe("#seKick").textContent=i.k,Pe("#seNums").innerHTML=i.s.map(n=>`<div><dd>${n[1]}</dd><dt>${n[0]}</dt></div>`).join(""),Pe("#seGo").textContent=zr[En]+" sitesini a\xE7";let e=Pe("#seList"),t=e.children[En];e.scrollTo({left:t.offsetLeft-e.clientWidth/2+t.clientWidth/2,behavior:"smooth"})}var kr=i=>{En=(En+i+Xn.length)%Xn.length,jh()};[...Pe("#seList").children].forEach((i,e)=>i.onclick=()=>{En=e,jh()});Pe("#seL").onclick=()=>kr(-1);Pe("#seR").onclick=()=>kr(1);jh();async function Iy(){let i=new ca({canvas:Pe("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Wn!==null});i.toneMapping=Si,i.shadowMap.enabled=!0,i.shadowMap.type=Zc;let e=G=>Pe("#bar").style.transform=`scaleX(${G})`,t=()=>new Promise(G=>setTimeout(G,0));await Id(wi,G=>e(G*.6));let n=new Cn;n.background=new Ke("#0b0d11");let s=(G,Se,De,vt,ut,en,Nn)=>{let jt=new Ze(new Yt(G,Se),new Ut({color:new Ke(en).multiplyScalar(Nn),side:2}));jt.position.set(De,vt,ut),jt.lookAt(0,0,0),n.add(jt)};s(16,3,0,11,.01,"#fff1da",7),s(3,16,-11,5,3,"#ffd9a6",4),s(18,2.2,3,3,13,"#bcd0ff",2.6),s(18,2.2,-3,4,-13,"#ffcf98",3.2),s(30,30,0,-12,.01,"#2a2622",1);let r=new _r(i).fromScene(n,.03).texture,a={},o={studio:kd,runway:Dd,strike:Ud,hangar:Nd,filo:Zd},l=G=>{if(!a[G]){let Se=a[G]=o[G](wi);Se.scene.environment=r,u(Se.scene)}return a[G]},c={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},h=new Set,u=G=>G.traverse(Se=>Se.material&&[].concat(Se.material).forEach(De=>{De.isMeshStandardMaterial&&(De.userData.e??=De.envMapIntensity,h.add(De))}));mn.has("dbg")&&(window.A=a);let f=Zt==="F16";(f||Wn!==null)&&(l("studio"),e(.75),await t(),l("runway"),e(.9),await t()),l("filo"),!f&&Zt&&await a.filo.load,(Wn!==null||mn.has("bench"))&&(l("strike"),l("hangar"),await a.filo.load);let d=i.getContext(),v=d.getExtension("WEBGL_debug_renderer_info"),_=/Intel|UHD|Iris|Vega/i.test(v?d.getParameter(v.UNMASKED_RENDERER_WEBGL):""),p=new al(i,new yn(4,4,{type:Fn,samples:4})),m=new ol(a.filo.scene,a.filo.camera),b=new Lr(new Ce(4,4),.42,.62,.9),y=b.setSize.bind(b);b.setSize=(G,Se)=>{let De=wi||_?.45:.55;y(Math.round(G*De),Math.round(Se*De))};let g=new Pr({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new Ce},uMode:{value:0},uVin:{value:.75},uBul:{value:0},uPrev:{value:null},uMix:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;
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
      c=mix(c,vec3(1.,.86,.62),uFlash);c*=1.-uFade;if(uMix>.001)c=mix(c,texture2D(uPrev,v).rgb,uMix);gl_FragColor=vec4(c,1.);}`});p.addPass(m),p.addPass(b),g.material.toneMapped=!1,p.addPass(g);let R=null,w=0,D="",$=0,E=new Ce,P=new Ce,H=1,W=1,re=Math.min(devicePixelRatio,2),z=Math.max(Math.min(re,1),re*.8),X=()=>{H=innerWidth,W=wi?Kh("lvh"):innerHeight,i.setPixelRatio(re),i.setSize(H,W,!1),p.setPixelRatio(re),p.setSize(H,W),g.uniforms.uPx.value.set(1/(H*re),1/(W*re)),i.getDrawingBufferSize(E),R&&R.dispose(),R=new ko(E.x,E.y),g.uniforms.uPrev.value=R,w=0};X(),addEventListener("resize",()=>{if(wi&&innerWidth===H)return;let G=scrollY/Xi;ml(),X(),wi&&scrollTo({top:G*Xi,behavior:"instant"})});let Q=Wn??scrollY/Xi,fe=performance.now(),ue=fe,K="",k=Wn!==null||Q>.3||Ca?9:-.3,T=0,Y=0,B=0,q=-1,te="",ge=0,j=En,O=0,ve=null,we=!1;mn.has("intro")&&(k=+mn.get("intro"));let Ee=G=>Zt!=="F16"?"filo":G<.85?"studio":G<4.55?"runway":G<9.95?"strike":G<12?"hangar":"studio",Z=(G,Se=.22,De=.28)=>Q<G?Me(se(Q,G-Se,G)):1-Me(se(Q,G,G+De)),oe=(G,Se=!0)=>{let De=()=>{Zt=G;try{G&&localStorage.setItem("site",G)}catch{}location.hash!==(G?"#"+vl(G):"")&&history.pushState(null,"",G?"#"+vl(G):location.pathname+location.search),Qd(),ml(),scrollTo({top:0,behavior:"instant"}),Q=0,k=Ca?9:-.3,G==="F16"&&(l("studio"),l("runway")),te="",fe=performance.now()};if(!Se||Ca){De();return}ve=De};addEventListener("popstate",()=>{let G=tp();G!==Zt&&oe(G)});let Re=G=>{let Se=new Set;return G.traverse(De=>De.material&&[].concat(De.material).forEach(vt=>{for(let ut of["map","bumpMap"])vt[ut]?.image&&Se.add(vt[ut])})),Se},Te=new Set,he=new yn(48,32,{type:Fn,samples:4}),Le={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],filo:[()=>a.filo.secim(0,0,1.8,0),...Vn.map(G=>()=>a.filo.site(G,1,0,1.8,9,Nr[G].o)),...Array.from({length:32},(G,Se)=>()=>a.filo.kare(Se>>2,((Se&3)+.3)/4,0,1.8)),()=>a.filo.kare(5,(2+2.65)/4,0,1.8),()=>a.filo.kare(3,3.25/4,0,1.8)]},Ue=(G,Se,De,vt)=>G.update(Se,De,vt)||0,C=async(G,Se)=>{let De=l(G);if(De.load&&await De.load,await Se(),De.prep)for(let ut=0;ut<8;ut++)De.prep(ut),await Se();i.setRenderTarget(p.renderTarget1);let vt=i.compileAsync(De.scene,De.camera);i.setRenderTarget(null),await Promise.race([vt.catch(()=>{}),new Promise(ut=>setTimeout(ut,1500))]);for(let ut of Re(De.scene))Te.has(ut)||(Te.add(ut),i.initTexture(ut),await Se());for(let ut of Le[G]){if(we)break;(K!==G||G==="filo"||Wn!==null||!document.body.classList.contains("ready"))&&(typeof ut=="function"?ut():Ue(De,ut,0,1.8),De.camera.updateMatrixWorld(),i.setRenderTarget(he),i.render(De.scene,De.camera),i.setRenderTarget(null),G==="filo"&&De.yenile()),await Se()}};Wn===null&&!mn.has("fly")&&f&&await Promise.race([(async()=>{await C("studio",t),await C("runway",t)})().catch(console.warn),new Promise(G=>setTimeout(G,4e3))]),e(1);let A=()=>new Promise(G=>window.requestIdleCallback?requestIdleCallback(()=>G(),{timeout:400}):setTimeout(G,60));Wn===null&&setTimeout(async()=>{for(let G of f?["strike","hangar","filo"]:["filo","studio","runway","strike","hangar"])await C(G,A).catch(console.warn);he.dispose()},2600);let ie=()=>{if(Wn===null||++ge<=3)return!1;let G=Pe("#c"),Se=new Image;return Se.src=G.toDataURL("image/jpeg",.95),Se.style.cssText="position:fixed;inset:0;width:100vw;height:100vh",Pe("#load").remove(),G.replaceWith(Se),!0},Ae=re,be={},me=G=>{Math.abs(G-re)>.01&&(re=G,X())},Ve=G=>{if(!(G>.09||document.hidden)&&(T+=G,++Y===20)){let Se=T/Y*1e3;Se>20.5&&re>z?(++B>1||Se>28)&&(be[K]=Math.max(z,re*(Se>28?.78:.88)),me(be[K]),B=0):B=0,T=Y=0}},Ie=G=>{be[K]&&!be[G]&&(be[G]=Math.min(Ae,be[K]*1.15)),K=G,T=Y=B=0,me(be[G]??Ae)};lp=(G,Se)=>a.hangar?.setLoad(G,Se);let We=Pe("#hud"),qe=We.getContext("2d"),Ye={},ae=null,ct=0,He=()=>{let G=ae.st,Se=(ut,en)=>(Ye[ut]?1:0)-(Ye[en]?1:0),De=Se("ArrowRight","ArrowLeft")+Se("KeyD","KeyA"),vt=Se("ArrowUp","ArrowDown")+Se("KeyW","KeyS");(De||vt||He.key)&&(G.ix=At(De,-1,1),G.iy=At(vt,-1,1),He.key=!!(De||vt)),G.iz=Se("KeyE","KeyQ"),G.ab=!!(Ye.ShiftLeft||Ye.ShiftRight||Ye.Space||He.ab)},je=(()=>{try{return localStorage.getItem("ucak")||"F16"}catch{return"F16"}})(),Je=()=>je==="F16"?"f16-en-iyi":"en-iyi-"+je,Fe=()=>{try{return+localStorage.getItem(Je())||0}catch{return 0}},et=G=>G.toFixed(1).replace(".",",")+" sn",mt=(G,Se,De)=>{Pe("#flyMsg h2").textContent=G,Pe("#flyMsg .say").textContent=Se,Pe("#flyGo").textContent=De,Pe("#flyBest").textContent=Fe()?"En iyi skorun: "+et(Fe()):"",Pe("#flyMsg").hidden=!1};Pe("#flyPick").innerHTML=zr.map(G=>`<button type="button">${G}</button>`).join("");let wt=async G=>{je=G;try{localStorage.setItem("ucak",G)}catch{}if(La(Pe("#flyPick"),Xn.indexOf(G)),G==="F16")ae.ucak("F16");else{let Se=l("filo");Pe("#flyGo").disabled=!0,await Se.load,ae.ucak(G,Se.ucak(G)),u(ae.scene),h.forEach(De=>De.envMapIntensity=De.userData.e*c.flight),Pe("#flyGo").disabled=!1}document.body.classList.toggle("noab",!ae.tip().ab),Pe("#flyBest").textContent=Fe()?"En iyi skorun: "+et(Fe()):"",ae.reset(),ae.st.mode="hazir"};[...Pe("#flyPick").children].forEach((G,Se)=>G.onclick=()=>{wt(Xn[Se]),G.blur()});let tt=G=>{typeof G!="string"&&(G=Zt||Xn[En]),ae||(ae=Wd(wi,r),ae.scene.environment=r,a.flight=ae,u(ae.scene),ae.cockpit.load.then(()=>{u(ae.scene);let Se=ae.cockpit.G;Se.position.copy(ae.camera.position),Se.visible=!0,i.setRenderTarget(he),i.render(ae.scene,ae.camera),i.setRenderTarget(null),Se.visible=!1}),ae.onEnd=Se=>setTimeout(()=>{if(!we)return;let De=ae.st,vt=ae.n-De.hit,ut=De.time+vt*5;if(Se){let en=Fe(),Nn=!en||ut<en;if(Nn)try{localStorage.setItem(Je(),ut)}catch{}mt(Nn?"Yeni rekor!":"Parkur bitti",`${De.hit}/${ae.n} kap\u0131, skor ${et(ut)}`+(vt?" (ka\xE7an her kap\u0131 +5 sn).":".")+(De.figur?` ${De.figur} fig\xFCr yapt\u0131n.`:""),"Tekrar u\xE7")}else mt("U\xE7a\u011F\u0131 kaybettin",De.vrille?"U\xE7ak viteye girdi ve toparlanamad\u0131. Kumanday\u0131 b\u0131rak, burnu a\u015Fa\u011F\u0131 ver, gaz\u0131 a\xE7.":`${De.hit} kap\u0131 ge\xE7tin. Vadide al\xE7al ama yere yakla\u015F\u0131nca burnu kald\u0131r.`,"Tekrar dene")},Se?700:1400)),we=!0,document.body.classList.add("flying"),ae.st.mode="hazir",ae.reset(),ae.st.mode="hazir",mt("Vadi parkuru",`U\xE7a\u011F\u0131n\u0131 se\xE7. ${ae.n} kap\u0131dan ge\xE7, yere \xE7arpma, en k\u0131sa s\xFCrede bitir.`,"Kalk\u0131\u015F"),wt(G),Pe("#flyGo").focus()},ke=()=>{a.filo?.yenile?.(),we=!1,ct=0,document.body.classList.remove("flying","dead"),Pe("#flyMsg").hidden=!0,fe=performance.now()};document.addEventListener("click",G=>{let Se=G.target.closest(".goFly,.goSec,.goTop");Se&&(Se.classList.contains("goFly")?tt():Se.classList.contains("goSec")?oe(null):Ns(0))}),Pe("#seGo").onclick=()=>oe(Xn[En]),Pe("#seFly").onclick=()=>tt(Xn[En]),Pe("#flyExit").onclick=ke,Pe("#flyGo").onclick=()=>{ae.reset(),Pe("#flyMsg").hidden=!0,Pe("#flyGo").blur()},Pe("#flyView").onclick=G=>{ae.toggleView(),G.currentTarget.blur()};for(let[G,Se]of[["#flyRoll","tonoz"],["#flyLoop","takla"]])Pe(G).onpointerdown=De=>{De.preventDefault(),De.stopPropagation(),ae?.figur(Se)};addEventListener("keydown",G=>{if(G.code==="KeyV"&&!G.repeat&&Jh(xi+1),!we){Zt||(G.code==="ArrowRight"?(kr(1),G.preventDefault()):G.code==="ArrowLeft"?(kr(-1),G.preventDefault()):G.code==="Enter"&&!G.target.closest("button")&&oe(Xn[En]));return}if(G.code==="Escape")return ke();G.code==="KeyC"&&!G.repeat&&ae.toggleView(),G.code==="KeyR"&&!G.repeat&&ae.figur("tonoz"),G.code==="KeyT"&&!G.repeat&&ae.figur("takla"),Ye[G.code]=!0,Pe("#flyMsg").hidden&&/Arrow|Space/.test(G.code)&&G.preventDefault()}),addEventListener("keyup",G=>Ye[G.code]=!1),addEventListener("blur",()=>{for(let G in Ye)Ye[G]=!1});let V=0,Be=null;addEventListener("wheel",G=>{if(Zt||we)return;let Se=performance.now();Se-V<450||Math.abs(G.deltaY)+Math.abs(G.deltaX)<8||(V=Se,kr((Math.abs(G.deltaX)>Math.abs(G.deltaY)?G.deltaX:G.deltaY)>0?1:-1))},{passive:!0}),addEventListener("pointerdown",G=>{Be=!Zt&&!we&&!G.target.closest("button")?G.clientX:null}),addEventListener("pointerup",G=>{if(Be===null)return;let Se=G.clientX-Be;Be=null,Math.abs(Se)>45&&kr(Se<0?1:-1)});let Oe=0,ot=0,Qe=Pe("#fly");Qe.addEventListener("pointerdown",G=>{G.pointerType!=="mouse"&&!G.target.closest("button")&&(Oe=G.clientX,ot=G.clientY)}),Qe.addEventListener("pointermove",G=>{if(!ae||He.key||G.target.closest("button"))return;let Se=Math.min(H,W),De=ae.st,vt=ut=>Math.sign(ut)*Math.pow(Math.min(1,Math.abs(ut)),1.35);G.pointerType==="mouse"?(De.ix=vt((G.clientX-H/2)/(Se*.48)),De.iy=vt(-(G.clientY-W/2)/(Se*.44))):(De.ix=vt((G.clientX-Oe)/(Se*.28)),De.iy=vt(-(G.clientY-ot)/(Se*.28)))}),Qe.addEventListener("pointerup",G=>{ae&&G.pointerType!=="mouse"&&!G.target.closest("button")&&(ae.st.ix=ae.st.iy=0)}),Qe.addEventListener("wheel",G=>{ae.st.thr=At(ae.st.thr-G.deltaY*6e-4),G.preventDefault()},{passive:!1});let Lt=Pe("#flyAb");Lt.onpointerdown=G=>{He.ab=!0,Lt.setPointerCapture(G.pointerId)},Lt.onpointerup=Lt.onpointercancel=()=>He.ab=!1;let Dt=()=>{let G=Math.min(devicePixelRatio,2);(We.width!==H*G|0||We.height!==W*G|0)&&(We.width=H*G|0,We.height=W*G|0),qe.setTransform(G,0,0,G,0,0)},zt=(G,Se)=>{let De=ae.st,vt=H/W;K!=="flight"&&(Ie("flight"),h.forEach(Nn=>Nn.envMapIntensity=Nn.userData.e*c.flight),m.scene=ae.scene,m.camera=ae.camera),He(),ae.update(G,Se,vt),ae.camera.aspect=vt,ae.camera.updateProjectionMatrix(),ae.camera.updateMatrixWorld(),Ea.uH.value=W*re*.5/Math.tan(ae.camera.fov*Math.PI/360);let ut=g.uniforms,en=De.gk||0;ut.uT.value=Se%10,ut.uFlash.value=0,ut.uBul.value=0,ut.uVin.value=.75+en*.9,ct=De.mode==="carpti"?Math.min(1,ct+G/.09):Math.max(0,ct-G/.6),ut.uFade.value=Math.max(ct,en*.35),document.body.classList.toggle("dead",De.mode==="carpti"),ut.uMode.value=xi,b.strength=.28,p.render(),Dt(),Xd(qe,H,W,ae,xi>0),Pe("#flyNum").textContent=De.mode==="sayim"?Math.ceil(De.count):"",Pe("#flyStat").textContent=`${De.hit}/${ae.n} kap\u0131 \xB7 ${et(De.time)}`,Pe("#flyUyari").textContent=De.mode==="ucus"&&De.uyari||""},lt=()=>{let G=performance.now(),Se=Math.min(.1,(G-fe)/1e3);fe=G;let De=Wn!==null?+(mn.get("t")||3):(G-ue)/1e3;if(we)return zt(Wn!==null?.016:Se,De),ie()?void 0:(Ve(Se),requestAnimationFrame(lt));ve?(O=Math.min(1,O+Se/.3),O>=1&&(ve(),ve=null)):O=Math.max(0,O-Se/.5);let vt=g.uniforms,ut=H/W,en=0;if(vt.uT.value=De%10,!Zt){let ee=l("filo");K!=="filo"&&(Ie("filo"),h.forEach($e=>$e.envMapIntensity=$e.userData.e*c.filo),m.scene=ee.scene,m.camera=ee.camera);let ye=En-j;return j+=ye*(1-Math.exp(-Se*5)),Math.abs(ye)<.001&&(j=En),ee.camera.userData.pr=re,ee.secim(j,De,ut,Se),ee.camera.aspect=ut,ee.camera.updateProjectionMatrix(),ee.camera.updateMatrixWorld(),Ea.uH.value=W*re*.5/Math.tan(ee.camera.fov*Math.PI/360),k<9&&(k+=Se/2.3),vt.uFlash.value=0,vt.uMode.value=xi,vt.uBul.value=0,vt.uVin.value=.6,vt.uFade.value=Math.max(O,1-Me(At(k*1.6))),b.strength=.12,p.render(),Pe("#seWait").textContent=En>0&&!ee.ready?"U\xE7aklar y\xFCkleniyor\u2026":"",Pe("#seGo").disabled=En>0&&!ee.ready,ie()?void 0:(Ve(Se),requestAnimationFrame(lt))}let Nn=ip(),jt=Wn??At(scrollY/Xi,0,Nn);Q+=(jt-Q)*(Ca?1:1-Math.exp(-Se*6)),Math.abs(jt-Q)<4e-4&&(Q=jt),k<9&&!mn.has("intro")&&(k+=Se/2.3);let _t=Ee(Q),Mt=l(_t),ze=Zt==="F16",yi=ze?Q<.85:Q<1;_t!==K&&(Ie(_t),h.forEach(ee=>ee.envMapIntensity=ee.userData.e*c[_t]),m.scene=Mt.scene,m.camera=Mt.camera),Mt.camera.userData.pr=re,ze?yi?(Mt.intro(At(k),ut),Mt.jet.show(k<1)):(Mt.jet&&Mt.jet.show(!0),en=Ue(Mt,Q,De,ut)):Mt.ready&&(en=Mt.site(Zt,Q,De,ut,k,Nr[Zt].o)),Mt.camera.aspect=ut,Mt.camera.updateProjectionMatrix(),Mt.camera.updateMatrixWorld(),Ea.uH.value=W*re*.5/Math.tan(Mt.camera.fov*Math.PI/360);let ai=!ze&&(Mt.yer==="gorev"||Mt.yer==="giris");vt.uFlash.value=en*.85,vt.uMode.value=ai&&Mt.mode&&!xi?Mt.mode:xi,vt.uBul.value=ze?0:Mt.bulut||0,vt.uFade.value=Math.max(O,ze?0:Mt.ready?Mt.fade:1,!ze&&k<0?1:0);let L=ze?_t+"|"+[.85,4.55,9.95,12,15,xl].filter(ee=>Q>=ee).length:Zt+"|"+Mt.yer+"|"+(Mt.yer==="gorev"?Mt.sah:"");D&&L!==D&&R&&De>.5&&(w=1),D=L,vt.uMix.value=Me(At(w)),w=Math.max(0,w-Se/.6),vt.uVin.value=ai?.4:.75,b.strength=ze?_t==="hangar"?.1:yi?.25:.36:ai?Zt==="ANKA3"||Zt==="KAAN"?.26:.14:.12,p.render(),w<=0&&R&&++$%5===0&&i.copyFramebufferToTexture(P,R);let ne=yi&&k>(ze?1:.55)?1-Me(se(Q,.15,.6)):0,ce=Pe("#hero");ce.style.opacity=ne,ce.style.visibility=ne>0?"visible":"hidden",ce.classList.toggle("in",k>(ze?1.05:.6));for(let ee of Pa){let ye=ll(Q,ee.a,ee.b,.22);ee.el.style.opacity=ye,ee.el.style.visibility=ye>.01?"visible":"hidden",ee.el.style.setProperty("--y",(1-ye)*(Q<(ee.a+ee.b)/2?26:-26)+"px")}if(ze){ap(Q<12.75?0:Q<13.45?1:Q<14.2?2:3);let ee=ll(Q,12.35,14.9,.2);Pe("#spots").style.opacity=ee,Pe("#spots").style.visibility=ee>.01?"visible":"hidden",ee>.01&&yl("#spots .spot").forEach((ye,$e)=>{let[st,rt]=a.studio.project($e,H,W);ye.style.transform=`translate(${st}px,${rt}px)`,ye.classList.toggle("off",!a.studio.facing($e))}),Pe("#hedef").style.opacity=0}else{ai&&(Pe("#tkSah").textContent=Mt.sah,Pe("#tkHud").textContent=Mt.hud),Pe("#hedef").style.opacity=ai&&Mt.kilit||0,Pe("#hedef").classList.toggle("on",ai&&(Mt.kilit||0)>.95),Mt.hs>=0&&Ly(Mt.hs);let ee=ll(Q,it.muh+.1,it.ozl-.05,.2),ye=Pe("#tkSpots");ye.style.opacity=ee,ye.style.visibility=ee>.01?"visible":"hidden",ee>.01&&Mt.ready&&[...ye.children].forEach(($e,st)=>{let[rt,gt,dt]=Mt.nokta(Zt,st,H,W);$e.style.transform=`translate(${rt}px,${gt}px)`,$e.classList.toggle("off",!dt)})}let le=0;if(qi.forEach((ee,ye)=>{Q>=ee[0]&&(le=ye)}),le+""!==te&&(te=le+"",q=le,[...Pe("#nav").children].forEach((ee,ye)=>ee.setAttribute("aria-current",ye===le)),Pe("#next").textContent=le===0?"A\u015Fa\u011F\u0131 kayd\u0131r":le<qi.length-1?qi[le+1][1]:"Ba\u015Fa d\xF6n"),Pe("#foot").style.opacity=k>1.3||Q>.5?1:0,mn.has("bench")){let ee=new Uint8Array(4);d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,ee);let ye=performance.now();for(let $e=0;$e<30;$e++)ze?Ue(Mt,Q,De+$e/60,ut):Mt.site(Zt,Q,De+$e/60,ut,9,Nr[Zt].o),p.render(),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,ee);window.BENCH=["p="+Q,((performance.now()-ye)/30).toFixed(1)+"ms",i.info.render.calls,H+"x"+W+"@"+re,d.getParameter(d.RENDERER)];return}ie()||(Ve(Se),requestAnimationFrame(lt))};Pe("#foot").onclick=()=>Ns(q<qi.length-1?qi[q+1][2]:0),Pe("#logo").onclick=G=>{G.preventDefault(),Zt&&oe(null)},Qd(),ml(),Zt&&scrollTo({top:(Wn??0)*Xi,behavior:"instant"}),document.body.classList.add("ready"),fe=performance.now(),!(mn.has("fly")&&(tt(mn.get("ucak")||void 0),window.FL=ae,+mn.get("fly")>0&&(ae.debug(+mn.get("fly")),mn.has("v")&&(ae.toggleView(),ae.cockpit.load.then(()=>{ge=0,lt()})),Pe("#flyMsg").hidden=!0,mn.has("v"))))&&lt()}Iy().catch(i=>{console.error(i),Pe("#load").innerHTML="<p>3D sahne a\xE7\u0131lamad\u0131. Siteyi <b>BASLAT.bat</b> ile a\xE7t\u0131\u011F\u0131ndan ve taray\u0131c\u0131nda WebGL\u2019in a\xE7\u0131k oldu\u011Fundan emin ol.</p>"});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
