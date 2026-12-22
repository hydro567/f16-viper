var Yc="160";var Fd=0,Yu=1,Od=2;var Qo=1,Bd=2,Ki=3,Di=0,En=1,Zt=2;var Li=0,Rr=1,Gn=2,Ku=3,Zu=4,Kc=5,Bs=100,Hd=101,Gd=102,$u=103,Ju=104,Vd=200,Zc=201,Wd=202,Xd=203,ac=204,_a=205,qd=206,Yd=207,Kd=208,Zd=209,$d=210,Jd=211,jd=212,Qd=213,ep=214,tp=0,np=1,ip=2,yo=3,sp=4,rp=5,ap=6,op=7,Nf=0,lp=1,cp=2,Ii=0,up=1,hp=2,fp=3,dp=4,pp=5,mp=6,ju="attached",gp="detached",zf=300,Lr=301,Ir=302,oc=303,lc=304,el=306,ji=1e3,jn=1001,Ma=1002,mn=1003,xo=1004;var da=1005;var On=1006,$c=1007;var ps=1008;var ds=1009,vp=1010,yp=1011,Jc=1012,kf=1013,hs=1014,$i=1015,Qn=1016,Ff=1017,Of=1018,Gs=1020,xp=1021,li=1023,_p=1024,Mp=1025,Vs=1026,Dr=1027,bp=1028,Bf=1029,Sp=1030,Hf=1031,Gf=1033,El=33776,Tl=33777,Al=33778,wl=33779,Qu=35840,eh=35841,th=35842,nh=35843,Vf=36196,ih=37492,sh=37496,rh=37808,ah=37809,oh=37810,lh=37811,ch=37812,uh=37813,hh=37814,fh=37815,dh=37816,ph=37817,mh=37818,gh=37819,vh=37820,yh=37821,Rl=36492,xh=36494,_h=36495,Ep=36283,Mh=36284,bh=36285,Sh=36286;var Ur=2300,Xs=2301,Cl=2302,Eh=2400,Th=2401,Ah=2402,Tp=2500;var Wf=0,tl=1,Na=2,Xf=3e3,Ws=3001,Ap=3200,wp=3201,qf=0,Rp=1,ci="",Xt="srgb",vn="srgb-linear",jc="display-p3",nl="display-p3-linear",_o="linear",Qt="srgb",Mo="rec709",bo="p3";var lr=7680;var wh=519,Cp=512,Pp=513,Lp=514,Yf=515,Ip=516,Dp=517,Up=518,Np=519,cc=35044,Kf=35048;var Rh="300 es",uc=1035,Ji=2e3,So=2001,ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=1234567,pa=Math.PI/180,Nr=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function gn(i,e,t){return Math.max(e,Math.min(t,i))}function Qc(i,e){return(i%e+e)%e}function zp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function kp(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function Fp(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function Op(i,e=1){return e-Math.abs(Qc(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vp(i,e){return i+Math.random()*(e-i)}function Wp(i){return i*(.5-Math.random())}function Xp(i){i!==void 0&&(Ch=i);let e=Ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qp(i){return i*pa}function Yp(i){return i*Nr}function hc(i){return(i&i-1)===0&&i!==0}function Kp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),y=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*y,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*y,o*c);break;case"ZYZ":i.set(l*y,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zf={DEG2RAD:pa,RAD2DEG:Nr,generateUUID:bi,clamp:gn,euclideanModulo:Qc,mapLinear:zp,inverseLerp:kp,lerp:ma,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:Hp,randInt:Gp,randFloat:Vp,randFloatSpread:Wp,seededRandom:Xp,degToRad:qp,radToDeg:Yp,isPowerOfTwo:hc,ceilPowerOfTwo:Kp,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:Zp,normalize:qt,denormalize:Pi},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],y=n[8],x=s[0],g=s[3],m=s[6],E=s[1],M=s[4],b=s[7],C=s[2],R=s[5],L=s[8];return r[0]=a*x+o*E+l*C,r[3]=a*g+o*M+l*R,r[6]=a*m+o*b+l*L,r[1]=c*x+u*E+f*C,r[4]=c*g+u*M+f*R,r[7]=c*m+u*b+f*L,r[2]=h*x+d*E+y*C,r[5]=h*g+d*M+y*R,r[8]=h*m+d*b+y*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,y=t*f+n*h+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return e[0]=f*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Rt;function $f(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=ba("canvas");return i.style.display="block",i}var Ph={};function ga(i){i in Ph||(Ph[i]=!0,console.warn(i))}var Lh=new Rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ih=new Rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ga={[vn]:{transfer:_o,primaries:Mo,toReference:i=>i,fromReference:i=>i},[Xt]:{transfer:Qt,primaries:Mo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nl]:{transfer:_o,primaries:bo,toReference:i=>i.applyMatrix3(Ih),fromReference:i=>i.applyMatrix3(Lh)},[jc]:{transfer:Qt,primaries:bo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ih),fromReference:i=>i.applyMatrix3(Lh).convertLinearToSRGB()}},Jp=new Set([vn,nl]),Ot={enabled:!0,_workingColorSpace:vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Jp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ga[e].toReference,s=Ga[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ga[i].primaries},getTransfer:function(i){return i===ci?_o:Ga[i].transfer}};function Cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ll(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,To=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=ba("canvas")),cr.width=e.width,cr.height=e.height;let n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cr(t[n]/255)*255):t[n]=Cr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,Ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=bi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qp=0,Rn=class i extends ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=On,a=ps,o=li,l=ds,c=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=bi(),this.name="",this.source=new Ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(ga("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ws?Xt:ci),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ga("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xt?Ws:Xf}set encoding(e){ga("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ws?Xt:ci}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=zf;Rn.DEFAULT_ANISOTROPY=1;var Vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],y=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(y+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,C=(m+1)/2,R=(u+h)/4,L=(f+x)/4,W=(y+g)/4;return M>b&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=L/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=W/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=W/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-y)*(g-y)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(g-y)/E,this.y=(f-x)/E,this.z=(h-u)/E,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends ms{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ga("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ws?Xt:ci),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ao(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dc=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],y=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=y,e[t+3]=x;return}if(f!==x||l!==h||c!==d||u!==y){let g=1-o,m=l*h+c*d+u*y+f*x,E=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let C=Math.sqrt(M),R=Math.atan2(C,m*E);g=Math.sin(g*R)/C,o=Math.sin(o*R)/C}let b=o*E;if(l=l*g+h*b,c=c*g+d*b,u=u*g+y*b,f=f*g+x*b,g===1-o){let C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],y=r[a+3];return e[t]=o*y+u*f+l*d-c*h,e[t+1]=l*y+u*h+c*f-o*d,e[t+2]=c*y+u*d+o*h-l*f,e[t+3]=u*y-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*y,this._y=c*d*f-h*u*y,this._z=c*u*y+h*d*f,this._w=c*u*f-h*d*y;break;case"YXZ":this._x=h*u*f+c*d*y,this._y=c*d*f-h*u*y,this._z=c*u*y-h*d*f,this._w=c*u*f+h*d*y;break;case"ZXY":this._x=h*u*f-c*d*y,this._y=c*d*f+h*u*y,this._z=c*u*y+h*d*f,this._w=c*u*f-h*d*y;break;case"ZYX":this._x=h*u*f-c*d*y,this._y=c*d*f+h*u*y,this._z=c*u*y-h*d*f,this._w=c*u*f+h*d*y;break;case"YZX":this._x=h*u*f+c*d*y,this._y=c*d*f+h*u*y,this._z=c*u*y-h*d*f,this._w=c*u*f-h*d*y;break;case"XZY":this._x=h*u*f-c*d*y,this._y=c*d*f-h*u*y,this._z=c*u*y+h*d*f,this._w=c*u*f+h*d*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new F,Dh=new un,Pn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),Wa.subVectors(this.max,aa),ur.subVectors(e.a,aa),hr.subVectors(e.b,aa),fr.subVectors(e.c,aa),as.subVectors(hr,ur),os.subVectors(fr,hr),Ns.subVectors(ur,fr);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Ns.z,Ns.y,as.z,0,-as.x,os.z,0,-os.x,Ns.z,0,-Ns.x,-as.y,as.x,0,-os.y,os.x,0,-Ns.y,Ns.x,0];return!Ul(t,ur,hr,fr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,ur,hr,fr,Wa))?!1:(Xa.crossVectors(as,os),t=[Xa.x,Xa.y,Xa.z],Ul(t,ur,hr,fr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gi=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,Va=new Pn,ur=new F,hr=new F,fr=new F,as=new F,os=new F,Ns=new F,aa=new F,Wa=new F,Xa=new F,zs=new F;function Ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var em=new Pn,oa=new F,Nl=new F,ei=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Nl)),this.expandByPoint(oa.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new F,zl=new F,qa=new F,ls=new F,kl=new F,Ya=new F,Fl=new F,zr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zl.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(zl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=ls.dot(this.direction),l=-ls.dot(qa),c=ls.lengthSq(),u=Math.abs(1-a*a),f,h,d,y;if(u>0)if(f=a*l-o,h=a*o-l,y=r*u,f>=0)if(h>=-y)if(h<=y){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-y?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=y?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zl).addScaledVector(qa,h),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){kl.subVectors(t,e),Ya.subVectors(n,e),Fl.crossVectors(kl,Ya);let a=this.direction.dot(Fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ls.subVectors(this.origin,e);let l=o*this.direction.dot(Ya.crossVectors(ls,Ya));if(l<0)return null;let c=o*this.direction.dot(kl.cross(ls));if(c<0||l+c>a)return null;let u=-o*ls.dot(Fl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,y,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,y,x,g)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,y,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=y,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,y=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+y*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=y+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,y=c*u,x=c*f;t[0]=h+x*o,t[4]=y*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-y,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,y=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=y+d*o,t[1]=d+y*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,y=o*u,x=o*f;t[0]=l*u,t[4]=y*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,y=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=y*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+y,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,y=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-y,t[2]=y*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),cs.crossVectors(n,$n),cs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),cs.crossVectors(n,$n)),cs.normalize(),Ka.crossVectors($n,cs),s[0]=cs.x,s[4]=Ka.x,s[8]=$n.x,s[1]=cs.y,s[5]=Ka.y,s[9]=$n.y,s[2]=cs.z,s[6]=Ka.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],y=n[2],x=n[6],g=n[10],m=n[14],E=n[3],M=n[7],b=n[11],C=n[15],R=s[0],L=s[4],W=s[8],w=s[12],I=s[1],J=s[5],te=s[9],he=s[13],B=s[2],q=s[6],Y=s[10],K=s[14],T=s[3],H=s[7],V=s[11],G=s[15];return r[0]=a*R+o*I+l*B+c*T,r[4]=a*L+o*J+l*q+c*H,r[8]=a*W+o*te+l*Y+c*V,r[12]=a*w+o*he+l*K+c*G,r[1]=u*R+f*I+h*B+d*T,r[5]=u*L+f*J+h*q+d*H,r[9]=u*W+f*te+h*Y+d*V,r[13]=u*w+f*he+h*K+d*G,r[2]=y*R+x*I+g*B+m*T,r[6]=y*L+x*J+g*q+m*H,r[10]=y*W+x*te+g*Y+m*V,r[14]=y*w+x*he+g*K+m*G,r[3]=E*R+M*I+b*B+C*T,r[7]=E*L+M*J+b*q+C*H,r[11]=E*W+M*te+b*Y+C*V,r[15]=E*w+M*he+b*K+C*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],y=e[3],x=e[7],g=e[11],m=e[15];return y*(+r*l*f-s*c*f-r*o*h+n*c*h+s*o*d-n*l*d)+x*(+t*l*d-t*c*h+r*a*h-s*a*d+s*c*u-r*l*u)+g*(+t*c*f-t*o*d-r*a*f+n*a*d+r*o*u-n*c*u)+m*(-s*o*u-t*l*f+t*o*h+s*a*f-n*a*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],y=e[12],x=e[13],g=e[14],m=e[15],E=f*g*c-x*h*c+x*l*d-o*g*d-f*l*m+o*h*m,M=y*h*c-u*g*c-y*l*d+a*g*d+u*l*m-a*h*m,b=u*x*c-y*f*c+y*o*d-a*x*d-u*o*m+a*f*m,C=y*f*l-u*x*l-y*o*h+a*x*h+u*o*g-a*f*g,R=t*E+n*M+s*b+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=E*L,e[1]=(x*h*r-f*g*r-x*s*d+n*g*d+f*s*m-n*h*m)*L,e[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*m+n*l*m)*L,e[3]=(f*l*r-o*h*r-f*s*c+n*h*c+o*s*d-n*l*d)*L,e[4]=M*L,e[5]=(u*g*r-y*h*r+y*s*d-t*g*d-u*s*m+t*h*m)*L,e[6]=(y*l*r-a*g*r-y*s*c+t*g*c+a*s*m-t*l*m)*L,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*d+t*l*d)*L,e[8]=b*L,e[9]=(y*f*r-u*x*r-y*n*d+t*x*d+u*n*m-t*f*m)*L,e[10]=(a*x*r-y*o*r+y*n*c-t*x*c-a*n*m+t*o*m)*L,e[11]=(u*o*r-a*f*r-u*n*c+t*f*c+a*n*d-t*o*d)*L,e[12]=C*L,e[13]=(u*x*s-y*f*s+y*n*h-t*x*h-u*n*g+t*f*g)*L,e[14]=(y*o*s-a*x*s-y*n*l+t*x*l+a*n*g-t*o*g)*L,e[15]=(a*f*s-u*o*s+u*n*l-t*f*l-a*n*h+t*o*h)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,y=r*f,x=a*u,g=a*f,m=o*f,E=l*c,M=l*u,b=l*f,C=n.x,R=n.y,L=n.z;return s[0]=(1-(x+m))*C,s[1]=(d+b)*C,s[2]=(y-M)*C,s[3]=0,s[4]=(d-b)*R,s[5]=(1-(h+m))*R,s[6]=(g+E)*R,s[7]=0,s[8]=(y+M)*L,s[9]=(g-E)*L,s[10]=(1-(h+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_i.copy(this);let c=1/r,u=1/a,f=1/o;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,t.setFromRotationMatrix(_i),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ji){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),h=(n+s)/(n-s),d,y;if(o===Ji)d=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===So)d=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ji){let l=this.elements,c=1/(t-e),u=1/(n-s),f=1/(a-r),h=(t+e)*c,d=(n+s)*u,y,x;if(o===Ji)y=(a+r)*f,x=-2*f;else if(o===So)y=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new F,_i=new lt,tm=new F(0,0,0),nm=new F(1,1,1),cs=new F,Ka=new F,$n=new F,Uh=new lt,Nh=new un,kr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kr.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},im=0,zh=new F,pr=new un,Wi=new lt,Za=new F,la=new F,sm=new F,rm=new un,kh=new F(1,0,0),Fh=new F(0,1,0),Oh=new F(0,0,1),am={type:"added"},om={type:"removed"},an=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new kr,n=new un,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Rt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Oh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(la,Za,this.up):Wi.lookAt(Za,la,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Wi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(am)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new F(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new F,Xi=new F,Ol=new F,qi=new F,mr=new F,gr=new F,Bh=new F,Bl=new F,Hl=new F,Gl=new F,$a=!1,Tr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Xi.subVectors(n,t),Ol.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(Xi),l=Mi.dot(Ol),c=Xi.dot(Xi),u=Xi.dot(Ol),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,y=(a*u-o*l)*h;return r.set(1-d-y,y,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getUV(e,t,n,s,r,a,o,l){return $a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),$a=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return $a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),$a=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,n),gr.subVectors(r,n),Bl.subVectors(e,n);let l=mr.dot(Bl),c=gr.dot(Bl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let u=mr.dot(Hl),f=gr.dot(Hl);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(mr,a);Gl.subVectors(e,r);let d=mr.dot(Gl),y=gr.dot(Gl);if(y>=0&&d<=y)return t.copy(r);let x=d*c-l*y;if(x<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(gr,o);let g=u*y-d*f;if(g<=0&&f-u>=0&&d-y>=0)return Bh.subVectors(r,s),o=(f-u)/(f-u+(d-y)),t.copy(s).addScaledVector(Bh,o);let m=1/(g+x+h);return a=x*m,o=h*m,t.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=Qc(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vl(a,r,e+1/3),this.g=Vl(a,r,e),this.b=Vl(a,r,e-1/3)}return Ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=Ll(e.r),this.g=Ll(e.g),this.b=Ll(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ot.fromWorkingColorSpace(Dn.copy(this),e),Math.round(gn(Dn.r*255,0,255))*65536+Math.round(gn(Dn.g*255,0,255))*256+Math.round(gn(Dn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Xt){Ot.fromWorkingColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(Ja);let n=ma(us.h,Ja.h,t),s=ma(us.s,Ja.s,t),r=ma(us.l,Ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Le;Le.NAMES=Jf;var lm=0,Vn=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Rr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=_a,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==Bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dn=new F,ja=new be,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var Co=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Po=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var cm=0,oi=new lt,Wl=new an,vr=new F,Jn=new Pn,ca=new Pn,Sn=new F,Bt=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($f(e)?Po:Co)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(Jn.min,ca.min),Jn.expandByPoint(Sn),Sn.addVectors(Jn.max,ca.max),Jn.expandByPoint(Sn)):(Jn.expandByPoint(ca.min),Jn.expandByPoint(ca.max))}Jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Sn.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),Sn.add(vr)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let I=0;I<o;I++)c[I]=new F,u[I]=new F;let f=new F,h=new F,d=new F,y=new be,x=new be,g=new be,m=new F,E=new F;function M(I,J,te){f.fromArray(s,I*3),h.fromArray(s,J*3),d.fromArray(s,te*3),y.fromArray(a,I*2),x.fromArray(a,J*2),g.fromArray(a,te*2),h.sub(f),d.sub(f),x.sub(y),g.sub(y);let he=1/(x.x*g.y-g.x*x.y);isFinite(he)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(he),E.copy(d).multiplyScalar(x.x).addScaledVector(h,-g.x).multiplyScalar(he),c[I].add(m),c[J].add(m),c[te].add(m),u[I].add(E),u[J].add(E),u[te].add(E))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let I=0,J=b.length;I<J;++I){let te=b[I],he=te.start,B=te.count;for(let q=he,Y=he+B;q<Y;q+=3)M(n[q+0],n[q+1],n[q+2])}let C=new F,R=new F,L=new F,W=new F;function w(I){L.fromArray(r,I*3),W.copy(L);let J=c[I];C.copy(J),C.sub(L.multiplyScalar(L.dot(J))).normalize(),R.crossVectors(W,J);let he=R.dot(u[I])<0?-1:1;l[I*4]=C.x,l[I*4+1]=C.y,l[I*4+2]=C.z,l[I*4+3]=he}for(let I=0,J=b.length;I<J;++I){let te=b[I],he=te.start,B=te.count;for(let q=he,Y=he+B;q<Y;q+=3)w(n[q+0]),w(n[q+1]),w(n[q+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){let y=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,y=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[y++]=c[d++]}return new Nt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new lt,ks=new zr,Qa=new ei,Gh=new F,yr=new F,xr=new F,_r=new F,Xl=new F,eo=new F,to=new be,no=new be,io=new be,Vh=new F,Wh=new F,Xh=new F,so=new F,ro=new F,Oe=class extends an{constructor(e=new Bt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Xl.fromBufferAttribute(f,e),a?eo.addScaledVector(Xl,u):eo.addScaledVector(Xl.sub(t),u))}t.add(eo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(Qa.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Qa,Gh)===null||ks.origin.distanceToSquared(Gh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,x=h.length;y<x;y++){let g=h[y],m=a[g.materialIndex],E=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=E,C=M;b<C;b+=3){let R=o.getX(b),L=o.getX(b+1),W=o.getX(b+2);s=ao(this,m,e,n,c,u,f,R,L,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=y,m=x;g<m;g+=3){let E=o.getX(g),M=o.getX(g+1),b=o.getX(g+2);s=ao(this,a,e,n,c,u,f,E,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,x=h.length;y<x;y++){let g=h[y],m=a[g.materialIndex],E=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=E,C=M;b<C;b+=3){let R=b,L=b+1,W=b+2;s=ao(this,m,e,n,c,u,f,R,L,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=y,m=x;g<m;g+=3){let E=g,M=g+1,b=g+2;s=ao(this,a,e,n,c,u,f,E,M,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function um(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ro);return c<t.near||c>t.far?null:{distance:c,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,yr),i.getVertexPosition(l,xr),i.getVertexPosition(c,_r);let u=um(i,e,t,n,yr,xr,_r,so);if(u){s&&(to.fromBufferAttribute(s,o),no.fromBufferAttribute(s,l),io.fromBufferAttribute(s,c),u.uv=Tr.getInterpolation(so,yr,xr,_r,to,no,io,new be)),r&&(to.fromBufferAttribute(r,o),no.fromBufferAttribute(r,l),io.fromBufferAttribute(r,c),u.uv1=Tr.getInterpolation(so,yr,xr,_r,to,no,io,new be),u.uv2=u.uv1),a&&(Vh.fromBufferAttribute(a,o),Wh.fromBufferAttribute(a,l),Xh.fromBufferAttribute(a,c),u.normal=Tr.getInterpolation(so,yr,xr,_r,Vh,Wh,Xh,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Tr.getNormal(yr,xr,_r,f.normal),u.face=f}return u}var pn=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function y(x,g,m,E,M,b,C,R,L,W,w){let I=b/L,J=C/W,te=b/2,he=C/2,B=R/2,q=L+1,Y=W+1,K=0,T=0,H=new F;for(let V=0;V<Y;V++){let G=V*J-he;for(let _=0;_<q;_++){let Z=_*I-te;H[x]=Z*E,H[g]=G*M,H[m]=B,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=R>0?1:-1,u.push(H.x,H.y,H.z),f.push(_/L),f.push(1-V/W),K+=1}}for(let V=0;V<W;V++)for(let G=0;G<L;G++){let _=h+G+q*V,Z=h+G+q*(V+1),Q=h+(G+1)+q*(V+1),oe=h+(G+1)+q*V;l.push(_,Z,oe),l.push(Z,Q,oe),T+=6}o.addGroup(d,T,w),d+=T,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let s in n)e[s]=n[s]}return e}function hm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jf(i){return i.getRenderTarget()===null?i.outputColorSpace:Ot.workingColorSpace}var Vr={clone:Fr,merge:Fn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends Lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,br=1,pc=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new cn(Mr,br,e,t);r.layers=this.layers,this.add(r);let a=new cn(Mr,br,e,t);a.layers=this.layers,this.add(a);let o=new cn(Mr,br,e,t);o.layers=this.layers,this.add(o);let l=new cn(Mr,br,e,t);l.layers=this.layers,this.add(l);let c=new cn(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Io=class extends Rn{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ga("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ws?Xt:ci),this.texture=new Io(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Li});r.uniforms.tEquirect.value=t;let a=new Oe(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=On),new pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ql=new F,pm=new F,mm=new Rt,Zi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ql.subVectors(n,t).cross(pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mm.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new ei,oo=new F,Sa=class{constructor(e=new Zi,t=new Zi,n=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ji){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],y=s[9],x=s[10],g=s[11],m=s[12],E=s[13],M=s[14],b=s[15];if(n[0].setComponents(l-r,h-c,g-d,b-m).normalize(),n[1].setComponents(l+r,h+c,g+d,b+m).normalize(),n[2].setComponents(l+a,h+u,g+y,b+E).normalize(),n[3].setComponents(l-a,h-u,g-y,b-E).normalize(),n[4].setComponents(l-o,h-f,g-x,b-M).normalize(),t===Ji)n[5].setComponents(l+o,h+f,g+x,b+M).normalize();else if(t===So)n[5].setComponents(o,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gm(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,u){let f=c.array,h=c.usage,d=f.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,f,h),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,u,f){let h=u.array,d=u._updateRange,y=u.updateRanges;if(i.bindBuffer(f,c),d.count===-1&&y.length===0&&i.bufferSubData(f,0,h),y.length!==0){for(let x=0,g=y.length;x<g;x++){let m=y[x];t?i.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count):i.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(f,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):i.bufferSubData(f,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,s(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,u),f.version=c.version}}return{get:a,remove:o,update:l}}var Tn=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],y=[],x=[],g=[];for(let m=0;m<u;m++){let E=m*h-a;for(let M=0;M<c;M++){let b=M*f-r;y.push(b,-E,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<o;E++){let M=E+c*m,b=E+c*(m+1),C=E+1+c*(m+1),R=E+1+c*m;d.push(M,b,R),d.push(b,C,R)}this.setIndex(d),this.setAttribute("position",new Mt(y,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`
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
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,v0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:Em,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:wm,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Nm,color_fragment:zm,color_pars_fragment:km,color_pars_vertex:Fm,color_vertex:Om,common:Bm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Km,envmap_fragment:Zm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Jm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:u0,envmap_vertex:Qm,fog_vertex:e0,fog_pars_vertex:t0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:v0,lights_fragment_maps:y0,lights_fragment_end:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:S0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:w0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:I0,morphtarget_vertex:D0,normal_fragment_begin:U0,normal_fragment_maps:N0,normal_pars_fragment:z0,normal_pars_vertex:k0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:K0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:ug,transmission_pars_fragment:hg,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:Eg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:wg,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Lg,meshlambert_vert:Ig,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:zg,meshnormal_frag:kg,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Kg,sprite_frag:Zg},Re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ci={basic:{uniforms:Fn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Fn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Fn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Fn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Fn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Fn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Fn([Re.points,Re.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Fn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Fn([Re.common,Re.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Fn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Fn([Re.sprite,Re.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Fn([Re.common,Re.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Fn([Re.lights,Re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ci.physical={uniforms:Fn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var lo={r:0,b:0,g:0};function $g(i,e,t,n,s,r,a){let o=new Le(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function y(g,m){let E=!1,M=m.isScene===!0?m.background:null;M&&M.isTexture&&(M=(m.backgroundBlurriness>0?t:e).get(M)),M===null?x(o,l):M&&M.isColor&&(x(M,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===el)?(u===void 0&&(u=new Oe(new pn(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Fr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Ot.getTransfer(M.colorSpace)!==Qt,(f!==M||h!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Oe(new Tn(2,2),new Et({name:"BackgroundMaterial",uniforms:Fr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(M.colorSpace)!==Qt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,m){g.getRGB(lo,jf(i)),n.buffers.color.setClear(lo.r,lo.g,lo.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:y}}function Jg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,u=!1;function f(B,q,Y,K,T){let H=!1;if(a){let V=x(K,Y,q);c!==V&&(c=V,d(c.object)),H=m(B,K,Y,T),H&&E(B,K,Y,T)}else{let V=q.wireframe===!0;(c.geometry!==K.id||c.program!==Y.id||c.wireframe!==V)&&(c.geometry=K.id,c.program=Y.id,c.wireframe=V,H=!0)}T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,W(B,q,Y,K),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function h(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(B){return n.isWebGL2?i.bindVertexArray(B):r.bindVertexArrayOES(B)}function y(B){return n.isWebGL2?i.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function x(B,q,Y){let K=Y.wireframe===!0,T=o[B.id];T===void 0&&(T={},o[B.id]=T);let H=T[q.id];H===void 0&&(H={},T[q.id]=H);let V=H[K];return V===void 0&&(V=g(h()),H[K]=V),V}function g(B){let q=[],Y=[],K=[];for(let T=0;T<s;T++)q[T]=0,Y[T]=0,K[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:Y,attributeDivisors:K,object:B,attributes:{},index:null}}function m(B,q,Y,K){let T=c.attributes,H=q.attributes,V=0,G=Y.getAttributes();for(let _ in G)if(G[_].location>=0){let Q=T[_],oe=H[_];if(oe===void 0&&(_==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),_==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;V++}return c.attributesNum!==V||c.index!==K}function E(B,q,Y,K){let T={},H=q.attributes,V=0,G=Y.getAttributes();for(let _ in G)if(G[_].location>=0){let Q=H[_];Q===void 0&&(_==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),_==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor));let oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),T[_]=oe,V++}c.attributes=T,c.attributesNum=V,c.index=K}function M(){let B=c.newAttributes;for(let q=0,Y=B.length;q<Y;q++)B[q]=0}function b(B){C(B,0)}function C(B,q){let Y=c.newAttributes,K=c.enabledAttributes,T=c.attributeDivisors;Y[B]=1,K[B]===0&&(i.enableVertexAttribArray(B),K[B]=1),T[B]!==q&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,q),T[B]=q)}function R(){let B=c.newAttributes,q=c.enabledAttributes;for(let Y=0,K=q.length;Y<K;Y++)q[Y]!==B[Y]&&(i.disableVertexAttribArray(Y),q[Y]=0)}function L(B,q,Y,K,T,H,V){V===!0?i.vertexAttribIPointer(B,q,Y,T,H):i.vertexAttribPointer(B,q,Y,K,T,H)}function W(B,q,Y,K){if(n.isWebGL2===!1&&(B.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();let T=K.attributes,H=Y.getAttributes(),V=q.defaultAttributeValues;for(let G in H){let _=H[G];if(_.location>=0){let Z=T[G];if(Z===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let Q=Z.normalized,oe=Z.itemSize,Ee=t.get(Z);if(Ee===void 0)continue;let ye=Ee.buffer,Ne=Ee.type,Qe=Ee.bytesPerElement,We=n.isWebGL2===!0&&(Ne===i.INT||Ne===i.UNSIGNED_INT||Z.gpuType===kf);if(Z.isInterleavedBufferAttribute){let it=Z.data,ee=it.stride,tn=Z.offset;if(it.isInstancedInterleavedBuffer){for(let Ze=0;Ze<_.locationSize;Ze++)C(_.location+Ze,it.meshPerAttribute);B.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ze=0;Ze<_.locationSize;Ze++)b(_.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Ze=0;Ze<_.locationSize;Ze++)L(_.location+Ze,oe/_.locationSize,Ne,Q,ee*Qe,(tn+oe/_.locationSize*Ze)*Qe,We)}else{if(Z.isInstancedBufferAttribute){for(let it=0;it<_.locationSize;it++)C(_.location+it,Z.meshPerAttribute);B.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<_.locationSize;it++)b(_.location+it);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let it=0;it<_.locationSize;it++)L(_.location+it,oe/_.locationSize,Ne,Q,oe*Qe,oe/_.locationSize*it*Qe,We)}}else if(V!==void 0){let Q=V[G];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(_.location,Q);break;case 3:i.vertexAttrib3fv(_.location,Q);break;case 4:i.vertexAttrib4fv(_.location,Q);break;default:i.vertexAttrib1fv(_.location,Q)}}}}R()}function w(){te();for(let B in o){let q=o[B];for(let Y in q){let K=q[Y];for(let T in K)y(K[T].object),delete K[T];delete q[Y]}delete o[B]}}function I(B){if(o[B.id]===void 0)return;let q=o[B.id];for(let Y in q){let K=q[Y];for(let T in K)y(K[T].object),delete K[T];delete q[Y]}delete o[B.id]}function J(B){for(let q in o){let Y=o[q];if(Y[B.id]===void 0)continue;let K=Y[B.id];for(let T in K)y(K[T].object),delete K[T];delete Y[B.id]}}function te(){he(),u=!0,c!==l&&(c=l,d(c.object))}function he(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:te,resetDefaultState:he,dispose:w,releaseStatesOfGeometry:I,releaseStatesOfProgram:J,initAttributes:M,enableAttribute:b,disableUnusedAttributes:R}}function jg(i,e,t,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,f){i.drawArrays(r,u,f),t.update(f,r,1)}function l(u,f,h){if(h===0)return;let d,y;if(s)d=i,y="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[y](r,u,f,h),t.update(f,r,h)}function c(u,f,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let y=0;y<h;y++)this.render(u[y],f[y]);else{d.multiDrawArraysWEBGL(r,u,0,f,0,h);let y=0;for(let x=0;x<h;x++)y+=f[x];t.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Qg(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=h>0,b=a||e.has("OES_texture_float"),C=M&&b,R=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:M,floatFragmentTextures:b,floatVertexTextures:C,maxSamples:R}}function ev(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zi,o=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let y=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||y===null||y.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,M=E*4,b=m.clippingState||null;l.value=b,b=u(y,h,M,d);for(let C=0;C!==M;++C)b[C]=t[C];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,y){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,y!==!0||g===null){let m=d+x*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,b=d;M!==x;++M,b+=4)a.copy(f[M]).applyMatrix4(E,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function tv(i){let e=new WeakMap;function t(a,o){return o===oc?a.mapping=Lr:o===lc&&(a.mapping=Ir),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oc||o===lc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new mc(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var gs=class extends Lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ar=4,qh=[.125,.215,.35,.446,.526,.582],Hs=20,Yl=new gs,Yh=new Le,Kl=null,Zl=0,$l=0,Os=(1+Math.sqrt(5))/2,Sr=1/Os,Kh=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Os,Sr),new F(0,Os,-Sr),new F(Sr,0,Os),new F(-Sr,0,Os),new F(Os,Sr,0),new F(-Os,Sr,0)],Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Kl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Zl,$l),e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Qn,format:li,colorSpace:vn,depthBuffer:!1},s=Zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,e,t)}return s}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,n,s){let o=new cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Yh),u.toneMapping=Ii,u.autoClear=!1;let d=new Yt({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),y=new Oe(new pn,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Yh),x=!0);for(let m=0;m<6;m++){let E=m%3;E===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):E===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;co(s,E*M,m>2?M:0,M,M),u.setRenderTarget(s),x&&u.render(y,o),u.render(e,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Lr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;co(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kh[(s-1)%Kh.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Oe(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/y,g=isFinite(r)?1+Math.floor(u*x):Hs;g>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let m=[],E=0;for(let L=0;L<Hs;++L){let W=L/x,w=Math.exp(-W*W/2);m.push(w),L===0?E+=w:L<g&&(E+=2*w)}for(let L=0;L<m.length;L++)m[L]=m[L]/E;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:M}=this;h.dTheta.value=y,h.mipInt.value=M-n;let b=this._sizeLods[s],C=3*b*(s>M-Ar?s-M+Ar:0),R=4*(this._cubeSize-b);co(t,C,R,3*b,2*b),l.setRenderTarget(t),l.render(f,Yl)}};function nv(i){let e=[],t=[],n=[],s=i,r=i-Ar+1+qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ar?l=qh[a-i+Ar-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,y=6,x=3,g=2,m=1,E=new Float32Array(x*y*d),M=new Float32Array(g*y*d),b=new Float32Array(m*y*d);for(let R=0;R<d;R++){let L=R%3*2/3-1,W=R>2?0:-1,w=[L,W,0,L+2/3,W,0,L+2/3,W+1,0,L,W,0,L+2/3,W+1,0,L,W+1,0];E.set(w,x*y*R),M.set(h,g*y*R);let I=[R,R,R,R,R,R];b.set(I,m*y*R)}let C=new Bt;C.setAttribute("position",new Nt(E,x)),C.setAttribute("uv",new Nt(M,g)),C.setAttribute("faceIndex",new Nt(b,m)),e.push(C),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zh(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function co(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iv(i,e,t){let n=new Float32Array(Hs),s=new F(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function $h(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Jh(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function eu(){return`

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
	`}function sv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===oc||l===lc,u=l===Lr||l===Ir;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=e.get(o);return t===null&&(t=new Or(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),e.set(o,f),f.texture}else{if(e.has(o))return e.get(o).texture;{let f=o.image;if(c&&f&&f.height>0||u&&f&&s(f)){t===null&&(t=new Or(i));let h=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,h),o.addEventListener("dispose",r),h.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function av(i,e,t,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let y in h.attributes)e.remove(h.attributes[y]);for(let y in h.morphAttributes){let x=h.morphAttributes[y];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let y in h)e.update(h[y],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let y in d){let x=d[y];for(let g=0,m=x.length;g<m;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,y=f.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let M=0,b=E.length;M<b;M+=3){let C=E[M+0],R=E[M+1],L=E[M+2];h.push(C,R,R,L,L,C)}}else if(y!==void 0){let E=y.array;x=y.version;for(let M=0,b=E.length/3-1;M<b;M+=3){let C=M+0,R=M+1,L=M+2;h.push(C,R,R,L,L,C)}}else return;let g=new($f(h)?Po:Co)(h,1);g.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function ov(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function u(d,y){i.drawElements(r,y,o,d*l),t.update(y,r,1)}function f(d,y,x){if(x===0)return;let g,m;if(s)g=i,m="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,y,o,d*l,x),t.update(y,r,x)}function h(d,y,x){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<x;m++)this.render(d[m]/l,y[m]);else{g.multiDrawElementsWEBGL(r,y,0,o,d,0,x);let m=0;for(let E=0;E<x;E++)m+=y[E];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=h}function lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,e){return i[0]-e[0]}function uv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function hv(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Vt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,f){let h=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=d!==void 0?d.length:0,x=r.get(u);if(x===void 0||x.count!==y){let B=function(){te.dispose(),r.delete(u),u.removeEventListener("dispose",B)};x!==void 0&&x.texture.dispose();let E=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],R=u.morphAttributes.normal||[],L=u.morphAttributes.color||[],W=0;E===!0&&(W=1),M===!0&&(W=2),b===!0&&(W=3);let w=u.attributes.position.count*W,I=1;w>e.maxTextureSize&&(I=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let J=new Float32Array(w*I*4*y),te=new wo(J,w,I,y);te.type=$i,te.needsUpdate=!0;let he=W*4;for(let q=0;q<y;q++){let Y=C[q],K=R[q],T=L[q],H=w*I*4*q;for(let V=0;V<Y.count;V++){let G=V*he;E===!0&&(a.fromBufferAttribute(Y,V),J[H+G+0]=a.x,J[H+G+1]=a.y,J[H+G+2]=a.z,J[H+G+3]=0),M===!0&&(a.fromBufferAttribute(K,V),J[H+G+4]=a.x,J[H+G+5]=a.y,J[H+G+6]=a.z,J[H+G+7]=0),b===!0&&(a.fromBufferAttribute(T,V),J[H+G+8]=a.x,J[H+G+9]=a.y,J[H+G+10]=a.z,J[H+G+11]=T.itemSize===4?a.w:1)}}x={count:y,texture:te,size:new be(w,I)},r.set(u,x),u.addEventListener("dispose",B)}let g=0;for(let E=0;E<h.length;E++)g+=h[E];let m=u.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",m),f.getUniforms().setValue(i,"morphTargetInfluences",h),f.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=h===void 0?0:h.length,y=n[u.id];if(y===void 0||y.length!==d){y=[];for(let M=0;M<d;M++)y[M]=[M,0];n[u.id]=y}for(let M=0;M<d;M++){let b=y[M];b[0]=M,b[1]=h[M]}y.sort(uv);for(let M=0;M<8;M++)M<d&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(cv);let x=u.morphAttributes.position,g=u.morphAttributes.normal,m=0;for(let M=0;M<8;M++){let b=o[M],C=b[0],R=b[1];C!==Number.MAX_SAFE_INTEGER&&R?(x&&u.getAttribute("morphTarget"+M)!==x[C]&&u.setAttribute("morphTarget"+M,x[C]),g&&u.getAttribute("morphNormal"+M)!==g[C]&&u.setAttribute("morphNormal"+M,g[C]),s[M]=R,m+=R):(x&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),g&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let E=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(i,"morphTargetBaseInfluence",E),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function fv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Do=class extends Rn{constructor(e,t,n,s,r,a,o,l,c,u){if(u=u!==void 0?u:Vs,u!==Vs&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vs&&(n=hs),n===void 0&&u===Dr&&(n=Gs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ed=new Rn,td=new Do(1,1);td.compareFunction=Yf;var nd=new wo,id=new dc,sd=new Io,jh=[],Qh=[],ef=new Float32Array(16),tf=new Float32Array(9),nf=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jh[s];if(r===void 0&&(r=new Float32Array(s),jh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=Qh[e];t===void 0&&(t=new Int32Array(e),Qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;nf.set(n),i.uniformMatrix2fv(this.addr,!1,nf),xn(t,n)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;tf.set(n),i.uniformMatrix3fv(this.addr,!1,tf),xn(t,n)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;ef.set(n),i.uniformMatrix4fv(this.addr,!1,ef),xn(t,n)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?td:ed;t.setTexture2D(e||r,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||id,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sd,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nd,s)}function Iv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return vv;case 35675:return yv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return Mv;case 35668:case 35672:return bv;case 35669:case 35673:return Sv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Dv(i,e){i.uniform1fv(this.addr,e)}function Uv(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function Nv(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function zv(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function kv(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ov(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function Hv(i,e){i.uniform2iv(this.addr,e)}function Gv(i,e){i.uniform3iv(this.addr,e)}function Vv(i,e){i.uniform4iv(this.addr,e)}function Wv(i,e){i.uniform1uiv(this.addr,e)}function Xv(i,e){i.uniform2uiv(this.addr,e)}function qv(i,e){i.uniform3uiv(this.addr,e)}function Yv(i,e){i.uniform4uiv(this.addr,e)}function Kv(i,e,t){let n=this.cache,s=e.length,r=il(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ed,r[a])}function Zv(i,e,t){let n=this.cache,s=e.length,r=il(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||id,r[a])}function $v(i,e,t){let n=this.cache,s=e.length,r=il(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||sd,r[a])}function Jv(i,e,t){let n=this.cache,s=e.length,r=il(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function jv(i){switch(i){case 5126:return Dv;case 35664:return Uv;case 35665:return Nv;case 35666:return zv;case 35674:return kv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Jv}}var gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function sf(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),a=Jl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sf(t,c===void 0?new gc(o,i,e):new vc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new yc(o),sf(t,f)),t=f}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Qv(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ey=37297,ty=0;function ny(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function iy(i){let e=Ot.getPrimaries(Ot.workingColorSpace),t=Ot.getPrimaries(i),n;switch(e===t?n="":e===bo&&t===Mo?n="LinearDisplayP3ToLinearSRGB":e===Mo&&t===bo&&(n="LinearSRGBToLinearDisplayP3"),i){case vn:case nl:return[n,"LinearTransferOETF"];case Xt:case jc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(e),a)}else return s}function sy(i,e){let t=iy(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ry(i,e){let t;switch(e){case up:t="Linear";break;case hp:t="Reinhard";break;case fp:t="OptimizedCineon";break;case dp:t="ACESFilmic";break;case mp:t="AgX";break;case pp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ay(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(wr).join(`
`)}function oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(wr).join(`
`)}function ly(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wr(i){return i!==""}function of(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(i){return i.replace(uy,fy)}var hy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fy(i,e){let t=St[e];if(t===void 0){let n=hy.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xc(t)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(dy,py)}function py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function my(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case el:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function yy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nf:e="ENVMAP_BLENDING_MULTIPLY";break;case lp:e="ENVMAP_BLENDING_MIX";break;case cp:e="ENVMAP_BLENDING_ADD";break}return e}function xy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function _y(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=my(t),c=gy(t),u=vy(t),f=yy(t),h=xy(t),d=t.isWebGL2?"":ay(t),y=oy(t),x=ly(r),g=s.createProgram(),m,E,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wr).join(`
`),m.length>0&&(m+=`
`),E=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wr).join(`
`),E.length>0&&(E+=`
`)):(m=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),E=[d,uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?St.tonemapping_pars_fragment:"",t.toneMapping!==Ii?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=xc(a),a=of(a,t),a=lf(a,t),o=xc(o),o=of(o,t),o=lf(o,t),a=cf(a),o=cf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let b=M+m+a,C=M+E+o,R=rf(s,s.VERTEX_SHADER,b),L=rf(s,s.FRAGMENT_SHADER,C);s.attachShader(g,R),s.attachShader(g,L),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function W(te){if(i.debug.checkShaderErrors){let he=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(L).trim(),Y=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,R,L);else{let T=af(s,R,"vertex"),H=af(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+he+`
`+T+`
`+H)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(B===""||q==="")&&(K=!1);K&&(te.diagnostics={runnable:Y,programLog:he,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:E}})}s.deleteShader(R),s.deleteShader(L),w=new Pr(s,g),I=cy(s,g)}let w;this.getUniforms=function(){return w===void 0&&W(this),w};let I;this.getAttributes=function(){return I===void 0&&W(this),I};let J=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=s.getProgramParameter(g,ey)),J},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=L,this}var My=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};function by(i,e,t,n,s,r,a){let o=new Ro,l=new _c,c=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return w===0?"uv":`uv${w}`}function g(w,I,J,te,he){let B=te.fog,q=he.geometry,Y=w.isMeshStandardMaterial?te.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||Y),T=K&&K.mapping===el?K.image.height:null,H=y[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let V=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,G=V!==void 0?V.length:0,_=0;q.morphAttributes.position!==void 0&&(_=1),q.morphAttributes.normal!==void 0&&(_=2),q.morphAttributes.color!==void 0&&(_=3);let Z,Q,oe,Ee;if(H){let ke=Ci[H];Z=ke.vertexShader,Q=ke.fragmentShader}else Z=w.vertexShader,Q=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),Ee=l.getFragmentShaderID(w);let ye=i.getRenderTarget(),Ne=he.isInstancedMesh===!0,Qe=he.isBatchedMesh===!0,We=!!w.map,it=!!w.matcap,ee=!!K,tn=!!w.aoMap,Ze=!!w.lightMap,at=!!w.bumpMap,fe=!!w.normalMap,Ft=!!w.displacementMap,tt=!!w.emissiveMap,z=!!w.metalnessMap,P=!!w.roughnessMap,ne=w.anisotropy>0,de=w.clearcoat>0,ue=w.iridescence>0,ce=w.sheen>0,Ge=w.transmission>0,Te=ne&&!!w.anisotropyMap,De=de&&!!w.clearcoatMap,Ve=de&&!!w.clearcoatNormalMap,ht=de&&!!w.clearcoatRoughnessMap,ve=ue&&!!w.iridescenceMap,mt=ue&&!!w.iridescenceThicknessMap,ft=ce&&!!w.sheenColorMap,et=ce&&!!w.sheenRoughnessMap,Pe=!!w.specularMap,Ie=!!w.specularColorMap,Xe=!!w.specularIntensityMap,xt=Ge&&!!w.transmissionMap,wt=Ge&&!!w.thicknessMap,$e=!!w.gradientMap,Se=!!w.alphaMap,X=w.alphaTest>0,_e=!!w.alphaHash,we=!!w.extensions,st=!!q.attributes.uv1,Ue=!!q.attributes.uv2,It=!!q.attributes.uv3,Ct=Ii;return w.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ct=i.toneMapping),{isWebGL2:u,shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:Q,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:Ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Qe,instancing:Ne,instancingColor:Ne&&he.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:vn,map:We,matcap:it,envMap:ee,envMapMode:ee&&K.mapping,envMapCubeUVHeight:T,aoMap:tn,lightMap:Ze,bumpMap:at,normalMap:fe,displacementMap:h&&Ft,emissiveMap:tt,normalMapObjectSpace:fe&&w.normalMapType===Rp,normalMapTangentSpace:fe&&w.normalMapType===qf,metalnessMap:z,roughnessMap:P,anisotropy:ne,anisotropyMap:Te,clearcoat:de,clearcoatMap:De,clearcoatNormalMap:Ve,clearcoatRoughnessMap:ht,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:mt,sheen:ce,sheenColorMap:ft,sheenRoughnessMap:et,specularMap:Pe,specularColorMap:Ie,specularIntensityMap:Xe,transmission:Ge,transmissionMap:xt,thicknessMap:wt,gradientMap:$e,opaque:w.transparent===!1&&w.blending===Rr,alphaMap:Se,alphaTest:X,alphaHash:_e,combine:w.combine,mapUv:We&&x(w.map.channel),aoMapUv:tn&&x(w.aoMap.channel),lightMapUv:Ze&&x(w.lightMap.channel),bumpMapUv:at&&x(w.bumpMap.channel),normalMapUv:fe&&x(w.normalMap.channel),displacementMapUv:Ft&&x(w.displacementMap.channel),emissiveMapUv:tt&&x(w.emissiveMap.channel),metalnessMapUv:z&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:Te&&x(w.anisotropyMap.channel),clearcoatMapUv:De&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(w.sheenRoughnessMap.channel),specularMapUv:Pe&&x(w.specularMap.channel),specularColorMapUv:Ie&&x(w.specularColorMap.channel),specularIntensityMapUv:Xe&&x(w.specularIntensityMap.channel),transmissionMapUv:xt&&x(w.transmissionMap.channel),thicknessMapUv:wt&&x(w.thicknessMap.channel),alphaMapUv:Se&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(fe||ne),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vertexUv1s:st,vertexUv2s:Ue,vertexUv3s:It,pointsUvs:he.isPoints===!0&&!!q.attributes.uv&&(We||Se),fog:!!B,useFog:w.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:he.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:_,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&J.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,useLegacyLights:i._useLegacyLights,decodeVideoTexture:We&&w.map.isVideoTexture===!0&&Ot.getTransfer(w.map.colorSpace)===Qt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zt,flipSided:w.side===En,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:we&&w.extensions.derivatives===!0,extensionFragDepth:we&&w.extensions.fragDepth===!0,extensionDrawBuffers:we&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){let I=[];if(w.shaderID?I.push(w.shaderID):(I.push(w.customVertexShaderID),I.push(w.customFragmentShaderID)),w.defines!==void 0)for(let J in w.defines)I.push(J),I.push(w.defines[J]);return w.isRawShaderMaterial===!1&&(E(I,w),M(I,w),I.push(i.outputColorSpace)),I.push(w.customProgramCacheKey),I.join()}function E(w,I){w.push(I.precision),w.push(I.outputColorSpace),w.push(I.envMapMode),w.push(I.envMapCubeUVHeight),w.push(I.mapUv),w.push(I.alphaMapUv),w.push(I.lightMapUv),w.push(I.aoMapUv),w.push(I.bumpMapUv),w.push(I.normalMapUv),w.push(I.displacementMapUv),w.push(I.emissiveMapUv),w.push(I.metalnessMapUv),w.push(I.roughnessMapUv),w.push(I.anisotropyMapUv),w.push(I.clearcoatMapUv),w.push(I.clearcoatNormalMapUv),w.push(I.clearcoatRoughnessMapUv),w.push(I.iridescenceMapUv),w.push(I.iridescenceThicknessMapUv),w.push(I.sheenColorMapUv),w.push(I.sheenRoughnessMapUv),w.push(I.specularMapUv),w.push(I.specularColorMapUv),w.push(I.specularIntensityMapUv),w.push(I.transmissionMapUv),w.push(I.thicknessMapUv),w.push(I.combine),w.push(I.fogExp2),w.push(I.sizeAttenuation),w.push(I.morphTargetsCount),w.push(I.morphAttributeCount),w.push(I.numDirLights),w.push(I.numPointLights),w.push(I.numSpotLights),w.push(I.numSpotLightMaps),w.push(I.numHemiLights),w.push(I.numRectAreaLights),w.push(I.numDirLightShadows),w.push(I.numPointLightShadows),w.push(I.numSpotLightShadows),w.push(I.numSpotLightShadowsWithMaps),w.push(I.numLightProbes),w.push(I.shadowMapType),w.push(I.toneMapping),w.push(I.numClippingPlanes),w.push(I.numClipIntersection),w.push(I.depthPacking)}function M(w,I){o.disableAll(),I.isWebGL2&&o.enable(0),I.supportsVertexTextures&&o.enable(1),I.instancing&&o.enable(2),I.instancingColor&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),w.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.skinning&&o.enable(4),I.morphTargets&&o.enable(5),I.morphNormals&&o.enable(6),I.morphColors&&o.enable(7),I.premultipliedAlpha&&o.enable(8),I.shadowMapEnabled&&o.enable(9),I.useLegacyLights&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),w.push(o.mask)}function b(w){let I=y[w.type],J;if(I){let te=Ci[I];J=Vr.clone(te.uniforms)}else J=w.uniforms;return J}function C(w,I){let J;for(let te=0,he=c.length;te<he;te++){let B=c[te];if(B.cacheKey===I){J=B,++J.usedTimes;break}}return J===void 0&&(J=new _y(i,I,w,r),c.push(J)),J}function R(w){if(--w.usedTimes===0){let I=c.indexOf(w);c[I]=c[c.length-1],c.pop(),w.destroy()}}function L(w){l.remove(w)}function W(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:C,releaseProgram:R,releaseShaderCache:L,programs:c,dispose:W}}function Sy(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Ey(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ff(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,h,d,y,x,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=y,m.renderOrder=f.renderOrder,m.z=x,m.group=g),e++,m}function o(f,h,d,y,x,g){let m=a(f,h,d,y,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,h,d,y,x,g){let m=a(f,h,d,y,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,h){t.length>1&&t.sort(f||Ey),n.length>1&&n.sort(h||hf),s.length>1&&s.sort(h||hf)}function u(){for(let f=e,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ty(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ff,i.set(n,[a])):s>=r.length?(a=new ff,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Le};break;case"SpotLight":t={position:new F,direction:new F,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ry=0;function Cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Py(i,e){let t=new Ay,n=wy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new F);let r=new F,a=new lt,o=new lt;function l(u,f){let h=0,d=0,y=0;for(let te=0;te<9;te++)s.probe[te].set(0,0,0);let x=0,g=0,m=0,E=0,M=0,b=0,C=0,R=0,L=0,W=0,w=0;u.sort(Cy);let I=f===!0?Math.PI:1;for(let te=0,he=u.length;te<he;te++){let B=u[te],q=B.color,Y=B.intensity,K=B.distance,T=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=q.r*Y*I,d+=q.g*Y*I,y+=q.b*Y*I;else if(B.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(B.sh.coefficients[H],Y);w++}else if(B.isDirectionalLight){let H=t.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity*I),B.castShadow){let V=B.shadow,G=n.get(B);G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,s.directionalShadow[x]=G,s.directionalShadowMap[x]=T,s.directionalShadowMatrix[x]=B.shadow.matrix,b++}s.directional[x]=H,x++}else if(B.isSpotLight){let H=t.get(B);H.position.setFromMatrixPosition(B.matrixWorld),H.color.copy(q).multiplyScalar(Y*I),H.distance=K,H.coneCos=Math.cos(B.angle),H.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),H.decay=B.decay,s.spot[m]=H;let V=B.shadow;if(B.map&&(s.spotLightMap[L]=B.map,L++,V.updateMatrices(B),B.castShadow&&W++),s.spotLightMatrix[m]=V.matrix,B.castShadow){let G=n.get(B);G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,s.spotShadow[m]=G,s.spotShadowMap[m]=T,R++}m++}else if(B.isRectAreaLight){let H=t.get(B);H.color.copy(q).multiplyScalar(Y),H.halfWidth.set(B.width*.5,0,0),H.halfHeight.set(0,B.height*.5,0),s.rectArea[E]=H,E++}else if(B.isPointLight){let H=t.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity*I),H.distance=B.distance,H.decay=B.decay,B.castShadow){let V=B.shadow,G=n.get(B);G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,s.pointShadow[g]=G,s.pointShadowMap[g]=T,s.pointShadowMatrix[g]=B.shadow.matrix,C++}s.point[g]=H,g++}else if(B.isHemisphereLight){let H=t.get(B);H.skyColor.copy(B.color).multiplyScalar(Y*I),H.groundColor.copy(B.groundColor).multiplyScalar(Y*I),s.hemi[M]=H,M++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Re.LTC_FLOAT_1,s.rectAreaLTC2=Re.LTC_FLOAT_2):(s.rectAreaLTC1=Re.LTC_HALF_1,s.rectAreaLTC2=Re.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Re.LTC_FLOAT_1,s.rectAreaLTC2=Re.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Re.LTC_HALF_1,s.rectAreaLTC2=Re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=d,s.ambient[2]=y;let J=s.hash;(J.directionalLength!==x||J.pointLength!==g||J.spotLength!==m||J.rectAreaLength!==E||J.hemiLength!==M||J.numDirectionalShadows!==b||J.numPointShadows!==C||J.numSpotShadows!==R||J.numSpotMaps!==L||J.numLightProbes!==w)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=E,s.point.length=g,s.hemi.length=M,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=R+L-W,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=w,J.directionalLength=x,J.pointLength=g,J.spotLength=m,J.rectAreaLength=E,J.hemiLength=M,J.numDirectionalShadows=b,J.numPointShadows=C,J.numSpotShadows=R,J.numSpotMaps=L,J.numLightProbes=w,s.version=Ry++)}function c(u,f){let h=0,d=0,y=0,x=0,g=0,m=f.matrixWorldInverse;for(let E=0,M=u.length;E<M;E++){let b=u[E];if(b.isDirectionalLight){let C=s.directional[h];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),h++}else if(b.isSpotLight){let C=s.spot[y];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),y++}else if(b.isRectAreaLight){let C=s.rectArea[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let C=s.point[d];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let C=s.hemi[g];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function df(i,e){let t=new Py(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){t.setup(n,f)}function c(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ly(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new df(i,e),t.set(r,[l])):a>=o.length?(l=new df(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var bc=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Uy(i,e,t){let n=new Sa,s=new be,r=new be,a=new Vt,o=new bc({depthPacking:wp}),l=new Sc,c={},u=t.maxTextureSize,f={[Di]:En,[En]:Di,[Zt]:Zt},h=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Iy,fragmentShader:Dy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let y=new Bt;y.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(y,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let m=this.type;this.render=function(R,L,W){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),I=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),te=i.state;te.setBlending(Li),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let he=m!==Ki&&this.type===Ki,B=m===Ki&&this.type!==Ki;for(let q=0,Y=R.length;q<Y;q++){let K=R[q],T=K.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let H=T.getFrameExtents();if(s.multiply(H),r.copy(T.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,T.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,T.mapSize.y=r.y)),T.map===null||he===!0||B===!0){let G=this.type!==Ki?{minFilter:mn,magFilter:mn}:{};T.map!==null&&T.map.dispose(),T.map=new Cn(s.x,s.y,G),T.map.texture.name=K.name+".shadowMap",T.camera.updateProjectionMatrix()}i.setRenderTarget(T.map),i.clear();let V=T.getViewportCount();for(let G=0;G<V;G++){let _=T.getViewport(G);a.set(r.x*_.x,r.y*_.y,r.x*_.z,r.y*_.w),te.viewport(a),T.updateMatrices(K,G),n=T.getFrustum(),b(L,W,T.camera,K,this.type)}T.isPointLightShadow!==!0&&this.type===Ki&&E(T,W),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,I,J)};function E(R,L){let W=e.update(x);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Cn(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,W,h,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,W,d,x,null)}function M(R,L,W,w){let I=null,J=W.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(J!==void 0)I=J;else if(I=W.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let te=I.uuid,he=L.uuid,B=c[te];B===void 0&&(B={},c[te]=B);let q=B[he];q===void 0&&(q=I.clone(),B[he]=q,L.addEventListener("dispose",C)),I=q}if(I.visible=L.visible,I.wireframe=L.wireframe,w===Ki?I.side=L.shadowSide!==null?L.shadowSide:L.side:I.side=L.shadowSide!==null?L.shadowSide:f[L.side],I.alphaMap=L.alphaMap,I.alphaTest=L.alphaTest,I.map=L.map,I.clipShadows=L.clipShadows,I.clippingPlanes=L.clippingPlanes,I.clipIntersection=L.clipIntersection,I.displacementMap=L.displacementMap,I.displacementScale=L.displacementScale,I.displacementBias=L.displacementBias,I.wireframeLinewidth=L.wireframeLinewidth,I.linewidth=L.linewidth,W.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let te=i.properties.get(I);te.light=W}return I}function b(R,L,W,w,I){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===Ki)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld);let he=e.update(R),B=R.material;if(Array.isArray(B)){let q=he.groups;for(let Y=0,K=q.length;Y<K;Y++){let T=q[Y],H=B[T.materialIndex];if(H&&H.visible){let V=M(R,H,w,I);R.onBeforeShadow(i,R,L,W,he,V,T),i.renderBufferDirect(W,null,he,V,R,T),R.onAfterShadow(i,R,L,W,he,V,T)}}}else if(B.visible){let q=M(R,B,w,I);R.onBeforeShadow(i,R,L,W,he,q,null),i.renderBufferDirect(W,null,he,q,R,null),R.onAfterShadow(i,R,L,W,he,q,null)}}let te=R.children;for(let he=0,B=te.length;he<B;he++)b(te[he],L,W,w,I)}function C(R){R.target.removeEventListener("dispose",C);for(let W in c){let w=c[W],I=R.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}function Ny(i,e,t){let n=t.isWebGL2;function s(){let X=!1,_e=new Vt,we=null,st=new Vt(0,0,0,0);return{setMask:function(Ue){we!==Ue&&!X&&(i.colorMask(Ue,Ue,Ue,Ue),we=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,It,Ct,Ht,ke){ke===!0&&(Ue*=Ht,It*=Ht,Ct*=Ht),_e.set(Ue,It,Ct,Ht),st.equals(_e)===!1&&(i.clearColor(Ue,It,Ct,Ht),st.copy(_e))},reset:function(){X=!1,we=null,st.set(-1,0,0,0)}}}function r(){let X=!1,_e=null,we=null,st=null;return{setTest:function(Ue){Ue?Qe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Ue){_e!==Ue&&!X&&(i.depthMask(Ue),_e=Ue)},setFunc:function(Ue){if(we!==Ue){switch(Ue){case tp:i.depthFunc(i.NEVER);break;case np:i.depthFunc(i.ALWAYS);break;case ip:i.depthFunc(i.LESS);break;case yo:i.depthFunc(i.LEQUAL);break;case sp:i.depthFunc(i.EQUAL);break;case rp:i.depthFunc(i.GEQUAL);break;case ap:i.depthFunc(i.GREATER);break;case op:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ue}},setLocked:function(Ue){X=Ue},setClear:function(Ue){st!==Ue&&(i.clearDepth(Ue),st=Ue)},reset:function(){X=!1,_e=null,we=null,st=null}}}function a(){let X=!1,_e=null,we=null,st=null,Ue=null,It=null,Ct=null,Ht=null,ke=null;return{setTest:function(Lt){X||(Lt?Qe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(Lt){_e!==Lt&&!X&&(i.stencilMask(Lt),_e=Lt)},setFunc:function(Lt,Wt,_n){(we!==Lt||st!==Wt||Ue!==_n)&&(i.stencilFunc(Lt,Wt,_n),we=Lt,st=Wt,Ue=_n)},setOp:function(Lt,Wt,_n){(It!==Lt||Ct!==Wt||Ht!==_n)&&(i.stencilOp(Lt,Wt,_n),It=Lt,Ct=Wt,Ht=_n)},setLocked:function(Lt){X=Lt},setClear:function(Lt){ke!==Lt&&(i.clearStencil(Lt),ke=Lt)},reset:function(){X=!1,_e=null,we=null,st=null,Ue=null,It=null,Ct=null,Ht=null,ke=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,f=new WeakMap,h={},d={},y=new WeakMap,x=[],g=null,m=!1,E=null,M=null,b=null,C=null,R=null,L=null,W=null,w=new Le(0,0,0),I=0,J=!1,te=null,he=null,B=null,q=null,Y=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),T=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),T=H>=2);let G=null,_={},Z=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),oe=new Vt().fromArray(Z),Ee=new Vt().fromArray(Q);function ye(X,_e,we,st){let Ue=new Uint8Array(4),It=i.createTexture();i.bindTexture(X,It),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<we;Ct++)n&&(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)?i.texImage3D(_e,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(_e+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return It}let Ne={};Ne[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ne[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Qe(i.DEPTH_TEST),l.setFunc(yo),tt(!1),z(Yu),Qe(i.CULL_FACE),fe(Li);function Qe(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function We(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function it(X,_e){return d[X]!==_e?(i.bindFramebuffer(X,_e),d[X]=_e,n&&(X===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_e),X===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_e)),!0):!1}function ee(X,_e){let we=x,st=!1;if(X)if(we=y.get(_e),we===void 0&&(we=[],y.set(_e,we)),X.isWebGLMultipleRenderTargets){let Ue=X.texture;if(we.length!==Ue.length||we[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Ct=Ue.length;It<Ct;It++)we[It]=i.COLOR_ATTACHMENT0+It;we.length=Ue.length,st=!0}}else we[0]!==i.COLOR_ATTACHMENT0&&(we[0]=i.COLOR_ATTACHMENT0,st=!0);else we[0]!==i.BACK&&(we[0]=i.BACK,st=!0);st&&(t.isWebGL2?i.drawBuffers(we):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(we))}function tn(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let Ze={[Bs]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};if(n)Ze[$u]=i.MIN,Ze[Ju]=i.MAX;else{let X=e.get("EXT_blend_minmax");X!==null&&(Ze[$u]=X.MIN_EXT,Ze[Ju]=X.MAX_EXT)}let at={[Vd]:i.ZERO,[Zc]:i.ONE,[Wd]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[ep]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(X,_e,we,st,Ue,It,Ct,Ht,ke,Lt){if(X===Li){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(Qe(i.BLEND),m=!0),X!==Kc){if(X!==E||Lt!==J){if((M!==Bs||R!==Bs)&&(i.blendEquation(i.FUNC_ADD),M=Bs,R=Bs),Lt)switch(X){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,C=null,L=null,W=null,w.set(0,0,0),I=0,E=X,J=Lt}return}Ue=Ue||_e,It=It||we,Ct=Ct||st,(_e!==M||Ue!==R)&&(i.blendEquationSeparate(Ze[_e],Ze[Ue]),M=_e,R=Ue),(we!==b||st!==C||It!==L||Ct!==W)&&(i.blendFuncSeparate(at[we],at[st],at[It],at[Ct]),b=we,C=st,L=It,W=Ct),(Ht.equals(w)===!1||ke!==I)&&(i.blendColor(Ht.r,Ht.g,Ht.b,ke),w.copy(Ht),I=ke),E=X,J=!1}function Ft(X,_e){X.side===Zt?We(i.CULL_FACE):Qe(i.CULL_FACE);let we=X.side===En;_e&&(we=!we),tt(we),X.blending===Rr&&X.transparent===!1?fe(Li):fe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),l.setFunc(X.depthFunc),l.setTest(X.depthTest),l.setMask(X.depthWrite),o.setMask(X.colorWrite);let st=X.stencilWrite;c.setTest(st),st&&(c.setMask(X.stencilWriteMask),c.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),c.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ne(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Qe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){te!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),te=X)}function z(X){X!==Fd?(Qe(i.CULL_FACE),X!==he&&(X===Yu?i.cullFace(i.BACK):X===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),he=X}function P(X){X!==B&&(T&&i.lineWidth(X),B=X)}function ne(X,_e,we){X?(Qe(i.POLYGON_OFFSET_FILL),(q!==_e||Y!==we)&&(i.polygonOffset(_e,we),q=_e,Y=we)):We(i.POLYGON_OFFSET_FILL)}function de(X){X?Qe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function ue(X){X===void 0&&(X=i.TEXTURE0+K-1),G!==X&&(i.activeTexture(X),G=X)}function ce(X,_e,we){we===void 0&&(G===null?we=i.TEXTURE0+K-1:we=G);let st=_[we];st===void 0&&(st={type:void 0,texture:void 0},_[we]=st),(st.type!==X||st.texture!==_e)&&(G!==we&&(i.activeTexture(we),G=we),i.bindTexture(X,_e||Ne[X]),st.type=X,st.texture=_e)}function Ge(){let X=_[G];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function De(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ft(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xe(X){oe.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),oe.copy(X))}function xt(X){Ee.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Ee.copy(X))}function wt(X,_e){let we=f.get(_e);we===void 0&&(we=new WeakMap,f.set(_e,we));let st=we.get(X);st===void 0&&(st=i.getUniformBlockIndex(_e,X.name),we.set(X,st))}function $e(X,_e){let st=f.get(_e).get(X);u.get(_e)!==st&&(i.uniformBlockBinding(_e,st,X.__bindingPointIndex),u.set(_e,st))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,_={},d={},y=new WeakMap,x=[],g=null,m=!1,E=null,M=null,b=null,C=null,R=null,L=null,W=null,w=new Le(0,0,0),I=0,J=!1,te=null,he=null,B=null,q=null,Y=null,oe.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Qe,disable:We,bindFramebuffer:it,drawBuffers:ee,useProgram:tn,setBlending:fe,setMaterial:Ft,setFlipSided:tt,setCullFace:z,setLineWidth:P,setPolygonOffset:ne,setScissorTest:de,activeTexture:ue,bindTexture:ce,unbindTexture:Ge,compressedTexImage2D:Te,compressedTexImage3D:De,texImage2D:Pe,texImage3D:Ie,updateUBOMapping:wt,uniformBlockBinding:$e,texStorage2D:ft,texStorage3D:et,texSubImage2D:Ve,texSubImage3D:ht,compressedTexSubImage2D:ve,compressedTexSubImage3D:mt,scissor:Xe,viewport:xt,reset:Se}}function zy(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,P){return d?new OffscreenCanvas(z,P):ba("canvas")}function x(z,P,ne,de){let ue=1;if((z.width>de||z.height>de)&&(ue=de/Math.max(z.width,z.height)),ue<1||P===!0)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap){let ce=P?Eo:Math.floor,Ge=ce(ue*z.width),Te=ce(ue*z.height);f===void 0&&(f=y(Ge,Te));let De=ne?y(Ge,Te):f;return De.width=Ge,De.height=Te,De.getContext("2d").drawImage(z,0,0,Ge,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+Ge+"x"+Te+")."),De}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),z;return z}function g(z){return hc(z.width)&&hc(z.height)}function m(z){return o?!1:z.wrapS!==jn||z.wrapT!==jn||z.minFilter!==mn&&z.minFilter!==On}function E(z,P){return z.generateMipmaps&&P&&z.minFilter!==mn&&z.minFilter!==On}function M(z){i.generateMipmap(z)}function b(z,P,ne,de,ue=!1){if(o===!1)return P;if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ce=P;if(P===i.RED&&(ne===i.FLOAT&&(ce=i.R32F),ne===i.HALF_FLOAT&&(ce=i.R16F),ne===i.UNSIGNED_BYTE&&(ce=i.R8)),P===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.R8UI),ne===i.UNSIGNED_SHORT&&(ce=i.R16UI),ne===i.UNSIGNED_INT&&(ce=i.R32UI),ne===i.BYTE&&(ce=i.R8I),ne===i.SHORT&&(ce=i.R16I),ne===i.INT&&(ce=i.R32I)),P===i.RG&&(ne===i.FLOAT&&(ce=i.RG32F),ne===i.HALF_FLOAT&&(ce=i.RG16F),ne===i.UNSIGNED_BYTE&&(ce=i.RG8)),P===i.RGBA){let Ge=ue?_o:Ot.getTransfer(de);ne===i.FLOAT&&(ce=i.RGBA32F),ne===i.HALF_FLOAT&&(ce=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ce=Ge===Qt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function C(z,P,ne){return E(z,ne)===!0||z.isFramebufferTexture&&z.minFilter!==mn&&z.minFilter!==On?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function R(z){return z===mn||z===xo||z===da?i.NEAREST:i.LINEAR}function L(z){let P=z.target;P.removeEventListener("dispose",L),w(P),P.isVideoTexture&&u.delete(P)}function W(z){let P=z.target;P.removeEventListener("dispose",W),J(P)}function w(z){let P=n.get(z);if(P.__webglInit===void 0)return;let ne=z.source,de=h.get(ne);if(de){let ue=de[P.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&I(z),Object.keys(de).length===0&&h.delete(ne)}n.remove(z)}function I(z){let P=n.get(z);i.deleteTexture(P.__webglTexture);let ne=z.source,de=h.get(ne);delete de[P.__cacheKey],a.memory.textures--}function J(z){let P=z.texture,ne=n.get(z),de=n.get(P);if(de.__webglTexture!==void 0&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(ne.__webglFramebuffer[ue]))for(let ce=0;ce<ne.__webglFramebuffer[ue].length;ce++)i.deleteFramebuffer(ne.__webglFramebuffer[ue][ce]);else i.deleteFramebuffer(ne.__webglFramebuffer[ue]);ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer[ue])}else{if(Array.isArray(ne.__webglFramebuffer))for(let ue=0;ue<ne.__webglFramebuffer.length;ue++)i.deleteFramebuffer(ne.__webglFramebuffer[ue]);else i.deleteFramebuffer(ne.__webglFramebuffer);if(ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer),ne.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ne.__webglMultisampledFramebuffer),ne.__webglColorRenderbuffer)for(let ue=0;ue<ne.__webglColorRenderbuffer.length;ue++)ne.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(ne.__webglColorRenderbuffer[ue]);ne.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ne.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let ue=0,ce=P.length;ue<ce;ue++){let Ge=n.get(P[ue]);Ge.__webglTexture&&(i.deleteTexture(Ge.__webglTexture),a.memory.textures--),n.remove(P[ue])}n.remove(P),n.remove(z)}let te=0;function he(){te=0}function B(){let z=te;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),te+=1,z}function q(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function Y(z,P){let ne=n.get(z);if(z.isVideoTexture&&Ft(z),z.isRenderTargetTexture===!1&&z.version>0&&ne.__version!==z.version){let de=z.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ne,z,P);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+P)}function K(z,P){let ne=n.get(z);if(z.version>0&&ne.__version!==z.version){oe(ne,z,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+P)}function T(z,P){let ne=n.get(z);if(z.version>0&&ne.__version!==z.version){oe(ne,z,P);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+P)}function H(z,P){let ne=n.get(z);if(z.version>0&&ne.__version!==z.version){Ee(ne,z,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+P)}let V={[ji]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},G={[mn]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[$c]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},_={[Cp]:i.NEVER,[Np]:i.ALWAYS,[Pp]:i.LESS,[Yf]:i.LEQUAL,[Lp]:i.EQUAL,[Up]:i.GEQUAL,[Ip]:i.GREATER,[Dp]:i.NOTEQUAL};function Z(z,P,ne){if(ne?(i.texParameteri(z,i.TEXTURE_WRAP_S,V[P.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,V[P.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,V[P.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,G[P.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,G[P.minFilter])):(i.texParameteri(z,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(z,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(P.wrapS!==jn||P.wrapT!==jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(z,i.TEXTURE_MAG_FILTER,R(P.magFilter)),i.texParameteri(z,i.TEXTURE_MIN_FILTER,R(P.minFilter)),P.minFilter!==mn&&P.minFilter!==On&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,_[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let de=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===mn||P.minFilter!==da&&P.minFilter!==ps||P.type===$i&&e.has("OES_texture_float_linear")===!1||o===!1&&P.type===Qn&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||n.get(P).__currentAnisotropy)&&(i.texParameterf(z,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy)}}function Q(z,P){let ne=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",L));let de=P.source,ue=h.get(de);ue===void 0&&(ue={},h.set(de,ue));let ce=q(P);if(ce!==z.__cacheKey){ue[ce]===void 0&&(ue[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),ue[ce].usedTimes++;let Ge=ue[z.__cacheKey];Ge!==void 0&&(ue[z.__cacheKey].usedTimes--,Ge.usedTimes===0&&I(P)),z.__cacheKey=ce,z.__webglTexture=ue[ce].texture}return ne}function oe(z,P,ne){let de=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(de=i.TEXTURE_3D);let ue=Q(z,P),ce=P.source;t.bindTexture(de,z.__webglTexture,i.TEXTURE0+ne);let Ge=n.get(ce);if(ce.version!==Ge.__version||ue===!0){t.activeTexture(i.TEXTURE0+ne);let Te=Ot.getPrimaries(Ot.workingColorSpace),De=P.colorSpace===ci?null:Ot.getPrimaries(P.colorSpace),Ve=P.colorSpace===ci||Te===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ht=m(P)&&g(P.image)===!1,ve=x(P.image,ht,!1,s.maxTextureSize);ve=tt(P,ve);let mt=g(ve)||o,ft=r.convert(P.format,P.colorSpace),et=r.convert(P.type),Pe=b(P.internalFormat,ft,et,P.colorSpace,P.isVideoTexture);Z(de,P,mt);let Ie,Xe=P.mipmaps,xt=o&&P.isVideoTexture!==!0&&Pe!==Vf,wt=Ge.__version===void 0||ue===!0,$e=C(P,ve,mt);if(P.isDepthTexture)Pe=i.DEPTH_COMPONENT,o?P.type===$i?Pe=i.DEPTH_COMPONENT32F:P.type===hs?Pe=i.DEPTH_COMPONENT24:P.type===Gs?Pe=i.DEPTH24_STENCIL8:Pe=i.DEPTH_COMPONENT16:P.type===$i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===Vs&&Pe===i.DEPTH_COMPONENT&&P.type!==Jc&&P.type!==hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=hs,et=r.convert(P.type)),P.format===Dr&&Pe===i.DEPTH_COMPONENT&&(Pe=i.DEPTH_STENCIL,P.type!==Gs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=Gs,et=r.convert(P.type))),wt&&(xt?t.texStorage2D(i.TEXTURE_2D,1,Pe,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ve.width,ve.height,0,ft,et,null));else if(P.isDataTexture)if(Xe.length>0&&mt){xt&&wt&&t.texStorage2D(i.TEXTURE_2D,$e,Pe,Xe[0].width,Xe[0].height);for(let Se=0,X=Xe.length;Se<X;Se++)Ie=Xe[Se],xt?t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ie.width,Ie.height,ft,et,Ie.data):t.texImage2D(i.TEXTURE_2D,Se,Pe,Ie.width,Ie.height,0,ft,et,Ie.data);P.generateMipmaps=!1}else xt?(wt&&t.texStorage2D(i.TEXTURE_2D,$e,Pe,ve.width,ve.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,ft,et,ve.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ve.width,ve.height,0,ft,et,ve.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){xt&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Pe,Xe[0].width,Xe[0].height,ve.depth);for(let Se=0,X=Xe.length;Se<X;Se++)Ie=Xe[Se],P.format!==li?ft!==null?xt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ie.width,Ie.height,ve.depth,ft,Ie.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Pe,Ie.width,Ie.height,ve.depth,0,Ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ie.width,Ie.height,ve.depth,ft,et,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Pe,Ie.width,Ie.height,ve.depth,0,ft,et,Ie.data)}else{xt&&wt&&t.texStorage2D(i.TEXTURE_2D,$e,Pe,Xe[0].width,Xe[0].height);for(let Se=0,X=Xe.length;Se<X;Se++)Ie=Xe[Se],P.format!==li?ft!==null?xt?t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Ie.width,Ie.height,ft,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Pe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ie.width,Ie.height,ft,et,Ie.data):t.texImage2D(i.TEXTURE_2D,Se,Pe,Ie.width,Ie.height,0,ft,et,Ie.data)}else if(P.isDataArrayTexture)xt?(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Pe,ve.width,ve.height,ve.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,ft,et,ve.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ve.width,ve.height,ve.depth,0,ft,et,ve.data);else if(P.isData3DTexture)xt?(wt&&t.texStorage3D(i.TEXTURE_3D,$e,Pe,ve.width,ve.height,ve.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,ft,et,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ve.width,ve.height,ve.depth,0,ft,et,ve.data);else if(P.isFramebufferTexture){if(wt)if(xt)t.texStorage2D(i.TEXTURE_2D,$e,Pe,ve.width,ve.height);else{let Se=ve.width,X=ve.height;for(let _e=0;_e<$e;_e++)t.texImage2D(i.TEXTURE_2D,_e,Pe,Se,X,0,ft,et,null),Se>>=1,X>>=1}}else if(Xe.length>0&&mt){xt&&wt&&t.texStorage2D(i.TEXTURE_2D,$e,Pe,Xe[0].width,Xe[0].height);for(let Se=0,X=Xe.length;Se<X;Se++)Ie=Xe[Se],xt?t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ft,et,Ie):t.texImage2D(i.TEXTURE_2D,Se,Pe,ft,et,Ie);P.generateMipmaps=!1}else xt?(wt&&t.texStorage2D(i.TEXTURE_2D,$e,Pe,ve.width,ve.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,et,ve)):t.texImage2D(i.TEXTURE_2D,0,Pe,ft,et,ve);E(P,mt)&&M(de),Ge.__version=ce.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function Ee(z,P,ne){if(P.image.length!==6)return;let de=Q(z,P),ue=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ne);let ce=n.get(ue);if(ue.version!==ce.__version||de===!0){t.activeTexture(i.TEXTURE0+ne);let Ge=Ot.getPrimaries(Ot.workingColorSpace),Te=P.colorSpace===ci?null:Ot.getPrimaries(P.colorSpace),De=P.colorSpace===ci||Ge===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ve=P.isCompressedTexture||P.image[0].isCompressedTexture,ht=P.image[0]&&P.image[0].isDataTexture,ve=[];for(let Se=0;Se<6;Se++)!Ve&&!ht?ve[Se]=x(P.image[Se],!1,!0,s.maxCubemapSize):ve[Se]=ht?P.image[Se].image:P.image[Se],ve[Se]=tt(P,ve[Se]);let mt=ve[0],ft=g(mt)||o,et=r.convert(P.format,P.colorSpace),Pe=r.convert(P.type),Ie=b(P.internalFormat,et,Pe,P.colorSpace),Xe=o&&P.isVideoTexture!==!0,xt=ce.__version===void 0||de===!0,wt=C(P,mt,ft);Z(i.TEXTURE_CUBE_MAP,P,ft);let $e;if(Ve){Xe&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Ie,mt.width,mt.height);for(let Se=0;Se<6;Se++){$e=ve[Se].mipmaps;for(let X=0;X<$e.length;X++){let _e=$e[X];P.format!==li?et!==null?Xe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X,0,0,_e.width,_e.height,et,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X,0,0,_e.width,_e.height,et,Pe,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X,Ie,_e.width,_e.height,0,et,Pe,_e.data)}}}else{$e=P.mipmaps,Xe&&xt&&($e.length>0&&wt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Ie,ve[0].width,ve[0].height));for(let Se=0;Se<6;Se++)if(ht){Xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ve[Se].width,ve[Se].height,et,Pe,ve[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ie,ve[Se].width,ve[Se].height,0,et,Pe,ve[Se].data);for(let X=0;X<$e.length;X++){let we=$e[X].image[Se].image;Xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X+1,0,0,we.width,we.height,et,Pe,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X+1,Ie,we.width,we.height,0,et,Pe,we.data)}}else{Xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,et,Pe,ve[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ie,et,Pe,ve[Se]);for(let X=0;X<$e.length;X++){let _e=$e[X];Xe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X+1,0,0,et,Pe,_e.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,X+1,Ie,et,Pe,_e.image[Se])}}}E(P,ft)&&M(i.TEXTURE_CUBE_MAP),ce.__version=ue.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function ye(z,P,ne,de,ue,ce){let Ge=r.convert(ne.format,ne.colorSpace),Te=r.convert(ne.type),De=b(ne.internalFormat,Ge,Te,ne.colorSpace);if(!n.get(P).__hasExternalTextures){let ht=Math.max(1,P.width>>ce),ve=Math.max(1,P.height>>ce);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ce,De,ht,ve,P.depth,0,Ge,Te,null):t.texImage2D(ue,ce,De,ht,ve,0,Ge,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),fe(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ue,n.get(ne).__webglTexture,0,at(P)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ue,n.get(ne).__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(z,P,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,z),P.depthBuffer&&!P.stencilBuffer){let de=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ne||fe(P)){let ue=P.depthTexture;ue&&ue.isDepthTexture&&(ue.type===$i?de=i.DEPTH_COMPONENT32F:ue.type===hs&&(de=i.DEPTH_COMPONENT24));let ce=at(P);fe(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,de,P.width,P.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,de,P.width,P.height)}else i.renderbufferStorage(i.RENDERBUFFER,de,P.width,P.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,z)}else if(P.depthBuffer&&P.stencilBuffer){let de=at(P);ne&&fe(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,P.width,P.height):fe(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,z)}else{let de=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ue=0;ue<de.length;ue++){let ce=de[ue],Ge=r.convert(ce.format,ce.colorSpace),Te=r.convert(ce.type),De=b(ce.internalFormat,Ge,Te,ce.colorSpace),Ve=at(P);ne&&fe(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,De,P.width,P.height):fe(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,De,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,De,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(z,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),Y(P.depthTexture,0);let de=n.get(P.depthTexture).__webglTexture,ue=at(P);if(P.depthTexture.format===Vs)fe(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(P.depthTexture.format===Dr)fe(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function We(z){let P=n.get(z),ne=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!P.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Qe(P.__webglFramebuffer,z)}else if(ne){P.__webglDepthbuffer=[];for(let de=0;de<6;de++)t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[de]),P.__webglDepthbuffer[de]=i.createRenderbuffer(),Ne(P.__webglDepthbuffer[de],z,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=i.createRenderbuffer(),Ne(P.__webglDepthbuffer,z,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(z,P,ne){let de=n.get(z);P!==void 0&&ye(de.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&We(z)}function ee(z){let P=z.texture,ne=n.get(z),de=n.get(P);z.addEventListener("dispose",W),z.isWebGLMultipleRenderTargets!==!0&&(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=P.version,a.memory.textures++);let ue=z.isWebGLCubeRenderTarget===!0,ce=z.isWebGLMultipleRenderTargets===!0,Ge=g(z)||o;if(ue){ne.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(o&&P.mipmaps&&P.mipmaps.length>0){ne.__webglFramebuffer[Te]=[];for(let De=0;De<P.mipmaps.length;De++)ne.__webglFramebuffer[Te][De]=i.createFramebuffer()}else ne.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(o&&P.mipmaps&&P.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Te=0;Te<P.mipmaps.length;Te++)ne.__webglFramebuffer[Te]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(ce)if(s.drawBuffers){let Te=z.texture;for(let De=0,Ve=Te.length;De<Ve;De++){let ht=n.get(Te[De]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&z.samples>0&&fe(z)===!1){let Te=ce?P:[P];ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let De=0;De<Te.length;De++){let Ve=Te[De];ne.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[De]);let ht=r.convert(Ve.format,Ve.colorSpace),ve=r.convert(Ve.type),mt=b(Ve.internalFormat,ht,ve,Ve.colorSpace,z.isXRRenderTarget===!0),ft=at(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,mt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ne.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(ne.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Z(i.TEXTURE_CUBE_MAP,P,Ge);for(let Te=0;Te<6;Te++)if(o&&P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)ye(ne.__webglFramebuffer[Te][De],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,De);else ye(ne.__webglFramebuffer[Te],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);E(P,Ge)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let Te=z.texture;for(let De=0,Ve=Te.length;De<Ve;De++){let ht=Te[De],ve=n.get(ht);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),Z(i.TEXTURE_2D,ht,Ge),ye(ne.__webglFramebuffer,z,ht,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,0),E(ht,Ge)&&M(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(o?Te=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Te,de.__webglTexture),Z(Te,P,Ge),o&&P.mipmaps&&P.mipmaps.length>0)for(let De=0;De<P.mipmaps.length;De++)ye(ne.__webglFramebuffer[De],z,P,i.COLOR_ATTACHMENT0,Te,De);else ye(ne.__webglFramebuffer,z,P,i.COLOR_ATTACHMENT0,Te,0);E(P,Ge)&&M(Te),t.unbindTexture()}z.depthBuffer&&We(z)}function tn(z){let P=g(z)||o,ne=z.isWebGLMultipleRenderTargets===!0?z.texture:[z.texture];for(let de=0,ue=ne.length;de<ue;de++){let ce=ne[de];if(E(ce,P)){let Ge=z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Te=n.get(ce).__webglTexture;t.bindTexture(Ge,Te),M(Ge),t.unbindTexture()}}}function Ze(z){if(o&&z.samples>0&&fe(z)===!1){let P=z.isWebGLMultipleRenderTargets?z.texture:[z.texture],ne=z.width,de=z.height,ue=i.COLOR_BUFFER_BIT,ce=[],Ge=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(z),De=z.isWebGLMultipleRenderTargets===!0;if(De)for(let Ve=0;Ve<P.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ve=0;Ve<P.length;Ve++){ce.push(i.COLOR_ATTACHMENT0+Ve),z.depthBuffer&&ce.push(Ge);let ht=Te.__ignoreDepthValues!==void 0?Te.__ignoreDepthValues:!1;if(ht===!1&&(z.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),De&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ve]),ht===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ge]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ge])),De){let ve=n.get(P[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,ne,de,0,0,ne,de,ue,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let Ve=0;Ve<P.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ve]);let ht=n.get(P[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,ht,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}}function at(z){return Math.min(s.maxSamples,z.samples)}function fe(z){let P=n.get(z);return o&&z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ft(z){let P=a.render.frame;u.get(z)!==P&&(u.set(z,P),z.update())}function tt(z,P){let ne=z.colorSpace,de=z.format,ue=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===uc||ne!==vn&&ne!==ci&&(Ot.getTransfer(ne)===Qt?o===!1?e.has("EXT_sRGB")===!0&&de===li?(z.format=uc,z.minFilter=On,z.generateMipmaps=!1):P=To.sRGBToLinear(P):(de!==li||ue!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),P}this.allocateTextureUnit=B,this.resetTextureUnits=he,this.setTexture2D=Y,this.setTexture2DArray=K,this.setTexture3D=T,this.setTextureCube=H,this.rebindTextures=it,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=fe}function ky(i,e,t){let n=t.isWebGL2;function s(r,a=ci){let o,l=Ot.getTransfer(a);if(r===ds)return i.UNSIGNED_BYTE;if(r===Ff)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Of)return i.UNSIGNED_SHORT_5_5_5_1;if(r===vp)return i.BYTE;if(r===yp)return i.SHORT;if(r===Jc)return i.UNSIGNED_SHORT;if(r===kf)return i.INT;if(r===hs)return i.UNSIGNED_INT;if(r===$i)return i.FLOAT;if(r===Qn)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===xp)return i.ALPHA;if(r===li)return i.RGBA;if(r===_p)return i.LUMINANCE;if(r===Mp)return i.LUMINANCE_ALPHA;if(r===Vs)return i.DEPTH_COMPONENT;if(r===Dr)return i.DEPTH_STENCIL;if(r===uc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===bp)return i.RED;if(r===Bf)return i.RED_INTEGER;if(r===Sp)return i.RG;if(r===Hf)return i.RG_INTEGER;if(r===Gf)return i.RGBA_INTEGER;if(r===El||r===Tl||r===Al||r===wl)if(l===Qt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===El)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===El)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Al)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qu||r===eh||r===th||r===nh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Qu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===eh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===th)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Vf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ih||r===sh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ih)return l===Qt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===sh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rh||r===ah||r===oh||r===lh||r===ch||r===uh||r===hh||r===fh||r===dh||r===ph||r===mh||r===gh||r===vh||r===yh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===rh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ah)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ch)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===uh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ph)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yh)return l===Qt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rl||r===xh||r===_h)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Rl)return l===Qt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_h)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ep||r===Mh||r===bh||r===Sh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Rl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Mh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Gs?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ec=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fy={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,y=.005;c.inputState.pinching&&h>d+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tc=class extends ms{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,y=null,x=t.getContextAttributes(),g=null,m=null,E=[],M=[],b=new be,C=null,R=new cn;R.layers.enable(1),R.viewport=new Vt;let L=new cn;L.layers.enable(2),L.viewport=new Vt;let W=[R,L],w=new Ec;w.layers.enable(1),w.layers.enable(2);let I=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=E[Z];return Q===void 0&&(Q=new va,E[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=E[Z];return Q===void 0&&(Q=new va,E[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=E[Z];return Q===void 0&&(Q=new va,E[Z]=Q),Q.getHandSpace()};function te(Z){let Q=M.indexOf(Z.inputSource);if(Q===-1)return;let oe=E[Q];oe!==void 0&&(oe.update(Z.inputSource,Z.frame,c||a),oe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function he(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<E.length;Z++){let Q=M[Z];Q!==null&&(M[Z]=null,E[Z].disconnect(Q))}I=null,J=null,e.setRenderTarget(g),d=null,h=null,f=null,s=null,m=null,_.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",he),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Q={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Cn(d.framebufferWidth,d.framebufferHeight,{format:li,type:ds,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Q=null,oe=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?Dr:Vs,oe=x.stencil?Gs:hs);let ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};f=new XRWebGLBinding(s,t),h=f.createProjectionLayer(ye),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),m=new Cn(h.textureWidth,h.textureHeight,{format:li,type:ds,depthTexture:new Do(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ne=e.properties.get(m);Ne.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_.setContext(s),_.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(Z){for(let Q=0;Q<Z.removed.length;Q++){let oe=Z.removed[Q],Ee=M.indexOf(oe);Ee>=0&&(M[Ee]=null,E[Ee].disconnect(oe))}for(let Q=0;Q<Z.added.length;Q++){let oe=Z.added[Q],Ee=M.indexOf(oe);if(Ee===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=M.length){M.push(oe),Ee=Ne;break}else if(M[Ne]===null){M[Ne]=oe,Ee=Ne;break}if(Ee===-1)break}let ye=E[Ee];ye&&ye.connect(oe)}}let q=new F,Y=new F;function K(Z,Q,oe){q.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(oe.matrixWorld);let Ee=q.distanceTo(Y),ye=Q.projectionMatrix.elements,Ne=oe.projectionMatrix.elements,Qe=ye[14]/(ye[10]-1),We=ye[14]/(ye[10]+1),it=(ye[9]+1)/ye[5],ee=(ye[9]-1)/ye[5],tn=(ye[8]-1)/ye[0],Ze=(Ne[8]+1)/Ne[0],at=Qe*tn,fe=Qe*Ze,Ft=Ee/(-tn+Ze),tt=Ft*-tn;Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(tt),Z.translateZ(Ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let z=Qe+Ft,P=We+Ft,ne=at-tt,de=fe+(Ee-tt),ue=it*We/P*z,ce=ee*We/P*z;Z.projectionMatrix.makePerspective(ne,de,ue,ce,z,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function T(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;w.near=L.near=R.near=Z.near,w.far=L.far=R.far=Z.far,(I!==w.near||J!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,J=w.far);let Q=Z.parent,oe=w.cameras;T(w,Q);for(let Ee=0;Ee<oe.length;Ee++)T(oe[Ee],Q);oe.length===2?K(w,R,L):w.projectionMatrix.copy(R.projectionMatrix),H(Z,w,Q)};function H(Z,Q,oe){oe===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(oe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)};let V=null;function G(Z,Q){if(u=Q.getViewerPose(c||a),y=Q,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Ee=!1;oe.length!==w.cameras.length&&(w.cameras.length=0,Ee=!0);for(let ye=0;ye<oe.length;ye++){let Ne=oe[ye],Qe=null;if(d!==null)Qe=d.getViewport(Ne);else{let it=f.getViewSubImage(h,Ne);Qe=it.viewport,ye===0&&(e.setRenderTargetTextures(m,it.colorTexture,h.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(m))}let We=W[ye];We===void 0&&(We=new cn,We.layers.enable(ye),We.viewport=new Vt,W[ye]=We),We.matrix.fromArray(Ne.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ne.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ye===0&&(w.matrix.copy(We.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ee===!0&&w.cameras.push(We)}}for(let oe=0;oe<E.length;oe++){let Ee=M[oe],ye=E[oe];Ee!==null&&ye!==void 0&&ye.update(Ee,Q,c||a)}V&&V(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),y=null}let _=new Qf;_.setAnimationLoop(G),this.setAnimationLoop=function(Z){V=Z},this.dispose=function(){}}};function Oy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,jf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,M,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),y(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,E,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===En&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===En&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=e.get(m).envMap;if(E&&(g.envMap.value=E,g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*M,t(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),e.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let E=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function By(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,M){let b=M.program;n.uniformBlockBinding(E,b)}function c(E,M){let b=s[E.id];b===void 0&&(y(E),b=u(E),s[E.id]=b,E.addEventListener("dispose",g));let C=M.program;n.updateUBOMapping(E,C);let R=e.render.frame;r[E.id]!==R&&(h(E),r[E.id]=R)}function u(E){let M=f();E.__bindingPointIndex=M;let b=i.createBuffer(),C=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){let M=s[E.id],b=E.uniforms,C=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,L=b.length;R<L;R++){let W=Array.isArray(b[R])?b[R]:[b[R]];for(let w=0,I=W.length;w<I;w++){let J=W[w];if(d(J,R,w,C)===!0){let te=J.__offset,he=Array.isArray(J.value)?J.value:[J.value],B=0;for(let q=0;q<he.length;q++){let Y=he[q],K=x(Y);typeof Y=="number"||typeof Y=="boolean"?(J.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,te+B,J.__data)):Y.isMatrix3?(J.__data[0]=Y.elements[0],J.__data[1]=Y.elements[1],J.__data[2]=Y.elements[2],J.__data[3]=0,J.__data[4]=Y.elements[3],J.__data[5]=Y.elements[4],J.__data[6]=Y.elements[5],J.__data[7]=0,J.__data[8]=Y.elements[6],J.__data[9]=Y.elements[7],J.__data[10]=Y.elements[8],J.__data[11]=0):(Y.toArray(J.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,te,J.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,M,b,C){let R=E.value,L=M+"_"+b;if(C[L]===void 0)return typeof R=="number"||typeof R=="boolean"?C[L]=R:C[L]=R.clone(),!0;{let W=C[L];if(typeof R=="number"||typeof R=="boolean"){if(W!==R)return C[L]=R,!0}else if(W.equals(R)===!1)return W.copy(R),!0}return!1}function y(E){let M=E.uniforms,b=0,C=16;for(let L=0,W=M.length;L<W;L++){let w=Array.isArray(M[L])?M[L]:[M[L]];for(let I=0,J=w.length;I<J;I++){let te=w[I],he=Array.isArray(te.value)?te.value:[te.value];for(let B=0,q=he.length;B<q;B++){let Y=he[B],K=x(Y),T=b%C;T!==0&&C-T<K.boundary&&(b+=C-T),te.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=b,b+=K.storage}}}let R=b%C;return R>0&&(b+=C-R),E.__size=b,E.__cache={},this}function x(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){let M=E.target;M.removeEventListener("dispose",g);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ea=class{constructor(e={}){let{canvas:t=$p(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=a;let d=new Uint32Array(4),y=new Int32Array(4),x=null,g=null,m=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=Ii,this.toneMappingExposure=1;let M=this,b=!1,C=0,R=0,L=null,W=-1,w=null,I=new Vt,J=new Vt,te=null,he=new Le(0),B=0,q=t.width,Y=t.height,K=1,T=null,H=null,V=new Vt(0,0,q,Y),G=new Vt(0,0,q,Y),_=!1,Z=new Sa,Q=!1,oe=!1,Ee=null,ye=new lt,Ne=new be,Qe=new F,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function it(){return L===null?K:1}let ee=n;function tn(U,j){for(let ae=0;ae<U.length;ae++){let re=U[ae],se=t.getContext(re,j);if(se!==null)return se}return null}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yc}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",X,!1),t.addEventListener("webglcontextcreationerror",_e,!1),ee===null){let j=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&j.shift(),ee=tn(j,U),ee===null)throw tn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ee instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Ze,at,fe,Ft,tt,z,P,ne,de,ue,ce,Ge,Te,De,Ve,ht,ve,mt,ft,et,Pe,Ie,Xe,xt;function wt(){Ze=new rv(ee),at=new Qg(ee,Ze,e),Ze.init(at),Ie=new ky(ee,Ze,at),fe=new Ny(ee,Ze,at),Ft=new lv(ee),tt=new Sy,z=new zy(ee,Ze,fe,tt,at,Ie,Ft),P=new tv(M),ne=new sv(M),de=new gm(ee,at),Xe=new Jg(ee,Ze,de,at),ue=new av(ee,de,Ft,Xe),ce=new fv(ee,ue,de,Ft),ft=new hv(ee,at,z),ht=new ev(tt),Ge=new by(M,P,ne,Ze,at,Xe,ht),Te=new Oy(M,tt),De=new Ty,Ve=new Ly(Ze,at),mt=new $g(M,P,ne,fe,ce,h,l),ve=new Uy(M,ce,at),xt=new By(ee,Ft,at,fe),et=new jg(ee,Ze,Ft,at),Pe=new ov(ee,Ze,Ft,at),Ft.programs=Ge.programs,M.capabilities=at,M.extensions=Ze,M.properties=tt,M.renderLists=De,M.shadowMap=ve,M.state=fe,M.info=Ft}wt();let $e=new Tc(M,ee);this.xr=$e,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){let U=Ze.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ze.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize(q,Y,!1))},this.getSize=function(U){return U.set(q,Y)},this.setSize=function(U,j,ae=!0){if($e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=U,Y=j,t.width=Math.floor(U*K),t.height=Math.floor(j*K),ae===!0&&(t.style.width=U+"px",t.style.height=j+"px"),this.setViewport(0,0,U,j)},this.getDrawingBufferSize=function(U){return U.set(q*K,Y*K).floor()},this.setDrawingBufferSize=function(U,j,ae){q=U,Y=j,K=ae,t.width=Math.floor(U*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,U,j)},this.getCurrentViewport=function(U){return U.copy(I)},this.getViewport=function(U){return U.copy(V)},this.setViewport=function(U,j,ae,re){U.isVector4?V.set(U.x,U.y,U.z,U.w):V.set(U,j,ae,re),fe.viewport(I.copy(V).multiplyScalar(K).floor())},this.getScissor=function(U){return U.copy(G)},this.setScissor=function(U,j,ae,re){U.isVector4?G.set(U.x,U.y,U.z,U.w):G.set(U,j,ae,re),fe.scissor(J.copy(G).multiplyScalar(K).floor())},this.getScissorTest=function(){return _},this.setScissorTest=function(U){fe.setScissorTest(_=U)},this.setOpaqueSort=function(U){T=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(U=!0,j=!0,ae=!0){let re=0;if(U){let se=!1;if(L!==null){let pe=L.texture.format;se=pe===Gf||pe===Hf||pe===Bf}if(se){let pe=L.texture.type,He=pe===ds||pe===hs||pe===Jc||pe===Gs||pe===Ff||pe===Of,qe=mt.getClearColor(),Ye=mt.getClearAlpha(),ct=qe.r,nt=qe.g,Ke=qe.b;He?(d[0]=ct,d[1]=nt,d[2]=Ke,d[3]=Ye,ee.clearBufferuiv(ee.COLOR,0,d)):(y[0]=ct,y[1]=nt,y[2]=Ke,y[3]=Ye,ee.clearBufferiv(ee.COLOR,0,y))}else re|=ee.COLOR_BUFFER_BIT}j&&(re|=ee.DEPTH_BUFFER_BIT),ae&&(re|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",X,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),De.dispose(),Ve.dispose(),tt.dispose(),P.dispose(),ne.dispose(),ce.dispose(),Xe.dispose(),xt.dispose(),Ge.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",ke),$e.removeEventListener("sessionend",Lt),Ee&&(Ee.dispose(),Ee=null),Wt.stop()};function Se(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let U=Ft.autoReset,j=ve.enabled,ae=ve.autoUpdate,re=ve.needsUpdate,se=ve.type;wt(),Ft.autoReset=U,ve.enabled=j,ve.autoUpdate=ae,ve.needsUpdate=re,ve.type=se}function _e(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function we(U){let j=U.target;j.removeEventListener("dispose",we),st(j)}function st(U){Ue(U),tt.remove(U)}function Ue(U){let j=tt.get(U).programs;j!==void 0&&(j.forEach(function(ae){Ge.releaseProgram(ae)}),U.isShaderMaterial&&Ge.releaseShaderCache(U))}this.renderBufferDirect=function(U,j,ae,re,se,pe){j===null&&(j=We);let He=se.isMesh&&se.matrixWorld.determinant()<0,qe=Ce(U,j,ae,re,se);fe.setMaterial(re,He);let Ye=ae.index,ct=1;if(re.wireframe===!0){if(Ye=ue.getWireframeAttribute(ae),Ye===void 0)return;ct=2}let nt=ae.drawRange,Ke=ae.attributes.position,Dt=nt.start*ct,fn=(nt.start+nt.count)*ct;pe!==null&&(Dt=Math.max(Dt,pe.start*ct),fn=Math.min(fn,(pe.start+pe.count)*ct)),Ye!==null?(Dt=Math.max(Dt,0),fn=Math.min(fn,Ye.count)):Ke!=null&&(Dt=Math.max(Dt,0),fn=Math.min(fn,Ke.count));let Kt=fn-Dt;if(Kt<0||Kt===1/0)return;Xe.setup(se,re,qe,ae,Ye);let ln,gt=et;if(Ye!==null&&(ln=de.get(Ye),gt=Pe,gt.setIndex(ln)),se.isMesh)re.wireframe===!0?(fe.setLineWidth(re.wireframeLinewidth*it()),gt.setMode(ee.LINES)):gt.setMode(ee.TRIANGLES);else if(se.isLine){let Je=re.linewidth;Je===void 0&&(Je=1),fe.setLineWidth(Je*it()),se.isLineSegments?gt.setMode(ee.LINES):se.isLineLoop?gt.setMode(ee.LINE_LOOP):gt.setMode(ee.LINE_STRIP)}else se.isPoints?gt.setMode(ee.POINTS):se.isSprite&&gt.setMode(ee.TRIANGLES);if(se.isBatchedMesh)gt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)gt.renderInstances(Dt,Kt,se.count);else if(ae.isInstancedBufferGeometry){let Je=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,gi=Math.min(ae.instanceCount,Je);gt.renderInstances(Dt,Kt,gi)}else gt.render(Dt,Kt)};function It(U,j,ae){U.transparent===!0&&U.side===Zt&&U.forceSinglePass===!1?(U.side=En,U.needsUpdate=!0,on(U,j,ae),U.side=Di,U.needsUpdate=!0,on(U,j,ae),U.side=Zt):on(U,j,ae)}this.compile=function(U,j,ae=null){ae===null&&(ae=U),g=Ve.get(ae),g.init(),E.push(g),ae.traverseVisible(function(se){se.isLight&&se.layers.test(j.layers)&&(g.pushLight(se),se.castShadow&&g.pushShadow(se))}),U!==ae&&U.traverseVisible(function(se){se.isLight&&se.layers.test(j.layers)&&(g.pushLight(se),se.castShadow&&g.pushShadow(se))}),g.setupLights(M._useLegacyLights);let re=new Set;return U.traverse(function(se){let pe=se.material;if(pe)if(Array.isArray(pe))for(let He=0;He<pe.length;He++){let qe=pe[He];It(qe,ae,se),re.add(qe)}else It(pe,ae,se),re.add(pe)}),E.pop(),g=null,re},this.compileAsync=function(U,j,ae=null){let re=this.compile(U,j,ae);return new Promise(se=>{function pe(){if(re.forEach(function(He){tt.get(He).currentProgram.isReady()&&re.delete(He)}),re.size===0){se(U);return}setTimeout(pe,10)}Ze.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ct=null;function Ht(U){Ct&&Ct(U)}function ke(){Wt.stop()}function Lt(){Wt.start()}let Wt=new Qf;Wt.setAnimationLoop(Ht),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(U){Ct=U,$e.setAnimationLoop(U),U===null?Wt.stop():Wt.start()},$e.addEventListener("sessionstart",ke),$e.addEventListener("sessionend",Lt),this.render=function(U,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&($e.cameraAutoUpdate===!0&&$e.updateCamera(j),j=$e.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,j,L),g=Ve.get(U,E.length),g.init(),E.push(g),ye.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z.setFromProjectionMatrix(ye),oe=this.localClippingEnabled,Q=ht.init(this.clippingPlanes,oe),x=De.get(U,m.length),x.init(),m.push(x),_n(U,j,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(T,H),this.info.render.frame++,Q===!0&&ht.beginShadows();let ae=g.state.shadowsArray;if(ve.render(ae,U,j),Q===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(x,U),g.setupLights(M._useLegacyLights),j.isArrayCamera){let re=j.cameras;for(let se=0,pe=re.length;se<pe;se++){let He=re[se];mi(x,U,He,He.viewport)}}else mi(x,U,j);L!==null&&(z.updateMultisampleRenderTarget(L),z.updateRenderTargetMipmap(L)),U.isScene===!0&&U.onAfterRender(M,U,j),Xe.resetDefaultState(),W=-1,w=null,E.pop(),E.length>0?g=E[E.length-1]:g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function _n(U,j,ae,re){if(U.visible===!1)return;if(U.layers.test(j.layers)){if(U.isGroup)ae=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(j);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Z.intersectsSprite(U)){re&&Qe.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ye);let He=ce.update(U),qe=U.material;qe.visible&&x.push(U,He,qe,ae,Qe.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Z.intersectsObject(U))){let He=ce.update(U),qe=U.material;if(re&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Qe.copy(U.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Qe.copy(He.boundingSphere.center)),Qe.applyMatrix4(U.matrixWorld).applyMatrix4(ye)),Array.isArray(qe)){let Ye=He.groups;for(let ct=0,nt=Ye.length;ct<nt;ct++){let Ke=Ye[ct],Dt=qe[Ke.materialIndex];Dt&&Dt.visible&&x.push(U,He,Dt,ae,Qe.z,Ke)}}else qe.visible&&x.push(U,He,qe,ae,Qe.z,null)}}let pe=U.children;for(let He=0,qe=pe.length;He<qe;He++)_n(pe[He],j,ae,re)}function mi(U,j,ae,re){let se=U.opaque,pe=U.transmissive,He=U.transparent;g.setupLightsView(ae),Q===!0&&ht.setGlobalState(M.clippingPlanes,ae),pe.length>0&&Ls(se,pe,j,ae),re&&fe.viewport(I.copy(re)),se.length>0&&Nn(se,j,ae),pe.length>0&&Nn(pe,j,ae),He.length>0&&Nn(He,j,ae),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ls(U,j,ae,re){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;let pe=at.isWebGL2;Ee===null&&(Ee=new Cn(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")?Qn:ds,minFilter:ps,samples:pe?4:0})),M.getDrawingBufferSize(Ne),pe?Ee.setSize(Ne.x,Ne.y):Ee.setSize(Eo(Ne.x),Eo(Ne.y));let He=M.getRenderTarget();M.setRenderTarget(Ee),M.getClearColor(he),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear();let qe=M.toneMapping;M.toneMapping=Ii,Nn(U,ae,re),z.updateMultisampleRenderTarget(Ee),z.updateRenderTargetMipmap(Ee);let Ye=!1;for(let ct=0,nt=j.length;ct<nt;ct++){let Ke=j[ct],Dt=Ke.object,fn=Ke.geometry,Kt=Ke.material,ln=Ke.group;if(Kt.side===Zt&&Dt.layers.test(re.layers)){let gt=Kt.side;Kt.side=En,Kt.needsUpdate=!0,rs(Dt,ae,re,fn,Kt,ln),Kt.side=gt,Kt.needsUpdate=!0,Ye=!0}}Ye===!0&&(z.updateMultisampleRenderTarget(Ee),z.updateRenderTargetMipmap(Ee)),M.setRenderTarget(He),M.setClearColor(he,B),M.toneMapping=qe}function Nn(U,j,ae){let re=j.isScene===!0?j.overrideMaterial:null;for(let se=0,pe=U.length;se<pe;se++){let He=U[se],qe=He.object,Ye=He.geometry,ct=re===null?He.material:re,nt=He.group;qe.layers.test(ae.layers)&&rs(qe,j,ae,Ye,ct,nt)}}function rs(U,j,ae,re,se,pe){U.onBeforeRender(M,j,ae,re,se,pe),U.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),se.onBeforeRender(M,j,ae,re,U,pe),se.transparent===!0&&se.side===Zt&&se.forceSinglePass===!1?(se.side=En,se.needsUpdate=!0,M.renderBufferDirect(ae,j,re,se,U,pe),se.side=Di,se.needsUpdate=!0,M.renderBufferDirect(ae,j,re,se,U,pe),se.side=Zt):M.renderBufferDirect(ae,j,re,se,U,pe),U.onAfterRender(M,j,ae,re,se,pe)}function on(U,j,ae){j.isScene!==!0&&(j=We);let re=tt.get(U),se=g.state.lights,pe=g.state.shadowsArray,He=se.state.version,qe=Ge.getParameters(U,se.state,pe,j,ae),Ye=Ge.getProgramCacheKey(qe),ct=re.programs;re.environment=U.isMeshStandardMaterial?j.environment:null,re.fog=j.fog,re.envMap=(U.isMeshStandardMaterial?ne:P).get(U.envMap||re.environment),ct===void 0&&(U.addEventListener("dispose",we),ct=new Map,re.programs=ct);let nt=ct.get(Ye);if(nt!==void 0){if(re.currentProgram===nt&&re.lightsStateVersion===He)return Yn(U,qe),nt}else qe.uniforms=Ge.getUniforms(U),U.onBuild(ae,qe,M),U.onBeforeCompile(qe,M),nt=Ge.acquireProgram(qe,Ye),ct.set(Ye,nt),re.uniforms=qe.uniforms;let Ke=re.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ke.clippingPlanes=ht.uniform),Yn(U,qe),re.needsLights=ar(U),re.lightsStateVersion=He,re.needsLights&&(Ke.ambientLightColor.value=se.state.ambient,Ke.lightProbe.value=se.state.probe,Ke.directionalLights.value=se.state.directional,Ke.directionalLightShadows.value=se.state.directionalShadow,Ke.spotLights.value=se.state.spot,Ke.spotLightShadows.value=se.state.spotShadow,Ke.rectAreaLights.value=se.state.rectArea,Ke.ltc_1.value=se.state.rectAreaLTC1,Ke.ltc_2.value=se.state.rectAreaLTC2,Ke.pointLights.value=se.state.point,Ke.pointLightShadows.value=se.state.pointShadow,Ke.hemisphereLights.value=se.state.hemi,Ke.directionalShadowMap.value=se.state.directionalShadowMap,Ke.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ke.spotShadowMap.value=se.state.spotShadowMap,Ke.spotLightMatrix.value=se.state.spotLightMatrix,Ke.spotLightMap.value=se.state.spotLightMap,Ke.pointShadowMap.value=se.state.pointShadowMap,Ke.pointShadowMatrix.value=se.state.pointShadowMatrix),re.currentProgram=nt,re.uniformsList=null,nt}function Tt(U){if(U.uniformsList===null){let j=U.currentProgram.getUniforms();U.uniformsList=Pr.seqWithValue(j.seq,U.uniforms)}return U.uniformsList}function Yn(U,j){let ae=tt.get(U);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function Ce(U,j,ae,re,se){j.isScene!==!0&&(j=We),z.resetTextureUnits();let pe=j.fog,He=re.isMeshStandardMaterial?j.environment:null,qe=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:vn,Ye=(re.isMeshStandardMaterial?ne:P).get(re.envMap||He),ct=re.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,nt=!!ae.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ke=!!ae.morphAttributes.position,Dt=!!ae.morphAttributes.normal,fn=!!ae.morphAttributes.color,Kt=Ii;re.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Kt=M.toneMapping);let ln=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,gt=ln!==void 0?ln.length:0,Je=tt.get(re),gi=g.state.lights;if(Q===!0&&(oe===!0||U!==w)){let bt=U===w&&re.id===W;ht.setState(re,U,bt)}let Gt=!1;re.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==gi.state.version||Je.outputColorSpace!==qe||se.isBatchedMesh&&Je.batching===!1||!se.isBatchedMesh&&Je.batching===!0||se.isInstancedMesh&&Je.instancing===!1||!se.isInstancedMesh&&Je.instancing===!0||se.isSkinnedMesh&&Je.skinning===!1||!se.isSkinnedMesh&&Je.skinning===!0||se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null||Je.envMap!==Ye||re.fog===!0&&Je.fog!==pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ht.numPlanes||Je.numIntersection!==ht.numIntersection)||Je.vertexAlphas!==ct||Je.vertexTangents!==nt||Je.morphTargets!==Ke||Je.morphNormals!==Dt||Je.morphColors!==fn||Je.toneMapping!==Kt||at.isWebGL2===!0&&Je.morphTargetsCount!==gt)&&(Gt=!0):(Gt=!0,Je.__version=re.version);let wn=Je.currentProgram;Gt===!0&&(wn=on(re,j,se));let vi=!1,Kn=!1,zn=!1,rn=wn.getUniforms(),Mn=Je.uniforms;if(fe.useProgram(wn.program)&&(vi=!0,Kn=!0,zn=!0),re.id!==W&&(W=re.id,Kn=!0),vi||w!==U){rn.setValue(ee,"projectionMatrix",U.projectionMatrix),rn.setValue(ee,"viewMatrix",U.matrixWorldInverse);let bt=rn.map.cameraPosition;bt!==void 0&&bt.setValue(ee,Qe.setFromMatrixPosition(U.matrixWorld)),at.logarithmicDepthBuffer&&rn.setValue(ee,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&rn.setValue(ee,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Kn=!0,zn=!0)}if(se.isSkinnedMesh){rn.setOptional(ee,se,"bindMatrix"),rn.setOptional(ee,se,"bindMatrixInverse");let bt=se.skeleton;bt&&(at.floatVertexTextures?(bt.boneTexture===null&&bt.computeBoneTexture(),rn.setValue(ee,"boneTexture",bt.boneTexture,z)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}se.isBatchedMesh&&(rn.setOptional(ee,se,"batchingTexture"),rn.setValue(ee,"batchingTexture",se._matricesTexture,z));let Fi=ae.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0&&at.isWebGL2===!0)&&ft.update(se,ae,wn),(Kn||Je.receiveShadow!==se.receiveShadow)&&(Je.receiveShadow=se.receiveShadow,rn.setValue(ee,"receiveShadow",se.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Mn.envMap.value=Ye,Mn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),Kn&&(rn.setValue(ee,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&ri(Mn,zn),pe&&re.fog===!0&&Te.refreshFogUniforms(Mn,pe),Te.refreshMaterialUniforms(Mn,re,K,Y,Ee),Pr.upload(ee,Tt(Je),Mn,z)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Pr.upload(ee,Tt(Je),Mn,z),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&rn.setValue(ee,"center",se.center),rn.setValue(ee,"modelViewMatrix",se.modelViewMatrix),rn.setValue(ee,"normalMatrix",se.normalMatrix),rn.setValue(ee,"modelMatrix",se.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let bt=re.uniformsGroups;for(let Hn=0,Is=bt.length;Hn<Is;Hn++)if(at.isWebGL2){let na=bt[Hn];xt.update(na,wn),xt.bind(na,wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wn}function ri(U,j){U.ambientLightColor.needsUpdate=j,U.lightProbe.needsUpdate=j,U.directionalLights.needsUpdate=j,U.directionalLightShadows.needsUpdate=j,U.pointLights.needsUpdate=j,U.pointLightShadows.needsUpdate=j,U.spotLights.needsUpdate=j,U.spotLightShadows.needsUpdate=j,U.rectAreaLights.needsUpdate=j,U.hemisphereLights.needsUpdate=j}function ar(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(U,j,ae){tt.get(U.texture).__webglTexture=j,tt.get(U.depthTexture).__webglTexture=ae;let re=tt.get(U);re.__hasExternalTextures=!0,re.__hasExternalTextures&&(re.__autoAllocateDepthBuffer=ae===void 0,re.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,j){let ae=tt.get(U);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(U,j=0,ae=0){L=U,C=j,R=ae;let re=!0,se=null,pe=!1,He=!1;if(U){let Ye=tt.get(U);Ye.__useDefaultFramebuffer!==void 0?(fe.bindFramebuffer(ee.FRAMEBUFFER,null),re=!1):Ye.__webglFramebuffer===void 0?z.setupRenderTarget(U):Ye.__hasExternalTextures&&z.rebindTextures(U,tt.get(U.texture).__webglTexture,tt.get(U.depthTexture).__webglTexture);let ct=U.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(He=!0);let nt=tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(nt[j])?se=nt[j][ae]:se=nt[j],pe=!0):at.isWebGL2&&U.samples>0&&z.useMultisampledRTT(U)===!1?se=tt.get(U).__webglMultisampledFramebuffer:Array.isArray(nt)?se=nt[ae]:se=nt,I.copy(U.viewport),J.copy(U.scissor),te=U.scissorTest}else I.copy(V).multiplyScalar(K).floor(),J.copy(G).multiplyScalar(K).floor(),te=_;if(fe.bindFramebuffer(ee.FRAMEBUFFER,se)&&at.drawBuffers&&re&&fe.drawBuffers(U,se),fe.viewport(I),fe.scissor(J),fe.setScissorTest(te),pe){let Ye=tt.get(U.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ye.__webglTexture,ae)}else if(He){let Ye=tt.get(U.texture),ct=j||0;ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Ye.__webglTexture,ae||0,ct)}W=-1},this.readRenderTargetPixels=function(U,j,ae,re,se,pe,He){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe){fe.bindFramebuffer(ee.FRAMEBUFFER,qe);try{let Ye=U.texture,ct=Ye.format,nt=Ye.type;if(ct!==li&&Ie.convert(ct)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ke=nt===Qn&&(Ze.has("EXT_color_buffer_half_float")||at.isWebGL2&&Ze.has("EXT_color_buffer_float"));if(nt!==ds&&Ie.convert(nt)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===$i&&(at.isWebGL2||Ze.has("OES_texture_float")||Ze.has("WEBGL_color_buffer_float")))&&!Ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=U.width-re&&ae>=0&&ae<=U.height-se&&ee.readPixels(j,ae,re,se,Ie.convert(ct),Ie.convert(nt),pe)}finally{let Ye=L!==null?tt.get(L).__webglFramebuffer:null;fe.bindFramebuffer(ee.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(U,j,ae=0){let re=Math.pow(2,-ae),se=Math.floor(j.image.width*re),pe=Math.floor(j.image.height*re);z.setTexture2D(j,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,ae,0,0,U.x,U.y,se,pe),fe.unbindTexture()},this.copyTextureToTexture=function(U,j,ae,re=0){let se=j.image.width,pe=j.image.height,He=Ie.convert(ae.format),qe=Ie.convert(ae.type);z.setTexture2D(ae,0),ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ae.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ae.unpackAlignment),j.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,re,U.x,U.y,se,pe,He,qe,j.image.data):j.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,re,U.x,U.y,j.mipmaps[0].width,j.mipmaps[0].height,He,j.mipmaps[0].data):ee.texSubImage2D(ee.TEXTURE_2D,re,U.x,U.y,He,qe,j.image),re===0&&ae.generateMipmaps&&ee.generateMipmap(ee.TEXTURE_2D),fe.unbindTexture()},this.copyTextureToTexture3D=function(U,j,ae,re,se=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pe=U.max.x-U.min.x+1,He=U.max.y-U.min.y+1,qe=U.max.z-U.min.z+1,Ye=Ie.convert(re.format),ct=Ie.convert(re.type),nt;if(re.isData3DTexture)z.setTexture3D(re,0),nt=ee.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)z.setTexture2DArray(re,0),nt=ee.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,re.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,re.unpackAlignment);let Ke=ee.getParameter(ee.UNPACK_ROW_LENGTH),Dt=ee.getParameter(ee.UNPACK_IMAGE_HEIGHT),fn=ee.getParameter(ee.UNPACK_SKIP_PIXELS),Kt=ee.getParameter(ee.UNPACK_SKIP_ROWS),ln=ee.getParameter(ee.UNPACK_SKIP_IMAGES),gt=ae.isCompressedTexture?ae.mipmaps[se]:ae.image;ee.pixelStorei(ee.UNPACK_ROW_LENGTH,gt.width),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,gt.height),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,U.min.x),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,U.min.y),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,U.min.z),ae.isDataTexture||ae.isData3DTexture?ee.texSubImage3D(nt,se,j.x,j.y,j.z,pe,He,qe,Ye,ct,gt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D(nt,se,j.x,j.y,j.z,pe,He,qe,Ye,gt.data)):ee.texSubImage3D(nt,se,j.x,j.y,j.z,pe,He,qe,Ye,ct,gt),ee.pixelStorei(ee.UNPACK_ROW_LENGTH,Ke),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,Dt),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,fn),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,Kt),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,ln),se===0&&re.generateMipmaps&&ee.generateMipmap(nt),fe.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?z.setTextureCube(U,0):U.isData3DTexture?z.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?z.setTexture2DArray(U,0):z.setTexture2D(U,0),fe.unbindTexture()},this.resetState=function(){C=0,R=0,L=null,fe.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jc?"display-p3":"srgb",t.unpackColorSpace=Ot.workingColorSpace===nl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xt?Ws:Xf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ws?Xt:vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ac=class extends Ea{};Ac.prototype.isWebGL1Renderer=!0;var qs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new F,Aa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var pf=new F,mf=new Vt,gf=new Vt,Hy=new F,vf=new lt,uo=new F,jl=new ei,yf=new lt,Ql=new zr,Uo=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ju,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingBox.expandByPoint(uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingSphere.expandByPoint(uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(s),e.ray.intersectsSphere(jl)!==!1&&(yf.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&Ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ql)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mf.fromBufferAttribute(s.attributes.skinIndex,e),gf.fromBufferAttribute(s.attributes.skinWeight,e),pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gf.getComponent(r);if(a!==0){let o=mf.getComponent(r);vf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hy.copy(pf).applyMatrix4(vf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},wa=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},wc=class extends Rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=mn,u=mn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xf=new lt,Gy=new lt,No=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Gy;xf.multiplyMatrices(o,t[r]),xf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wc(t,e,e,li,$i);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new wa),this.bones.push(a),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Wn=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new lt,_f=new lt,ho=[],Mf=new Pn,Vy=new lt,ua=new Oe,ha=new ei,vs=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Mf.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),ha.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),_f.multiplyMatrices(n,Er),ua.matrixWorld=_f,ua.raycast(e,ho);for(let a=0,o=ho.length;a<o;a++){let l=ho[a];l.instanceId=r,l.object=this,t.push(l)}ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ra=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bf=new F,Sf=new F,Ef=new lt,ec=new zr,fo=new ei,Br=class extends an{constructor(e=new Bt,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bf.fromBufferAttribute(t,s-1),Sf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bf.distanceTo(Sf);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;Ef.copy(s).invert(),ec.copy(e.ray).applyMatrix4(Ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new F,u=new F,f=new F,h=new F,d=this.isLineSegments?2:1,y=n.index,g=n.attributes.position;if(y!==null){let m=Math.max(0,a.start),E=Math.min(y.count,a.start+a.count);for(let M=m,b=E-1;M<b;M+=d){let C=y.getX(M),R=y.getX(M+1);if(c.fromBufferAttribute(g,C),u.fromBufferAttribute(g,R),ec.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);let W=e.ray.origin.distanceTo(h);W<e.near||W>e.far||t.push({distance:W,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),E=Math.min(g.count,a.start+a.count);for(let M=m,b=E-1;M<b;M+=d){if(c.fromBufferAttribute(g,M),u.fromBufferAttribute(g,M+1),ec.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(h);R<e.near||R>e.far||t.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Tf=new F,Af=new F,zo=class extends Br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tf.fromBufferAttribute(t,s),Af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(Af);e.setAttribute("lineDistance",new Mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ko=class extends Br{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new lt,Rc=new zr,po=new ei,mo=new F,Si=class extends an{constructor(e=new Bt,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;wf.copy(s).invert(),Rc.copy(e.ray).applyMatrix4(wf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let y=h,x=d;y<x;y++){let g=c.getX(y);mo.fromBufferAttribute(f,g),Rf(mo,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let y=h,x=d;y<x;y++)mo.fromBufferAttribute(f,y),Rf(mo,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rf(i,e,t,n,s,r,a){let o=Rc.distanceSqToPoint(i);if(o<t){let l=new F;Rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ys=class extends Rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,l=new lt;for(let d=0;d<=e;d++){let y=d/e;s[d]=this.getTangentAt(y,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(gn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,y))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(gn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pa=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new be,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cc=class extends Pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var go=new F,tc=new tu,nc=new tu,ic=new tu,La=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(go.subVectors(s[0],s[1]).add(s[0]),c=go);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(go.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),y<1e-4&&(y=x),g<1e-4&&(g=x),tc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,y,x,g),nc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,y,x,g),ic.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,y,x,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),nc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),ic.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(tc.calc(l),nc.calc(l),ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wy(i,e){let t=1-i;return t*t*e}function Xy(i,e){return 2*(1-i)*i*e}function qy(i,e){return i*i*e}function ya(i,e,t,n){return Wy(i,e)+Xy(i,t)+qy(i,n)}function Yy(i,e){let t=1-i;return t*t*t*e}function Ky(i,e){let t=1-i;return 3*t*t*i*e}function Zy(i,e){return 3*(1-i)*i*i*e}function $y(i,e){return i*i*i*e}function xa(i,e,t,n,s){return Yy(i,e)+Ky(i,t)+Zy(i,n)+$y(i,s)}var Fo=class extends ui{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pc=class extends ui{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,s.x,r.x,a.x,o.x),xa(e,s.y,r.y,a.y,o.y),xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends ui{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends ui{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends ui{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ya(e,s.x,r.x,a.x),ya(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends ui{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ya(e,s.x,r.x,a.x),ya(e,s.y,r.y,a.y),ya(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cf(o,l.x,c.x,u.x,f.x),Cf(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:La,CubicBezierCurve:Fo,CubicBezierCurve3:Pc,EllipseCurve:Pa,LineCurve:Oo,LineCurve3:Lc,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:Ho,SplineCurve:Go}),Dc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this}},Uc=class extends Dc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Bo(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Fo(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Pa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ia=class i extends Bt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new F,h=new be,d=new F,y=new F,x=new F,g=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(y)}for(let E=0;E<=t;E++){let M=n+E*u*s,b=Math.sin(M),C=Math.cos(M);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*b,f.y=e[R].y,f.z=e[R].x*C,a.push(f.x,f.y,f.z),h.x=E/t,h.y=R/(e.length-1),o.push(h.x,h.y);let L=l[3*R+0]*b,W=l[3*R+1],w=l[3*R+0]*C;c.push(L,W,w)}}for(let E=0;E<t;E++)for(let M=0;M<e.length-1;M++){let b=M+E*e.length,C=b,R=b+e.length,L=b+e.length+1,W=b+1;r.push(C,R,W),r.push(L,W,R)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Vo=class i extends Ia{constructor(e=1,t=1,n=4,s=8){let r=new Uc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},xs=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,u=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],y=0,x=[],g=n/2,m=0;E(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function E(){let b=new F,C=new F,R=0,L=(t-e)/n;for(let W=0;W<=r;W++){let w=[],I=W/r,J=I*(t-e)+e;for(let te=0;te<=s;te++){let he=te/s,B=he*l+o,q=Math.sin(B),Y=Math.cos(B);C.x=J*q,C.y=-I*n+g,C.z=J*Y,f.push(C.x,C.y,C.z),b.set(q,L,Y).normalize(),h.push(b.x,b.y,b.z),d.push(he,1-I),w.push(y++)}x.push(w)}for(let W=0;W<s;W++)for(let w=0;w<r;w++){let I=x[w][W],J=x[w+1][W],te=x[w+1][W+1],he=x[w][W+1];u.push(I,J,he),u.push(J,te,he),R+=6}c.addGroup(m,R,0),m+=R}function M(b){let C=y,R=new be,L=new F,W=0,w=b===!0?e:t,I=b===!0?1:-1;for(let te=1;te<=s;te++)f.push(0,g*I,0),h.push(0,I,0),d.push(.5,.5),y++;let J=y;for(let te=0;te<=s;te++){let B=te/s*l+o,q=Math.cos(B),Y=Math.sin(B);L.x=w*Y,L.y=g*I,L.z=w*q,f.push(L.x,L.y,L.z),h.push(0,I,0),R.x=q*.5+.5,R.y=Y*.5*I+.5,d.push(R.x,R.y),y++}for(let te=0;te<s;te++){let he=C+te,B=J+te;b===!0?u.push(B,B+1,he):u.push(B+1,B,he),W+=3}c.addGroup(m,W,b===!0?1:2),m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qi=class i extends hn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nc=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let M=new F,b=new F,C=new F;for(let R=0;R<t.length;R+=3)d(t[R+0],M),d(t[R+1],b),d(t[R+2],C),l(M,b,C,E)}function l(E,M,b,C){let R=C+1,L=[];for(let W=0;W<=R;W++){L[W]=[];let w=E.clone().lerp(b,W/R),I=M.clone().lerp(b,W/R),J=R-W;for(let te=0;te<=J;te++)te===0&&W===R?L[W][te]=w:L[W][te]=w.clone().lerp(I,te/J)}for(let W=0;W<R;W++)for(let w=0;w<2*(R-W)-1;w++){let I=Math.floor(w/2);w%2===0?(h(L[W][I+1]),h(L[W+1][I]),h(L[W][I])):(h(L[W][I+1]),h(L[W+1][I+1]),h(L[W+1][I]))}}function c(E){let M=new F;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(E),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let E=new F;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let b=g(E)/2/Math.PI+.5,C=m(E)/Math.PI+.5;a.push(b,1-C)}y(),f()}function f(){for(let E=0;E<a.length;E+=6){let M=a[E+0],b=a[E+2],C=a[E+4],R=Math.max(M,b,C),L=Math.min(M,b,C);R>.9&&L<.1&&(M<.2&&(a[E+0]+=1),b<.2&&(a[E+2]+=1),C<.2&&(a[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function d(E,M){let b=E*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function y(){let E=new F,M=new F,b=new F,C=new F,R=new be,L=new be,W=new be;for(let w=0,I=0;w<r.length;w+=9,I+=6){E.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),R.set(a[I+0],a[I+1]),L.set(a[I+2],a[I+3]),W.set(a[I+4],a[I+5]),C.copy(E).add(M).add(b).divideScalar(3);let J=g(C);x(R,I+0,E,J),x(L,I+2,M,J),x(W,I+4,b,J)}}function x(E,M,b,C){C<0&&E.x===1&&(a[M]=E.x-1),b.x===0&&b.z===0&&(a[M]=C/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Wo=class i extends Nc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var hi=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,h=new F,d=[],y=[],x=[],g=[];for(let m=0;m<=n;m++){let E=[],M=m/n,b=0;m===0&&a===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let R=C/t;f.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),f.y=e*Math.cos(a+M*o),f.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),y.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(R+b,1-M),E.push(c++)}u.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let M=u[m][E+1],b=u[m][E],C=u[m+1][E],R=u[m+1][E+1];(m!==0||a>0)&&d.push(M,b,R),(m!==n-1||l<Math.PI)&&d.push(b,C,R)}this.setIndex(d),this.setAttribute("position",new Mt(y,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new F,f=new F,h=new F;for(let d=0;d<=n;d++)for(let y=0;y<=s;y++){let x=y/s*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(y/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let y=1;y<=s;y++){let x=(s+1)*d+y-1,g=(s+1)*(d-1)+y-1,m=(s+1)*(d-1)+y,E=(s+1)*d+y;a.push(x,g,E),a.push(g,m,E)}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xo=class i extends Bt{constructor(e=new Ho(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new be,u=new F,f=[],h=[],d=[],y=[];x(),this.setIndex(y),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),E(),m()}function g(M){u=e.getPointAt(M/t,u);let b=a.normals[M],C=a.binormals[M];for(let R=0;R<=s;R++){let L=R/s*Math.PI*2,W=Math.sin(L),w=-Math.cos(L);l.x=w*b.x+W*C.x,l.y=w*b.y+W*C.y,l.z=w*b.z+W*C.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let C=(s+1)*(M-1)+(b-1),R=(s+1)*M+(b-1),L=(s+1)*M+b,W=(s+1)*(M-1)+b;y.push(C,R,W),y.push(R,L,W)}}function E(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var qo=class extends Vn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var en=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qf,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function vo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function rd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=e,o=2*t-n;break;case Ah:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,l=2*n-t;break;case Ah:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,y=(n-t)/(s-t),x=y*y,g=x*y,m=-h*g+2*h*x-h*y,E=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*y+1,M=(-1-d)*g+(1.5+d)*x+.5*y,b=d*g-d*x;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+E*a[c+C]+M*a[l+C]+b*a[f+C];return r}},kc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Fc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let y=0;y!==n;++y){let x=t[f+y];if(x!==t[h+y]||x!==t[d+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Xs;var Ms=class extends di{};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ur;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends di{};Yo.prototype.ValueTypeName="color";var es=class extends di{};es.prototype.ValueTypeName="number";var Oc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ui=class extends di{InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.DefaultInterpolation=Xs;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends di{};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ur;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends di{};ts.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t=-1,n,s=Tp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ex(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(di.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=jy(l);l=Pf(l,1,u),c=Pf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new es(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,d,y,x){if(d.length!==0){let g=[],m=[];rd(d,g,m,y),g.length!==0&&x.push(new f(h,g,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let h=c[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},y;for(y=0;y<h.length;y++)if(h[y].morphTargets)for(let x=0;x<h[y].morphTargets.length;x++)d[h[y].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let E=0;E!==h[y].morphTargets.length;++E){let M=h[y];g.push(M.time),m.push(M.morphTarget===x?1:0)}s.push(new es(".morphTargetInfluence["+x+"]",g,m))}l=d.length*a}else{let d=".bones["+t[f].name+"]";n(ts,d+".position",h,"pos",s),n(Ui,d+".quaternion",h,"rot",s),n(ts,d+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Qy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return ts;case"color":return Yo;case"quaternion":return Ui;case"bool":case"boolean":return Ms;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ex(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Qy(i.type);if(i.times===void 0){let t=[],n=[];rd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var fs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],y=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return y}return null}}},tx=new Bc,ns=class{constructor(e){this.manager=e!==void 0?e:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},Hc=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends ns{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:n,onError:s});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Yi[e],f=c.body.getReader(),h=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=h?parseInt(h):0,y=d!==0,x=0,g=new ReadableStream({start(m){E();function E(){f.read().then(({done:M,value:b})=>{if(M)m.close();else{x+=b.byteLength;let C=new ProgressEvent("progress",{lengthComputable:y,loaded:x,total:d});for(let R=0,L=u.length;R<L;R++){let W=u[R];W.onProgress&&W.onProgress(C)}m.enqueue(b),E()}})}}});return new Response(g)}else throw new Hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(y=>d.decode(y))}}}).then(c=>{fs.add(e,c);let u=Yi[e];delete Yi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Yi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Yi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Gc=class extends ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fs.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ba("img");function l(){u(),fs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Zo=class extends ns{constructor(e){super(e)}load(e,t,n,s){let r=new Rn,a=new Gc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Hr=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Gr=class extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new lt,Lf=new F,If=new F,Ua=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vc=class extends Ua{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$o=class extends Hr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Df=new lt,fa=new F,rc=new F,Wc=class extends Ua{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),s.makeTranslation(-fa.x,-fa.y,-fa.z),Df.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Df)}},Ss=class extends Hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xc=class extends Ua{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Es=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ks=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Jo=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fs.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),fs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});fs.add(e,l),r.manager.itemStart(e)}};var jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Uf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Uf(){return(typeof performance>"u"?Date:performance).now()}var nu="\\[\\]\\.:\\/",nx=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",ix="[^"+nu.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",iu),rx=/(WCOD+)?/.source.replace("WCOD",ix),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),lx=new RegExp("^"+sx+rx+ax+ox+"$"),cx=["material","materials","bones","map"],qc=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=qc;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);var sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ux=new gs(-1,1,1,-1,0,1),su=class extends Bt{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}},hx=new su,Xr=class{constructor(e){this._mesh=new Oe(hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ux)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qr=class extends Ei{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vr.clone(e.uniforms),this.material=new Et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var za=class extends Ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rl=class extends Ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qr(sl),this.copyPass.material.blending=Li,this.clock=new jo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}za!==void 0&&(a instanceof za?n=!0:a instanceof rl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ol=class extends Ei{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ad={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yr=class i extends Ei{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,a,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Cn(r,a,{type:Qn});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Cn(r,a,{type:Qn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=ad;this.highPassUniforms=Vr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=sl;this.copyUniforms=Vr.clone(u.uniforms),this.blendMaterial=new Et({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Le,this.oldClearAlpha=1,this.basic=new Yt,this.fsQuad=new Xr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Yr.BlurDirectionX=new be(1,0);Yr.BlurDirectionY=new be(0,1);var Be=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),me=(i,e,t)=>i+(e-i)*t,ge=(i,e,t)=>Be((i-e)/(t-e)),Ae=i=>i*i*(3-2*i);function Un(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ru(i,e){if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=Ae(ge(i,e[t-1][0],e[t][0])),s=e[t-1][1],r=e[t][1];return Array.isArray(s)?s.map((a,o)=>me(a,r[o],n)):me(s,r,n)}return e[e.length-1][1]}function Ts(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new ys(r);return n&&(a.colorSpace=Xt),s&&(a.wrapS=a.wrapT=ji),a.anisotropy=8,a}var fx={uH:{value:800}};function od(i,{soft:e=1,fog:t=0}={}){let n=new Bt,s=i.length,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new Le;i.forEach((f,h)=>{r.set(f.p,h*3),l.set(f.c||"#ffd9a0").multiplyScalar(f.i||1),a.set([l.r,l.g,l.b],h*3),o[h]=f.s||1}),n.setAttribute("position",new Nt(r,3)),n.setAttribute("color",new Nt(a,3)),n.setAttribute("size",new Nt(o,1));let c=new Et({transparent:!0,depthWrite:!1,blending:Gn,uniforms:{uH:fx.uH,uSoft:{value:e},uFog:{value:t},uI:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}",fragmentShader:"varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}"}),u=new Si(n,c);return u.frustumCulled=!1,u}var ld=(i,e,t=1,n=-.05)=>{let s=Un(t),r=[];for(;r.length<i;){let a=me(n,1,s()),o=s()*6.283,l=Math.sqrt(1-a*a);r.push({p:[Math.cos(o)*l*e,a*e,Math.sin(o)*l*e],s:e*(.0022+.003*s()*s()),i:.25+.75*s()*s(),c:s()<.2?"#ffd9b0":s()<.3?"#b9cdff":"#ffffff"})}return r};function ll(i){let e=new Set;i.traverse(t=>{if(!t.isMesh||e.has(t.geometry))return;let n=t.geometry,s=n.userData;if(e.add(n),!s.s)return;let r=(a,o)=>{let l=n.attributes[a];if(!l)return;let c=l.array,u=l.itemSize,f=new Float32Array(c.length);for(let h=0;h<c.length;h++)f[h]=o(c[h],h%u);n.setAttribute(a,new Nt(f,u))};r("position",a=>a*s.s),r("normal",a=>a/127),s.uv&&r("uv",(a,o)=>s.uv[o]+a/65535*s.uv[2+o]),n.boundingSphere=n.boundingBox=null,n.computeBoundingSphere()})}function Zs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bt,c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let y=0;y<d.count;++y)f.push(d.getX(y)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=cd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][h]);let y=cd(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(y)}}return l}function cd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new e(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new Nt(a,t,n);return s!==void 0&&(l.gpuType=s),l}function au(i,e){if(e===Wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Na||e===tl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Na)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Zr=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new du(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Es.extractUrlBase(e);a=Es.resolveURL(c,this.path)}else a=Es.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Da(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===pd){try{a[Pt.KHR_BINARY_GLTF]=new wu(e)}catch(f){s&&s(f);return}r=JSON.parse(a[Pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Pt.KHR_MATERIALS_UNLIT:a[f]=new hu;break;case Pt.KHR_DRACO_MESH_COMPRESSION:a[f]=new Ru(r,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:a[f]=new Cu;break;case Pt.KHR_MESH_QUANTIZATION:a[f]=new Pu;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function dx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uu=class{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Le(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],vn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ni(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ss(u),c.distance=f;break;case"spot":c=new $o(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ws(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hu=class{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(o,o)}return Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],vn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Xt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(o[0],o[1],o[2],vn),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(o[0],o[1],o[2],vn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Xt)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Su=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Eu=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Tu=class{constructor(e){this.name=Pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},Au=class{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let y of f){let x=new lt,g=new F,m=new un,E=new F(1,1,1),M=new vs(y.geometry,y.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&E.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,x.compose(g,m,E));for(let b in l)if(b==="_COLOR_0"){let C=l[b];M.instanceColor=new Wn(C.array,C.itemSize,C.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&y.geometry.setAttribute(b,l[b]);an.prototype.copy.call(M,y),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},pd="glTF",ka=12,ud={JSON:1313821514,BIN:5130562},wu=class{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ka,r=new DataView(e,ka),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ud.JSON){let c=new Uint8Array(e,ka+a,o);this.content=n.decode(c)}else if(l===ud.BIN){let c=ka+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let f=Iu[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=Iu[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Kr[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let y in d.attributes){let x=d.attributes[y],g=l[y];g!==void 0&&(x.normalized=g)}f(d)},o,c,vn,h)})})}},Cu=class{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pu=class{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}},cl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,y=e*c,x=y-c,g=-2*d+3*h,m=d-h,E=1-g,M=m-h+f;for(let b=0;b!==o;b++){let C=a[x+b+o],R=a[x+b+l]*u,L=a[y+b+o],W=a[y+b]*u;r[b]=E*C+M*R+g*L+m*W}return r}},px=new un,Lu=class extends cl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return px.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hd={9728:mn,9729:On,9984:xo,9985:$c,9986:da,9987:ps},fd={33071:jn,33648:Ma,10497:ji},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mx={CUBICSPLINE:void 0,LINEAR:Xs,STEP:Ur},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new en({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),i.DefaultMaterial}function $s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ws(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vx(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function yx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xx(i){let e,t=i.extensions&&i.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=i.indices+":"+cu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cu(i.targets[n]);return e}function cu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Du(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _x(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Mx=new lt,Uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new Zo(this.options.manager):this.textureLoader=new Jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $s(r,o,s),ws(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Es.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ou[s.type],o=Kr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Nt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ou[s.type],c=Kr[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,y=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(h/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(E);M||(x=new c(o,m*d,s.count*d/u),M=new Ta(x,d/u),t.cache.add(E,M)),g=new Aa(M,l,h%d/u,y)}else o===null?x=new c(s.count*l):x=new c(o,h,s.count*l),g=new Nt(x,l,y);if(s.sparse!==void 0){let m=ou.SCALAR,E=Kr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,C=new E(a[1],M,s.sparse.count*m),R=new c(a[2],b,s.sparse.count*l);o!==null&&(g=new Nt(g.array.slice(),g.itemSize,g.normalized));for(let L=0,W=C.length;L<W;L++){let w=C[L];if(g.setX(w,R[L*l]),l>=2&&g.setY(w,R[L*l+1]),l>=3&&g.setZ(w,R[L*l+2]),l>=4&&g.setW(w,R[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=hd[h.magFilter]||On,u.minFilter=hd[h.minFilter]||ps,u.wrapS=fd[h.wrapS]||ji,u.wrapT=fd[h.wrapT]||ji,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let h=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(f){return new Promise(function(h,d){let y=h;t.isImageBitmapLoader===!0&&(y=function(x){let g=new Rn(x);g.needsUpdate=!0,h(g)}),t.load(Es.resolveURL(f,r.path),y,void 0,d)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),f.userData.mimeType=a.mimeType||_x(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ca,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ra,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return en}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Pt.KHR_MATERIALS_UNLIT]){let f=s[Pt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],vn),o.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Xt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let u=r.alphaMode||lu.OPAQUE;if(u===lu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===lu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Yt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yt){let f=r.emissiveFactor;o.emissive=new Le().setRGB(f[0],f[1],f[2],vn)}return r.emissiveTexture!==void 0&&a!==Yt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),ws(f,r),t.associations.set(f,{materials:e}),r.extensions&&$s(s,f,r),f})}createUniqueName(e){let t=$t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return dd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=xx(c),f=s[u];if(f)a.push(f.promise);else{let h;c.extensions&&c.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=dd(new Bt,c,t),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?gx(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,y=u.length;d<y;d++){let x=u[d],g=a[d],m,E=c[d];if(g.mode===pi.TRIANGLES||g.mode===pi.TRIANGLE_STRIP||g.mode===pi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Uo(x,E):new Oe(x,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===pi.TRIANGLE_STRIP?m.geometry=au(m.geometry,tl):g.mode===pi.TRIANGLE_FAN&&(m.geometry=au(m.geometry,Na));else if(g.mode===pi.LINES)m=new zo(x,E);else if(g.mode===pi.LINE_STRIP)m=new Br(x,E);else if(g.mode===pi.LINE_LOOP)m=new ko(x,E);else if(g.mode===pi.POINTS)m=new Si(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&yx(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ws(m,r),g.extensions&&$s(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,y=f.length;d<y;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&$s(s,f[0],r),f[0];let h=new nn;r.extensions&&$s(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,y=f.length;d<y;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Zf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ws(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let f=a[c];if(f){o.push(f);let h=new lt;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new No(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],y=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[y.input]:y.input,E=s.parameters!==void 0?s.parameters[y.output]:y.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",E)),c.push(y),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],y=f[2],x=f[3],g=f[4],m=[];for(let E=0,M=h.length;E<M;E++){let b=h[E],C=d[E],R=y[E],L=x[E],W=g[E];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,C,R,L,W);if(w)for(let I=0;I<w.length;I++)m.push(w[I])}return new Ko(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Mx)});for(let d=0,y=f.length;d<y;d++)u.add(f[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new wa:c.length>1?u=new nn:c.length===1?u=c[0]:u=new an,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=a),ws(u,r),r.extensions&&$s(n,u,r),r.matrix!==void 0){let f=new lt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nn;n.name&&(r.name=s.createUniqueName(n.name)),ws(r,n),n.extensions&&$s(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++)r.add(l[u]);let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Vn||h instanceof Rn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];As[r.path]===As.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(As[r.path]){case As.weights:c=es;break;case As.rotation:c=Ui;break;case As.position:case As.scale:c=ts;break;default:switch(n.itemSize){case 1:c=es;break;case 2:case 3:default:c=ts;break}break}let u=s.interpolation!==void 0?mx[s.interpolation]:Xs,f=this._getArrayFromAccessor(n);for(let h=0,d=l.length;h<d;h++){let y=new c(l[h]+"."+As[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Du(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?Lu:cl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bx(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let u=Du(Kr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,y=h.max;if(d!==void 0&&y!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(y[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(y[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(y[2]))),h.normalized){let x=Du(Kr[h.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ei;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function dd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Iu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ot.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ot.workingColorSpace}" not supported.`),ws(i,e),bx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?vx(i,e.targets,t):i})}var $r=4e3,hl=5200,Ti=(i,e)=>[(5-i)*200,(e+1)*200],Fa=(i,e)=>[2e3+(5+i)*200,(e+1)*200],Sx=(i,e)=>[(i+1)*200,3200+(3.6-e)*200],Ex=(i,e)=>[(15-i)*200,4200+(3.6-e)*200];function ku(i,e,t,n,s="#fff",r="#d3132b"){i.fillStyle=s,i.beginPath(),i.arc(e-n*.35,t,n,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.1,t,n*.8,0,7),i.fill(),i.fillStyle=s,i.beginPath();for(let a=0;a<5;a++){let o=Math.PI+a*4*Math.PI/5;i.lineTo(e+n*.82+Math.cos(o)*n*.5,t+Math.sin(o)*n*.5)}i.fill()}function Js(i,[e,t],n){for(let[s,r]of[[1,"#b3182b"],[.68,"#e9e6e0"],[.36,"#b3182b"]])i.fillStyle=r,i.beginPath(),i.arc(e,t,n*s,0,7),i.fill()}function Tx(i,e,t){let n=Un(16),s=(d,y)=>{i.beginPath(),y.forEach((x,g)=>i[g?"lineTo":"moveTo"](...d(...x))),i.closePath()},r=(d,y,x=2.2,g=.55)=>{i.strokeStyle=e?`rgba(0,0,0,${Math.min(1,g*1.6)})`:`rgba(18,22,26,${g})`,i.lineWidth=e?x*1.5:x,i.beginPath(),y.forEach((m,E)=>i[E?"lineTo":"moveTo"](...d(...m))),i.stroke(),i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(20,24,28,.30)";for(let m=1;m<y.length;m++){let E=d(...y[m-1]),M=d(...y[m]),b=M[0]-E[0],C=M[1]-E[1],R=Math.hypot(b,C);if(!(R<60))for(let L=8;L<R;L+=13){let W=E[0]+b*L/R-C/R*7,w=E[1]+C*L/R+b/R*7;i.fillRect(W-1,w-1,2.2,2.2)}}},a=(d,y,x,g,m,E,M)=>r(d,[[y,x],[g,x],[g,m],[y,m],[y,x]],E,M),o=[Ti,Fa],l=[Sx,Ex],c=d=>{d(1),d(-1)};if(e)i.fillStyle="#808080",i.fillRect(0,0,$r,hl);else{let[d,y,x]=t?.f16||["#8e989f","#737d85","#4f585f"];i.fillStyle=y,i.fillRect(0,0,2e3,3200),i.fillStyle=d,i.fillRect(2e3,0,2e3,3200),i.fillStyle=y,i.fillRect(0,3200,$r,2e3),i.fillStyle=x,s(Ti,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12],[-1.1,12],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]),i.fill();for(let g of l)i.fillStyle=x,s(g,[[4.6,3.6],[4.9,.3],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]),i.fill(),i.fillStyle=d,s(g,[[-1,-.3],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]),i.fill();i.fillStyle="rgba(70,76,82,.55)";for(let g of o)s(g,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]),i.fill();for(let g of l)s(g,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]),i.fill();t?.desen&&(i.save(),i.scale(200,200),t.desen(i,$r/200,hl/200,Un(77)),i.restore());for(let g=0;g<2600;g++){let m=n()*$r,E=n()*hl,M=20+n()*120,b=i.createRadialGradient(m,E,0,m,E,M),C=n()<.5?"255,255,255":"0,0,0";b.addColorStop(0,`rgba(${C},${.012+.03*n()})`),b.addColorStop(1,`rgba(${C},0)`),i.fillStyle=b,i.fillRect(m-M,E-M,2*M,2*M)}for(let g=0;g<900;g++){let m=n()<.7,E=n()*$r,M=m?n()*3e3:3200+n()*2e3,b=40+n()*260,C=.03+.07*n(),R=m?i.createLinearGradient(0,M,0,M+b):i.createLinearGradient(E,0,E+(M<4200?b:-b),0);R.addColorStop(0,`rgba(20,20,20,${C})`),R.addColorStop(1,"rgba(20,20,20,0)"),i.fillStyle=R,m?i.fillRect(E,M,2+n()*9,b):i.fillRect(M<4200?E:E-b,M,b,2+n()*6)}for(let g of o){let[m,E]=g(0,12.1),M=i.createLinearGradient(0,E,0,E+420);M.addColorStop(0,"rgba(25,22,20,0)"),M.addColorStop(1,"rgba(25,22,20,.55)"),i.fillStyle=M,i.fillRect(m-230,E,460,460)}}let u=d=>10.12-(4.72-d)*.839,f=d=>11.12+(4.72-d)*.015;for(let d of o)c(y=>{r(d,[[y*1.15,u(1.15)+.5],[y*4.7,u(4.7)+.16]],3.4,.8),r(d,[[y*1.3,f(1.3)-.78],[y*3.55,f(3.55)-.46],[y*3.55,f(3.55)]],3.6,.85),r(d,[[y*1.3,f(1.3)-.78],[y*1.3,f(1.3)]],3.6,.85);for(let x of[1.9,2.5,3.1,3.75,4.35])r(d,[[y*x,u(x)+.3],[y*x,f(x)-.6]],1.8,.4);for(let x of[.36,.56])r(d,[[y*1.2,u(1.2)+3.9*x],[y*4.65,u(4.65)+1*x]],1.8,.38);a(d,y*2.05,9.3,y*2.4,9.75,2,.45),a(d,y*2.65,9.9,y*3,10.2,2,.45),r(d,[[y*1.12,12.7],[y*2.7,13.75]],1.8,.4),r(d,[[y*1.1,13.6],[y*2.72,14.05]],1.8,.4),r(d,[[y*1.9,12.75],[y*1.9,14.2]],1.6,.35),r(d,[[y*.62,4.4],[y*.8,7.2],[y*.88,11.6]],2,.5),r(d,[[y*.45,11.9],[y*1.05,11.9]],2.6,.6),r(d,[[y*.52,12.6],[y*1.05,12.6],[y*1.05,14]],3,.7)});for(let d of[1.95,2.6,5.4,6.2,7.1,8,8.9,9.8,10.7,11.6,12.5,13.15]){let y=d<3?.55:.9;for(let x of o)r(x,[[-y,d],[y,d]],d==1.95?3.4:2.1,d==1.95?.8:.5);for(let x of l)r(x,[[d,1],[d,-1.4]],d==1.95?3.4:2.1,d==1.95?.8:.5)}for(let d of[-.28,.28])r(Ti,[[d,6.1],[d,12.4]],2,.45),r(Fa,[[d,5.2],[d,12.8]],2,.45);for(let[d,y,x,g]of[[-.2,6.5,.2,7],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])a(Ti,d,y,x,g,2,.5);for(let[d,y,x,g]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])a(Fa,d,y,x,g,2,.5);a(Ti,-.11,8.9,.11,9.35,3,.8);for(let d of l){r(d,[[2,.02],[5.6,.02]],2,.45),r(d,[[2,-.3],[4.6,-.38]],2,.4),r(d,[[6,-.55],[12.5,-.35]],2,.4);for(let[y,x,g,m]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7,-.8,7.8,-1]])a(d,y,x,g,m,2,.5);r(d,[[12.15,1],[13,2.98]],3.6,.85),r(d,[[10.5,1.2],[13.4,1.2]],2,.5),r(d,[[11.35,2.1],[13.5,2.1]],1.8,.4),r(d,[[12.1,2.72],[13.6,2.72]],2.4,.55),r(d,[[10.6,1.15],[12.6,2.95]],1.8,.4)}if(e)return;let h=(d,y,x,g,m,E="#1d2226",M="center",b=0)=>{i.save(),i.translate(...d(y,x)),i.rotate(b),i.fillStyle=E,i.font=`700 ${m}px "Arial Narrow",Arial,sans-serif`,i.textAlign=M,i.textBaseline="middle",i.fillText(g,0,0),i.restore()};for(let d of l){let[y,x]=d(12.62,2.42),g=170,m=112;i.save(),i.translate(y,x),i.fillStyle="#c8102e",i.fillRect(-g/2,-m/2,g,m),ku(i,-8,0,30,"#fff","#c8102e"),i.restore(),h(d,12.05,1.62,"93-0669",62,"#23292e"),h(d,11.75,1.36,"T\xDCRK HAVA KUVVETLER\u0130",24,"#23292e"),Js(i,d(8.6,-.28),52),h(d,6.1,-.98,"669",64,"#2a3035"),h(d,3.1,.2,"KURTARMA \u25B8",20,"#d8b13a"),h(d,6.6,-.62,"D\u0130KKAT \xB7 HAVA ALI\u011EI",17,"#a52a2a"),i.fillStyle="#a3262c";let[E,M]=d(5.62,-1.4);i.fillRect(E-5,M,10,130)}Js(i,Ti(3.35,10.15),88),Js(i,Ti(-3.35,10.15),88),Js(i,Fa(3.35,10.15),88),Js(i,Fa(-3.35,10.15),88),i.strokeStyle="rgba(220,215,200,.5)",i.lineWidth=4,i.strokeRect(Ti(.16,0)[0],Ti(0,8.82)[1],64,122),h(Ti,2.2,9.15,"BASMAYIN",18,"#23292e"),h(Ti,-2.2,9.15,"BASMAYIN",18,"#23292e")}function zu(i,e,t){let n=document.createElement("canvas");n.width=$r*i,n.height=hl*i;let s=n.getContext("2d");s.scale(i,i),Tx(s,e,t);let r=new ys(n);return r.flipY=!1,r.anisotropy=8,e||(r.colorSpace=Xt),r}var Jr,Nu,ul;function md(i,e){let t;Jr.traverse(s=>{s.isMesh&&s.material.name==="Body"&&(t=s.material)}),Nu??=t.map;let n=e?zu(i?.4:.6,!1,e):Nu;t.map=n,t.roughness=e?.pr??.46,t.metalness=e?.mt??.3,ul&&ul!==Nu&&ul.dispose(),ul=n}async function gd(i,e){Jr=(await new Zr().loadAsync("assets/f16.glb",a=>a.total&&e?.(a.loaded/a.total))).scene,ll(Jr);let n=zu(i?.5:.75,!1),s=zu(.5,!0),r=new Set;Jr.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0;let o=a.material;r.has(o)||(r.add(o),o.name==="Body"&&(o.color.set("#fff"),o.map=n,o.bumpMap=s,o.bumpScale=1.2,o.roughness=.46,o.metalness=.3),o.name==="Glass"&&(o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);
#include <opaque_fragment>`)},o.transparent=!0,o.depthWrite=!1,o.side=Zt,o.envMapIntensity=2.2),(o.name==="Nozzle"||o.name==="NozzleIn")&&(o.side=Zt))}),Jr.traverse(a=>{a.isMesh&&a.material.name==="Glass"&&(a.castShadow=!1,a.renderOrder=3)})}var Fu=()=>new Et({transparent:!0,depthWrite:!1,side:Zt,blending:Gn,uniforms:{uT:{value:0},uP:{value:0}},vertexShader:"varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=.55+.45*cos(l*34.-.6);vec3 c=mix(vec3(1.,.55,.22),vec3(.35,.35,1.),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.32,.08),smoothstep(.3,1.,l));
    float a=f*pow(1.-l,1.5)*(.6+dia*1.5*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});function fl({gear:i=!0,tanks:e=!0,bombs:t=!0,flame:n=!1}={}){let s=Jr.clone(!0),r={};s.traverse(o=>{o.name&&(r[o.name]??=o)}),r.Gear.visible=i,r.Tanks.visible=e,r.Bombs.visible=t;let a=new nn;if(a.add(s),a.n=r,n){let o=r.Burner.material.clone();r.Burner.material=o,o.emissive.set("#ff5a14");let l=(h,d,y)=>{let x=new hn(h,d,y,32,24,!0);return x.translate(0,-y/2,0),x},c=new Oe(l(.4,.1,6.5),Fu()),u=new Oe(l(.26,.03,4.2),c.material);for(let h of[c,u])h.rotation.x=Math.PI/2,h.position.z=-6.7,h.renderOrder=5,a.add(h);let f=new Ss("#ff8a3c",0,60,1.7);f.position.set(0,.3,-9.5),a.add(f),a.burn=(h,d)=>{c.material.uniforms.uP.value=h,c.material.uniforms.uT.value=d,c.visible=u.visible=h>.01,o.emissiveIntensity=.4+h*5,f.intensity=h*95*(1+.06*Math.sin(d*60))},a.burn(0,0)}return a.show=o=>{for(let l of a.children)l.isLight?o||(l.intensity=0):l.visible=o&&(!l.material?.uniforms?.uP||l.material.uniforms.uP.value>.01)},a}function vd(i){i.customProgramCacheKey=()=>"panel3",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
roughnessFactor=clamp(roughnessFactor+.14*pKir+.12*pCiz-.04,.04,1.);`)},i.needsUpdate=!0}var dl=null,Ou=i=>{let e=document.createElement("canvas");e.width=256,e.height=208;let t=e.getContext("2d");i(t,256,208);let n=new ys(e);return n.colorSpace=Xt,n.anisotropy=4,n};function Ax(){if(dl)return dl;let i=(s,r,a=0,o={})=>new en({color:s,roughness:r,metalness:a,...o}),e=Ou((s,r,a)=>{s.fillStyle="#050807",s.fillRect(0,0,r,a),s.fillStyle="#1d3a63",s.fillRect(14,14,r-28,(a-28)/2),s.fillStyle="#5a3a1c",s.fillRect(14,a/2,r-28,(a-28)/2),s.strokeStyle="#e8f2ff",s.lineWidth=2,s.beginPath(),s.moveTo(14,a/2),s.lineTo(r-14,a/2),s.stroke();for(let o=-3;o<=3;o++){if(!o)continue;let l=a/2-o*18;s.beginPath(),s.moveTo(r/2-22,l),s.lineTo(r/2+22,l),s.stroke()}s.strokeStyle="#ffd23a",s.lineWidth=4,s.beginPath(),s.moveTo(r/2-46,a/2),s.lineTo(r/2-14,a/2),s.lineTo(r/2,a/2+10),s.lineTo(r/2+14,a/2),s.lineTo(r/2+46,a/2),s.stroke(),s.fillStyle="#0b0f0d",s.fillRect(14,40,36,a-80),s.fillRect(r-50,40,36,a-80),s.fillStyle="#7dff9a",s.font="bold 13px monospace",s.fillText("420",17,a/2+5),s.fillText("9.8",r-47,a/2+5),s.strokeStyle="#3c4a44",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12),s.fillStyle="#9aa6a0";for(let o=0;o<5;o++)s.fillRect(28+o*44,0,16,5),s.fillRect(28+o*44,a-5,16,5)}),t=Ou((s,r,a)=>{s.fillStyle="#030605",s.fillRect(0,0,r,a),s.strokeStyle="#2fb35a",s.lineWidth=1.5;for(let o of[30,60,90])s.beginPath(),s.arc(r/2,a-30,o,Math.PI*1.12,Math.PI*1.88),s.stroke();s.strokeStyle="#1d5f35";for(let o=0;o<9;o++)s.beginPath(),s.moveTo(20+o*27,20),s.lineTo(10+o*29,a-20),s.stroke();s.fillStyle="#ff4d3a",s.beginPath(),s.moveTo(150,70),s.lineTo(158,84),s.lineTo(142,84),s.fill(),s.fillStyle="#ffd23a",s.beginPath(),s.moveTo(r/2,a-40),s.lineTo(r/2+8,a-24),s.lineTo(r/2-8,a-24),s.fill(),s.fillStyle="#7dff9a",s.font="bold 12px monospace",s.fillText("HDG 274",12,20),s.fillText("RNG 40",r-70,20),s.strokeStyle="#3c4a44",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12)}),n=Ou((s,r,a)=>{s.clearRect(0,0,r,a),s.strokeStyle="#7dffa0",s.fillStyle="#7dffa0",s.lineWidth=2.5,s.beginPath(),s.arc(r/2,a/2,10,0,7),s.stroke();for(let o=-2;o<=2;o++){let l=a/2+o*34;s.beginPath(),s.moveTo(r/2-70,l),s.lineTo(r/2-24,l),s.moveTo(r/2+24,l),s.lineTo(r/2+70,l),s.stroke()}s.font="bold 15px monospace",s.fillText("420",8,a/2+5),s.fillText("9800",r-50,a/2+5),s.fillText("274",r/2-14,18)});return dl={kask:i("#d8dbd6",.3,.05),vizor:i("#3a2c12",.06,.95,{envMapIntensity:1.8}),maske:i("#26282a",.55),hortum:i("#2f3330",.6),boyun:i("#4f5538",.9),tulum:i("#4d5439",.92),yelek:i("#3e4330",.85),kemer:i("#1d1e1b",.7),eldiven:i("#2c2721",.75),koltuk:i("#24272b",.6,.2),sari:i("#e8b51e",.45),panel:i("#1b1d20",.55,.15),siper:i("#121315",.75),ufuk:new Yt({map:e,toneMapped:!1}),harita:new Yt({map:t,toneMapped:!1}),hud:new Yt({map:n,transparent:!0,opacity:.85,blending:Gn,depthWrite:!1,toneMapped:!1,side:Zt}),cam:new en({color:"#9fd8b0",transparent:!0,opacity:.12,roughness:.05,metalness:.2,depthWrite:!1,side:Zt})},dl}var Bu=(i,e)=>new Vo(i,e,6,14);function yd(i,e,t,n,s){let r=n.clone().sub(t),a=new Oe(Bu(s,Math.max(.01,r.length()-s*2)),e);return a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new F(0,1,0),r.normalize()),i.add(a),a}function wx(i){let e=new nn,t=(a,o,l)=>new F(a,o,l),n=(a,o,l,c,u)=>{let f=new Oe(a,o);return f.position.set(l,c,u),e.add(f),f};n(new hi(.135,32,24),i.kask,0,0,0).scale.set(1,1.04,1.1),n(new Ys(.13,.012,8,32,Math.PI*1.2),i.kask,0,.005,.01).rotation.set(Math.PI/2+.25,0,Math.PI*.4),n(new hi(.143,32,16,Math.PI/2-1.05,2.1,.95,.68),i.vizor,0,0,.005).scale.set(1,1.04,1.1);let s=n(new hn(.04,.062,.085,18),i.maske,0,-.08,.125);s.rotation.x=Math.PI/2-.35,e.add(new Oe(new Xo(new La([t(0,-.1,.16),t(.05,-.2,.16),t(.1,-.33,.1),t(.12,-.42,.06)]),20,.016,8),i.hortum)),n(new hn(.06,.07,.12,14),i.boyun,0,-.17,-.01),n(Bu(.16,.2),i.tulum,0,-.43,-.04).scale.set(1.12,1,.62),n(Bu(.165,.12),i.yelek,0,-.39,-.02).scale.set(1.16,.95,.68);for(let a of[-.085,.085]){let o=n(new pn(.045,.42,.02),i.kemer,a,-.4,.1);o.rotation.z=a>0?-.12:.12}n(new pn(.3,.04,.03),i.kemer,0,-.55,.09),n(new hn(.035,.035,.02,16),i.koltuk,0,-.55,.11).rotation.x=Math.PI/2;for(let a of[-1,1]){let o=t(.2*a,-.3,-.03),l=t(.25*a,-.52,.14),c=t(.13*a,-.6,.32);yd(e,i.tulum,o,l,.047),yd(e,i.tulum,l,c,.042),n(new hi(.045,12,10),i.eldiven,c.x,c.y,c.z+.02)}n(new pn(.32,.34,.12),i.koltuk,0,-.05,-.22);let r=n(new Ys(.06,.012,8,20,Math.PI),i.sari,0,.13,-.2);return r.rotation.x=-.3,n(new pn(.38,.5,.1),i.koltuk,0,-.48,-.26),e}function Rx(i){let e=new nn,t=(r,a,o,l,c)=>{let u=new Oe(r,a);return u.position.set(o,l,c),e.add(u),u};t(new pn(.64,.26,.06),i.panel,0,0,0),t(new Tn(.17,.138),i.ufuk,-.15,-.01,-.031).rotation.y=Math.PI,t(new Tn(.17,.138),i.harita,.15,-.01,-.031).rotation.y=Math.PI;for(let r=0;r<6;r++)t(new hn(.008,.008,.012,8),r%2?i.sari:i.kemer,-.05+r*.02,-.1,-.035).rotation.x=Math.PI/2;return t(new pn(.7,.035,.2),i.siper,0,.145,.06),t(new Tn(.13,.11),i.hud,0,.24,.03).rotation.set(-.25,Math.PI,0),t(new Tn(.15,.13),i.cam,0,.24,.031).rotation.set(-.25,Math.PI,0),e.rotation.x=.28,e}function xd(i){let e=Ax(),t=[],n=[];i.updateMatrixWorld(!0);let s=new lt().copy(i.matrixWorld).invert(),r=new lt,a=new F;if(i.traverse(l=>{if(!l.isMesh)return;let c=l.material.name;if((c==="Helmet"||c==="Suit"||c==="Visor")&&n.push(l),c!=="Helmet")return;r.multiplyMatrices(s,l.matrixWorld);let u=l.geometry.attributes.position;for(let f=0;f<u.count;f++)t.push(a.fromBufferAttribute(u,f).applyMatrix4(r).clone())}),!t.length)return 0;t.sort((l,c)=>l.z-c.z);let o=[[t[0]]];for(let l=1;l<t.length;l++)t[l].z-t[l-1].z>.3&&o.push([]),o.at(-1).push(t[l]);for(let l of n)l.visible=!1;for(let l of o){let c=new Pn().setFromPoints(l),u=c.getCenter(new F),f=(c.max.x-c.min.x)/2/.135,h=wx(e);h.position.copy(u),h.scale.setScalar(f),i.add(h);let d=Rx(e);d.position.copy(u).add(new F(0,-.33,.5).multiplyScalar(f)),d.scale.setScalar(f),i.add(d);for(let y of[h,d])y.traverse(x=>{x.isMesh&&(x.castShadow=x.material!==e.hud&&x.material!==e.cam,x.receiveShadow=!0)})}return o.length}var ni=["KAAN","HURJET","HURKUS","KIZILELMA","AKINCI","TB2","ANKA3","AKSUNGUR"],At={gir:1.05,g0:1.05,gl:1.6};At.g1=At.g0+At.gl*4;At.kart=At.g1;At.muh=At.kart+1.75;At.ozl=At.muh+2.8;At.son=At.ozl+1.3;At.END=At.son+.9;var vt=(i,e,t)=>new F(i,e,t),ti=i=>new Le(i),_d={KAAN:{c:"#69737b",c2:"#535c64",hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,"KAAN",.62,"#cfd6da"],[16.6,1.25,"TUSA\u015E",.34,"#2a3035"]],ro:[4.7,14,.62],zik:1},HURJET:{c:"#b9bfc3",c2:"#8d969c",serit:["#b3182b",-.02,.1],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2],fs:.9,yan:[[8.2,-.42,"H\xDCRJET",.42,"#20262b"],[11.6,1.25,"TUSA\u015E",.28,"#20262b"]],ro:[3.1,8.5,.42]},HURKUS:{c:"#dcdedd",c2:"#c3c7c8",serit:["#b3182b",-.12,.16],burun:["#b3182b",1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,"H\xDCRKU\u015E",.3,"#20262b"]],ro:[3.6,4.75,.36]},KIZILELMA:{c:"#565d63",c2:"#444a50",hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,"KIZILELMA",.36,"#d9dee0"]],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},AKINCI:{c:"#c9ced1",c2:"#aab2b7",hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,"BAYRAKTAR AKINCI",.3,"#20262b"]],ro:[5.2,4.7,.34]},TB2:{c:"#cdd2d4",c2:"#b2b9bd",hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2,.06,"BAYRAKTAR TB2",.17,"#20262b"]],ro:[4.6,2.72,.17]},ANKA3:{c:"#4c545b",c2:"#3d444a",hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},AKSUNGUR:{c:"#d5d8d8",c2:"#b9bfc1",hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,"AKSUNGUR",.3,"#20262b"],[11.7,1.02,"TUSA\u015E",.2,"#20262b"]],ro:[7.6,4.95,.3]}};function Md(i,[e,t,n,s],r,a){let o=a?{..._d[i],serit:null,burun:null,...a}:_d[i],l=Math.max(e,t)+1,c=t+1+2*n,u=r/l,f=Un(i.length*31+i.charCodeAt(0));return Ts(r,Math.round(c*u),h=>{h.scale(u,u);let d=(E,M)=>[e/2+.5-E,M+.5],y=(E,M)=>[E+.5,t+1+s-M],x=(E,M)=>[t+.5-E,t+1+n+s-M];h.fillStyle=o.c,h.fillRect(0,0,l,c);let g=(E,M,b=.018,C=.5)=>{h.strokeStyle=`rgba(16,20,24,${C})`,h.lineWidth=Math.max(b,1.15/u),h.beginPath(),M.forEach((R,L)=>h[L?"lineTo":"moveTo"](...E(...R))),h.stroke()};for(let E=0;E<150;E++){let M=f()*l,b=f()*(t+1),C=.02+.05*f();h.fillStyle=f()<.5?`rgba(255,255,255,${C})`:`rgba(0,0,0,${C})`,h.fillRect(M,b,.3+f()*1.2,.3+f()*1)}for(let E=0;E<900;E++){let M=f()*l,b=f()*c,C=.1+f()*.8,R=h.createRadialGradient(M,b,0,M,b,C),L=f()<.5?"255,255,255":"0,0,0";R.addColorStop(0,`rgba(${L},${.015+.035*f()})`),R.addColorStop(1,`rgba(${L},0)`),h.fillStyle=R,h.fillRect(M-C,b-C,2*C,2*C)}for(let E=0;E<420;E++){let M=f()<.6,b=f()*l,C=M?f()*t:t+1+f()*2*n,R=.2+f()*1.3,L=.04+.1*f(),W=M?0:C<t+1+n?R:-R,w=h.createLinearGradient(b,C,b+W,M?C+R:C);w.addColorStop(0,`rgba(24,22,20,${L})`),w.addColorStop(1,"rgba(24,22,20,0)"),h.fillStyle=w,M?h.fillRect(b,C,.012+f()*.04,R):h.fillRect(Math.min(b,b+W),C,R,.012+f()*.035)}let m=h.createLinearGradient(e/2-.9,0,e/2+1.9,0);if(m.addColorStop(0,o.c2+"00"),m.addColorStop(.5,o.c2),m.addColorStop(1,o.c2+"00"),h.fillStyle=m,h.fillRect(e/2-.9,1.5,2.8,t),o.desen?.(h,l,c,Un(77),{S:e,L:t,H:n,zt:s,top:d,left:y,right:x}),o.burun){h.fillStyle=o.burun[0],h.fillRect(0,0,l,.5+o.burun[1]);for(let E of[y,x]){let M=E(-1,s),b=E(o.burun[1],s-n);h.fillRect(Math.min(M[0],b[0]),M[1],Math.abs(M[0]-b[0]),n)}}if(o.serit)for(let E of[y,x])h.fillStyle=o.serit[0],h.beginPath(),[[.2,o.serit[1]],[t*.6,o.serit[1]+o.serit[2]],[t,o.serit[1]+1.1],[t,o.serit[1]+.85],[t*.6,o.serit[1]-o.serit[2]*.8],[.2,o.serit[1]-o.serit[2]*.7]].forEach((M,b)=>h[b?"lineTo":"moveTo"](...E(...M))),h.fill();for(let E of[y,x]){if(o.fin){let[M,b]=E(...o.fin),C=o.fs,R=C*.66;h.save(),h.translate(M,b),h.fillStyle="#c8102e",h.fillRect(-C/2,-R/2,C,R),ku(h,-C*.05,0,C*.18,"#fff","#c8102e"),h.restore()}for(let[M,b,C,R,L]of o.yan)h.save(),h.translate(...E(M,b)),h.fillStyle=o.yazi||L,h.font='700 100px "Arial Narrow",Arial,sans-serif',h.scale(R/100,R/100),h.textAlign="center",h.textBaseline="middle",h.fillText(C,0,0),h.restore();if(o.elma){let[M,b]=E(o.elma[0],o.elma[1]),C=o.elma[2];h.fillStyle="#c8202e",h.beginPath(),h.arc(M-C*.28,b,C*.62,0,7),h.arc(M+C*.28,b,C*.62,0,7),h.fill(),h.strokeStyle="#c8202e",h.lineWidth=C*.16,h.beginPath(),h.moveTo(M,b-C*.4),h.lineTo(M+C*.18,b-C*1.05),h.stroke()}}for(let E of[1,-1])Js(h,d(E*o.ro[0],o.ro[1]),o.ro[2])})}var js="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}",Hu="uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}";function bd(i){let e=new qs,t=new cn(32,1,.1,3e4),n={uTop:{value:ti("#123")},uHor:{value:ti("#456")},uSun:{value:vt(0,1,0)},uSunC:{value:ti("#fff")},uT:{value:0},uCir:{value:0}},s=new Oe(new hi(2e4,40,24),new Et({side:En,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uCir;${js}${Hu}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-9,e.add(s);let r=od(ld(i?500:1100,15e3,5,-.02));e.add(r);let a={...n,uK:{value:0},uOff:{value:new be},uA:{value:ti("#000")},uB:{value:ti("#fff")},uEye:{value:vt(0,0,0)},uFog:{value:4e-4},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0},uHalka:{value:vt(0,0,0)},uDz:{value:0}},o=new xs(18e3,64);o.rotateX(-Math.PI/2);let l=new Oe(o,new Et({uniforms:a,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater,uDz;uniform vec3 uHalka;${js}${Hu}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,l.renderOrder=-8,e.add(l);let c=new nn;e.add(c),[[5200,520,.62,0],[3600,330,.4,40]].forEach(([v,p,S,A])=>{let D=[],k=[],$=Un(9+A),ie=Array.from({length:7},()=>$()*6.28);for(let Me=0;Me<=360;Me++){let Fe=Me/360*Math.PI*2,je=0;for(let ut=0;ut<7;ut++)je+=Math.sin(Fe*(3+ut*ut*1|0)+ie[ut])/(1+ut*.8);let pt=p*(.45+.24*je);D.push(Math.cos(Fe)*v,-60,Math.sin(Fe)*v,Math.cos(Fe)*v,Math.max(10,pt),Math.sin(Fe)*v),Me<360&&k.push(Me*2,Me*2+1,Me*2+2,Me*2+1,Me*2+3,Me*2+2)}let le=new Bt;le.setAttribute("position",new Mt(D,3)),le.setIndex(k);let xe=new Oe(le,new Et({side:2,uniforms:{...n,uA:a.uA,f:{value:S}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${js}${Hu}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));xe.renderOrder=-7,c.add(xe)});let u=new Ni("#fff",3),f=new Gr("#9ab","#543",.6),h=new Ni("#9bd",.6),d=new Ss("#ff8a3c",0,70,1.7);e.add(u,u.target,f,h,d),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160}),u.shadow.bias=-5e-4,u.shadow.normalBias=.03;let y=new Oe(new Tn(60,60),new qo({opacity:.55}));y.rotation.x=-Math.PI/2,y.receiveShadow=!0,e.add(y);let x={},g={},m=new Set,E=[],M=[],b={scene:e,camera:t,ready:!1,fade:0,mode:0,hud:"",sah:"",kilit:0,uzak:0},C=v=>v.replace(/\.?\d{3}$/,""),R=vt(1,0,0),L=new un,W=v=>{let p={g:new nn,n:{},prop:[],disc:[],r:v};return v.traverse(S=>{let A=C(S.name);p.n[A]??=S,/^Prop[LR]?$/.test(A)&&p.prop.push(S),/Disc/.test(S.name)&&S.isMesh&&p.disc.push(S),S.userData.p0=S.position.clone(),S.userData.q0=S.quaternion.clone(),S.userData.v0=S.visible}),p.g.add(v),p.g.visible=!1,p},w=v=>v.r.traverse(p=>{let S=p.userData;S.p0&&(p.position.copy(S.p0),p.quaternion.copy(S.q0),p.visible=S.v0)}),I={KAAN:[[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7],HURJET:[[[0,0,-6.1]],.35,5],KIZILELMA:[[[0,.02,-6.4]],.38,5.5]},J=v=>{let p=I[v.r.name];if(p){v.fm=Fu(),v.alev=[];for(let[S,A,N]of p[0])for(let[D,k]of[[1,1],[.62,.66]]){let $=new hn(p[1]*D,p[1]*.22*D,p[2]*k,28,20,!0);$.translate(0,-p[2]*k/2,0);let ie=new Oe($,v.fm);ie.rotation.x=Math.PI/2,ie.position.set(S,A,N),ie.renderOrder=5,v.g.add(ie),v.alev.push(ie)}}},te=v=>{let p=W(x[v].r.clone(!0)),S=[];p.r.traverse(N=>S.push(N));let A=0;return x[v].r.traverse(N=>{let D=S[A++].userData;D.p0=N.userData.p0.clone(),D.q0=N.userData.q0.clone(),D.v0=N.userData.v0}),w(p),J(p),b.prep(ni.indexOf(v)),p},he=v=>(g[v]||(g[v]=te(v),e.add(g[v].g)),g[v].g.visible=!0,K(g[v],1),g[v]);b.load=new Zr().loadAsync("assets/filo.glb?v=d22a0001").then(v=>{let p=v.scene;ll(p),p.traverse(S=>{if(!S.isMesh)return;let A=S.material;S.castShadow=S.receiveShadow=!0,m.add(A),A.userData.e===void 0&&(A.userData.e=1),A.name==="Glass"&&(S.castShadow=!1,S.renderOrder=3,A.transparent=!0,A.opacity=.45,A.depthWrite=!1,A.side=Zt,A.userData.e=2.4),A.name==="Disc"&&(S.castShadow=S.receiveShadow=!1,S.renderOrder=4,A.transparent=!0,A.depthWrite=!1,A.side=Zt,A.opacity=.13),/^Nozzle/.test(A.name)&&(A.side=Zt),(A.name==="Dark"||A.name==="Cockpit"||A.name==="Tub")&&(A.side=Zt),/^Nav|Beacon|Form/.test(A.name)&&(S.castShadow=!1)});for(let S of m)/^Body_/.test(S.name)&&vd(S),S.name==="Beacon"&&E.push(S),S.name==="Form"&&M.push(S);return[...p.children].forEach(S=>{xd(S);let A=x[S.name]=W(S);e.add(A.g),J(A)}),B(),b.ready=!0,b}),b.kapla=(v,p)=>{b.prep(ni.indexOf(v));let S=x[v],A=S.kap,N=p?Md(v,S.r.userData.a,i?1024:2048,p):S.tex;N.flipY=!1,S.r.traverse(D=>{D.isMesh&&/^Body/.test(D.material.name)&&(D.material.map=N,D.material.roughness=p?.pr??.5,D.material.metalness=p?.mt??.22)}),A&&A!==S.tex&&A.dispose(),S.kap=N},b.kaynak=v=>x[v],b.prep=v=>{let p=ni[v],S=x[p];S.tex||(S.tex=Md(p,S.r.userData.a,i?1024:2048),S.tex.flipY=!1,S.r.traverse(A=>{A.isMesh&&/^Body/.test(A.material.name)&&(A.material.map=S.tex,A.material.color.set("#fff"),A.material.roughness=.5,A.material.metalness=.22,A.material.needsUpdate=!0)}))};function B(){let v=Ts(512,i?2048:3696,(p,S,A)=>{let N=S/32,D=Un(3);p.scale(N,A/231),p.fillStyle="#33373b",p.fillRect(0,0,32,231);for(let k=0;k<2600;k++)p.fillStyle=`rgba(${D()<.5?"0,0,0":"170,175,180"},${.03+.06*D()})`,p.fillRect(D()*32,D()*231,.2+D()*2,.2+D()*3);p.fillStyle="rgba(235,235,225,.85)",p.fillRect(1.2,0,.18,231),p.fillRect(17,44,.18,180);for(let k=2;k<215;k+=6)p.fillRect(7.85,k,.3,3.6);p.strokeStyle="rgba(235,235,225,.8)",p.lineWidth=.22;for(let k of[66,92,118,144,170,196])p.beginPath(),p.ellipse(8,k,4.2,4.2,0,0,7),p.stroke(),p.font="700 3px Arial",p.fillText(String((k-40)/26|0),11.6,k+5);p.save(),p.translate(22.5,18),p.rotate(Math.PI),p.font='700 7px "Arial Narrow",Arial',p.textAlign="center",p.fillText("L400",0,0),p.restore()});v.flipY=!1,x.ANADOLU.r.traverse(p=>{p.isMesh&&p.material.name==="ShipDeck"&&(p.material.map=v,p.material.color.set("#fff"),p.material.needsUpdate=!0)}),x.ANADOLU.g.position.y=20}b.ucak=v=>{let p=te(v);p.g.visible=!0,p.g.rotation.order="YXZ";let S=p.g,A=!0;return S.burn=(N,D)=>{p.fm&&(p.fm.uniforms.uP.value=N,p.fm.uniforms.uT.value=D,p.alev.forEach(k=>k.visible=A&&N>.01)),p.prop.forEach((k,$)=>k.rotation.z=($?-1:1)*D*30),p.disc.forEach(k=>k.visible=A)},S.show=N=>{A=N,p.r.visible=N,p.alev&&p.alev.forEach(D=>D.visible=N&&D.visible)},S.kontrol=(N,D)=>Y(p,N,0,D,N*.4),S.ic=N=>{p.n.Canopy&&(p.n.Canopy.visible=!N)},K(p,1,v==="AKINCI"||v==="AKSUNGUR"),S};let q=(v,p)=>{v&&v.quaternion.copy(v.userData.q0).multiply(L.setFromAxisAngle(R,p))},Y=(v,p,S,A,N)=>{let D=v.n;if(D.AilL)q(D.AilL,p),q(D.AilR,-p);else if(D.ElevL&&!D.StabL&&v.r.name==="ANKA3"){q(D.ElevL,A+p),q(D.ElevR,A-p);return}q(D.FlapL,-S),q(D.FlapR,-S);for(let k of["StabL","StabR","ElevL","ElevR","Elev"])q(D[k],A);q(D.CanardL,-A*.8),q(D.CanardR,-A*.8);for(let k of["Rud","RudL","RudR"])q(D[k],N)},K=(v,p,S=!1)=>{let A=v.n;q(A.GearN0,-p*1.6);for(let[N,D]of[["GearM0",1],["GearM1",-1]]){let k=A[N];k&&(S?q(k,-p*1.6):(k.quaternion.copy(k.userData.q0),k.rotateZ(-D*p*1.5)))}for(let N of["GearN0","GearM0","GearM1"])A[N]&&(A[N].visible=p<.98)},T=(v,p)=>q(v.n.Canopy,p*(v.r.name==="HURKUS"?-1.25:-.62)),H=(v,p)=>{v.n.DoorL.rotation.z=p*1.75,v.n.DoorR.rotation.z=-p*1.75},V=(v,p,S)=>{v.prop.forEach((A,N)=>A.rotation.z=(N?-1:1)*S*p),v.disc.forEach(A=>{A.visible=p>8,A.material.opacity=.13})},G=(v,p,S)=>{v.aci=(v.aci||0)+S*p*34,v.prop.forEach((A,N)=>A.rotation.z=(N?-1:1)*v.aci),v.disc.forEach(A=>{A.visible=p>.35,A.material.opacity=.13*Math.min(1,p)})},_=(v,p,S)=>{let A=v.fm.uniforms;A.uP.value=p,A.uT.value=S,v.alev.forEach(N=>N.visible=p>.01);for(let N of["Burner","BurnerL"])v.n[N]&&(v.n[N].material.emissive.set("#ff5a14"),v.n[N].material.emissiveIntensity=.3+p*5)},Z=(v,p)=>{let S=v.g.rotation;v.rz!==void 0&&p>0?(v.vr=me(v.vr,(S.z-v.rz)/p,.12),v.vp=me(v.vp,(S.x-v.rx)/p,.12)):v.vr=v.vp=0,v.rz=S.z,v.rx=S.x,Y(v,Be(-v.vr*.55,-.38,.38)+(v.ail||0),v.flap||0,Be(-v.vp*1.1,-.32,.32)+(v.el||0),(v.rud||0)+Be(v.vr*.12,-.15,.15))},Q=vt(0,0,0),oe=vt(0,0,0),Ee=vt(0,0,0),ye=vt(0,0,0),Ne=new lt,Qe=vt(0,0,0),We=()=>innerHeight*(t.userData.pr||1)*.5/Math.tan(t.fov*Math.PI/360),it=(v,p)=>p.set(58*Math.cos(v),26*Math.sin(2*v),9*Math.sin(v)),ee=(v,p)=>p.set(-58*Math.sin(v),52*Math.cos(2*v),9*Math.cos(v)).normalize(),tn=v=>{ee(v,Q);let p=Math.cos(v);return oe.set(-Q.y,Q.x,0).multiplyScalar(p*1.6).add(Ee.set(0,0,Math.pow(Math.abs(Math.sin(v)),2)*.95+.05)).addScaledVector(Q,-oe.dot(Q)).normalize(),Qe.crossVectors(oe,Q).normalize(),Ne.makeBasis(Qe,oe,Q)},Ze=v=>{tn(v),it(v,ye)},at=70,fe=v=>{let p=Math.cos(v),S=Math.sin(v);ye.set(0,at*(1-p),at*S),Q.set(0,S,p),oe.set(0,p,-S),Qe.crossVectors(oe,Q),Ne.makeBasis(Qe,oe,Q)},Ft=new Et({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}",fragmentShader:"varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}"}),tt=(v,p)=>{let S=[],A=[],N=[],D=Un(4);for(let ie=0;ie<3;ie++)for(let le=0;le<p;le++){let xe=le/p*Math.PI*2;v(xe),ye.addScaledVector(Qe,[2.6,0,-2.6][ie]).addScaledVector(Q,-7),S.push(ye.x+(D()-.5)*.5,ye.y+(D()-.5)*.5,ye.z+(D()-.5)*.5),A.push(...ie===1?[.93,.94,.96]:[.8,.035,.06]),N.push(xe,D())}let k=new Bt;k.setAttribute("position",new Mt(S,3)),k.setAttribute("color",new Mt(A,3)),k.setAttribute("a",new Mt(N,2));let $=new Si(k,Ft.clone());return $.frustumCulled=!1,$.renderOrder=2,$.visible=!1,e.add($),$},z=tt(Ze,i?700:1500),P=tt(fe,i?500:1e3),ne=(v,p)=>{v.visible=!0,v.material.uniforms.uA.value=p%(Math.PI*2)+Math.PI*2,v.material.uniforms.uH.value=We()},de=new Oe(new xs(60,60,Math.PI/2-.95,1.9),new Et({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:n.uT,uI:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}"}));de.rotation.x=Math.PI/2,e.add(de);let ue=new Oe(new Tn(260,260),new Et({transparent:!0,depthWrite:!1,side:2,blending:Gn,uniforms:{uT:n.uT,uI:{value:0}},vertexShader:"varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));ue.rotation.x=-Math.PI/2,ue.position.y=-1.1,e.add(ue);let ce=new nn;e.add(ce);let Ge=new en({color:"#b9bcb8",roughness:.8,emissive:"#8a8a86",emissiveIntensity:.8}),Te=new nn;ce.add(Te),[[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(v=>{let p=new Oe(new pn(v[0],v[1],v[2]),Ge);p.position.set(v[3],v[4],v[5]),p.castShadow=p.receiveShadow=!0,Te.add(p)});let De=Un(12),Ve=new vs(new Wo(1,1),new en({color:"#3b4426",roughness:1}),i?160:320);for(let v=0;v<Ve.count;v++){let p=De()*6.28,S=66+De()*150,A=.7+De()*1.9;Ve.setMatrixAt(v,Ne.makeScale(A*1.2,A,A*1.2).setPosition(Math.cos(p)*S,A*.5,Math.sin(p)*S))}Ve.castShadow=!0,Ve.frustumCulled=!1,ce.add(Ve);let ht=new Et({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},uSu:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float k,uSu;${js}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6)*(1.-uSu);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);c=mix(c,vec3(.86,.9,.94)*(.7+.25*f),uSu);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}),ve=[0,1,2].map(()=>{let v=new Oe(new Tn(1,1),ht.clone());return v.renderOrder=6,v.visible=!1,e.add(v),v}),mt=(v,p,S,A,N=0)=>{let D=ve[v];if(D.visible=S>0&&S<1,!D.visible)return;let k=D.material.uniforms;k.k.value=S,k.uSu.value=N;let $=me(A*.22,A,Math.sqrt(S));D.scale.set($,$,1),D.position.copy(p),D.position.y+=$*.36},ft=240,et=new Bt;{let v=new Float32Array(ft*3),p=new Float32Array(ft),S=new Float32Array(ft*3),A=Un(77);for(let N=0;N<ft;N++)p[N]=N/(ft-1),S[N*3]=A(),S[N*3+1]=A(),S[N*3+2]=A();et.setAttribute("position",new Nt(v,3)),et.setAttribute("u",new Nt(p,1)),et.setAttribute("r",new Nt(S,3))}let Pe=new Et({transparent:!0,depthWrite:!1,uniforms:{A:{value:vt(0,0,0)},B:{value:vt(0,0,1)},uC:{value:ti("#fff")},uW:{value:1},uS:{value:2},uAl:{value:.5},uH:{value:800}},vertexShader:"attribute float u;attribute vec3 r;uniform vec3 A,B;uniform float uW,uS,uH;varying float v;void main(){float o=1.-u;vec3 q=mix(A,B,u)+(r-.5)*uS*(.12+o*o*1.8)+vec3(0.,o*o*uS*.25,0.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;v=u;gl_PointSize=clamp(uW*(.6+o*2.4)*uH/-m.z,1.,260.);}",fragmentShader:"uniform vec3 uC;uniform float uAl;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*uAl*smoothstep(0.,.35,v)*(.4+.6*v);if(a<.004)discard;gl_FragColor=vec4(uC*(1.05-.2*gl_PointCoord.y),a);}"}),Ie=[0,1,2,3].map(()=>{let v=new Si(et,Pe.clone());return v.frustumCulled=!1,v.visible=!1,v.renderOrder=2,e.add(v),v}),Xe=(v,p,S,A="#fff",N=1,D=2,k=.5)=>{let $=Ie[v];$.visible=k>.005;let ie=$.material.uniforms;ie.A.value.copy(p),ie.B.value.copy(S),ie.uC.value.set(A),ie.uW.value=N,ie.uS.value=D,ie.uAl.value=k,ie.uH.value=We()},xt=new Oe(new hn(1.1,3.7,7.5,56,8,!0).rotateX(Math.PI/2),new Et({transparent:!0,depthWrite:!1,side:2,uniforms:{uK:{value:0},uT:n.uT},vertexShader:"varying vec2 q;varying vec3 n,vv;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 q;varying vec3 n,vv;uniform float uK,uT;${js}void main(){float f=fb(vec2(q.x*16.,q.y*3.-uT*7.));float e=pow(1.-abs(dot(n,vv)),1.4);float a=uK*smoothstep(0.,.3,q.y)*smoothstep(1.,.55,q.y)*(.3+.7*f)*(.35+e);gl_FragColor=vec4(vec3(.96,.97,1.),a*.8);}`}));xt.renderOrder=4,xt.visible=!1,e.add(xt);let wt=new nn;{let v=new en({color:"#8d959b",roughness:.6}),p=new en({color:"#2d3237",roughness:.7}),S=(N,D,k,$,ie,le,xe=v)=>{let Me=new Oe(new pn(N,D,k),xe);Me.position.set($,ie,le),Me.castShadow=!0,wt.add(Me)};S(5,2.4,20,0,.5,-1),S(3.6,2.2,6,0,2.8,-3),S(3.8,.35,6.4,0,4,-3,p),S(.25,4.5,.25,0,6,-3.6,p),S(2.4,.2,.2,0,7.6,-3.6,p);let A=new Oe(new Qi(3.5,6,4).rotateY(Math.PI/4).rotateX(Math.PI/2),v);A.scale.set(.72,.48,1),A.position.set(0,.6,12),wt.add(A)}e.add(wt),wt.visible=!1;let $e=new nn;{$e.add(new Oe(new hn(.12,.12,.9,12),new en({color:"#c9c19a",roughness:.6})));let v=new Oe(new Qi(1.4,.8,16,1,!0),new en({color:"#e8742c",roughness:.8,side:2}));v.position.y=3.4,$e.add(v),$e.add(new Oe(new hn(.01,1.2,3,8,1,!0),new Yt({color:"#ddd",wireframe:!0})).translateY(1.6))}e.add($e),$e.visible=!1;let Se={KAAN:{t:"#12275c",h:"#d08a68",s:[.8,.13,.5],sc:"#ffc394",i:4.2,z:2,a:"#2a3566",b:"#f3ab8c",y:-420,f:9e-5,st:.5,e:.95,hm:1.5,cir:.3},HURJET:{t:"#0f4c9e",h:"#8fc0e6",s:[.45,.62,.64],sc:"#fff4dc",i:4,z:3,a:"#4d5b2d",b:"#a89a5e",y:-320,f:22e-5,st:0,e:.8,hm:1.3,cir:.55,dag:1},HURKUS:{t:"#3d6ca8",h:"#f3c08a",s:[.8,.2,.42],sc:"#ffd29a",i:4.2,z:3,a:"#39451f",b:"#8d8a4a",y:0,f:3e-4,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},KIZILELMA:{t:"#2a4a78",h:"#e8a878",s:[.74,.22,.5],sc:"#ffc896",i:4.6,z:1,a:"#04222f",b:"#e9ddd0",y:0,f:22e-5,st:0,e:.9,hm:1.4,cir:.7,gemi:1},AKINCI:{t:"#061a44",h:"#7fb2de",s:[.55,.45,-.55],sc:"#fff2dc",i:4.2,z:2,a:"#5f7da6",b:"#f4f3ee",y:-900,f:9e-5,st:.25,e:.7,hm:1.1,cir:0},TB2:{t:"#4a7fb5",h:"#d8c9a8",s:[-.5,.5,.5],sc:"#ffeac4",i:3.8,z:3,a:"#5a5a30",b:"#b59f68",y:-700,f:22e-5,st:0,e:.7,hm:1.2,cir:.5},ANKA3:{t:"#03060d",h:"#16263d",s:[.5,.55,-.6],sc:"#8fb0e8",i:2.8,z:2,a:"#04070f",b:"#1c2a42",y:-500,f:18e-5,st:1,e:.6,hm:.9,cir:0},AKSUNGUR:{t:"#205a9c",h:"#b8d4e6",s:[0,1,0],sc:"#fff",i:3,z:1,a:"#052a3c",b:"#e8eef0",y:-260,f:2e-4,st:0,e:.6,hm:1,cir:.5}},X={t:"#1d3566",h:"#e9a173",s:[.75,.1,-.62],sc:"#ffb37a",i:3.6,z:3,a:"#3a4220",b:"#8a7f4a",y:0,f:3e-4,st:.12,e:.7,hm:.9,cir:.5,pist:1,dag:1},_e={t:"#2f68ac",h:"#bcd6ec",s:[.5,.6,.5],sc:"#fff3df",i:4,z:3,a:"#45522a",b:"#9c925a",y:0,f:3e-4,st:0,e:.75,hm:1.25,cir:.5,pist:1,dag:1},we={t:"#22305e",h:"#f08a4e",s:[-.8,.08,.5],sc:"#ff9a58",i:3,z:3,a:"#2f3a1c",b:"#7d6f40",y:0,f:35e-5,st:.25,e:.6,hm:.8,cir:.6,pist:1,dag:1},st={t:"#1e5a9e",h:"#b7d3ea",s:[.4,.7,.5],sc:"#fff6e8",i:4,z:1,a:"#063247",b:"#eef3f5",y:-260,f:2e-4,st:0,e:.8,hm:1.2,cir:.5},Ue={t:"#02050f",h:"#10203d",s:[-.4,.35,.6],sc:"#a9c0ff",i:1.5,z:2,a:"#0b1426",b:"#41557a",y:-800,f:12e-5,st:1,e:.35,hm:.55,cir:0},It=[[-.35,"#02040c","#0a1426","#7f9fd8",.9,1],[-.08,"#0b1636","#3a2c48","#ff8a5a",1,.7],[.04,"#24407a","#f08a4e","#ff9a58",2.6,.15],[.22,"#2f68ac","#f0c79a","#ffd9a8",3.8,0],[.6,"#1a56a6","#a9cde8","#fff4e2",4.2,0]],Ct="",Ht=0,ke=0,Lt=0,Wt=0,_n=0,mi=ti(),Ls=ti(),Nn=vt(0,0,0),rs=(v,p)=>{let S={...Se[v],...p};n.uTop.value.set(S.t),n.uHor.value.set(S.h),n.uSunC.value.set(S.sc),u.color.set(S.sc),u.intensity=S.i,Nn.set(...S.s).normalize(),n.uCir.value=S.cir,a.uK.value=S.z,a.uA.value.set(S.a),a.uB.value.set(S.b),a.uFog.value=S.f,l.position.y=S.y,r.material.uniforms.uI.value=S.st,r.visible=S.st>0,f.intensity=S.hm,f.color.set(S.t).lerp(ti("#fff"),.35),f.groundColor.set(S.b).multiplyScalar(.55),h.intensity=.55,h.position.set(-S.s[0],.35,-S.s[2]),h.color.set(S.h),a.uPist.value=S.pist||0,a.uGemi.value=S.gemi||0,a.uAtis.value=0,a.uKrater.value=0,a.uHalka.value.set(0,0,0),a.uDz.value=0,c.visible=!!S.dag,c.position.y=S.y,y.visible=!!S.pist,y.position.y=.02,Wt=S.st>.6,s.visible=l.visible=!0,e.background=null,ln.visible=gt.visible=Je.visible=Dt.visible=!1,Ke.visible=!0,y.material.opacity=.55;for(let N of[...ni,"ANADOLU"])x[N].g.visible=N===v||N==="ANADOLU"&&!!S.gemi;for(let N in g)g[N].g.visible=!1;for(let N of[z,P,de,ue,ce,xt,wt,$e,...ve,...Ie])N.visible=!1;d.intensity=0,d.color.set("#ff8a3c");for(let N of m)N.envMapIntensity=N.userData.e*S.e;Ht=ke=0,_n=0;let A=x[v];w(A),A.uu=A.rz=void 0,A.ail=A.flap=A.el=A.rud=0,A.g.position.set(0,0,0),A.g.rotation.set(0,0,0,"YXZ"),v!=="TB2"&&K(A,1,v==="AKINCI"||v==="AKSUNGUR"),A.alev&&_(A,0,0)},on=(v,p,S,A,N,D,k)=>{t.up.set(0,1,0),t.position.set(v,Math.max(p,l.position.y+.7),S),t.lookAt(A,N,D),t.fov=k},Tt=(v,p,S,A=0,N=0,D=0,k=32)=>on(A+Math.sin(v)*Math.cos(p)*S,N+Math.sin(p)*S,D+Math.cos(v)*Math.cos(p)*S,A,N,D,k),Yn=(v,p,S)=>Math.sin(Math.PI*ge(v,p,S)),Ce=(v,p)=>ru(v,p),ri=(v,p,S,A,N)=>{let D=ge(p,N.k0,N.k1),k=N.vr*(Math.pow(D,1.15)+Math.max(0,p-N.k1)*.8);ke+=A*k+Math.max(0,p-(v.uu??p))*N.L*(p>N.k0?1:0),v.uu=p;let $=Math.pow(ge(p,N.k1,1),1.5)*N.h,ie=Ae(ge(p,N.k1-.07,N.k1+.03))*N.b*(1-.35*ge(p,.85,1));return v.g.position.set(0,N.y+$+($<.05&&D>0?Math.sin(S*31)*.006:0)+Math.sin(ie)*N.mg*(1-ge($,0,3)),0),v.g.rotation.set(-ie,0,.03*Math.sin(S*.8)*ge($,2,20),"YXZ"),K(v,Ae(ge(p,N.k1+.1,N.k1+.25)),N.geri),v.flap=(N.fl??.3)*(1-Ae(ge(p,N.k1+.2,N.k1+.35))),{v:k,h:$}},ar=(v,p,S,A,N)=>{let D=N.td,k=ge(p,0,D),$=N.H*Math.pow(1-k,1.4),ie=p<D?N.va:N.va*(1-Ae(ge(p,D,D+.36)));ke+=A*ie+Math.max(0,p-(v.uu??p))*N.L*(ie/N.va),v.uu=p;let le=p<D?me(.02,N.b,Ae(ge(p,D-.14,D))):N.b*(1-Ae(ge(p,D+.03,D+.13)));v.g.position.set(0,N.y+$+Math.sin(le)*N.mg*(1-ge($,0,3)),0),v.g.rotation.set(-le,0,.05*Math.sin(S*.9)*(1-k),"YXZ"),K(v,1-Ae(ge(p,0,.12)),N.geri),v.flap=.45*(1-Ae(ge(p,.88,1))),d.color.set("#fff3dc"),d.position.set(0,N.y+$-.6,N.on),d.intensity=p<D+.25?70:0;let xe=.5*Yn(p,D-.005,D+.14);for(let[Me,Fe]of[[0,N.gx],[1,-N.gx]])Xe(Me,Ee.set(Fe,.4,-N.mg-9),ye.set(Fe,.3,-N.mg),"#cfcfcf",1.1,1.6,xe);return{v:ie,h:$,yer:p>=D}},U=v=>Math.round(v*3.6)+" km/sa",j=(v,p,S,A,N)=>{let D=p>.4&&p<.86;if(b.mode=D?3:0,b.kilit=D?.35+.65*Ae(ge(p,.46,.54)):0,v.g.visible=!D,ce.visible=D,b.uzak=Math.max(1-Math.abs(p-.4)/.025,1-Math.abs(p-.86)/.025,0),l.position.y=D?0:-700,a.uAtis.value=D?1:0,a.uFog.value=D?12e-5:22e-5,!D)return ke+=N*36,V(v,30,S),v.g.position.set(0,Math.sin(S*.6)*.12,0),v.g.rotation.set(-.03,0,-.12+.05*Math.sin(S*.4),"YXZ"),v.n.Goz.rotation.y=.4*Math.sin(S*.7),p<.5?Tt(Ce(p,[[0,1],[.25,.2],[.4,.12]]),Ce(p,[[0,.22],[.25,-.08],[.4,-.16]]),Ce(p,[[0,13.5],[.25,9],[.36,3.4],[.4,1]])*(p<.34?A:1),0,Ce(p,[[0,.1],[.3,-.1],[.38,-.46]]),Ce(p,[[0,0],[.28,.6],[.38,1.95]]),34):Tt(2.6+.2*ge(p,.86,1),.2,12.5*A,0,.1,0,34),p<.3?"Burnun alt\u0131ndaki kamera d\xF6n\xFCyor":"Kamera g\xF6r\xFCnt\xFCs\xFCne ge\xE7iliyor";Ht=ke=0;let k=.06*S+p*1.2,$=ge(p,.64,.84),ie=$>0;return Tt(k,.62,430,0,1.5,0,me(13,7,Ae(ge(p,.42,.56)))*(A>1?1.5:1)),t.position.x+=Math.sin(S*2.3)*.25,t.position.y+=Math.sin(S*3.1)*.2,Te.visible=!ie,a.uKrater.value=Ae(ge($,0,.25)),mt(0,Ee.set(0,0,0),$,62),b.parla=ie?Math.max(0,1-$/.09):0,ie?"\u0130sabet":p>.54?"Lazerle i\u015Faretlendi":"Hedef aran\u0131yor"},ae=0,re=9,se=()=>Ae(Be(re/1.2)),pe=(v,p)=>me(v,p,se()),He={KAAN:["Gece pisti",{...we,t:"#0a1230",h:"#c2603a",sc:"#ff8a50",i:1.6,st:.5,hm:.45},(v,p,S,A,N)=>{K(v,0),v.g.position.set(0,2.3,0),T(v,0);let D=.55+.2*Math.sin(S*1.7)*Math.sin(S*.9);return _(v,D*.6,S),d.color.set("#ff7a30"),d.position.set(0,2.6,-12),d.intensity=90+60*D,Tt(pe(3.05,2.55)-1.6*Ae(p)+.04*Math.sin(S*.13),pe(.02,.05)+.06*p,pe(24,34)*A+10*p,0,2.6+3.5*(1-p),-2*p,pe(46,34)),""}],HURJET:["\u015Eafak ge\xE7i\u015Fi",X,(v,p,S,A,N)=>(ke+=N*120,v.g.position.set(0,40+Math.sin(S*.6)*.3,0),v.g.rotation.set(-.03,0,-.35+.05*Math.sin(S*.5),"YXZ"),_(v,.45,S),Tt(pe(.25,.55)+1.1*p+.03*Math.sin(S*.17),pe(-.05,.04),pe(22,30)*A,0,41.5+2*(1-p),0,pe(44,32)),"")],HURKUS:["Pervane",X,(v,p,S,A,N)=>(K(v,0),v.g.position.set(0,1.78,0),T(v,1),G(v,pe(.15,1),N),Tt(pe(.05,.35)+1.7*p+.03*Math.sin(S*.2),pe(.04,.08),pe(10,15)*A+4*p,0,1.9+1.5*(1-p),pe(2.5,0),pe(48,34)),"")],KIZILELMA:["Deniz \xFCst\xFC",{gemi:0},(v,p,S,A,N)=>(ke+=N*260,v.g.position.set(0,14+Math.sin(S*.7)*.25,0),v.g.rotation.set(-.02,0,.06*Math.sin(S*.45),"YXZ"),_(v,.5,S),Tt(pe(-.15,.35)+2.2*p,pe(-.06,.02)+.05*p,pe(22,30)*A+6*p,0,15+2*(1-p),0,pe(46,32)),"")],AKINCI:["Bulutlar\u0131n \xFCst\xFC",{...Se.AKINCI,s:[-.85,.06,-.5],sc:"#ffa060",h:"#f0a878",t:"#1a2a5c",i:3},(v,p,S,A,N)=>(ke+=N*60,K(v,1,!0),v.g.position.set(0,Math.sin(S*.5)*.3,0),v.g.rotation.set(-.02,0,.05*Math.sin(S*.3),"YXZ"),G(v,1,N),Tt(pe(2.2,1.6)-1.2*p+.03*Math.sin(S*.1),pe(.02,.1)+.1*p,pe(22,34)*A+10*p,0,2+3*(1-p),0,pe(42,32)),"")],TB2:["G\xFCn bat\u0131m\u0131",{...we,y:-600,pist:0,dag:0},(v,p,S,A,N)=>(ke+=N*36,V(v,30,S),v.g.position.set(0,Math.sin(S*.6)*.12,0),v.g.rotation.set(-.03,0,-.1+.05*Math.sin(S*.4),"YXZ"),v.n.Goz.rotation.y=.5*Math.sin(S*.5),Tt(pe(.4,.7)+1.6*p,pe(-.2,-.08)+.1*p,pe(11,17)*A+4*p,0,1.4*(1-p),pe(1.5,0),pe(46,34)),"")],ANKA3:["Y\u0131ld\u0131zlar\u0131n alt\u0131nda",Ue,(v,p,S,A,N)=>(ke+=N*180,v.g.position.set(0,Math.sin(S*.5)*.2,0),v.g.rotation.set(-.02,0,.04*Math.sin(S*.35),"YXZ"),v.alev&&_(v,.35,S),Tt(pe(.5,.9)+1.5*p,pe(-.45,-.22)+.2*p,pe(22,32)*A+8*p,0,2.5*(1-p),0,pe(46,34)),"")],AKSUNGUR:["Okyanus",st,(v,p,S,A,N)=>(ke+=N*55,K(v,1,!0),v.g.position.set(0,Math.sin(S*.5)*.25,0),v.g.rotation.set(-.02,0,.08+.05*Math.sin(S*.35),"YXZ"),G(v,1,N),Tt(pe(-1.9,-1.4)+1.2*p+.03*Math.sin(S*.12),pe(0,.08)+.06*p,pe(32,44)*A+10*p,0,2+3*(1-p),0,pe(42,32)),"")]},qe={KAAN:[["Kalk\u0131\u015F",X,(v,p,S,A,N)=>{T(v,1-Ae(ge(p,.02,.14)));let D=Ae(ge(p,.14,.22)),k=Ae(ge(p,.24,.3));_(v,D*.22+k*.78,S);let $=ri(v,p,S,N,{y:2.3,vr:82,k0:.26,k1:.6,h:70,b:.19,mg:4.4,L:650});return d.position.set(0,v.g.position.y,-13),d.intensity=D*60+k*120,Tt(Ce(p,[[0,.72],[.22,1.3],[.5,2.2],[.75,2.75],[1,3]]),Ce(p,[[0,.05],[.5,.05],[1,.1]]),Ce(p,[[0,16],[.22,21],[.6,27],[1,36]])*A,0,v.g.position.y-.4,0,34),p<.14?"Kanopi kapan\u0131yor":p<.25?"\u0130ki motor \xE7al\u0131\u015F\u0131yor":$.h<.5?"Art yak\u0131c\u0131yla kalk\u0131\u015F ko\u015Fusu, "+U($.v):"Tak\u0131mlar g\xF6vdeye \xE7ekiliyor"}],["Kol u\xE7u\u015Fu",{t:"#0e3d86",h:"#9cc4e8",s:[.35,.7,.6],sc:"#fff6e6",i:4.2,z:2,a:"#7d98c0",b:"#f6f6f2",y:-700,f:8e-5,st:0,e:.9,hm:1.3,cir:.4},(v,p,S,A,N)=>{let D=he("KAAN");ke+=N*230,_(v,.3,S),_(D,.3,S);let k=Ce(p,[[.45,0],[.58,-.9],[.84,-.9],[.97,0]]),$=Ae(ge(p,.04,.4)),ie=me(-46,-15,$),le=me(-13,-2.6,$),xe=me(-70,-14,$),Me=Math.cos(k),Fe=Math.sin(k);return Ht+=N*k*80,v.g.position.set(0,Math.sin(S*.6)*.2,0),v.g.rotation.set(-.03,0,k,"YXZ"),D.g.position.set(ie*Me-le*Fe,ie*Fe+le*Me+Math.sin(S*.6+1)*.25,xe),D.g.rotation.set(-.03,0,k+.08*Math.sin(S*.9)*(1-$),"YXZ"),Z(D,N),Tt(Ce(p,[[0,2.75],[.4,2.4],[.65,1.9],[1,1.3]]),Ce(p,[[0,.16],[.5,.26],[1,.12]]),Ce(p,[[0,52],[.4,46],[1,56]])*A,-7,Ce(p,[[.4,-1],[.6,4],[.9,4],[1,0]]),-8,34),p<.4?"Kanat adam\u0131 sa\u011Fdan yakla\u015F\u0131yor":p<.5?"\u0130kili kol d\xFCzeni":"Birlikte sola d\xF6n\xFC\u015F"}],["Silah yuvas\u0131",{},(v,p,S,A,N)=>{ke+=N*260;let D=p,k=Ce(D,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),$=Ae(ge(D,.38,.48))*(1-Ae(ge(D,.7,.78))),ie=Math.pow(ge(D,.84,1),2.2);v.g.position.set(0,Math.sin(S*.7)*.15,ie*190),v.g.rotation.set(-.04-.16*Ae(ge(D,.84,.95)),0,k+Math.sin(S*.5)*.04,"YXZ"),H(v,$);let le=ge(D,.52,.7);return[["Gok",0],["Gok2",.18]].forEach(([xe,Me])=>{let Fe=v.n[xe],je=Fe.userData.p0,pt=Be((le-Me)/(1-Me));Fe.position.y=je.y-3.2*Ae(ge(pt,0,.35))-pt*1.5,Fe.position.z=je.z+Math.pow(ge(pt,.28,1),2)*130}),_(v,.28+.72*Ae(ge(D,.8,.9)),S),d.position.set(0,0,-13+ie*190),d.intensity=40+120*ge(D,.8,.9),Tt(Ce(D,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(S*.15)*.03,Ce(D,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),Ce(D,[[0,30],[.45,25],[.7,27],[1,34]])*A,0,0,0,32),D<.38?"Ters u\xE7u\u015Fa d\xF6n\xFCyor":D<.74?"G\xF6vde i\xE7i silah yuvas\u0131 "+($>.5?"a\xE7\u0131k, f\xFCzeler b\u0131rak\u0131ld\u0131":"a\xE7\u0131l\u0131yor"):"Art yak\u0131c\u0131 devrede"}],["Ses h\u0131z\u0131",{t:"#020b26",h:"#4f7fbf",s:[-.5,.25,.8],sc:"#ffe8c8",i:4,z:2,a:"#40567e",b:"#c9d6e8",y:-1500,f:5e-5,st:.6,e:.8,hm:1,cir:0},(v,p,S,A,N)=>{ke+=N*560;let D=Ce(p,[[0,.9],[.15,.97],[.33,1.02],[.45,1.12],[.92,1.8]]),k=Ae(ge(D,.955,.99))*(1-Ae(ge(D,1.03,1.1)));_(v,1,S),d.position.set(0,0,-13),d.intensity=160,v.g.position.set(0,Math.sin(S*.9)*.1,0),v.g.rotation.set(-.02,0,Math.PI*2*Ae(ge(p,.62,.8)),"YXZ"),xt.visible=k>.01,xt.material.uniforms.uK.value=k,xt.position.set(0,0,1.2),xt.rotation.copy(v.g.rotation),Tt(Ce(p,[[0,.45],[.3,1.1],[.5,1.9],[.75,2.6],[1,2.95]]),Ce(p,[[0,.05],[.4,.12],[1,.17]]),Ce(p,[[0,30],[.3,17],[.5,18],[1,34]])*A,0,0,0,32);let $=k*.12;return t.position.x+=Math.sin(S*47)*$,t.position.y+=Math.sin(S*53)*$,b.parla=Yn(p,.3,.38)*.5,"Mach "+D.toFixed(2).replace(".",",")+(k>.3?", ses duvar\u0131nda buhar konisi":D>1.03?", sesten h\u0131zl\u0131":"")}]],HURJET:[["\u0130ki ki\u015Filik kokpit",{},(v,p,S,A,N)=>{ke+=N*140,v.g.position.set(0,Math.sin(S*.7)*.08,0),v.g.rotation.set(-.02,0,.04*Math.sin(S*.4),"YXZ"),_(v,.3,S);let D=[[0,[3.4,.5,11],[0,.2,6]],[.33,[2.3,1.5,5.6],[0,.9,3.3]],[.66,[-2,1.9,1.3],[0,.95,2.1]],[1,[-6,3.4,-9],[0,.6,1]]],k=ie=>Ce(p,D.map(le=>[le[0],le[1][ie]])),$=ie=>Ce(p,D.map(le=>[le[0],le[2][ie]]));return on(k(0)*A,k(1)*(A>1?1.2:1),k(2)*(A>1?1.25:1),$(0),$(1),$(2),40),p<.4?"\xD6nde \xF6\u011Frenci pilot":p<.72?"Arkada e\u011Fitmen, daha y\xFCksekte oturur":"Tek motor, art yak\u0131c\u0131l\u0131"}],["Dumanla sekiz",{},(v,p,S,A,N)=>{ke+=N*20;let D=S*.62+p*5+.4;tn(D),v.g.quaternion.setFromRotationMatrix(Ne),it(D,v.g.position),ne(z,D),_(v,.35,S),d.position.copy(v.g.position).addScaledVector(Q,-8),d.intensity=12;let k=Ae(ge(p,.3,.62))*(1-.12*Ae(ge(p,.8,1))),$=v.g.position,ie=me(34,A>1?265:168,k);return _n=k,on(me($.x+10,0,k)+Math.sin(S*.1)*2,me($.y-5,-22,k),me($.z+ie,ie,k),me($.x,0,k),me($.y,2,k),me($.z,0,k),me(34,42,k)),k<.5?"K\u0131rm\u0131z\u0131 beyaz duman a\xE7\u0131ld\u0131":"G\xF6ky\xFCz\xFCne sekiz \xE7iziyor"}],["Takla",{t:"#1c4f9a",h:"#f2c79a",s:[.85,.25,.35],sc:"#ffdcb0",i:4,y:-260},(v,p,S,A,N)=>{let D=S*.5+p*4.2;return fe(D),v.g.quaternion.setFromRotationMatrix(Ne),v.g.position.copy(ye),ne(P,D),_(v,.55,S),d.position.copy(ye).addScaledVector(Q,-8),d.intensity=20,on(me(250,190,p)*A,me(40,95,p),me(150,-60,p),0,at,0,40),"K\u0131rm\u0131z\u0131 beyaz takla, \xE7ap\u0131 "+at*2+" metre"}],["Al\xE7ak ge\xE7i\u015F",_e,(v,p,S,A,N)=>{let D,k,$=0,ie=0,le=130;if(p<.4)D=-520+p/.4*520,k=16;else if(p<.56){let Me=(p-.4)/.16*Math.PI/2;D=le*Math.sin(Me),k=16+le*(1-Math.cos(Me)),$=Me}else D=le,k=16+le+(p-.56)*650,$=Math.PI/2,ie=Ae(ge(p,.62,.94))*Math.PI*4;v.g.position.set(0,k,D),v.g.rotation.set(-$,0,ie,"YXZ"),_(v,p>.38?1:.35,S),d.position.copy(v.g.position).add(Ee.set(0,0,-7).applyQuaternion(v.g.quaternion)),d.intensity=p>.38?130:30;let xe=v.g.position;return on(38*A,2.2+Math.max(0,xe.y-120)*.9,48,xe.x,xe.y,xe.z,me(42,26,Ae(ge(p,.5,1)))),p<.4?"Pistin 16 metre \xFCst\xFCnden ge\xE7i\u015F":p<.56?"Art yak\u0131c\u0131, dikine \xE7eki\u015F":"Dikine t\u0131rman\u0131rken tonoz"}]],HURKUS:[["Motor ve kalk\u0131\u015F",{},(v,p,S,A,N)=>{let D=p,k=ge(D,.24,.56),$=Ae(ge(D,.07,.2)),ie=62*Math.pow(k,1.2);ke+=N*ie+Math.max(0,D-(v.uu??D))*900*k,v.uu=D;let le=Math.pow(ge(D,.56,1),1.5)*46,xe=Ae(ge(D,.5,.6))*(.17-.05*ge(D,.8,1));return T(v,1-Ae(ge(D,0,.08))),v.g.position.set(0,1.78+le+(k>0&&le<.01?Math.sin(S*31)*.008:0),0),v.g.rotation.set(-xe,0,.03*Math.sin(S*.8)*ge(le,2,20)-.22*Ae(ge(D,.82,1)),"YXZ"),le<.4&&(v.g.position.y+=Math.sin(xe)*.35),K(v,Ae(ge(D,.68,.84))),v.flap=.25*(1-Ae(ge(D,.72,.86))),G(v,$,N),Tt(Ce(D,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),Ce(D,[[0,.05],[.5,.06],[.75,0],[1,-.02]]),Ce(D,[[0,11.5],[.3,16],[.56,17],[1,21]])*A,0,1.5+le*.985,0,36),D<.08?"Kanopi kapan\u0131yor":D<.24?$<.95?"Motor \xE7al\u0131\u015F\u0131yor":"Kalk\u0131\u015Fa haz\u0131r":le<.3?"H\u0131z "+U(ie):"\u0130rtifa "+Math.round(le)+" m"}],["Akrobasi",{y:-300,pist:0,s:[.7,.3,.5]},(v,p,S,A,N)=>{ke+=N*75,G(v,1,N);let D=Math.PI*2*Ae(ge(p,.08,.34)),k=ge(p,.42,.92)*Math.PI*2,$=40;v.g.position.set(0,$*(1-Math.cos(k))+Math.sin(S*.7)*.2,$*Math.sin(k)),v.g.rotation.set(-k,0,D,"YXZ");let ie=Ae(ge(p,.34,.46)),le=v.g.position;return Tt(me(Ce(p,[[0,2.5],[.34,2]]),1.57,ie),me(.12,.08,ie),me(22,96,ie)*A,0,me(le.y,$,ie),me(le.z,0,ie),me(34,42,ie)),p<.36?"Tonoz: kanat\xE7\u0131klar tam a\xE7\u0131k":"Takla"}],["Roket at\u0131\u015F\u0131",{y:0,pist:0,s:[.6,.55,.45]},(v,p,S,A,N)=>{ce.visible=!0,Te.visible=p<.6,a.uAtis.value=1,a.uKrater.value=Ae(ge(p,.6,.7)),G(v,1,N);let D=Math.min(p,.55)*700,k=v.g.position;k.set(0,170-.311*D,-520+.95*D);let $=-.32;if(p>.55){let xe=p-.55;k.z+=xe*300,k.y+=xe*xe*900,$=me(-.32,.35,Ae(ge(p,.55,.75)))}v.g.rotation.set(-$,0,0,"YXZ");let ie=ge(p,.42,.6);if(p>.42){v.n.CiritL.visible=v.n.CiritR.visible=!1;let xe=ye.set(0,170-.311*294,-520+.95*294);for(let[Me,Fe]of[[0,2.2],[1,-2.2]]){let je=Ee.set(Fe*(1-ie),me(xe.y-1,1,ie),me(xe.z,0,ie));Xe(Me,vt(Fe,xe.y-1,xe.z),je,"#e7e3dc",1,2.4,.55*(1-Ae(ge(p,.8,1))))}d.position.set(0,me(xe.y,1,ie),me(xe.z,0,ie)),d.intensity=ie<1?60:0}mt(0,Ee.set(0,0,0),ge(p,.6,.86),70),mt(1,ye.set(7,0,4),ge(p,.62,.9),48),b.parla=Yn(p,.6,.64)*.6;let le=Ae(ge(p,.45,.58));return on(me(k.x-16*A,150*A,le),me(k.y+5,26,le),me(k.z-20*A,-70,le),me(k.x,0,le),me(k.y-2,8,le),me(k.z+12,-20,le),me(38,40,le)),p<.42?"Hedefe dal\u0131\u015F":p<.6?"C\u0130R\u0130T roketleri ate\u015Flendi":"\u0130sabet"}],["\u0130ni\u015F",we,(v,p,S,A,N)=>{let D=ar(v,p,S,N,{y:1.78,va:42,H:30,td:.5,b:.12,mg:.35,L:500,on:4,gx:1.5});return G(v,1-.6*ge(p,.6,1),N),T(v,Ae(ge(p,.88,1))),Tt(Ce(p,[[0,.3],[.5,.85],[1,1.7]]),Ce(p,[[0,.03],[.5,.06],[1,.12]]),Ce(p,[[0,26],[.5,17],[1,13]])*A,0,1.5+D.h*.95,0,36),D.yer?D.v>2?"Tekerlekler pistte, "+U(D.v):"Kanopi a\xE7\u0131l\u0131yor":"Flaplar ve tak\u0131mlar a\xE7\u0131k, "+Math.round(D.h)+" m"}]],KIZILELMA:[["Gemiden kalk\u0131\u015F",{},(v,p,S,A,N)=>{let D=p,k=ge(D,.14,.56),$=152*(1-Math.pow(k,1.9)),ie=ge(D,.56,1),le=-$,xe=20+1.95,Me=0,Fe=$+1;if(Fe<44){let pt=1-Fe/44;xe+=5.2*pt*pt,Me=Math.atan(10.4*pt/44)}ie>0&&(le=ie*210+ie*ie*260,xe+=ie*48-11*Math.sin(Math.min(1,ie*3)*Math.PI)*.12,Me=me(.235,.12,Ae(ie))),v.g.position.set(8,xe,le),v.g.rotation.set(-Me,0,-.35*Ae(ge(ie,.35,.8)),"YXZ"),K(v,Ae(ge(ie,.12,.42)),!0),v.flap=.3*(1-ie);let je=.12+.88*Ae(ge(D,.08,.2));if(_(v,je,S),d.position.set(8,xe+.4,le-9.5),d.intensity=je*80,D<.36){let pt=Ae(ge(D,0,.36));on(8+me(13,-5,pt)*A,xe+me(1.4,3.4,pt)*A,le+me(17,-21,pt)*A,8,xe+.3,le+me(0,9,pt),38)}else{let pt=Ae(ge(D,.36,.62)),ut=Ae(ge(D,.55,.7)),ai=me(8-5*A,44,pt),Zn=me(xe+3.4*A,31,pt),yi=me(le-21*A,34,pt),Hi=1+.45*ge(D,.8,1);on(me(ai,8+19*A*Hi,ut),me(Zn,xe+4,ut),me(yi,le+17*A*Hi,ut),8,me(xe,xe+.3,ut),le+me(9*(1-pt),0,ut),me(38,36,pt))}return ie>0?"U\xE7u\u015F g\xFCvertesinden ayr\u0131ld\u0131":k>0?"Kalk\u0131\u015F ko\u015Fusu, "+Math.round($)+" m kald\u0131":"TCG Anadolu g\xFCvertesi (temsili)"}],["KAAN ile kol u\xE7u\u015Fu",{z:1,a:"#073a52",b:"#eef3f5",y:-220,gemi:0,s:[.5,.6,.55],sc:"#fff2e0",t:"#1d5aa0",h:"#b9d4ea"},(v,p,S,A,N)=>{let D=he("KAAN");ke+=N*210,_(v,.25,S),_(D,.3,S);let k=Ae(ge(p,.05,.45));return v.g.position.set(me(-34,-17,k),me(-9,-1.5,k)+Math.sin(S*.7)*.2,me(-60,-11,k)),v.g.rotation.set(-.03,0,.25*Math.sin(Math.PI*ge(p,.1,.45)),"YXZ"),D.g.position.set(0,Math.sin(S*.6)*.2,0),D.g.rotation.set(-.03,0,.03*Math.sin(S*.5),"YXZ"),Z(D,N),Tt(Ce(p,[[0,2.8],[.45,2.6],[.75,3.5],[1,4.1]]),Ce(p,[[0,.2],[.5,.3],[1,.14]]),Ce(p,[[0,58],[.5,46],[1,44]])*A,-8,0,-5,34),p<.45?"Pilotlu KAAN\u2019\u0131n kanad\u0131na giriyor":"\u0130nsanl\u0131 ve insans\u0131z birlikte (temsili)"}],["Deniz \xFCst\xFCnde al\xE7ak u\xE7u\u015F",{z:1,a:"#04222f",b:"#e9ddd0",y:-12,gemi:0,s:[.7,.12,.55]},(v,p,S,A,N)=>(ke+=N*300,_(v,.6,S),v.g.position.set(0,Math.sin(S*1.3)*.15,0),v.g.rotation.set(-.02,0,.05*Math.sin(S*.6),"YXZ"),Xe(0,vt(0,-10.6,-80),vt(0,-10.9,-7),"#e6edf2",2.4,7,.38),Xe(1,vt(3,-10.9,-60),vt(1.2,-11.1,-9),"#dfe7ee",1.4,4,.25),Tt(Ce(p,[[0,.55],[.5,1.5],[1,2.6]]),Ce(p,[[0,-.02],[.5,.03],[1,.08]]),Ce(p,[[0,22],[.5,15],[1,26]])*A,0,-1,0,34),"Dalgalar\u0131n 12 metre \xFCst\xFCnde")],["Keskin d\xF6n\xFC\u015F",{z:2,a:"#2a3566",b:"#f3ab8c",y:-600,gemi:0,st:.3},(v,p,S,A,N)=>{ke+=N*240;let D=Ce(p,[[.15,0],[.3,-1.35],[.8,-1.35],[.95,0]]),k=Ae(ge(p,.28,.38))*(1-Ae(ge(p,.78,.9)));Ht+=N*k*120,v.g.position.set(0,Math.sin(S*.8)*.15,0),v.g.rotation.set(-.06-k*.12,0,D,"YXZ"),v.el=k*.28,_(v,.4+k*.6,S),v.g.updateMatrixWorld();for(let[$,ie]of[[0,1],[1,-1]]){let le=v.g.localToWorld(ye.set(5*ie,0,-4.4));Xe($,Ee.copy(le).add(oe.set(0,0,-55)),le,"#fff",.7,.8,.45*k)}return Tt(Ce(p,[[0,2.9],[.3,2.6],[.7,2.1],[1,1.6]]),Ce(p,[[0,.15],[.4,.35],[1,.2]]),Ce(p,[[0,30],[.5,26],[1,32]])*A,0,0,0,34),k>.5?"Keskin d\xF6n\xFC\u015F, kanat u\xE7lar\u0131nda buhar":"Kanard y\xFCzeyleri burnu \xE7eviriyor"}]],AKINCI:[["Kalk\u0131\u015F",X,(v,p,S,A,N)=>{let D=Ae(ge(p,0,.2));G(v,D,N);let k=ri(v,p,S,N,{y:1.9,vr:55,k0:.2,k1:.62,h:40,b:.12,mg:2.4,L:420,geri:!0});return v.n.Goz.rotation.y=.5*Math.sin(S*.5),Tt(Ce(p,[[0,.55],[.3,1.1],[.6,1.9],[1,2.6]]),Ce(p,[[0,.08],[.6,.06],[1,.1]]),Ce(p,[[0,24],[.4,28],[1,38]])*A,0,v.g.position.y,0,36),p<.2?"Pervaneler d\xF6n\xFCyor":k.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+U(k.v):"Tak\u0131mlar motor g\xF6vdelerine \xE7ekiliyor"}],["Rekor irtifa",{},(v,p,S,A,N)=>{let D=p;return ke+=N*70,V(v,26,S),v.g.position.set(0,Math.sin(S*.5)*.25,0),v.g.rotation.set(-.035,0,.1*Math.sin(S*.22)+Ce(D,[[.3,0],[.5,-.16],[.75,0]]),"YXZ"),v.n.Goz.rotation.y=1.3*Math.sin(S*.5),de.visible=!0,de.position.set(0,.1,5.2),de.material.uniforms.uI.value=Ae(ge(D,.36,.5)),Tt(Ce(D,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(S*.2),Ce(D,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),Ce(D,[[0,22],[.4,25],[.65,40],[1,26]])*A,0,.4,Ce(D,[[.3,0],[.62,9],[1,0]]),32),(D>.36&&D<.8?"Radar \xF6n\xFCn\xFC tar\u0131yor \xB7 ":"")+"\u0130rtifa "+Math.round(me(9e3,13752,Ae(ge(D,.05,.8)))).toLocaleString("tr-TR")+" m"+(D>.8?" (rekor)":"")}],["F\xFCze at\u0131\u015F\u0131",{y:-900},(v,p,S,A,N)=>{ke+=N*70,V(v,26,S),v.g.position.set(0,Math.sin(S*.5)*.2,0),v.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),v.g.updateMatrixWorld();let D=v.n.Yuk0L,k=D.userData.p0,$=ge(p,.22,.4),ie=ge(p,.38,1);D.position.set(k.x,k.y-4.5*$*$-ie*8,k.z+Math.pow(ie,1.7)*1100);let le=D.getWorldPosition(vt(0,0,0));if(ie>0){let Me=D.parent.localToWorld(vt(k.x,k.y-4.5,k.z));Xe(0,Me,le,"#e9e6e0",1.3,3,.5),d.position.copy(le),d.intensity=70}let xe=Ae(ge(p,.38,.62));return Tt(me(Ce(p,[[0,2.2],[.3,1.4]]),3.02,xe),Ce(p,[[0,.12],[.35,.04],[1,.1]]),me(Ce(p,[[0,28],[.3,18]]),46,xe)*A,me(0,le.x,xe),me(0,le.y,xe),me(0,le.z,xe),34),p<.22?"Kanat alt\u0131nda uzun menzilli f\xFCze":p<.4?"F\xFCze b\u0131rak\u0131ld\u0131":"Motoru ate\u015Flendi (temsili)"}],["Gece devriyesi",Ue,(v,p,S,A,N)=>(ke+=N*70,V(v,26,S),v.g.position.set(0,Math.sin(S*.5)*.2,0),v.g.rotation.set(-.03,0,.06*Math.sin(S*.25),"YXZ"),v.n.Goz.rotation.y=Math.sin(S*.3),Tt(me(-.6,-2.5,Ae(p))+.02*Math.sin(S*.2),Ce(p,[[0,.1],[.5,.22],[1,.08]]),Ce(p,[[0,30],[.5,24],[1,32]])*A,0,.4,0,32),"U\xE7u\u015Fun "+Math.round(me(14,24,p))+". saati, \xE7akar \u0131\u015F\u0131klar yan\u0131yor")]],TB2:[["Kalk\u0131\u015F",_e,(v,p,S,A,N)=>{let D=Ae(ge(p,0,.16));G(v,D,N);let k=ri(v,p,S,N,{y:.98,vr:34,k0:.16,k1:.55,h:30,b:.1,mg:.55,L:300,fl:.3});return Tt(Ce(p,[[0,.9],[.3,1.4],[.6,2.2],[1,2.7]]),Ce(p,[[0,.1],[.6,.08],[1,.14]]),Ce(p,[[0,11],[.4,14],[1,22]])*A,0,v.g.position.y,0,36),p<.16?"\u0130tici pervane d\xF6n\xFCyor":k.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+U(k.v):"Yer kontrol istasyonundan y\xF6netiliyor"}],["Devriye",{},(v,p,S,A,N)=>j(v,p*.4,S,A,N)],["Kamera g\xF6r\xFCnt\xFCs\xFC",{},(v,p,S,A,N)=>j(v,.4+p*.46,S,A,N)],["\u0130ni\u015F",we,(v,p,S,A,N)=>{G(v,1-.7*ge(p,.6,1),N);let D=ar(v,p,S,N,{y:.98,va:30,H:24,td:.52,b:.1,mg:.55,L:300,on:1.5,gx:.55});return Tt(Ce(p,[[0,.35],[.5,1],[1,2.1]]),Ce(p,[[0,.05],[.5,.08],[1,.16]]),Ce(p,[[0,15],[.5,11],[1,10]])*A,0,.7+D.h*.95,0,36),D.yer?"Pistte, "+U(D.v):"Otomatik ini\u015F, "+Math.round(D.h)+" m"}]],ANKA3:[["U\xE7an kanat",{t:"#123f86",h:"#a7c8e8",s:[.3,.8,.4],sc:"#fff4e4",i:4.2,z:2,a:"#6d88b2",b:"#f2f2ee",y:-650,f:1e-4,st:0,e:.85,hm:1.3,cir:.4},(v,p,S,A,N)=>(ke+=N*120,v.g.position.set(0,Math.sin(S*.6)*.1,0),v.g.rotation.set(-.02,0,.3*Math.sin(p*Math.PI*2),"YXZ"),H(v,0),Tt(me(-.4,2.7,Ae(p)),Ce(p,[[0,.45],[.5,1],[1,.35]]),Ce(p,[[0,20],[.5,24],[1,19]])*A,0,0,0,34),p<.5?"Dikey kuyruk yok, y\xF6n\xFC arka kenardaki y\xFCzeyler verir":"Hava giri\u015Fi s\u0131rtta, a\u015Fa\u011F\u0131dan g\xF6r\xFCnmez")],["Radar dalgalar\u0131",{},(v,p,S,A,N)=>{let D=p;return ke+=N*120,v.g.position.set(0,Math.sin(S*.6)*.1,0),v.g.rotation.set(-.02,0,.07*Math.sin(S*.35),"YXZ"),H(v,0),ue.visible=!0,ue.material.uniforms.uI.value=Ae(ge(D,.22,.38))*(1-Ae(ge(D,.86,.97))),Tt(Ce(D,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),Ce(D,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),Ce(D,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*A,0,0,Ce(D,[[.3,0],[.6,7],[.85,5],[1,0]]),34),D<.25?"Gece, kuyruksuz g\xF6vde":"Radar dalgalar\u0131 yana sa\xE7\u0131l\u0131yor"}],["Al\xE7ak irtifa",{t:"#24407a",h:"#f0a060",s:[.8,.12,-.4],sc:"#ffb070",i:3.4,z:3,a:"#3a3a22",b:"#8c7a50",y:-55,f:4e-4,st:.1,e:.6,hm:.8,cir:.5,dag:1},(v,p,S,A,N)=>{ke+=N*230;let D=.55*Math.sin(S*.9+p*6);return Ht+=N*D*80,v.g.position.set(0,Math.sin(S*.9)*1.2,0),v.g.rotation.set(-.02,0,D,"YXZ"),Tt(Ce(p,[[0,2.8],[.5,2.3],[1,.5]]),Ce(p,[[0,.06],[.5,.16],[1,.05]]),Ce(p,[[0,22],[.5,18],[1,26]])*A,0,0,0,36),"Yere 55 metre: radar\u0131n alt\u0131nda"}],["\u0130\xE7 yuvadan bomba",{t:"#24497f",h:"#e9b98c",s:[.5,.4,.6],sc:"#ffd9b0",i:3.8,z:3,a:"#4a5030",b:"#a3956a",y:-420,f:25e-5,st:0,e:.7,hm:1.1,cir:.5,dag:1},(v,p,S,A,N)=>{let D=v.g.position;D.set(0,Math.sin(S*.6)*.1,p*500),v.g.rotation.set(-.02,0,0,"YXZ"),H(v,Ae(ge(p,.08,.18))*(1-Ae(ge(p,.42,.52))));let k=v.n.Bomb,$=k.userData.p0,ie=ge(p,.2,.72);k.position.set($.x,$.y-420*ie*ie,$.z-ie*40),k.rotation.x=ie*.5,v.g.updateMatrixWorld();let le=k.getWorldPosition(vt(0,0,0)),xe=vt(0,-420,.72*500+$.z-40);mt(0,xe,ge(p,.72,.97),150),mt(1,vt(10,-420,xe.z+8),ge(p,.74,.99),100),b.parla=Yn(p,.72,.76)*.5;let Me=Ae(ge(p,.3,.62)),Fe=p<.72?le:xe;return on(me(D.x+16*A,60*A,Me),me(D.y+3,D.y-80,Me),me(D.z-6,D.z-60,Me),me(D.x,Fe.x,Me),me(D.y,Fe.y,Me),me(D.z,Fe.z,Me),me(34,30,Me)),p<.2?"G\xF6vde i\xE7i yuva a\xE7\u0131l\u0131yor":p<.72?"Bomba d\xFC\u015F\xFCyor":"Hedef vuruldu"}]],AKSUNGUR:[["Kalk\u0131\u015F",X,(v,p,S,A,N)=>{let D=Ae(ge(p,0,.2));G(v,D,N);let k=ri(v,p,S,N,{y:1.8,vr:48,k0:.2,k1:.62,h:40,b:.1,mg:3.1,L:420,geri:!0});return v.n.Goz.rotation.y=.4*Math.sin(S*.5),Tt(Ce(p,[[0,.6],[.3,1.1],[.6,1.9],[1,2.6]]),Ce(p,[[0,.1],[.6,.07],[1,.12]]),Ce(p,[[0,26],[.4,30],[1,40]])*A,0,v.g.position.y,0,36),p<.2?"\u0130ki dizel motor \xE7al\u0131\u015F\u0131yor":k.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+U(k.v):"Tak\u0131mlar kiri\u015Flere \xE7ekiliyor"}],["50 saat",{},(v,p,S,A,N)=>{let D=p;ke+=N*55,V(v,26,S);let k=Be(D*1.12-.05)*50,$=(k+8)%24,ie=($-6)/12*Math.PI,le=Math.sin(ie)*.95;v.g.position.set(0,Math.sin(S*.5)*.2,0),v.g.rotation.set(-.03,0,.08*Math.sin(S*.25),"YXZ"),v.n.Goz.rotation.y=Math.sin(S*.4);let xe=1;for(;xe<It.length-1&&le>It[xe][0];)xe++;let Me=It[xe-1],Fe=It[xe],je=Be((le-Me[0])/(Fe[0]-Me[0]));n.uTop.value.set(Me[1]).lerp(mi.set(Fe[1]),je),n.uHor.value.set(Me[2]).lerp(mi.set(Fe[2]),je),Ls.set(Me[3]).lerp(mi.set(Fe[3]),je);let pt=le<-.05;Wt=pt,Nn.set(Math.cos(ie)*.8*(pt?-1:1),pt?.5:Math.max(le,.03),.55).normalize(),n.uSunC.value.copy(Ls).multiplyScalar(pt?.25:1),u.color.copy(Ls),u.intensity=me(Me[4],Fe[4],je),r.visible=!0,r.material.uniforms.uI.value=me(Me[5],Fe[5],je),f.color.copy(n.uTop.value).lerp(mi.set("#fff"),.2),f.intensity=me(.45,1.1,Be(le+.4));for(let ut of m)ut.envMapIntensity=ut.userData.e*me(.22,.65,Be(le*2+.5));return a.uA.value.set("#052a3c").multiplyScalar(me(.15,1,Be(le*2+.5))),a.uB.value.set("#e8eef0").multiplyScalar(me(.1,1,Be(le*2+.5))),Tt(me(.75,-.65,Ae(D))+.02*Math.sin(S*.2),Ce(D,[[0,.1],[.5,.24],[1,.06]]),Ce(D,[[0,29],[.5,32],[1,26]])*A,0,.5,-.5,32),"U\xE7u\u015Fun "+Math.round(k)+". saati, yerel saat "+String(Math.floor($)).padStart(2,"0")+".00"}],["Denizalt\u0131 arama",{...st,y:-300,s:[.3,.5,-.7],t:"#3d5a7a",h:"#c4ccd2",sc:"#f2f0ea",i:3},(v,p,S,A,N)=>{V(v,26,S);let D=v.g.position;D.set(0,Math.sin(S*.5)*.2,p*700-150),v.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),v.g.updateMatrixWorld();let k=v.n.SonoL,$=vt(k.userData.p0.x,-1,.15*700-150+k.userData.p0.z),ie=ge(p,.15,.55);k.visible=p<.15,$e.visible=p>=.15&&ie<1;let le=$e.position.set($.x,$.y-299*(1-Math.pow(1-ie,1.7)),$.z+18*ie);$e.children[1].visible=ie>.08;let xe=Math.max(0,(p-.55)*42);mt(0,vt(le.x,-300,le.z),ge(p,.55,.66),16,1),a.uHalka.value.set(le.x,le.z,p>.55?xe:0),a.uDz.value=Ae(ge(p,.72,.92));let Me=Ae(ge(p,.12,.3)),Fe=Ae(ge(p,.5,.7)),je=vt(me(D.x,le.x,Me),me(D.y,le.y,Me),me(D.z,le.z,Me));return Fe>0&&(je.y=me(je.y,-300,Fe),je.x+=20*Fe,je.z-=20*Fe),on(je.x+me(me(24,-14,Me),60,Fe)*A,je.y+me(me(6,8,Me),150,Fe),je.z+me(me(-26,22,Me),-160,Fe)*A,je.x,je.y,je.z,me(36,42,Fe)),p<.15?"Sonar \u015Famand\u0131ras\u0131 b\u0131rak\u0131l\u0131yor":p<.55?"Para\u015F\xFCtle denize iniyor":p<.72?"Sonar suyun alt\u0131n\u0131 dinliyor":"Denizalt\u0131 izi bulundu (temsili)"}],["Hedef tekne",{...st,s:[.6,.35,.6],t:"#1d4f8e",h:"#e7c6a0",sc:"#ffe2bc"},(v,p,S,A,N)=>{V(v,26,S);let D=v.g.position;D.set(0,Math.sin(S*.5)*.2,p*400-180),v.g.rotation.set(-.03,0,.04*Math.sin(S*.3),"YXZ"),v.g.updateMatrixWorld();let k=vt(30,-260,520-p*60);wt.visible=p<.57,wt.position.copy(k),wt.rotation.y=Math.PI,Xe(1,vt(k.x,-259.5,k.z+70),vt(k.x,-259.6,k.z+12),"#eef3f5",1.6,5,.3*(p<.57?1:0));let $=v.n.Mam0L,ie=$.userData.p0,le=ge(p,.25,.56),xe=$.parent.localToWorld(vt(ie.x,ie.y,ie.z));p>=.25&&($.visible=!1);let Me=vt(0,0,0);if(p>.25){let ut=vt(ie.x*1,-.6,-80+ie.z);Me.set(me(ut.x,k.x,le),me(ut.y,k.y+2,Math.pow(le,1.4)),me(ut.z,k.z,le)),Xe(0,ut,Me,"#e7e3dc",1,2.2,.5*(1-Ae(ge(p,.75,1)))),le<1&&(d.position.copy(Me),d.intensity=60)}mt(0,k,ge(p,.56,.86),60),mt(1,vt(k.x+6,-260,k.z-4),ge(p,.57,.9),55,1),b.parla=Yn(p,.56,.6)*.5;let Fe=Ae(ge(p,.22,.4)),je=Ae(ge(p,.5,.62)),pt=p<.25?D:Me.y?Me:k;if(p<.25)Tt(2.3,.12,36*A,D.x,D.y,D.z,34);else{let ut=Ae(ge(p,.25,.32)),ai=ye.copy(Me).lerp(k,.82);on(me(D.x+30,k.x+90*A,ut),me(D.y+10,k.y+28,ut),me(D.z-40,k.z+80,ut),me(D.x,ai.x,ut),me(D.y,ai.y,ut),me(D.z,ai.z,ut),me(34,46,ut))}return p<.25?"Hedef tekne tespit edildi":p<.56?"Ak\u0131ll\u0131 m\xFChimmat yolda":"\u0130sabet"}]]},Ye=i?40:72,ct=new Ks().copy(new Tn(1,1));ct.instanceCount=Ye;{let v=new Float32Array(Ye*4),p=new Float32Array(Ye),S=Un(31);for(let A=0;A<Ye;A++)v[A*4]=(S()-.5)*1800,v[A*4+1]=-90+S()*230,v[A*4+2]=(S()-.5)*3600,v[A*4+3]=60+S()*130,p[A]=S();ct.setAttribute("o",new Wn(v,4)),ct.setAttribute("r",new Wn(p,1))}let nt={uSh:{value:vt(0,0,0)},uL:{value:1},uSunC:n.uSunC,uHor:n.uHor,uTop:n.uTop,uT:n.uT},Ke=new Oe(ct,new Et({transparent:!0,depthWrite:!1,uniforms:nt,vertexShader:`attribute vec4 o;attribute float r;uniform vec3 uSh;varying vec2 v;varying float a,sd;
      void main(){vec3 c=o.xyz;c.x=mod(c.x-uSh.x+900.,1800.)-900.;c.z=mod(c.z-uSh.z+1800.,3600.)-1800.;c.y+=uSh.y;float s=o.w;
      vec4 m=modelViewMatrix*vec4(c,1.);m.xy+=position.xy*s*vec2(1.7,1.);v=uv;sd=r;float d=-m.z;
      a=smoothstep(s*.25,s*1.2,d)*smoothstep(1800.,1100.,abs(c.z))*smoothstep(900.,600.,abs(c.x))*smoothstep(s*.45+18.,s*.8+40.,length(c));gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying float a,sd;uniform vec3 uSunC,uHor,uTop;uniform float uL,uT;${js}
      void main(){vec2 q=v*2.-1.;float n=fb(q*1.6+sd*17.+vec2(uT*.01,0.))*.62+fb(q*4.2+sd*5.)*.38;float d=length(q*vec2(1.,1.25)-vec2(0.,.1));
      float al=smoothstep(1.,.3,d+(n-.5)*1.05)*a*.8;if(al<.01)discard;float lit=clamp(.45+q.y*.5+(n-.5)*.7,0.,1.);
      vec3 c=mix(uHor*.62+uTop*.1,uSunC*1.05+uTop*.06,lit)*uL;gl_FragColor=vec4(c,al);}`}));Ke.frustumCulled=!1,Ke.renderOrder=1,Ke.visible=!1,e.add(Ke);let Dt=fl({gear:!0,tanks:!1,bombs:!1,flame:!0});Dt.visible=!1,e.add(Dt);let fn=ti("#0b0b0d"),Kt={uEye:{value:vt(0,0,0)},uCx:{value:new be},uL:{value:1},uBg:{value:fn},uYan:{value:1}},ln=new Oe(new xs(160,96).rotateX(-Math.PI/2),new Et({uniforms:Kt,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec3 uEye,uBg;uniform vec2 uCx;uniform float uL,uYan;${js}
      void main(){vec2 p=w.xz,d=p-uCx;float r=length(d);vec3 v=normalize(uEye-w);
      float bx=p.x-floor(p.x/44.+.5)*44.,fw=.012+length(uEye-w)*.0011;
      // epoksi boyal\u0131 beton: hafif dalgal\u0131 ton, lastik izi ve ya\u011F lekesi, 5,5 m'de bir derz
      vec3 b=vec3(.215,.222,.214)*(.8+.2*n2(p*.22))*(.94+.06*n2(p*3.1));
      b*=1.-.34*smoothstep(.6,.82,n2(p*.19+5.))*(.55+.45*n2(p*1.9));
      b*=1.-.22*smoothstep(.07,.0,abs(fract(bx*.09+n2(p*.05)*.6)-.5)-.44)*step(-20.,p.y)*smoothstep(.55,.75,n2(p*.08+2.));
      vec2 g=abs(fract(p/5.5)-.5)*5.5;b*=1.-.3*smoothstep(fw+.02,0.,min(g.x,g.y));
      // ba\u011Flama halkalar\u0131
      vec2 tq=(fract(p/11.+.5)-.5)*11.;float tl=length(tq);b*=1.-.6*smoothstep(.035+fw,0.,abs(tl-.14))-.4*smoothstep(.1,.0,tl);
      // sar\u0131 boya: park yerinin orta \xE7izgisi, park yeri s\u0131n\u0131r\u0131 (\xE7ift \xE7izgi), duvar dibinde sar\u0131-siyah \u015Ferit
      vec3 Y=vec3(.66,.49,.06);float ln=smoothstep(.08+fw,.06,abs(bx))*step(-23.,p.y)*step(p.y,30.)*step(.22,fract(p.y/3.));
      float ed=min(abs(abs(bx)-21.45),abs(abs(bx)-20.95));ln=max(ln,smoothstep(.07+fw,.05,ed)*step(-24.5,p.y));
      ln=max(ln,smoothstep(.09+fw,.07,abs(p.y-16.))*step(abs(bx),3.));
      b=mix(b,Y,ln*.9);
      float hz=step(-26.6,p.y)*step(p.y,-25.);b=mix(b,mix(vec3(.025),Y,step(.5,fract((p.x-p.y)*.4))),hz*.95);
      b*=.5+.5*smoothstep(-27.,-20.,p.y);
      float pool=exp(-r*r/(2.*22.*22.))+.35*exp(-r*r/(2.*70.*70.));
      // tavan lambalar\u0131n\u0131n yans\u0131mas\u0131: her park yerinde \xFC\xE7 s\u0131ra, 14 m y\xFCkseklikte
      vec3 R=reflect(-v,vec3(0.,1.,0.));vec2 q=p+R.xz*(14./max(R.y,.06));q.x-=floor(q.x/44.+.5)*44.;float s=0.;
      for(int i=-1;i<=1;i++){float x=q.x-float(i)*9.;s+=smoothstep(1.4,.3,abs(x))*smoothstep(24.,20.,abs(q.y+2.));}
      float fr=.04+.5*pow(1.-max(v.y,0.),4.);float bl=.5+.5*n2(p*1.3);
      vec3 c=b*(.24+.82*pool)*uL+vec3(1.,.96,.9)*s*fr*bl*uL*uYan;
      gl_FragColor=vec4(mix(c,c*.35,smoothstep(60.,170.,r)),1.);}`}));ln.renderOrder=-8,ln.visible=!1,e.add(ln);let gt=new nn;gt.visible=!1,e.add(gt);{let k=Un(31),$=ze=>new en({roughness:.8,...ze}),ie=(ze,rt,ot,_t,Ut,sa)=>{let ra=new Oe(new Tn(ze,rt),sa);return ra.position.set(ot,_t,Ut),gt.add(ra),ra},le=(ze,rt,ot,_t,Ut,sa,ra)=>{let Sl=new Oe(new pn(ze,rt,ot),ra);return Sl.position.set(_t,Ut,sa),gt.add(Sl),Sl},xe=Ts(1024,512,(ze,rt,ot)=>{for(let _t=0;_t<64;_t++){let Ut=ze.createLinearGradient(_t*16,0,_t*16+16,0);Ut.addColorStop(0,"#3b4047"),Ut.addColorStop(.35,"#6c737c"),Ut.addColorStop(.6,"#5d636c"),Ut.addColorStop(1,"#33373d"),ze.fillStyle=Ut,ze.fillRect(_t*16,0,16,ot)}for(let _t=0;_t<380;_t++)ze.fillStyle=`rgba(24,20,16,${.03+.07*k()})`,ze.fillRect(k()*rt,k()*ot,2+k()*5,50+k()*220);for(let _t=0;_t<60;_t++)ze.fillStyle=`rgba(120,90,60,${.04+.05*k()})`,ze.fillRect(k()*rt,ot*.75+k()*ot*.25,3+k()*8,20+k()*80)},{repeat:!0});xe.repeat.set(572/16,1);let Me=Ts(1024,256,(ze,rt,ot)=>{ze.fillStyle="#55575a",ze.fillRect(0,0,rt,ot);for(let _t=0;_t<2600;_t++){let Ut=k()<.5?0:255;ze.fillStyle=`rgba(${Ut},${Ut},${Ut},.05)`,ze.fillRect(k()*rt,k()*ot,1+k()*6,1+k()*6)}ze.fillStyle="rgba(20,20,20,.35)";for(let _t=0;_t<rt;_t+=128)ze.fillRect(_t,0,2,ot);for(let _t=0;_t<30;_t++)ze.fillStyle=`rgba(30,26,22,${.08+.1*k()})`,ze.fillRect(k()*rt,ot*.6,10+k()*60,ot*.4)},{repeat:!0});Me.repeat.set(572/12,1);let Fe=Ts(256,32,(ze,rt,ot)=>{ze.fillStyle="#161616",ze.fillRect(0,0,rt,ot),ze.fillStyle="#d9a312";for(let _t=-64;_t<rt+64;_t+=64)ze.beginPath(),ze.moveTo(_t,ot),ze.lineTo(_t+32,ot),ze.lineTo(_t+64,0),ze.lineTo(_t+32,0),ze.fill()},{repeat:!0});Fe.repeat.set(572/4,1);let je=Ts(1024,128,(ze,rt,ot)=>{let _t=ze.createLinearGradient(0,0,0,ot);_t.addColorStop(0,"#cfd8e2"),_t.addColorStop(1,"#9fb0c2"),ze.fillStyle=_t,ze.fillRect(0,0,rt,ot);for(let Ut=0;Ut<rt;Ut+=64)ze.fillStyle=`rgba(40,50,60,${.05+.2*k()})`,ze.fillRect(Ut+4,6,56,ot-12);ze.fillStyle="#1d2126";for(let Ut=0;Ut<rt;Ut+=64)ze.fillRect(Ut,0,5,ot);ze.fillRect(0,0,rt,6),ze.fillRect(0,ot-6,rt,6),ze.fillRect(0,ot/2-2,rt,4)},{repeat:!0});je.repeat.set(572/16,1),ie(572,3,198,1.5,-27+.02,$({map:Me,roughness:.92})),ie(572,.5,198,3.25,-27+.03,$({map:Fe,roughness:.6})),ie(572,10.5,198,8.75,-27,$({map:xe,bumpMap:xe,bumpScale:3,roughness:.55,metalness:.45})),ie(572,3.2,198,15.6,-27,new Yt({map:je,color:ti("#ffffff").multiplyScalar(1.15)})),ie(572,3.2,198,18.8,-27,new Yt({color:"#15171a"}));let pt=new Oe(new Tn(572,90),new Yt({color:"#0e1013"}));pt.rotation.x=Math.PI/2,pt.position.set(198,20.4,18),gt.add(pt);let ut=$({color:"#2a2e34",roughness:.6,metalness:.6}),ai=$({color:"#d9a312",roughness:.5}),Zn=$({color:"#151515"}),yi=$({color:"#a81b16",roughness:.45}),Hi=$({color:"#6c7178",roughness:.5,metalness:.4}),bl=new Yt({color:ti("#fff4e2").multiplyScalar(5)}),Ha=$({color:"#1b1d21"}),Ln=ze=>Ts(512,256,(rt,ot,_t)=>{rt.fillStyle="#d9a312",rt.font='900 200px Impact,"Arial Black",sans-serif',rt.textBaseline="alphabetic",rt.fillText(String(ze).padStart(2,"0"),18,200),rt.globalCompositeOperation="destination-out";for(let Ut of[70,150])rt.fillRect(Ut,0,9,_t);rt.fillRect(0,96,ot,7),rt.globalCompositeOperation="source-over",rt.fillStyle="rgba(225,222,214,.9)",rt.font="700 34px Arial,sans-serif",rt.fillText("PARK YER\u0130",250,120),rt.fillText("YAKIT \u0130KMAL\u0130 YASAK",250,165),rt.fillStyle="rgba(225,222,214,.55)",rt.font="700 24px Arial,sans-serif",rt.fillText("U\xC7AK \xC7EK\u0130L\u0130RKEN",250,205),rt.fillText("KANAT G\xD6ZC\xDCS\xDC ZORUNLU",250,232)});for(let ze=-2;ze<=11;ze++){let rt=ze*44-22;le(1,20.4,1,rt,10.2,-27+.6,ut),le(1.3,1.4,1.3,rt,.7,-27+.75,ai);for(let ot=0;ot<4;ot++)le(1.32,.18,1.32,rt,.2+ot*.36,-27+.75,Zn);if(le(.6,1,72,rt,19.6,9,ut),ze>-2&&ze<11){let ot=rt+22;for(let Ut of[-9,0,9]){le(1.1,.18,44,ot+Ut,14,-2,bl),le(1.3,.22,44.4,ot+Ut,14.2,-2,Ha);for(let sa of[-18,14])le(.03,6,.03,ot+Ut,17.2,sa,Zn)}for(let Ut of[-14,-2,10])le(44,.35,.35,ot,19.2,Ut,ut);if(ze>=0&&ze<=8){let Ut=new en({map:Ln(ze+1),transparent:!0,roughness:.7});ie(8,4,ot-13,8.4,-27+.05,Ut)}for(let Ut of[11,12.7])le(1.5,1.05,.7,ot+Ut,.6,-27+1.35,yi);le(3.3,.06,.8,ot+11.85,1.15,-27+1.35,Hi);let _t=new Oe(new hn(.17,.17,.75,12),yi);_t.position.set(ot-17,.55,-27+1.1),gt.add(_t),le(.5,.05,.5,ot-17,.12,-27+1.1,Zn)}}let ia=new Map;for(let ze of gt.children){ze.updateMatrix();let rt=ze.geometry.index?ze.geometry.toNonIndexed():ze.geometry.clone();rt.applyMatrix4(ze.matrix);for(let ot of Object.keys(rt.attributes))["position","normal","uv"].includes(ot)||rt.deleteAttribute(ot);(ia.get(ze.material)||ia.set(ze.material,[]).get(ze.material)).push(rt)}gt.clear();for(let[ze,rt]of ia){let ot=new Oe(Zs(rt),ze);ot.frustumCulled=!1,ot.matrixAutoUpdate=!1,gt.add(ot)}}let Je=new nn;for(let v of[-7.5,0,7.5]){let p=new Oe(new pn(1.1,.2,46),new Yt({color:ti("#fff1dc").multiplyScalar(6)}));p.position.set(v,18,0),Je.add(p)}Je.visible=!1,e.add(Je);let gi=["F16",...ni],Gt=44,wn=v=>v==="F16"?Dt:x[v]?.g,vi={},Kn=v=>{let p=wn(v);if(v!=="F16"){let S=x[v];w(S),S.ail=S.flap=S.el=S.rud=0,v!=="TB2"&&K(S,0,v==="AKINCI"||v==="AKSUNGUR"),S.alev&&_(S,0,0),S.disc.forEach(A=>A.visible=!1)}else Dt.burn(0,0);p.position.set(0,0,0),p.rotation.set(0,0,0,"YXZ"),p.updateMatrixWorld(!0)},zn=v=>{if(vi[v])return vi[v];Kn(v);let p=wn(v),S=new Pn;p.traverse(D=>{D.isMesh&&D.visible&&!D.material.uniforms&&S.expandByObject(D,!1)});let A=v==="F16"?[9.96,15.06]:x[v].r.userData.a,N=Math.max(A[0],A[1])*.5;return vi[v]={y:-S.min.y,R:N,c:vt(0,(S.max.y+S.min.y)/2,(S.min.z+S.max.z)/2)}},rn="",Mn=vt(0,0,0),Fi=vt(0,0,0),bt=vt(0,0,0),Hn=v=>{if(Ct!=="vit"+v){Ct="vit"+v,rn=v;for(let p of[...ni,"ANADOLU"])x[p]&&(x[p].g.visible=!1);for(let p in g)g[p].g.visible=!1;for(let p of[z,P,de,ue,ce,xt,wt,$e,Ke,...ve,...Ie])p.visible=!1;s.visible=l.visible=c.visible=r.visible=!1,e.background=fn,ln.visible=gt.visible=!0,Je.visible=!1,Dt.visible=!1,b.mode=b.kilit=b.uzak=b.parla=0,_n=0,Ht=ke=0,y.visible=!0,y.position.y=.015,y.material.opacity=.7,u.color.set("#fff1de"),f.color.set("#9aa6b8"),f.groundColor.set("#2a2622"),h.color.set("#9cb8ff"),d.color.set("#ffd9a8"),d.intensity=0;for(let p of m)p.envMapIntensity=p.userData.e*1.05;if(v&&v!=="*"){let p=wn(v);p&&(Kn(v),p.visible=!0)}}},Is=(v,p,S,A)=>{u.intensity=3.4*p,h.intensity=2.2*S,f.intensity=.32*Math.max(p,.15),Kt.uL.value=A,Kt.uYan.value=A,u.target.position.copy(v),u.position.copy(v).add(Mn.set(9,20,15)),h.position.set(v.x-12,v.y+7,v.z-16),y.position.x=v.x,y.position.z=v.z,Kt.uCx.value.set(v.x,v.z),ln.position.set(v.x,0,v.z),Je.position.set(v.x,0,v.z),Kt.uEye.value.copy(t.position)},na=(v,p)=>v<p?0:v<p+.03?1:v<p+.06?.12:v<p+.1?.9:v<p+.13?.3:1,or=(v,p,S)=>{!v||!S||Y(v,.32*S*Math.sin(p*2.1),.35*S*(.5+.5*Math.sin(p*.8)),.26*S*Math.sin(p*1.6+1),.3*S*Math.sin(p*1.2+2))},Ds=v=>{let p=v%1.3<.07||(v+.22)%1.3<.06?Wt?9:5:.15;for(let S of E)S.emissiveIntensity=p;for(let S of M)S.emissiveIntensity=Wt?1.8:.15},Oi=(v,p,S,A,N,D,k,$)=>{t.up.set(0,1,0),t.position.set(v.x+Math.sin(p)*Math.cos(S)*A,Math.max(.45,v.y+Math.sin(S)*A),v.z+Math.cos(p)*Math.cos(S)*A),t.lookAt(v),t.fov=N,t.setViewOffset($,1,-D*$,k,$,1)},Bi={};b.secim=(v,p,S,A)=>{Hn("*");let N=Math.round(v),D=S<1;gi.forEach((je,pt)=>{let ut=wn(je);if(!ut)return;if(!(Math.abs(pt-v)<1.25)){ut.visible=!1;return}let Zn=zn(je);if(ut.visible=!0,Bi[je]=(Bi[je]??0)+(pt===N?A*.2:0),ut.position.set(pt*Gt,Zn.y,0),ut.rotation.set(0,.5+Bi[je],0,"YXZ"),je==="F16")Dt.burn(0,p);else{let yi=x[je];yi.prop.length&&G(yi,0,A),yi.n.Goz&&(yi.n.Goz.rotation.y=.5*Math.sin(p*.6+pt))}});let k=Be(Math.floor(v),0,gi.length-1),$=Math.min(k+1,gi.length-1),ie=v-k,le=je=>wn(je)?zn(je):{R:7.5,c:vt(0,0,0),y:2},xe=le(gi[k]),Me=le(gi[$]),Fe=me(xe.R,Me.R,ie);return bt.set(v*Gt,me(xe.c.y+xe.y,Me.c.y+Me.y,ie)*.85,0),Oi(bt,.62+.06*Math.sin(p*.17),.12+.02*Math.sin(p*.23),Fe*(D?3.3:2.05)+2,D?40:30,D?0:.13,D?.2:.16,S),Is(bt,1,1,1),Ds(p),Wt=0,0};let bn={},Us={},_l=(v,p)=>{if(bn[v])return bn[v];Kn(v);let S=x[v],A=zn(v);return S.g.updateMatrixWorld(!0),bn[v]=p.map(D=>{let k;if(Array.isArray(D[3]))k=vt(...D[3]);else{let xe=S.n[D[3]],Me=new Pn;xe.traverse(Fe=>{Fe.isMesh&&Me.expandByObject(Fe,!1)}),k=Me.isEmpty()?xe.getWorldPosition(vt(0,0,0)):Me.getCenter(vt(0,0,0))}let $=k.clone().sub(A.c),ie=Math.atan2($.x,$.z);Math.abs($.x)<A.R*.3&&(ie+=$.z>0?.75:-.75);let le=$.y<-.4?-.12:$.y>.4?.42:.16;return{L:k,az:ie,el:le,T:A.c.clone().lerp(k,.5)}})},Ri=(v,p)=>{if(Us[v])return Us[v];let S=zn(v),A=S.c,N=_l(v,p),D=At.kart,k=[[D,[.55,.1,3.6,30,0,A.x,A.y,A.z]],[D+.45,[1,.14,3.4,30,.17,A.x,A.y,A.z]],[D+1.1,[-.4,.14,3.25,30,.17,A.x,A.y,A.z]],[D+1.6,[-1,.12,3,30,.15,A.x,A.y,A.z]]],$=-1,ie=Me=>{for(;Me-$>Math.PI;)Me-=Math.PI*2;for(;Me-$<-Math.PI;)Me+=Math.PI*2;return $=Me,Me},le=At.muh;k.push([le,[ie(N[0].az),N[0].el,2.3,30,.15,...N[0].T.toArray()]]),N.forEach((Me,Fe)=>{let je=ie(Me.az);k.push([le+.35+Fe*.7,[je,Me.el,1.75,30,.15,...Me.T.toArray()]],[le+.6+Fe*.7,[je+.08,Me.el,1.7,30,.15,...Me.T.toArray()]])});let xe=ie(-1.55);return k.push([At.ozl+.25,[xe,.09,3.3,30,.2,A.x,A.y,A.z]],[At.ozl+1.1,[xe+.15,.11,3.2,30,.2,A.x,A.y,A.z]],[At.son+.25,[ie(.6),.04,2.9,32,0,A.x,A.y*.9,A.z]],[At.END,[ie(.8),.08,2.8,32,0,A.x,A.y*.9,A.z]]),Us[v]=k},Ml=-1;b.site=(v,p,S,A,N,D)=>{let k=Be(S-Lt,0,.1),$=A<1,ie=1-Ae(ge(Math.abs(p-At.gir),.01,.08));for(let Ln=0;Ln<=4;Ln++)ie=Math.max(ie,1-Ae(ge(Math.abs(p-(At.g0+Ln*At.gl)),.01,.08)));if(b.bulut=0,b.hs=-1,b.ofs=$?0:.05,p<At.gir){b.yer="giris",b.ofs=0,re=N;let Ln=O(ni.indexOf(v),He[v],"gir"+v,Be(p/At.gir),S,A,0);return t.setViewOffset(A,1,0,$?.08:0,A,1),Ln}if(p>=At.g0&&p<At.g1){b.yer="gorev";let Ln=Math.min(3,Math.floor((p-At.g0)/At.gl)),ia=(p-At.g0)/At.gl-Ln,ze=b.kare(ni.indexOf(v),(Ln+ia)/4,S,A);return b.fade=b.uzak,ze}Lt=S,b.yer="vitrin",b.fade=0,Hn(v);let le=At.kart,xe=x[v],Me=zn(v),Fe=xe.g,je=ni.indexOf(v);b.prep(je);let pt=Ri(v,D),ut=ru(p,pt),ai=bt.set(ut[5],ut[6],ut[7]);Fe.position.set(0,Me.y,0),Fe.rotation.set(0,0,0,"YXZ"),Fe.updateMatrixWorld(!0),ai.y+=Me.y;let Zn=0,yi=$?0:ut[4];Oi(ai,ut[0]+.02*Math.sin(S*.21),ut[1]+.012*Math.sin(S*.27),ut[2]*Me.R*($?1.55:1),ut[3]+($?12:0),yi,$?p<At.muh?.14:.2:-.02,A),Zn>0&&(t.position.y+=Zn*Me.R*.5,t.fov+=Zn*14),Is(ai,1,1,1);let Hi=Ae(ge(p,At.son-.1,At.son+.5)),bl=p<At.muh?Ae(ge(p,le+.15,le+.45))*(1-ge(p,le+.9,le+1.4)):Hi;if(xe.ail=xe.flap=xe.el=xe.rud=0,Y(xe,0,0,0,0),or(xe,S,bl),xe.n.Canopy&&T(xe,1-Hi),xe.alev){let Ln=Math.max(Hi*.3,Zn*.9);_(xe,Ln,S)}xe.prop.length&&G(xe,Math.max(Hi,Zn),k),xe.n.Goz&&(xe.n.Goz.rotation.y=.6*Math.sin(S*.5));let Ha=D.findIndex(Ln=>Ln[3]==="DoorL");if(xe.n.DoorL&&Ha>=0){let Ln=1-Math.abs(p-(At.muh+.45+Ha*.7))/.55;H(xe,Ae(Be(Ln*1.8)))}return p>=At.muh-.1&&p<At.ozl&&(b.hs=Be(Math.round((p-At.muh-.45)/.7),0,3)),Ds(S),Wt=0,0},b.nokta=(v,p,S,A)=>{let N=bn[v]?.[p];if(!N)return[-99,-99,!1];let D=x[v].g;Mn.copy(N.L),D.localToWorld(Mn);let k=Fi.copy(t.position);D.worldToLocal(k);let $=zn(v),ie=k.sub($.c).normalize().dot(bt.copy(N.L).sub($.c).normalize())>-.1;return Mn.project(t),[(Mn.x*.5+.5)*S,(-Mn.y*.5+.5)*A,ie]},b.bolum=4,b.kare=(v,p,S,A)=>{let N=ni[v],D=qe[N],k=p*D.length,$=Math.min(D.length-1,Math.floor(k)),ie=k-$;return b.sah=`${$+1}/${D.length} \xB7 ${D[$][0]}`,O(v,D[$],N+$,ie,S,A,1)};let O=(v,p,S,A,N,D,k)=>{let $=Be(N-Lt,0,.1);Lt=N;let ie=ni[v],le=x[ie];b.prep(v),Ct!==S&&(rs(ie,p[1]),Ct=S,b.mode=b.kilit=b.uzak=b.parla=0),b.hud=p[2](le,A,N,D<1?1.75:1,$),Z(le,$);let xe=le.g.position;n.uT.value=N,n.uSun.value.copy(Nn),a.uOff.value.set(Ht,ke),a.uEye.value.copy(t.position),s.position.copy(t.position),r.position.copy(t.position),l.position.x=t.position.x,l.position.z=t.position.z;let Me=ie==="TB2"&&ce.visible&&!le.g.visible;u.target.position.copy(Me?Ee.set(0,0,0):xe),u.position.copy(u.target.position).addScaledVector(Nn,70),y.position.x=xe.x,y.position.z=xe.z,c.position.x=t.position.x,c.position.z=t.position.z;for(let pt of ve)pt.visible&&pt.quaternion.copy(t.quaternion);let Fe=N%1.3<.07||(N+.22)%1.3<.06?Wt?9:5:.15;for(let pt of E)pt.emissiveIntensity=Fe;for(let pt of M)pt.emissiveIntensity=Wt?1.8:.15;Ke.visible=!b.mode&&Ct!=="",nt.uSh.value.set(Ht,Math.max(0,l.position.y+210),ke),nt.uL.value=Wt?.22:Math.min(1,u.intensity/3.5);let je=D<1;return t.setViewOffset(D,1,je?0:-(b.ofs??.15)*D*(1-.35*_n),je?.17:-.02,D,1),b.fade=k?b.uzak:0,b.parla||0};return b.yenile=()=>{Ct=""},b}var Gu=(i,e,t)=>{let n=Be((t-i)/(e-i));return n*n*(3-2*n)},ii=Math.sin,Sd=i=>1.04-Math.sqrt(i*i+.035),An=i=>230*ii(i*.0011)+120*ii(i*.0026+1),jr=8,Qs=Array.from({length:jr},()=>new Vt(0,1e7,1,0));function Cx(i,e){let t=Gu(60,430,Math.abs(i-An(e))),n=Sd(ii(i*.0061+1.3*ii(e*.0037))),s=Sd(ii(e*.0083+1.1*ii(i*.0049)+2)),r=.28+.95*Gu(-.7,.8,ii(i*83e-5+1.2)*ii(e*71e-5+.6)+.4*ii(i*.0017-e*.0012)),a=t*(38+(58+200*n*s+130*n)*r+22*ii(i*.021+e*.013)*r+9*ii(i*.047-e*.039))+1.2*ii(i*.05)*ii(e*.043)-3.6;for(let o of Qs){let l=Math.hypot(i-o.x,e-o.y);if(l<o.z*2.2){let c=Gu(o.z,o.z*2.2,l);a=o.w+(a-o.w)*c}}return a}var Jt=(i,e)=>Math.max(Cx(i,e),0),Vu=`uniform vec4 uPad[${jr}];uniform int uN;float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y,c=230.*sin(z*.0011)+120.*sin(z*.0026+1.),w=ss(60.,430.,abs(x-c)),r=1.04-sqrt(pow(sin(x*.0061+1.3*sin(z*.0037)),2.)+.035),q=1.04-sqrt(pow(sin(z*.0083+1.1*sin(x*.0049)+2.),2.)+.035),b=.28+.95*ss(-.7,.8,sin(x*.00083+1.2)*sin(z*.00071+.6)+.4*sin(x*.0017-z*.0012));
 float h=w*(38.+(58.+200.*r*q+130.*r)*b+22.*sin(x*.021+z*.013)*b+9.*sin(x*.047-z*.039))+1.2*sin(x*.05)*sin(z*.043)-3.6;
 for(int i=0;i<${jr};i++){if(i>=uN)break;vec4 a=uPad[i];float d=distance(p,a.xy);if(d<a.z*2.2)h=mix(a.w,h,ss(a.z,a.z*2.2,d));}return h;}`,pl="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}",ml="uniform vec3 uTop,uMid,uHor,uSun,uSunC;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.22,h));c=mix(c,uTop,smoothstep(.12,.75,h));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,9.)*.20+pow(m,90.)*.35);}",Ai={gunduz:{ad:"G\xFCnd\xFCz",t:"#1f5fb0",m:"#6fa6d8",h:"#c4d8e4",s:[1.5,1.35,1.1],y:[-.45,.72,.4],l:[2.5,2.3,1.95],a:[.34,.42,.56],pus:16e-5,gun:3.3,hemi:1.5,env:1},aksam:{ad:"G\xFCn bat\u0131m\u0131",t:"#0b1a38",m:"#57425c",h:"#e0733a",s:[1.5,.75,.3],y:[-.42,.2,.88],l:[2.6,1.4,.72],a:[.21,.24,.4],pus:2e-4,gun:3.4,hemi:.9,env:.7},safak:{ad:"Sisli sabah",t:"#5b7ea6",m:"#a9b4c4",h:"#e6c9b4",s:[1.1,.8,.55],y:[.62,.26,.74],l:[1.9,1.45,1.05],a:[.36,.39,.46],pus:36e-5,gun:2.6,hemi:1.4,env:.9},gece:{ad:"Gece",t:"#03060f",m:"#0a1428",h:"#1b2c4a",s:[.28,.34,.5],y:[.5,.55,.55],l:[.3,.38,.62],a:[.045,.06,.11],pus:22e-5,gun:.9,hemi:.42,env:.3,gece:1}};function Ed(i,e){let t={uTop:{value:new Le},uMid:{value:new Le},uHor:{value:new Le},uSun:{value:new F(0,1,0)},uSunC:{value:new F},uL:{value:new F},uA:{value:new F},uPus:{value:2e-4},uEye:{value:new F},uT:{value:0},uPad:{value:Qs},uN:{value:0},uGece:{value:0},uGolge:{value:new F}},n=new Oe(new hi(2e4,40,24),new Et({side:En,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uT,uGece;${pl}${ml}void main(){vec3 n=normalize(d),c=sky(n);if(n.y>.015){vec2 q=n.xz/(n.y+.16);float f=n2(q*vec2(1.2,2.6)+n2(q*2.)*1.2)*.55+n2(q*4.7)*.3+n2(q*11.)*.15;c=mix(c,uHor*1.08+uSunC*.10,smoothstep(.5,.9,f)*.55*smoothstep(.015,.2,n.y));}
      if(uGece>.5&&n.y>0.){vec2 q=vec2(atan(n.x,n.z)*70.,asin(n.y)*78.),i=floor(q);float r=h1(i);vec2 o=fract(q)-.5-.35*(vec2(h1(i+7.),h1(i+3.))-.5);c+=step(.955,r)*smoothstep(.09,.0,length(o))*(.3+1.3*h1(i+1.))*smoothstep(0.,.25,n.y);}
      c+=uSunC*mix(6.,3.5,uGece)*smoothstep(.9990,.9994,dot(n,uSun));gl_FragColor=vec4(c,1.);}`}));n.renderOrder=1,n.frustumCulled=!1,i.add(n);let s=`uniform vec2 off;uniform float alt;varying vec3 w;${Vu}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.)-alt,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,r=`varying vec3 w;uniform vec3 uEye,uL,uA,uGolge;uniform vec4 uKes;uniform float uT,uPus;${Vu}${pl}${ml}
    void main(){vec2 p=w.xz;if(uKes.z>0.&&abs(p.x-uKes.x)<uKes.z&&abs(p.y-uKes.y)<uKes.z)discard;
    float D=length(uEye-w),nr=exp(-D*.0045),nm=exp(-D*.0012),e=mix(16.,5.,nm),h=H(p);vec3 v=normalize(uEye-w),c;
    if(h<0.){vec3 wn=normalize(vec3((n2(p*.07+uT*.5)-.5)*.05+(n2(p*vec2(.5,1.1)+uT*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-uT*2.)-.5)*.12*nr,1.,(n2(p*.07-uT*.4+4.)-.5)*.05+(n2(p*vec2(.9,.6)-uT*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.10+.90*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.012,.05,.065)*(uA*2.+uL*.25),sky(r),f);c+=uSunC*1.8*pow(max(dot(r,uSun),0.),240.);c=mix(c,uL*.35+uA,smoothstep(-.9,-.05,h+n2(p*.4+uT*.6)*.5)*.35*nm);}
    else{vec3 n=normalize(vec3(h-H(p+vec2(e,0.)),e,h-H(p+vec2(0.,e))));
      vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr),bg=n2(p*.0045)*.65+n2(p*.017)*.35;g=clamp((g-.5)*1.7+.5,0.,1.);
      n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.45*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.7*nr);
      vec3 kaya=mix(vec3(.17,.145,.125),vec3(.34,.30,.26),g),cim=mix(vec3(.050,.082,.026),vec3(.135,.150,.052),clamp(g*.6+bg*.6-.1,0.,1.)),orman=mix(vec3(.018,.036,.014),vec3(.045,.070,.026),g),kar=vec3(.80,.84,.90);
      float eg=smoothstep(.66,.86,n.y),fo=smoothstep(.40,.58,bg)*smoothstep(4.,14.,h)*(1.-smoothstep(170.,235.,h+g*40.))*smoothstep(.72,.84,n.y);
      c=mix(kaya,mix(cim,orman,fo*mix(.9,.55,nr)),eg*(1.-smoothstep(190.,270.,h+g*50.)));c=mix(c,vec3(.40,.35,.26)*(.7+.5*g),(1.-smoothstep(.6,3.6,h+g*1.4)));
      c*=.90+.10*smoothstep(.2,.7,abs(fract(h*.03+g*.6+bg)-.5)*2.);c=mix(c,kar,smoothstep(255.,325.,h+g*55.)*smoothstep(.5,.78,n.y));
      for(int i=0;i<${jr};i++){if(i>=uN)break;float d=distance(p,uPad[i].xy)/uPad[i].z;if(d<1.05)c=mix(c,vec3(.23,.21,.18)*(.75+.5*g),smoothstep(1.05,.9,d)*.8);}
      float gl=max(dot(n,uSun),0.);vec2 gp=p-uGolge.xy;gl*=1.-uGolge.z*smoothstep(1.,.2,length(gp)*.12);c*=uL*gl+uA*(.55+.45*n.y)+uSunC*.05;}
    vec3 hz=sky(normalize(vec3(-v.x,.035,-v.z)));float f=1.-exp(-pow(D*uPus*2.,1.45));f=max(f,(1.-exp(-D*uPus*3.))*smoothstep(90.,0.,w.y)*.35);c=mix(c,hz*.95,f);gl_FragColor=vec4(c,1.);}`,a=(Y,K,T)=>{let H=new Tn(K*Y,K*Y,K,K);H.rotateX(-Math.PI/2);let V=new Oe(H,new Et({uniforms:{...t,off:{value:new be},alt:{value:T},uKes:{value:new Vt(0,0,0,0)}},vertexShader:s,fragmentShader:r}));return V.frustumCulled=!1,V.C=Y,V.R=K*Y/2,i.add(V),V},o=a(e?28:20,e?90:150,0),l=a(e?130:95,e?120:176,3),c=e?1800:5200,u=e?900:1500,f=Un(5),h=new Qi(1,1,6,1,!0);h.translate(0,.5,0);let d=h.clone(),y=new Ks;y.index=d.index,y.attributes.position=d.attributes.position,y.attributes.normal=d.attributes.normal;let x=new Float32Array(c*4);for(let Y=0;Y<c;Y++)x[Y*4]=f()*u*2,x[Y*4+1]=f()*u*2,x[Y*4+2]=.7+f()*.8,x[Y*4+3]=f();y.setAttribute("a",new Wn(x,4)),y.instanceCount=c;let g=new Oe(y,new Et({side:Zt,uniforms:{...t,uM:{value:new be}},vertexShader:`attribute vec4 a;uniform vec2 uM;varying vec3 w,n;varying float k;${Vu}${pl}void main(){vec2 L=vec2(${(u*2).toFixed(1)}),p=mod(a.xy-uM,L)-L*.5+uM;float h=H(p),bg=n2(p*.0045)*.65+n2(p*.017)*.35,e=6.;vec3 nn=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float ok=step(.44+a.w*.16,bg)*step(5.,h)*step(h,205.)*step(.76,nn.y);for(int i=0;i<uN;i++)ok*=step(uPad[i].z*1.02,distance(p,uPad[i].xy));float u=distance(p,uM);ok*=1.-smoothstep(${(u*.75).toFixed(1)},${(u*.98).toFixed(1)},u);float s=a.z*ok;
      w=vec3(p.x,h-.6,p.y)+position*vec3(3.4,13.,3.4)*s;n=normalize(normal*vec3(1.,.4,1.)+vec3(0.,.35,0.));k=position.y+a.w*.25;gl_Position=ok<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w,n;varying float k;uniform vec3 uEye,uL,uA;uniform float uPus;${ml}void main(){vec3 c=mix(vec3(.018,.034,.014),vec3(.062,.092,.032),k);c*=uL*max(dot(normalize(n),uSun)*.75+.25,0.)+uA*1.1;float D=length(uEye-w);vec3 v=normalize(uEye-w);c=mix(c,sky(normalize(vec3(-v.x,.035,-v.z)))*.95,1.-exp(-pow(D*uPus*2.,1.45)));gl_FragColor=vec4(c,1.);}`}));g.frustumCulled=!1,i.add(g);let m=e?46:120,E=5200,M=new Ks,b=new Tn(2,2);M.index=b.index,M.attributes.position=b.attributes.position;let C=new Float32Array(m*4),R=new Float32Array(m*2),L=0,W=0,w=0,I=0;for(let Y=0;Y<m;Y++)Y%6===0&&(L=f()*E*2,W=f()*E*2,w=430+f()*330,I=130+f()*150),C[Y*4]=L+(f()-.5)*I*2.6,C[Y*4+1]=w+(f()-.35)*I*.5,C[Y*4+2]=W+(f()-.5)*I*1.5,C[Y*4+3]=I*(.55+f()*.6),R[Y*2]=f()*50,R[Y*2+1]=f();M.setAttribute("a",new Wn(C,4)),M.setAttribute("b",new Wn(R,2)),M.instanceCount=m;let J=new Oe(M,new Et({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`attribute vec4 a;attribute vec2 b;varying vec2 u,s;varying float f;varying vec3 vd;uniform vec3 uEye;void main(){vec2 L=vec2(${(E*2).toFixed(1)}),q=mod(a.xz-uEye.xz,L)-L*.5+uEye.xz;vec3 c=vec3(q.x,a.y,q.y);float D=distance(c,uEye);f=smoothstep(a.w*.25,a.w*1.6,D)*(1.-smoothstep(3600.,5000.,D));u=position.xy;s=b;vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*a.w*vec2(1.25,.72);vd=c-uEye;gl_Position=f<.01?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,fragmentShader:`varying vec2 u,s;varying float f;varying vec3 vd;uniform vec3 uL,uA;${pl}${ml}void main(){float r=length(u);if(r>1.)discard;float n=n2(u*2.3+s.x)*.6+n2(u*5.1+s.x*2.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.9)*f*.62;if(a<.01)discard;vec3 d=normalize(vd);vec3 c=uA*1.35+uL*(.20+.18*smoothstep(-.7,.8,u.y+n*.5));c+=uSunC*pow(max(dot(d,uSun),0.),8.)*.5;c=mix(c,sky(vec3(d.x,max(d.y,.03),d.z)),smoothstep(900.,4600.,length(vd))*.6);gl_FragColor=vec4(c,a);}`}));J.frustumCulled=!1,J.renderOrder=2,i.add(J);let te=new Ni("#fff",3),he=new Gr("#9ab","#543",1),B=new Ni("#8fa6dd",.6);B.position.set(.4,.5,-1),i.add(te,te.target,he,B),te.castShadow=!0,te.shadow.mapSize.set(1024,1024),Object.assign(te.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:90}),te.shadow.bias=-6e-4,te.shadow.normalBias=.03;let q=Ai.gunduz;return{U:t,yakin:o,hemi:he,gun:te,get saat(){return q},gorsel:Y=>{g.visible=Y},ayarla(Y){let K=q=Ai[Y];t.uTop.value.set(K.t),t.uMid.value.set(K.m),t.uHor.value.set(K.h),t.uSun.value.set(...K.y).normalize(),t.uSunC.value.set(...K.s),t.uL.value.set(...K.l),t.uA.value.set(...K.a),t.uPus.value=K.pus,t.uGece.value=K.gece||0,te.color.setRGB(...K.l.map(T=>T/Math.max(...K.l))),te.intensity=K.gun,he.color.set(K.m).lerp(new Le("#fff"),.35),he.groundColor.set(K.gece?"#0a0f16":"#4a4636"),he.intensity=K.hemi,B.intensity=K.gece?.25:.55},guncelle(Y,K,T){let H=Y.position;t.uEye.value.copy(H),t.uT.value=T%1e3,t.uN.value=Qs.filter(Q=>Q.y<1e6).length,n.position.copy(H),g.material.uniforms.uM.value.set(H.x,H.z);for(let Q of[o,l])Q.material.uniforms.off.value.set(Math.round(H.x/Q.C)*Q.C,Math.round(H.z/Q.C)*Q.C);let V=o.material.uniforms.off.value;l.material.uniforms.uKes.value.set(V.x,V.y,o.R-l.C*1.2,0),te.target.position.copy(K),te.position.copy(K).addScaledVector(t.uSun.value,45),te.target.updateMatrixWorld();let G=K.y-Jt(K.x,K.z),_=t.uSun.value,Z=G/Math.max(_.y,.15);t.uGolge.value.set(K.x-_.x*Z,K.z-_.z*Z,Be(1-G/160)*.75)}}}var Qr={F16:{ad:"F-16",v0:185,mn:105,mx:250,ab:90,rr:4.2,pr:1.15,d:20,can:100,top:1,fuze:6,bomba:4,flare:12},KAAN:{ad:"KAAN",v0:195,mn:105,mx:265,ab:100,rr:4,pr:1.18,d:25,can:120,top:1.15,fuze:8,bomba:4,flare:14},HURJET:{ad:"H\xDCRJET",v0:175,mn:95,mx:235,ab:75,rr:3.9,pr:1.15,d:18,can:95,top:1,fuze:6,bomba:4,flare:12},HURKUS:{ad:"H\xDCRKU\u015E",v0:130,mn:70,mx:175,ab:25,rr:3,pr:1.05,d:16,can:95,top:1.1,fuze:4,bomba:6,flare:14},KIZILELMA:{ad:"KIZILELMA",v0:175,mn:95,mx:235,ab:60,rr:3.6,pr:1.1,d:20,can:105,top:1,fuze:8,bomba:4,flare:12},AKINCI:{ad:"AKINCI",v0:120,mn:65,mx:160,ab:20,rr:1.7,pr:.72,d:29,can:150,top:.9,fuze:10,bomba:8,flare:20},TB2:{ad:"TB2",v0:100,mn:55,mx:135,ab:18,rr:2,pr:.85,d:17,can:85,top:.8,fuze:6,bomba:4,flare:18},ANKA3:{ad:"ANKA-3",v0:165,mn:90,mx:215,ab:40,rr:2.9,pr:.95,d:17,can:100,top:.95,fuze:6,bomba:6,flare:14},AKSUNGUR:{ad:"AKSUNGUR",v0:110,mn:60,mx:145,ab:18,rr:1.6,pr:.7,d:32,can:150,top:.9,fuze:10,bomba:8,flare:20}},Px=new F(1,0,0),gl=new F(0,1,0),Td=new F(0,0,1),Wu=new un,Ad=new F,Lx=new un,er=class{constructor(e){this.T=e,this.pos=new F,this.q=new un,this.f=new F(0,0,1),this.ust=new F(0,1,0),this.sag=new F(-1,0,0),this.c={x:0,y:0,z:0,thr:.6,ab:!1},this.sifir()}sifir(){Object.assign(this,{spd:this.T.v0,sx:0,sy:0,sz:0,g:1,gk:0,fig:null,stall:0,roll:0,pitch:0,yaw:0}),this.c.thr=.6,this.c.ab=!1}koy(e,t,n,s=0){this.pos.set(e,t,n),this.q.setFromAxisAngle(gl,s),this.eksen()}eksen(){let e=this;e.f.copy(Td).applyQuaternion(e.q),e.ust.copy(gl).applyQuaternion(e.q),e.sag.set(-1,0,0).applyQuaternion(e.q),e.pitch=Math.asin(Be(e.f.y,-1,1)),e.yaw=Math.atan2(e.f.x,e.f.z),e.roll=Math.atan2(-e.sag.y,e.ust.y)}don(e,t){this.q.multiply(Wu.setFromAxisAngle(e,t))}figur(e){this.fig||(this.fig={k:e,a:0,y:Math.sign(this.sx)||1})}yonel(e,t=1){let n=Ad.copy(e).applyQuaternion(Lx.copy(this.q).invert()),s=-n.x,r=n.y,a=Math.acos(Be(n.z,-1,1)),o=this.c,l=Be((a-.02)/.16),c=Be(s*5*t,-1,1)*(n.z<0,1),u=Be(-this.roll*1.3,-1,1);return o.x=me(u,c,l),o.y=Be(r*5*t,-1,1),o.z=Be(s*3,-1,1),n.z<-.2&&Math.abs(r)<.35&&(o.y=1),a}adim(e,t=!0){let n=this,s=n.T,r=n.c,a=y=>1-Math.exp(-e*y);n.sx+=(r.x-n.sx)*a(9),n.sy+=(r.y-n.sy)*a(8),n.sz+=(r.z-n.sz)*a(6);let o=r.ab&&s.ab>0,l=me(s.mn*.9,s.mx,r.thr)+(o?s.ab:0),c=s.mn*.72,u=Be((n.spd-c*.7)/(s.v0-c*.7),.2,1.2);n.stall+=((n.spd<c?1:0)-n.stall)*a(3);let f=n.sx*s.rr*u,h=(n.sy>0?n.sy:n.sy*.6)*s.pr*u,d=n.sz*.4*u;if(n.fig){let y=n.fig;if(y.k==="tonoz"){let x=Math.PI*2/1.05;f=y.y*x,h=.06,y.a+=x*e}else{let x=Math.max(s.pr,.95)*Math.max(u,.8)*1.15;h=x,f*=.15,y.a+=x*e}y.a>=Math.PI*2&&(n.fig=null)}else t&&Math.abs(r.x)<.05&&Math.abs(n.roll)<1.4&&(f-=n.roll*1.1*u);n.don(Px,-h*e),n.don(Td,f*e),n.don(gl,-d*e),n.eksen(),n.fig||n.q.premultiply(Wu.setFromAxisAngle(gl,-Math.sin(n.roll)*Math.cos(n.pitch)*.42*Math.min(1,u)*e)),n.stall>.05&&n.q.premultiply(Wu.setFromAxisAngle(Ad.copy(n.sag),-n.stall*.9*Math.cos(n.pitch)*e*(n.ust.y>0?1:-1))),n.q.normalize(),n.eksen(),n.spd+=(l-n.spd)*a(l>n.spd?.8:.45)-9.81*n.f.y*.8*e-Math.abs(h)*n.spd*.045*e,n.spd=Math.max(n.spd,28),n.g+=(Be(1+h*n.spd/9.81*.42,-3,9.6)-n.g)*a(4),n.gk=Be(n.gk+(n.g>8.6?(n.g-8.6)*.12:-.6)*e,0,.55),n.pos.addScaledVector(n.f,n.spd*e),n.pos.y>1500&&(n.pos.y=1500)}};var jt=(i=0,e=0,t=0)=>new F(i,e,t),kt=Math.random,dt=i=>(kt()-.5)*2*i,H1=jt(0,1,0),Xn=jt(),Rs=jt(),Xu=jt(),Ix=new un,Rd=new lt,vl=jt(0,0,1);function Dx(i,e){let t=e?2600:6e3,n=new Bt,s={position:3,v:3,k:4,c:4},r={};for(let y in s)r[y]=new Nt(new Float32Array(t*s[y]),s[y]),r[y].setUsage(Kf),n.setAttribute(y,r[y]);for(let y=0;y<t;y++)r.k.array[y*4]=-99;let a={uT:{value:0},uH:{value:800},uL:{value:jt(1,1,1)}},o=new Et({transparent:!0,depthWrite:!1,blending:Kc,blendSrc:Zc,blendDst:_a,uniforms:a,vertexShader:`attribute vec3 v;attribute vec4 k,c;varying vec4 C;varying float a,y;uniform float uT,uH;void main(){float t=uT-k.x,s=t/k.y;if(s<0.||s>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
      float d=c.w>1.5?.6:1.6;vec3 p=position+v*(1.-exp(-d*t))/d;if(c.w>1.5)p.y-=6.*t*t;else p.y+=t*(c.w>.5?3.:2.2);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;C=c;a=s;y=clamp((-q.z-3.)/9.,0.,1.);gl_PointSize=clamp((k.z+k.w*sqrt(s))*uH/max(-q.z,1.),1.5,420.);}`,fragmentShader:`varying vec4 C;varying float a,y;uniform vec3 uL;void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.;if(r>1.)discard;float s=smoothstep(1.,.0,r);
      if(C.w<.5){float o=s*(1.-a)*smoothstep(0.,.06,a)*.62*y;vec3 c=C.rgb*uL*(1.1-.5*gl_PointCoord.y);gl_FragColor=vec4(c*o,o);}
      else if(C.w<1.5){float o=s*s*pow(1.-a,1.4);gl_FragColor=vec4(mix(C.rgb*5.,vec3(.9,.18,.03),smoothstep(0.,.6,a))*o,o*.35);}
      else gl_FragColor=vec4(C.rgb*6.*s*(1.-a),0.);}`}),l=new Si(n,o);l.frustumCulled=!1,l.renderOrder=4,i.add(l);let c=0,u=1e9,f=-1,h=!1,d=(y,x,g,m,E,M,b,C,R,L,W,w,I)=>{r.position.array.set([y,x,g],c*3),r.v.array.set([m,E,M],c*3),r.k.array.set([a.uT.value,b,C,R],c*4),r.c.array.set([L,W,w,I],c*4),u=Math.min(u,c),f=Math.max(f,c),++c>=t&&(c=0,h=!0)};return{ekle:d,U:a,duman(y,x=1,g=.55,m=2.4,E=null){d(y.x+dt(.3*x),y.y+dt(.3*x),y.z+dt(.3*x),(E?.x||0)+dt(2*x),(E?.y||0)+dt(2*x),(E?.z||0)+dt(2*x),m*(.7+kt()*.6),x*1.1,x*5,g,g,g*1.03,0)},patla(y,x=1){for(let g=0;g<16*Math.min(x,2.4);g++)d(y.x+dt(1.5*x),y.y+dt(1.2*x),y.z+dt(1.5*x),dt(26*x),kt()*24*x,dt(26*x),.45+kt()*.6,3*x,9*x,1,.55,.16,1);for(let g=0;g<14*Math.min(x,2.4);g++){let m=.05+kt()*.12;d(y.x+dt(2*x),y.y+dt(1.5*x),y.z+dt(2*x),dt(20*x),kt()*26*x,dt(20*x),2+kt()*2.6,3*x,15*x,m,m,m,0)}for(let g=0;g<20*Math.min(x,2);g++)d(y.x,y.y,y.z,dt(75*x),kt()*70*x,dt(75*x),.7+kt()*1.1,.5*Math.sqrt(x),0,1,.6,.25,2);d(y.x,y.y,y.z,0,0,0,.16,34*x,10,1,.8,.5,1)},kivilcim(y,x=5){for(let g=0;g<x;g++)d(y.x,y.y,y.z,dt(26),kt()*24,dt(26),.25+kt()*.35,.35,0,1,.75,.4,2)},toz(y){let x=.22+kt()*.1;d(y.x,y.y+.4,y.z,dt(3),5+kt()*7,dt(3),.7+kt()*.5,1,4,x*1.1,x,x*.8,0)},guncelle(y,x,g){if(a.uT.value=y,a.uH.value=x,a.uL.value.copy(g).multiplyScalar(.55).addScalar(.12),f>=0){let m=h?0:u,E=h?t-1:f;for(let M in r){let b=s[M];r[M].clearUpdateRanges(),r[M].addUpdateRange(m*b,(E-m+1)*b),r[M].needsUpdate=!0}u=1e9,f=-1,h=!1}},temiz(){for(let y=0;y<t;y++)r.k.array[y*4]=-99;u=0,f=t-1}}}var is=(i,e)=>{i=i.index?i.toNonIndexed():i.clone();for(let r in i.attributes)r!=="position"&&r!=="normal"&&i.deleteAttribute(r);let t=i.attributes.position.count,n=new Float32Array(t*3),s=new Le(e);for(let r=0;r<t;r++)n.set([s.r,s.g,s.b],r*3);return i.setAttribute("color",new Nt(n,3)),i};function Cd(i,e,t){i.updateMatrixWorld(!0);let n=new lt().copy(i.matrixWorld).invert(),s=[];return i.traverse(r=>{if(!r.isMesh||!r.geometry.attributes.normal)return;for(let l=r;l&&l!==i;l=l.parent)if(/^(Gear|Tanks|Bombs|Suit|Pilot)/.test(l.name)||l.visible===!1)return;let a=r.material.name||"";if(/Disc|Form|Beacon|Nav|Suit|Helmet|Visor/.test(a)||r.material.uniforms)return;let o=is(r.geometry,/^Body/.test(a)?e:/Glass/.test(a)?"#0a0d10":/Nozzle|Dark|Prop|Cockpit|Tire/.test(a)?"#15171a":"#3a3d40");if(o.applyMatrix4(Rd.multiplyMatrices(n,r.matrixWorld)),/^Body/.test(a)&&t){let l=o.attributes.position,c=o.attributes.color,u=new Le(t);o.computeBoundingBox();for(let f=0;f<l.count;f++)Math.abs(l.getX(f))>3.6&&Math.abs(l.getX(f))<4.3&&c.setXYZ(f,u.r,u.g,u.b)}s.push(o)}),Zs(s)}var zt=(i,e,t,n,s,r,a,o=0,l=0)=>{let c=new pn(i,e,t);return c.rotateX(l),c.rotateY(o),c.translate(n,s,r),is(c,a)},Bn=(i,e,t,n,s,r,a,o=14,l=0,c=0)=>{let u=new hn(i,e,t,o);return u.rotateX(l),u.rotateZ(c),u.translate(n,s,r),is(u,a)},wd=(i,e,t,n,s)=>{let r=new hn(i,i,e,20,1,!1,-Math.PI/2,Math.PI);r.rotateX(Math.PI/2),r.rotateZ(0);let a=r.attributes.position;for(let o=0;o<a.count;o++)a.getY(o)<0&&a.setY(o,0);return r.translate(t,0,n),r.computeVertexNormals(),is(r,s)},Ux={radar:()=>[zt(9,3.2,5,0,1.6,0,"#4b5140"),zt(8,.4,4.4,0,3.4,0,"#33382c"),Bn(.5,.8,8,0,7,0,"#5a5f52"),zt(3,2.4,3,7,1.2,3,"#3f4538"),zt(1.6,3,.2,-4.6,1.6,0,"#1b1d18",Math.PI/2)],sam:()=>[zt(3,1.1,8.4,0,1.5,0,"#4c523d"),zt(2.9,1.7,2,0,2.6,3.4,"#454b38"),...[-1,1].flatMap(i=>[-2.8,0,2.8].map(e=>Bn(.65,.65,.5,i*1.5,.65,e,"#14150f",12,0,Math.PI/2))),...[-.9,-.3,.3,.9].map(i=>{let e=new hn(.26,.26,5,10);return e.rotateX(Math.PI/2-.75),e.translate(i,4.2,-1.2),is(e,"#6a705a")}),zt(12,1,1,0,.5,-8,"#6e6250"),zt(12,1,1,0,.5,8,"#6e6250"),zt(1,1,15,-8,.5,0,"#6e6250"),zt(1,1,15,8,.5,0,"#6e6250")],aaa:()=>[Bn(2.6,3,1,0,.5,0,"#4a4f3e",12),Bn(1.2,1.6,1.4,0,1.6,0,"#40453a",10),...[-.35,.35].map(i=>{let e=new hn(.09,.12,5,8);return e.rotateX(Math.PI/2-.7),e.translate(i,3.6,1.6),is(e,"#1b1c1a")}),...[0,1,2,3,4,5,6,7].map(i=>zt(3.4,1,1,Math.sin(i*.785)*4.6,.5,Math.cos(i*.785)*4.6,"#7a6d58",i*.785))],depo:()=>[wd(7,24,0,0,"#59604c"),zt(9,7,.6,0,3.5,12.1,"#3c4035"),zt(5,4.6,.7,0,2.3,12.3,"#22241e"),zt(1.2,.5,24.4,0,7,0,"#474d3d")],tank:()=>[Bn(6,6,8,0,4,0,"#b9b4a6",28),Bn(.5,6,1.4,0,8.7,0,"#9f9a8c",28),Bn(6.08,6.08,.7,0,6.6,0,"#a8321f",28),zt(.6,8,.3,6.1,4,0,"#5d5a50")],hangar:()=>[wd(16,34,0,0,"#6b7276"),zt(31,14,.6,0,7,17,"#4b5155"),zt(22,10,.7,0,5,17.2,"#22262a"),zt(6,3.4,8,20,1.7,8,"#5a6063")],kule:()=>[Bn(1.6,2.4,17,0,8.5,0,"#8b8f8a",10),Bn(4.4,3.2,3.4,0,18.4,0,"#1d2a31",10),Bn(4.9,4.9,.6,0,20.4,0,"#6d716c",10),Bn(.12,.12,7,0,24,0,"#a8321f",6)],kamyon:()=>[zt(2.5,1,8,0,1.2,0,"#33372c"),zt(2.5,2.1,2.2,0,2.5,2.9,"#4c523f"),zt(2.4,.8,.1,0,3,4.05,"#0d1114"),zt(2.6,2.4,5.2,0,2.7,-1.2,"#5b6149"),...[-1,1].flatMap(i=>[-2.8,-1,2.8].map(e=>Bn(.6,.6,.45,i*1.2,.6,e,"#111",12,0,Math.PI/2)))],gemi:()=>[zt(9,5,46,0,1.5,0,"#565d62"),zt(6.5,7,12,0,7,-8,"#6a7176"),zt(4,5,5,0,12,-7,"#737a80"),Bn(.2,.3,10,0,18,-7,"#40464a",6),zt(2.4,1.8,4,0,4.8,12,"#474d52")]},Nx={radar:{ad:"Radar",can:60,r:8,p:300},sam:{ad:"SAM",can:50,r:8,p:350},aaa:{ad:"U\xE7aksavar",can:40,r:6,p:200},depo:{ad:"M\xFChimmat deposu",can:110,r:13,p:400,b:3},tank:{ad:"Yak\u0131t tank\u0131",can:50,r:8,p:200,b:2.6},hangar:{ad:"Hangar",can:170,r:19,p:500,b:3},kule:{ad:"Kule",can:60,r:9,p:200},kamyon:{ad:"Kamyon",can:22,r:5,p:100},gemi:{ad:"H\xFCcumbot",can:120,r:20,p:450,b:2.4}};function Pd(i,e,t){let n=Dx(i,e),s=new en({vertexColors:!0,roughness:.72,metalness:.15}),r=new en({vertexColors:!0,roughness:.42,metalness:.35}),a={},o=[],l=[],c=[],u=[],f={},h={P:n,hedef:o,fuze:l,bomba:c,flare:u,oyuncu:null,puan:0,isabet:0,atis:0,zor:1,olay:()=>{},UG:f,sars:0},d=new en({color:"#0c0b0a",roughness:1}),y=e?160:300,x=new pn(.16,.16,9),g=new vs(x,new Yt({color:"#fff",blending:Gn,transparent:!0,depthWrite:!1}),y);g.frustumCulled=!1,g.setColorAt(0,new Le("#fff")),i.add(g);let m=Array.from({length:y},()=>({t:0,p:jt(),v:jt(),d:0,g:0})),E=0,M=new lt().makeScale(0,0,0);for(let T=0;T<y;T++)g.setMatrixAt(T,M);let b=[new Le(3.2,2.2,.9),new Le(3.4,.7,.3)];h.mermi=(T,H,V,G)=>{let _=m[E];_.t=1.7,_.p.copy(T),_.v.copy(H),_.g=V,_.d=G?1:0,g.setColorAt(E,b[_.d]),g.instanceColor.needsUpdate=!0,E=(E+1)%y,G||h.atis++};let C=Zs([Bn(.13,.13,2.8,0,0,0,"#d8dadb",10,Math.PI/2),(()=>{let T=new Qi(.13,.5,10);return T.rotateX(Math.PI/2),T.translate(0,0,1.65),is(T,"#4a4d50")})(),zt(.95,.03,.4,0,0,-1.2,"#b9bcbe"),zt(.03,.95,.4,0,0,-1.2,"#b9bcbe"),zt(.6,.03,.3,0,0,.5,"#b9bcbe"),zt(.03,.6,.3,0,0,.5,"#b9bcbe")]),R=(()=>{let T=new Ia([[0,-1.3],[.12,-1.25],[.2,-.7],[.23,0],[.2,.7],[.1,1.15],[0,1.3]].map(H=>new be(...H)),14);return T.rotateX(Math.PI/2),Zs([is(T,"#4a5136"),zt(.8,.03,.45,0,0,-1.15,"#3b4130"),zt(.03,.8,.45,0,0,-1.15,"#3b4130"),Bn(.235,.235,.1,0,0,.55,"#d8b13a",14,Math.PI/2)])})(),L=(T,H)=>Array.from({length:H},()=>{let V=new Oe(T,s);return V.visible=!1,i.add(V),V}),W=L(C,22),w=L(R,14),I=T=>T.find(H=>!H.visible);h.fuzeAt=(T,H,V,G,_,Z={})=>{let Q=I(W);if(!Q)return null;Q.visible=!0;let oe={m:Q,p:T.clone(),d:V.clone().normalize(),s:Math.max(H,110),h:G,dusman:_,t:0,om:Z.om||9,mx:Z.mx||430,don:Z.don||1.5,guc:Z.guc||70,r:Z.r||9,dm:0};return l.push(oe),t.cal("fuze",_?T:null,_?.8:1),oe},h.bombaAt=(T,H,V=150)=>{let G=I(w);G&&(G.visible=!0,G.scale.setScalar(1.25),c.push({m:G,p:T.clone(),v:H.clone(),guc:V}),t.cal("birak"))},h.flareAt=T=>{for(let H of[-1,1])for(let V=0;V<3;V++)u.push({p:T.pos.clone().addScaledVector(T.f,-4),v:T.f.clone().multiplyScalar(T.spd*.55).addScaledVector(T.sag,H*(16+V*9)).add(jt(0,-6-V*5,0)),t:2.6+V*.2});t.cal("flare");for(let H of l)H.h===T&&!H.kandi&&H.p.distanceTo(T.pos)<1500&&kt()<(H.t<.8?.5:.88)&&(H.kandi=1,H.h={pos:u[u.length-1].p})},h.carp=(T,H)=>{let V=h.oyuncu?T.distanceTo(h.oyuncu.pos):500;h.sars=Math.max(h.sars,Be(1.2-V/(260*H))*Math.min(H,2)*.5)},h.patlat=(T,H)=>{n.patla(T,H),t.cal("patlama",T,Math.min(1.4,.6+H*.3)),h.carp(T,H)},h.yerHedef=(T,H,V,G={})=>{a[T]??=Zs(Ux[T]());let _=Nx[T],Z=new Oe(a[T],s),Q=T==="gemi"?0:Jt(H,V)-.15;Z.position.set(H,Q,V),Z.rotation.y=G.don??kt()*6.28,i.add(Z);let oe={tur:T,ad:G.ad||_.ad,can:_.can,mc:_.can,r:_.r,p:_.p,b:_.b||1.5,m:Z,pos:jt(H,Q+3,V),vel:jt(),yer:1,ana:G.ana!==!1,olu:0,at:2+kt()*3,s:0,git:G.git,menzil:G.menzil};if(T==="radar"){let Ee=new Oe(a.canak??=(()=>{let ye=new hi(4.6,18,8,0,6.29,0,.75);ye.rotateX(Math.PI/2),ye.scale(1.3,.8,1),ye.translate(0,0,-4.2);let Ne=ye.clone();return is(ye,"#7b8270")})(),J);Ee.position.y=11.5,Z.add(Ee),oe.canak=Ee}return o.push(oe),oe};let J=new en({vertexColors:!0,roughness:.7,side:Zt});h.dusmanUcak=(T,H,V={})=>{let G={ad:V.ad||"D\xFC\u015Fman",v0:V.v||165,mn:85,mx:(V.v||165)*1.25,ab:40,rr:V.rr||2.6,pr:V.pr||.72},_=new er(G);_.koy(H.x,H.y,H.z,V.yaw??Math.PI);let Z=new Oe(f[T],r);Z.castShadow=!1,i.add(Z);let Q=Object.assign(_,{tur:"ucak",ad:G.ad,can:V.can||60,mc:V.can||60,r:V.r||9,p:V.p||500,b:1.8,m:Z,vel:jt(),ana:V.ana!==!1,olu:0,at:2+kt()*2,fz:6+kt()*6,hal:"gel",ht:0,ust2:V.ust,flr:V.flare||0,isb:V.isabet||.5,ofs:jt(dt(60),dt(30),dt(60))});return Z.quaternion.copy(_.q),Z.position.copy(_.pos),o.push(Q),Q},h.vur=(T,H,V)=>{if(!T.olu){if(T===h.oyuncu){h.olay("yara",H,V);return}if(T.can-=H,T.son=1,T.can<=0){if(T.olu=.001,T.tur==="ucak")h.patlat(T.pos,1.3),T.dus=jt(dt(1.5),dt(1),2+kt()*3);else if(T.m.material=d,T.canak&&(T.canak.material=d),T.m.scale.y=.55,h.patlat(T.pos,T.b),T.b>2)for(let G=1;G<5;G++)he.push({t:.25*G+kt()*.2,p:T.pos.clone().add(jt(dt(14),kt()*8,dt(14))),s:1.3+kt()});if(V!=="ben"&&V!=="zincir")return h.olay("oldu",T,!1);h.puan+=T.p,h.olay("oldu",T,!0)}else V==="ben"&&h.olay("isabet",T)}};let te=(T,H,V,G)=>{for(let _ of o){if(_.olu)continue;let Z=_.pos.distanceTo(T)-_.r;Z<V&&h.vur(_,H*Be(1-Z/V*.75),G)}},he=[];h.temizle=()=>{for(let T of o)i.remove(T.m);o.length=0;for(let T of[l,c]){for(let H of T)H.m.visible=!1;T.length=0}u.length=0,he.length=0;for(let T of m)T.t=0;n.temiz(),h.puan=h.isabet=h.atis=0,h.sars=0},h.dusus=(T,H,V)=>{let G=Xn.copy(T),_=Rs.copy(H);for(let Z=0;Z<120;Z++)if(G.addScaledVector(_,.12),_.y-=9.81*.12,G.y<Jt(G.x,G.z))return V.copy(G);return null};let B=(T,H,V,G)=>{let _=Xu.copy(H).sub(T).length()/G;return Xu.copy(H).addScaledVector(V,_)};h.onle=B;let q=(T,H,V)=>{let G=h.oyuncu;if(T.m.visible=!0,T.canak&&!T.olu&&(T.canak.rotation.y=V*1.4),T.olu){T.olu+=H,T.tur==="ucak"?T.bit?T.m.visible=!1:(T.vel.y-=14*H,T.pos.addScaledVector(T.vel,H),T.don(vl,T.dus.z*H),T.don(jt(1,0,0),.35*H),T.m.position.copy(T.pos),T.m.quaternion.copy(T.q),(T.d2=(T.d2||0)+H)>.03&&(T.d2=0,n.duman(T.pos,1.7,.07,2.8),n.ekle(T.pos.x,T.pos.y,T.pos.z,dt(4),dt(4),dt(4),.4,2.4,3,1,.5,.12,1)),(T.pos.y<Jt(T.pos.x,T.pos.z)||T.olu>9)&&(T.bit=1,T.m.visible=!1,h.patlat(T.pos,1.6))):T.olu<40&&(T.d2=(T.d2||0)+H)>.13&&T.pos.distanceTo(G.pos)<4500&&(T.d2=0,n.duman(T.pos,3.2*Math.min(T.b,2),.06,4.5,jt(3,11,1)),T.olu<16&&n.ekle(T.pos.x+dt(4),T.pos.y-1,T.pos.z+dt(4),0,7,0,.7,3.5,4,1,.5,.12,1));return}if(T.can<T.mc*.5&&T.tur==="ucak"&&(T.d2=(T.d2||0)+H)>.05&&(T.d2=0,n.duman(T.pos,.9,.18,1.6)),G.olu||h.sessiz)return;let _=T.pos.distanceTo(G.pos);if(T.at-=H,T.tur==="ucak"){T.ht-=H,T.fz-=H;let Q=Jt(T.pos.x+T.f.x*260,T.pos.z+T.f.z*260),oe=Xn,Ee=1,ye=Rs.copy(G.pos).sub(T.pos).normalize().dot(T.f),Ne=_<700&&Rs.dot(G.f)>.9;T.ht<=0&&(T.ht=1.5+kt()*2.2,T.hal=Ne&&kt()<.75?"kac":_<130?"uzak":"gel",T.kv=jt(dt(1),dt(.55),dt(1)).normalize(),T.ofs.set(dt(1),dt(1),dt(1)).multiplyScalar(_*.05*(1.2-T.isb))),T.hal==="gel"?oe.copy(B(T.pos,G.pos,G.vel,_<900?850:400)).add(T.ofs).sub(T.pos):T.hal==="kac"?oe.copy(T.f).multiplyScalar(.5).add(T.kv):oe.copy(T.f).add(jt(T.kv.x*.4,.35,T.kv.z*.4)),oe.normalize();let Qe=T.pos.y-Math.max(Q,Jt(T.pos.x,T.pos.z));Qe<130&&(oe.y=Math.max(oe.y,.25+(130-Qe)*.012)),T.pos.y>1150&&(oe.y=Math.min(oe.y,-.2));let We=h.hedef.find(ee=>ee!==T&&ee.tur==="ucak"&&!ee.olu&&ee.pos.distanceTo(T.pos)<45);if(We&&oe.addScaledVector(Rs.copy(T.pos).sub(We.pos).normalize(),.4),T.yonel(oe.normalize(),1),T.c.thr=_>1100?1:_<260?.45:.75,T.c.ab=_>1900||T.hal==="kac"&&T.ust2,T.adim(H,!1),T.hal==="gel"&&_<820&&ye>.985&&T.at<=0){T.sa=(T.sa||0)+1,T.at=T.sa%14?.075:1.6+kt()*1.6/h.zor;let ee=Rs.copy(B(T.pos,G.pos,G.vel,900)).sub(T.pos).normalize().add(jt(dt(.022),dt(.022),dt(.022)).multiplyScalar(1.5-T.isb)).normalize();h.mermi(Xu.copy(T.pos).addScaledVector(T.f,7),ee.multiplyScalar(900),4.5*h.zor,!0),T.sa%3===1&&t.cal("top2",T.pos,.7)}if(T.fz<=0&&_<2e3&&_>450&&ye>.93&&!h.fuze.some(ee=>ee.h===G)&&(T.fz=(T.ust2?8:14)/h.zor+kt()*7,h.fuzeAt(T.pos,T.spd,T.f,G,!0,{don:T.ust2?1.35:1.1,mx:360,guc:34*h.zor,om:8})),T.flr>0&&l.some(ee=>ee.h===T&&ee.p.distanceTo(T.pos)<500)&&kt()<H*3&&(T.flr--,h.flareAt(T)),T.vel.copy(T.f).multiplyScalar(T.spd),T.m.position.copy(T.pos),T.m.quaternion.copy(T.q),T.pos.y<Jt(T.pos.x,T.pos.z)+2&&h.vur(T,999,"yer"),T.c.ab&&(T.iz=(T.iz||0)+H)>.02){T.iz=0;let ee=Rs.copy(T.pos).addScaledVector(T.f,-8);n.ekle(ee.x,ee.y,ee.z,0,0,0,.12,1.2,.5,1,.5,.2,1)}return}if(T.git&&T.tur==="gemi"){let Q=T.pos.z+T.git*H,oe=An(Q),Ee=An(Q+20)-oe;T.vel.set((oe-T.pos.x)/Math.max(H,.001),0,T.git),T.pos.set(oe,3,Q),T.m.position.set(oe,0,Q),T.m.rotation.y=Math.atan2(Ee,20),(T.kp=(T.kp||0)+H)>.06&&(T.kp=0,n.ekle(oe-Math.sin(T.m.rotation.y)*23,.6,Q-23,0,1,-2,2.2,2.5,7,.75,.8,.85,0))}else T.git&&(T.pos.addScaledVector(T.vel,H),T.vel.set(Math.sin(T.m.rotation.y),0,Math.cos(T.m.rotation.y)).multiplyScalar(T.git),T.pos.y=(T.tur==="gemi"?0:Jt(T.pos.x,T.pos.z))+3,T.m.position.copy(T.pos),T.m.position.y-=3.1);let Z=G.pos.y-Jt(G.pos.x,G.pos.z);if(T.tur==="sam"){let Q=T.menzil||2300;if(_<Q&&_>350&&Z>45){if(T.s+=H,T.s>2.2/h.zor&&T.at<=0&&l.filter(oe=>oe.h===G).length<2){T.at=(7+kt()*4)/h.zor,T.s=0;let oe=T.pos.clone().add(jt(0,3,0));h.fuzeAt(oe,120,Xn.copy(G.pos).sub(oe).normalize().add(jt(0,.6,0)),G,!0,{don:1.15,mx:390,guc:38*h.zor,om:10});for(let Ee=0;Ee<14;Ee++)n.duman(oe,1.6,.6,2)}}else T.s=Math.max(0,T.s-H)}if((T.tur==="aaa"||T.tur==="gemi")&&_<1050&&T.at<=0){T.sa=(T.sa||0)+1,T.at=T.sa%18?.11:1.8+kt()*1.2;let Q=Xn.copy(T.pos).add(jt(0,2,0)),oe=B(Q,G.pos,G.vel,620).clone().sub(Q).normalize().add(jt(dt(.035),dt(.035),dt(.035))).normalize();h.mermi(Q,oe.multiplyScalar(620),4*h.zor,!0),T.sa%3===1&&t.cal("top2",T.pos,.6)}},Y=jt(),K=jt();return h.guncelle=(T,H)=>{let V=h.oyuncu;for(let G of o)q(G,T,H);for(let G=0;G<y;G++){let _=m[G];if(_.t<=0)continue;_.t-=T,K.copy(_.p),_.p.addScaledVector(_.v,T);let Z=_.t<=0,Q=(oe,Ee)=>{Y.copy(_.p).sub(K);let ye=Y.lengthSq()||1,Ne=Be(Xn.copy(oe).sub(K).dot(Y)/ye);return Xn.copy(K).addScaledVector(Y,Ne).distanceToSquared(oe)<Ee*Ee};if(!Z){if(_.d)!V.olu&&Q(V.pos,5.5)&&(h.vur(V,_.g,"top"),n.kivilcim(V.pos,4),Z=!0);else for(let oe of o)if(!oe.olu&&Q(oe.pos,oe.r*(oe.yer?.85:1.15))){h.isabet++,h.vur(oe,_.g,"ben"),n.kivilcim(_.p.lerp(oe.pos,.6),5),Z=!0;break}}!Z&&_.p.y<Jt(_.p.x,_.p.z)&&(n.toz(_.p),Z=!0),Z?(_.t=0,g.setMatrixAt(G,M)):g.setMatrixAt(G,Rd.compose(_.p,Ix.setFromUnitVectors(vl,Xn.copy(_.v).normalize()),Rs.set(1,1,1)))}g.instanceMatrix.needsUpdate=!0;for(let G=l.length;G--;){let _=l[G];_.t+=T,_.s=Math.min(_.mx,_.s+260*T);let Z=_.t>_.om,Q=1e9;if(_.h&&!_.h.olu&&_.t>.18){let ye=_.h.vel||Rs.set(0,0,0);Xn.copy(B(_.p,_.h.pos,ye,_.s)).sub(_.p).normalize();let Ne=Math.acos(Be(Xn.dot(_.d),-1,1)),Qe=_.don*T;Ne>.001&&_.d.lerp(Xn,Math.min(1,Qe/Ne)).normalize(),Ne>1.9&&_.dusman&&(_.h=null)}K.copy(_.p),_.p.addScaledVector(_.d,_.s*T),Y.copy(_.p).sub(K);let oe=ye=>{let Ne=Be(Xn.copy(ye).sub(K).dot(Y)/(Y.lengthSq()||1));return Xn.copy(K).addScaledVector(Y,Ne).distanceTo(ye)};if(_.dusman)!V.olu&&_.h===V&&(Q=oe(V.pos))<_.r&&(h.vur(V,_.guc,"fuze"),Z=!0);else if(_.t>.15){for(let ye of o)if(!ye.olu&&oe(ye.pos)<ye.r+_.r*.6){_.p.copy(ye.pos),h.vur(ye,_.guc,"ben"),te(_.p,_.guc*.5,14,"ben"),Z=!0;break}}if(!Z&&_.p.y<Jt(_.p.x,_.p.z)&&(Z=!0,_.dusman||te(_.p,_.guc*.7,16,"ben")),Z){_.m.visible=!1,l.splice(G,1),h.patlat(_.p,.75);continue}_.m.position.copy(_.p),_.m.quaternion.setFromUnitVectors(vl,_.d),_.dm+=T;let Ee=_.t<4?.014:.03;for(;_.dm>Ee;){_.dm-=Ee;let ye=kt();n.duman(Xn.copy(_.p).addScaledVector(_.d,-2-ye*_.s*Ee),.75,.72,1.9)}n.ekle(_.p.x-_.d.x*2,_.p.y-_.d.y*2,_.p.z-_.d.z*2,0,0,0,.07,1.5,0,1,.7,.3,1)}for(let G=c.length;G--;){let _=c[G];_.v.y-=9.81*T,_.p.addScaledVector(_.v,T),_.m.position.copy(_.p),_.m.quaternion.setFromUnitVectors(vl,Xn.copy(_.v).normalize());let Z=Jt(_.p.x,_.p.z);(_.p.y<Z+.5||o.some(Q=>Q.yer&&!Q.olu&&Q.pos.distanceTo(_.p)<Q.r*.7))&&(_.p.y=Math.max(_.p.y,Z),_.m.visible=!1,c.splice(G,1),h.patlat(_.p,2.1),te(_.p,_.guc,38,"ben"))}for(let G=u.length;G--;){let _=u[G];if(_.t-=T,_.t<=0){u.splice(G,1);continue}_.v.multiplyScalar(1-T*.9),_.v.y-=12*T,_.p.addScaledVector(_.v,T),n.ekle(_.p.x,_.p.y,_.p.z,0,0,0,.1,2.6,0,1,.75,.45,1),kt()<T*45&&n.duman(_.p,.6,.7,1.3)}for(let G=he.length;G--;){let _=he[G];_.t-=T,_.t<=0&&(he.splice(G,1),h.patlat(_.p,_.s))}h.sars*=Math.exp(-T*3)},h}function Ld(){let i=null,e,t,n={},s,r,a,o,l=null,c=!1,u=null,f={},h=(b,C)=>{let R=i.sampleRate*b|0,L=i.createBuffer(1,R,i.sampleRate),W=L.getChannelData(0);return C(W,R,i.sampleRate),L},d=b=>{let C=0;return R=>C+=(R-C)*b},y=()=>Math.random()*2-1,x=(b,C)=>{let R=0;for(let L of b)R=Math.max(R,Math.abs(L));for(let L=0;L<b.length;L++)b[L]*=C/R},g=(b,C)=>{let R=C*.12|0;for(let L=0;L<R;L++){let W=L/R;b[L]=b[L]*Math.sqrt(W)+b[C-R+L]*Math.sqrt(1-W)}return C-R};function m(){i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain();let b=i.createDynamicsCompressor();b.threshold.value=-16,b.ratio.value=5,e.connect(b).connect(i.destination),e.gain.value=.8;let C=(B,q,Y)=>{let K=1-Math.exp(-6.283*Y/q),T=d(K),H=d(K);for(let V=0;V<B.length;V++)B[V]=H(T(B[V]))};n.jet=h(4,(B,q,Y)=>{let K=d(.012),T=d(.05),H=d(.22),V=0;for(let G=0;G<q;G++){let _=y(),Z=K(_)*6,Q=(T(_)-Z*.1)*1.5,oe=(_-H(_))*.07;V=V*.9995+y()*5e-4,B[G]=Z*(1+.3*Math.sin(G/Y*6.283*31+V*300))+Q+oe}x(B,.8)}),n.tiz=h(3,(B,q,Y)=>{let K=0,T=0;for(let H of[2350,3120]){K=T=0;let V=.9975,G=2*V*Math.cos(6.283*H/Y);for(let _=0;_<q;_++){let Z=y()*.02+G*K-V*V*T;T=K,K=Z,B[_]+=Z}}x(B,.5)}),n.ab=h(3,(B,q,Y)=>{let K=d(.02),T=d(.09),H=1;for(let V=0;V<q;V++){V%180===0&&(H=.45+Math.random()*1.1);let G=y();B[V]=(K(G)*5+T(G)*1.4)*(.6+.4*H)}x(B,.9)}),n.ruz=h(4,(B,q,Y)=>{let K=d(.09),T=d(.5);for(let H=0;H<q;H++){let V=y(),G=K(V);B[H]=(T(V)-G)*(.75+.25*Math.sin(H/q*6.283*3))}x(B,.6)}),n.perv=h(2,(B,q,Y)=>{let K=d(.06);for(let T=0;T<q;T++){let H=T/Y*92%1,V=Math.exp(-H*5)*Math.sin(H*18);B[T]=V*.8+K(y())*1.2*(.6+.4*V)}x(B,.8)}),n.top=h(.32,(B,q,Y)=>{let K=d(.35),T=d(.05);for(let H=0;H<q;H++){let V=H/Y,G=y();B[H]=K(G)*Math.exp(-V*38)*1.4+T(G)*5*Math.exp(-V*16)+Math.sin(6.283*(95-160*V)*V)*Math.exp(-V*22)*.9}x(B,.9)}),n.fuze=h(2.2,(B,q,Y)=>{let K=d(.16),T=d(.02);for(let H=0;H<q;H++){let V=H/Y,G=y();B[H]=(K(G)*1.6+T(G)*4)*Math.min(1,V*30)*Math.exp(-V*1.7)+(V<.05?y()*.6:0)}x(B,.9)});let R=(B,q)=>h(B,(Y,K,T)=>{let H=d(.02*q),V=d(.12*q),G=d(.004),_=0;for(let Z=0;Z<K;Z++){let Q=Z/T,oe=y();Math.random()<.0016*Math.exp(-Q*1.2)&&(_=1),_*=.996,Y[Z]=H(oe)*7*Math.exp(-Q*2.1)+V(oe)*2.4*Math.exp(-Q*7)+G(oe)*16*Math.exp(-Q*1.1)+y()*_*.16*Math.exp(-Q)+Math.sin(6.283*(62-22*Math.min(Q,1))*Q)*Math.exp(-Q*4)*1.1,Y[Z]=Math.tanh(Y[Z]*1.5)}x(Y,.95)});n.pat=[R(3,1),R(3.4,.7),R(2.6,1.4)],n.vurus=h(.4,(B,q,Y)=>{let K=d(.25);for(let T=0;T<q;T++){let H=T/Y;B[T]=K(y())*Math.exp(-H*24)*1.5+(Math.sin(6.283*523*H)+.6*Math.sin(6.283*1187*H))*Math.exp(-H*19)*.16}x(B,.8)}),n.birak=h(.35,(B,q,Y)=>{let K=d(.12);for(let T=0;T<q;T++){let H=T/Y;B[T]=K(y())*(Math.exp(-H*60)+.6*Math.exp(-Math.abs(H-.07)*70))}x(B,.6)}),n.flare=h(.9,(B,q,Y)=>{let K=d(.4),T=d(.05);for(let H=0;H<q;H++){let V=H/Y,G=y();B[H]=T(G)*5*Math.exp(-V*26)+(G-K(G))*.5*Math.exp(-V*4)}x(B,.7)});let L=(B,q,Y)=>h(q,(K,T,H)=>{for(let V=0;V<T;V++){let G=V/H,_=Math.min(1,G*300,(q-G)*300)*(G<Y?1:0);K[V]=(Math.sin(6.283*B*G)+.25*Math.sin(6.283*B*3*G))*_*.3}});n.kilit=L(880,.09,.08),n.kilitli=L(1180,.14,.13),n.uyari=L(1450,.1,.06),n.kapi=L(660,.22,.2);let W=(B,q)=>{let Y=i.createBufferSource();Y.buffer=B,Y.loop=!0;let K=g(B.getChannelData(0),B.length);Y.loopEnd=K/i.sampleRate;let T=i.createGain();T.gain.value=0;let H=i.createBiquadFilter();return H.type="lowpass",H.frequency.value=q,Y.connect(H).connect(T).connect(e),Y.start(),{s:Y,k:T,f:H}};s=W(n.jet,1400),s.tiz=W(n.tiz,6e3),s.perv=W(n.perv,1800),a=W(n.ab,1500),r=W(n.ruz,3e3),o=i.createGain();let w=i.createBiquadFilter(),I=i.createBiquadFilter(),J=i.createWaveShaper(),te=new Float32Array(257);for(let B=0;B<257;B++){let q=B/128-1;te[B]=Math.tanh(q*2.2)}J.curve=te,w.type="highpass",w.frequency.value=380,I.type="lowpass",I.frequency.value=3300,o.gain.value=1.5;let he=i.createGain();he.gain.value=.9,o.connect(w).connect(I).connect(J).connect(he).connect(e)}let E=(b,C,R=1)=>{if(!i||c||i.state!=="running")return;let L=n[{patlama:"pat",top2:"top"}[b]||b],W=Array.isArray(L)?L[Math.random()*L.length|0]:L;if(!W)return;let w=R,I=2e4,J=0,te=0;if(C&&l){let K=C.distanceTo(l.position);w*=1/(1+Math.pow(K/(b==="patlama"?320:150),1.35)),I=Be(2e4*Math.exp(-K/700),420,2e4),J=Math.min(K/1e3,1.6);let T=l.matrixWorld.elements;te=Be(((C.x-T[12])*T[0]+(C.y-T[13])*T[1]+(C.z-T[14])*T[2])/Math.max(K,1),-1,1)*.7}if(w<.015)return;let he=i.createBufferSource(),B=i.createGain(),q=i.createBiquadFilter(),Y=i.createStereoPanner();he.buffer=W,he.playbackRate.value=/kilit|uyari|kapi/.test(b)?1:.9+Math.random()*.2,B.gain.value=w*({top:.42,top2:.3,fuze:.7,patlama:1.15,kilit:.22,kilitli:.25,uyari:.3,kapi:.3}[b]||.7),q.type="lowpass",q.frequency.value=I,Y.pan.value=te,he.connect(q).connect(B).connect(Y).connect(e),he.start(i.currentTime+J)},M=b=>f[b]??=fetch("assets/ses/"+b+".mp3").then(C=>C.ok?C.arrayBuffer():null).catch(()=>null);return{cal:E,yukle:M,set dinleyici(b){l=b},ac(){i||m(),i.resume?.()},get acik(){return!c},sessiz(b){c=b,e&&(e.gain.value=b?0:.8)},dur(){if(i&&s)for(let b of[s,s.tiz,s.perv,a,r])b.k.gain.setTargetAtTime(0,i.currentTime,.12);try{u?.stop()}catch{}u=null},motor(b,C,R){if(!i||!s)return;let L=i.currentTime,W=Be(b.c.thr),w=Be(b.spd/230,0,1.4),I=(J,te)=>J.setTargetAtTime(te,L,.12);I(s.k.gain,C?.05:.13+.13*W),I(s.s.playbackRate,.7+.45*W),I(s.f.frequency,(R?500:900)+1500*W),I(s.tiz.k.gain,C?0:.018+.02*W),I(s.tiz.s.playbackRate,.62+.4*W),I(s.perv.k.gain,C?.17+.1*W:0),I(s.perv.s.playbackRate,.72+.45*W),I(a.k.gain,b.c.ab&&!C?.34:0),I(r.k.gain,.03+.12*w*w+Math.max(0,b.g-3)*.022),I(r.s.playbackRate,.6+.5*w)},async soyle(b){if(!i||c)return 0;let C=await M(b);if(!C)return 0;let R=n["s_"+b];if(!R)try{R=n["s_"+b]=await i.decodeAudioData(C.slice(0))}catch{return 0}try{u?.stop()}catch{}return u=i.createBufferSource(),u.buffer=R,/^g_/.test(b)&&(u.playbackRate.value=.86),u.connect(o),u.start(),R.duration/u.playbackRate.value}}}var Id={k:["DEFNE","Harek\xE2t odas\u0131"],p:["POYRAZ","Kol arkada\u015F\u0131n"],g:["G\xD6LGE","Kara Filo"]},yl={k_1a:"\u015Eahin, ben harek\xE2t odas\u0131. Nehir boyunca i\u015Faretli halkalardan ge\xE7, u\xE7a\u011Fa \u0131s\u0131n.",k_1b:"G\xFCzel u\xE7u\u015F. \u015Eimdi as\u0131l i\u015F: Kara Filo nehrin k\u0131y\u0131s\u0131na bir g\xF6zc\xFC karakolu kurmu\u015F. Yok et.",k_1c:"Karakol sustu. Eve d\xF6n \u015Eahin, seni bekleyen daha b\xFCy\xFCk bir dosya var.",p_1:"Ben Poyraz, yukar\u0131dan izliyorum. Fena de\u011Filsin \xE7aylak.",k_2a:"\xDC\xE7 radar b\xF6lgeyi kapat\u0131yor. Al\xE7aktan git, tepelerin arkas\u0131nda kal. Y\xFCksek u\xE7arsan seni g\xF6r\xFCrler.",k_2b:"Bir radar gitti. Devam et.",k_2c:"Seni g\xF6rd\xFCler! \u0130ki av u\xE7a\u011F\u0131 kalk\u0131yor.",k_2d:"G\xF6ky\xFCz\xFC k\xF6r oldu. Art\u0131k cephaneli\u011Fe giden yol a\xE7\u0131k.",k_3a:"Hedef cephanelik. B\xFCt\xFCn depolar\u0131 vur. U\xE7aksavarlara dikkat et.",p_3:"Depolar patlay\u0131nca ortal\u0131k kar\u0131\u015Facak. Sak\u0131n arkana bakma, sadece ka\xE7.",k_3b:"B\xFCt\xFCn depolar havaya u\xE7tu! \u015Eahin, hemen \xE7\u0131k oradan. S\u0131n\u0131ra kadar gaz kesme!",k_3c:"F\xFCze geliyor! Fi\u015Fek at ve sert d\xF6n!",k_3d:"S\u0131n\u0131r\u0131 ge\xE7tin. Harika i\u015F \xE7\u0131kard\u0131n.",k_4a:"Kara Filo planlar\u0131 h\xFCcumbotlarla ka\xE7\u0131r\u0131yor. Nehirdeki botlar\u0131 durdur.",k_4b:"Botlar batt\u0131 ama g\xF6ky\xFCz\xFC kalabal\u0131kla\u015Ft\u0131. Av u\xE7aklar\u0131 geliyor.",p_4:"\u015Eahin, sol kanad\u0131nday\u0131m. Birlikte temizleyelim.",g_4:"Demek o u\xE7a\u011F\u0131 sen u\xE7uruyorsun. Yak\u0131nda g\xF6r\xFC\u015Fece\u011Fiz.",k_4c:"Hava temiz. Bu G\xF6lge denen pilotun kim oldu\u011Funu bulaca\u011F\u0131z.",k_5a:"Buras\u0131 ana \xFCs. \xD6nce hava savunmas\u0131n\u0131 sustur, sonra planlar\u0131n sakland\u0131\u011F\u0131 hangar\u0131 vur.",k_5b:"Hangar yok oldu! \xC7al\u0131nan planlar art\u0131k yok.",g_5a:"Hangar\u0131m\u0131 yakt\u0131n. \u015Eimdi benim g\xF6ky\xFCz\xFCmden \xE7\u0131kamazs\u0131n.",g_5b:"Yoruldun mu \u015Eahin? Ben daha yeni ba\u015Fl\u0131yorum.",g_5c:"Bu kopya... seninki kadar iyi de\u011Filmi\u015F...",k_5c:"G\xF6lge d\xFC\u015Ft\xFC! Kara Filo bitti. Eve ho\u015F geldin \u015Eahin.",k_can:"\u015Eahin, a\u011F\u0131r hasar ald\u0131n! Biraz geri \xE7ekil.",k_vur:"Hedef vuruldu.",k_dus:"D\xFC\u015Fman u\xE7a\u011F\u0131 d\xFC\u015Ft\xFC!"},tr=(i,e,t=300)=>[An(i)+e*t,i],ki=[{ad:"Nehir devriyesi",saat:"gunduz",ozet:"Kara Filo adl\u0131 paral\u0131 hava \xE7etesi u\xE7ak planlar\u0131n\u0131 \xE7ald\u0131 ve kendi kopyalar\u0131n\u0131 yap\u0131yor. \u0130lk izleri nehrin k\u0131y\u0131s\u0131nda bulundu.",duz:[[...tr(6900,1),120,14]],adim:[{t:"halka",n:6,m:"Halkalardan ge\xE7",s:["k_1a","p_1"],z:0},{t:"vur",m:"G\xF6zc\xFC karakolunu yok et",s:["k_1b"],z:4600,h:[["kule",0,10],["kamyon",-45,-25],["kamyon",-20,-50],["tank",48,20],["radar",-20,62]].map(i=>[...i])}],son:"k_1c"},{ad:"K\xF6r nokta",saat:"safak",ozet:"Cephaneli\u011Fe giden yolu \xFC\xE7 radar koruyor. Sisin alt\u0131ndan, tepelerin aras\u0131ndan ge\xE7ip hepsini sustur.",duz:[[...tr(4200,-1),90,16],[...tr(6600,1),90,18],[...tr(9200,-1),100,16]],adim:[{t:"vur",m:"\xDC\xE7 radar\u0131 yok et",s:["k_2a"],z:0,irtifa:150,h:[["radar",0,0,{d:0}],["aaa",42,-30,{d:0,ana:!1}],["radar",0,0,{d:1}],["aaa",-45,-20,{d:1,ana:!1}],["kamyon",30,30,{d:1,ana:!1}],["radar",0,0,{d:2}],["sam",55,10,{d:2,ana:!1}],["aaa",-48,-30,{d:2,ana:!1}]]}],son:"k_2d"},{ad:"Cephanelik",saat:"aksam",ozet:"B\xFCt\xFCn bombalar tek vadide duruyor. Hepsini havaya u\xE7ur, sonra d\xFC\u015Fman b\xF6lgesinden sa\u011F \xE7\u0131k.",duz:[[...tr(5600,1,380),190,18]],adim:[{t:"vur",m:"Cephaneli\u011Fi yok et",s:["k_3a","p_3"],z:0,h:[["depo",-70,-30,{don:.3}],["depo",-10,-50,{don:0}],["depo",50,-20,{don:-.3}],["depo",0,50,{don:1.6}],["tank",90,40,{ana:!1}],["tank",108,58,{ana:!1}],["kamyon",-40,20,{ana:!1}],["kamyon",-52,40,{ana:!1}],["aaa",-125,-60,{ana:!1}],["aaa",120,-70,{ana:!1}],["sam",-90,110,{ana:!1}]]},{t:"kac",m:"S\u0131n\u0131ra ka\xE7",s:["k_3b"],z:5600,yol:10500,av:2}],son:"k_3d"},{ad:"K\u0131z\u0131l g\xF6ky\xFCz\xFC",saat:"gunduz",ozet:"Kara Filo elindeki planlar\u0131 nehirden ka\xE7\u0131r\u0131yor. Botlar\u0131 bat\u0131r, sonra gelen av u\xE7aklar\u0131n\u0131 kar\u015F\u0131la.",duz:[],adim:[{t:"vur",m:"\xDC\xE7 h\xFCcumbotu bat\u0131r",s:["k_4a"],z:0,h:[["gemi",0,0,{nz:3300,git:9}],["gemi",0,0,{nz:4300,git:9}],["gemi",0,0,{nz:5400,git:9}]]},{t:"hava",m:"Av u\xE7aklar\u0131n\u0131 d\xFC\u015F\xFCr",s:["k_4b","p_4"],z:5200,dalga:[2,3,4],orta:"g_4",dost:1}],son:"k_4c"},{ad:"G\xF6lge",saat:"gece",ozet:"Ana \xFCs bulundu. Hava savunmas\u0131n\u0131 k\u0131r, planlar\u0131n hangar\u0131n\u0131 yak ve filonun as pilotu G\xF6lge ile y\xFCzle\u015F.",duz:[[...tr(6200,-1,420),230,20],[...tr(4300,1),80,16]],adim:[{t:"vur",m:"Hava savunmas\u0131n\u0131 sustur",s:["k_5a"],z:0,h:[["sam",0,0,{d:1}],["aaa",-40,30,{d:1}],["sam",-150,-90],["sam",140,120],["aaa",120,-120],["aaa",-120,110],["hangar",0,40,{don:3.14,ana:!1,ust:1}],["kule",-60,-40,{ana:!1}],["tank",80,20,{ana:!1}],["tank",96,38,{ana:!1}],["kamyon",30,-50,{ana:!1}],["kamyon",44,-62,{ana:!1}]]},{t:"vur",m:"Plan hangar\u0131n\u0131 vur",s:[],z:3600,h:[["hangar",0,40,{don:3.14}]]},{t:"hava",m:"G\xF6lge\u2019yi d\xFC\u015F\xFCr",s:["k_5b","g_5a"],z:5400,dalga:[[1,"as"]],boss:1}],son:"k_5c",bitis:"g_5c"}];var Dd=(i,e,t,n,s,r,a)=>{for(let[o,l]of r.entries()){i.fillStyle=l;let c=e*t*a/18;for(let u=0;u<c;u++){let f=Math.floor(n()*e/s),h=Math.floor(n()*t/s),d=6+n()*16|0;for(let y=0;y<d;y++)i.fillRect(f*s,h*s,s*(1+(n()*3|0)),s*(1+(n()*2|0))),f+=(n()*5|0)-2,h+=(n()*5|0)-2}}},qu=(i,e,t,n,s,r=1)=>{for(let a of s){i.fillStyle=a;for(let o=0;o<e*t*.055*r;o++){let l=n()*e,c=n()*t,u=.45+n()*1.25;i.beginPath();for(let f=0;f<=9;f++){let h=f/9*6.283,d=u*(.6+n()*.7);i[f?"lineTo":"moveTo"](l+Math.cos(h)*d*1.35,c+Math.sin(h)*d)}i.fill()}}},zx=(i,e,t,n)=>{i.fillStyle="#14100c";for(let s=.3;s<t;s+=.62)for(let r=0;r<e/2.2;r++){let a=r*2.2+n()*1.6,o=.8+n()*1.3,l=.07+n()*.13;i.beginPath(),i.moveTo(a,s),i.quadraticCurveTo(a+o*.5,s-.3-n()*.3,a+o,s+.12-n()*.3),i.quadraticCurveTo(a+o*.5,s-.3+l*2.4,a,s),i.fill()}},ss=[{ad:"Fabrika",r:["#8b959b","#5b646a"],sk:null},{ad:"Dijital gece",r:["#2e343a","#0e1114"],sk:{c:"#343b42",c2:"#23292e",f16:["#4a535b","#343b42","#23292e"],yazi:"#c9d0d4",desen:(i,e,t,n)=>Dd(i,e,t,n,.17,["#22272c","#4b545c","#15181b"],1)}},{ad:"\xC7\xF6l",r:["#c2a273","#7d6040"],sk:{c:"#c0a276",c2:"#a5865a",f16:["#cfb78e","#c0a276","#a5865a"],desen:(i,e,t,n)=>qu(i,e,t,n,["#8f7048","#6d553a"],.9)}},{ad:"Orman",r:["#5a6338","#33291c"],sk:{c:"#6b7246",c2:"#4b5230",f16:["#7f865c","#6b7246","#4b5230"],yazi:"#14160f",desen:(i,e,t,n)=>qu(i,e,t,n,["#3b452a","#4d3c28","#252a1c"],.9)}},{ad:"Arktik",r:["#eef2f4","#8ba0ae"],sk:{c:"#e6ebee",c2:"#ccd5da",f16:["#eef2f4","#dfe6ea","#c3ced5"],desen:(i,e,t,n)=>Dd(i,e,t,n,.2,["#a9bac5","#7f94a2","#ffffff"],.8)}},{ad:"Mavi deniz",r:["#4d7fa3","#1f3b57"],sk:{c:"#5f8dad",c2:"#3f6a8a",f16:["#86aac2","#5f8dad","#3f6a8a"],yazi:"#0d1a26",desen:(i,e,t,n)=>qu(i,e,t,n,["#2c5272","#1f3b57","#7ba5c0"],.8)}},{ad:"Ay y\u0131ld\u0131z",r:["#c8102e","#f3f1ec"],sk:{c:"#bf1029",c2:"#a00c22",f16:["#c8142e","#bf1029","#a00c22"],yazi:"#ffffff",pr:.3,desen:(i,e,t,n)=>{i.fillStyle="#f3f1ec";for(let s=-t;s<e+t;s+=5.2)i.beginPath(),i.moveTo(s,0),i.lineTo(s+.75,0),i.lineTo(s+.75+t*.55,t),i.lineTo(s+t*.55,t),i.fill()}}},{ad:"Kaplan",r:["#e08a1e","#15100b"],sk:{c:"#e0901f",c2:"#b96c12",f16:["#efb354","#e0901f","#c2741a"],yazi:"#fff3dc",pr:.38,desen:zx}},{ad:"Alt\u0131n",r:["#e6bb52","#8a6418"],kilit:3,sk:{c:"#d9a93c",c2:"#a87a1f",f16:["#e6bb52","#d9a93c","#a87a1f"],yazi:"#1a1206",pr:.2,mt:.92}},{ad:"G\xF6lge",r:["#111316","#d0202e"],kilit:5,sk:{c:"#121417",c2:"#0a0b0d",f16:["#191c20","#121417","#0a0b0d"],yazi:"#e02b38",pr:.33,mt:.4,desen:(i,e,t,n)=>{i.fillStyle="#c01826";for(let s=0;s<e*.8;s++){let r=n()*e,a=n()*t;i.beginPath(),i.moveTo(r,a),i.lineTo(r+.07,a+.4),i.lineTo(r+2.4*(n()-.2),a+2.2+n()),i.fill()}}}}];var Oa=new F,Ud=new F,kx='"JetBrains Mono",ui-monospace,Consolas,monospace';function Nd(i,e,t,n){i.clearRect(0,0,e,t);let s=n.u,r=n.cam,a="#9dffb4",o=n.S,l=Be(Math.min(e/1300,t/700),.72,1.15);if(!s||s.olu||n.sade)return;let c=g=>{Oa.copy(g).applyMatrix4(r.matrixWorldInverse);let m=Oa.z<0;return Oa.applyMatrix4(r.projectionMatrix),[(Oa.x+1)*e/2,(1-Oa.y)*t/2,m]},u=(...g)=>{i.beginPath();for(let m=0;m<g.length;m+=2)i[m?"lineTo":"moveTo"](g[m],g[m+1]);i.stroke()},f=(g,m,E,M=a,b=13,C="center")=>{i.font=`700 ${b*l}px ${kx}`,i.textAlign=C,i.textBaseline="middle",i.fillStyle="rgba(0,0,0,.55)",i.fillText(g,m+1,E+1),i.fillStyle=M,i.fillText(g,m,E)};i.lineWidth=1.7*l,i.lineCap="round";let[h,d,y]=c(Ud.copy(s.pos).addScaledVector(s.f,900));if(y){i.strokeStyle=a;let g=9*l;u(h-g*2,d,h-g*.8,d),u(h+g*.8,d,h+g*2,d),u(h,d-g*2,h,d-g*.8),i.fillStyle=a,i.fillRect(h-1.2,d-1.2,2.4,2.4),i.save(),i.translate(h,d),i.rotate(-s.roll),i.globalAlpha=.55;let m=70*l;u(-m-30*l,0,-34*l,0,-34*l,7*l),u(m+30*l,0,34*l,0,34*l,7*l),i.restore(),i.globalAlpha=.8,f(Math.round(s.spd*3.6),h-215*l,d,a,17,"right"),f("KM/S",h-215*l,d+17*l,a,9,"right"),f(Math.round(s.pos.y-Jt(s.pos.x,s.pos.z)),h+215*l,d,a,17,"left"),f("YERDEN M",h+215*l,d+17*l,a,9,"left"),i.globalAlpha=1}if(n.nisan){let[g,m,E]=c(Ud.copy(s.pos).addScaledVector(n.nisan,900));E&&(i.strokeStyle="#fff",i.globalAlpha=.9,i.beginPath(),i.arc(g,m,13*l,0,7),i.stroke(),i.globalAlpha=1)}let x=(g,m,E,M)=>{let[b,C,R]=c(g);b-=e/2,C-=t/2,R||(b=-b,C=-C);let L=e*.43,W=t*.31,w=Math.max(Math.abs(b)/L,Math.abs(C)/W);if(R&&w<1)return[b+e/2,C+t/2,1];if(M)return[0,0,0];if(!R&&w<1){let te=1/Math.max(w,.01);b*=te,C*=te}else b/=w,C/=w;let I=b+e/2,J=C+t/2;return i.save(),i.translate(I,J),i.rotate(Math.atan2(C,b)),i.fillStyle=m,i.beginPath(),i.moveTo(13*l,0),i.lineTo(-7*l,8*l),i.lineTo(-3*l,0),i.lineTo(-7*l,-8*l),i.fill(),i.restore(),E&&f(E,I,J+20*l,m,11),[I,J,0]};if(o)for(let g of o.hedef){if(g.olu)continue;let m=g.pos.distanceTo(s.pos);if(m>(g.yer?6500:5200)||!g.ana&&g!==n.hedef&&m>(g.tur==="sam"||g.tur==="aaa"?1300:0))continue;let E=g.tur==="ucak"?"#ff6a4d":g.ana?"#ffc24a":"#d8d0bd",M=n.hedef===g,[b,C,R]=x(g.pos,E,g.ana?(m/1e3).toFixed(1)+" km":"",!g.ana);if(!R)continue;let L=Be(g.r*700/m,9,46)*l;i.strokeStyle=E,i.globalAlpha=M?1:.7;let W=L*.4;for(let[w,I]of[[-1,-1],[1,-1],[1,1],[-1,1]])u(b+w*L,C+I*(L-W),b+w*L,C+I*L,b+w*(L-W),C+I*L);if((M||g.tur==="ucak")&&f(M?`${g.ad} ${(m/1e3).toFixed(1)} km`:(m/1e3).toFixed(1),b,C+L+12*l,E,M?12:10),g.can<g.mc&&(i.fillStyle="rgba(0,0,0,.5)",i.fillRect(b-20*l,C-L-10*l,40*l,4*l),i.fillStyle=E,i.fillRect(b-20*l,C-L-10*l,40*l*g.can/g.mc,4*l)),M&&n.kilit>0){let w=(L+12*l)*(1.9-.9*n.kilit),I=n.kilit>=1;i.strokeStyle=I?"#ff3d2e":"#fff",i.lineWidth=(I?2.6:1.6)*l,i.beginPath();for(let J=0;J<4;J++){let te=J*1.571+.785+(1-n.kilit)*2;i.moveTo(b+Math.cos(te-.5)*w,C+Math.sin(te-.5)*w),i.arc(b,C,w,te-.5,te+.5)}i.stroke(),i.lineWidth=1.7*l,I&&f("K\u0130L\u0130T",b,C-L-22*l,"#ff5a45",12)}if(M&&g.tur==="ucak"&&m<1100){let[w,I,J]=c(o.onle(s.pos,g.pos,g.vel,900+s.spd));J&&(i.strokeStyle="#fff",i.globalAlpha=1,i.beginPath(),i.arc(w,I,7*l,0,7),i.stroke(),u(b,C,w,I))}i.globalAlpha=1}if(n.nokta){let g=n.nokta.distanceTo(s.pos),[m,E,M]=x(n.nokta,"#8fd3ff",(g/1e3).toFixed(1)+" km");M&&(i.strokeStyle="#8fd3ff",i.beginPath(),i.moveTo(m,E-14*l),i.lineTo(m+14*l,E),i.lineTo(m,E+14*l),i.lineTo(m-14*l,E),i.closePath(),i.stroke(),f((g/1e3).toFixed(1)+" km",m,E+26*l,"#8fd3ff",12))}if(n.dusus&&n.yakinYer){let[g,m,E]=c(n.dusus);if(E){let M=n.uzerinde;i.strokeStyle=M?"#ff3d2e":"#ffe08a",i.beginPath(),i.arc(g,m,15*l,0,7),i.stroke(),i.fillStyle=i.strokeStyle,i.fillRect(g-2,m-2,4,4),f(M?"\u015E\u0130MD\u0130 BIRAK \xB7 B":"BOMBA",g,m+27*l,i.strokeStyle,M?13:10)}}if(o){let g=1e9;for(let m of o.fuze)if(m.h===s){let E=m.p.distanceTo(s.pos);g=Math.min(g,E);let[M,b,C]=x(m.p,"#ff3d2e",Math.round(E)+" m");C&&(i.strokeStyle="#ff3d2e",i.beginPath(),i.moveTo(M,b-10*l),i.lineTo(M+9*l,b+7*l),i.lineTo(M-9*l,b+7*l),i.closePath(),i.stroke())}n.tehdit=g}if(n.cal>0){i.strokeStyle="#fff",i.globalAlpha=n.cal;let g=6*l,m=14*l;for(let[E,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])u(h+E*g,d+M*g,h+E*m,d+M*m);i.globalAlpha=1}if(o&&n.radar){let g=62*l,m=e-g-24*l,E=t-g-24*l;i.fillStyle="rgba(6,14,10,.55)",i.strokeStyle="rgba(157,255,180,.45)",i.beginPath(),i.arc(m,E,g,0,7),i.fill(),i.stroke(),i.globalAlpha=.5,i.beginPath(),i.arc(m,E,g*.5,0,7),i.stroke(),i.globalAlpha=1,i.fillStyle=a,i.beginPath(),i.moveTo(m,E-6*l),i.lineTo(m+4*l,E+5*l),i.lineTo(m-4*l,E+5*l),i.fill();let M=Math.cos(s.yaw),b=Math.sin(s.yaw),C=(R,L,W)=>{let w=R.x-s.pos.x,I=R.z-s.pos.z,J=w*b+I*M,te=-(w*M-I*b),he=Math.hypot(J,te)/4e3,B=he>1?1/he:1;i.fillStyle=L,i.fillRect(m+te/4e3*g*B-W/2,E-J/4e3*g*B-W/2,W,W)};for(let R of o.hedef)R.olu||C(R.pos,R.tur==="ucak"?"#ff6a4d":R.ana?"#ffc24a":"#a39c8b",(R.ana?5:3.5)*l);for(let R of o.fuze)R.h===s&&C(R.p,"#ff3d2e",4*l);n.nokta&&C(n.nokta,"#8fd3ff",6*l)}}var yt=i=>document.querySelector(i),Cs=new URLSearchParams(location.search),sn=(i=0,e=0,t=0)=>new F(i,e,t),ea=matchMedia("(max-width:820px),(pointer:coarse)").matches,nr=matchMedia("(pointer:coarse)").matches||Cs.has("dok"),ta=(i,e)=>{try{let t=localStorage.getItem("sahin-"+i);return t===null?e:JSON.parse(t)}catch{return e}},ir=(i,e)=>{try{localStorage.setItem("sahin-"+i,JSON.stringify(e))}catch{}},zd=["F16",...ni],Ba=i=>document.body.dataset.hal=i,kd=(i,e)=>[...i.children].forEach((t,n)=>t.setAttribute("aria-pressed",e(n))),qn=ta("ucak","F16");Qr[qn]||(qn="F16");var sr=ta("kaplama",{}),Ps=ta("yildiz",[0,0,0,0,0]),wi=Math.min(Ps.filter(Boolean).length,4),rr=ta("mod","gorev"),xl=ta("zor",1),si=ta("saat","aksam");async function Fx(){let i=new Ea({canvas:yt("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Cs.has("test")});i.toneMapping=Ii,i.shadowMap.enabled=!0,i.shadowMap.type=Qo,i.shadowMap.autoUpdate=!1;let e=O=>yt("#bar").style.transform=`scaleX(${O})`,t=()=>new Promise(O=>setTimeout(O,0));await gd(ea,O=>e(O*.4)),e(.45),await t();let n=bd(ea);await n.load,e(.7),await t();let s=new qs,r=new cn(62,1,.5,3e4),a=Ed(s,ea),o=Ld(),l=Pd(s,ea,o);o.dinleyici=r,l.sessiz=!0,s.add(r);let c=(O,v,p)=>{let S=n.kaynak(O).r,A=S.parent;A.remove(S),S.position.set(0,0,0),S.rotation.set(0,0,0);let N=Cd(S,v,p);return A.add(S),N};l.UG.av=c("HURJET","#1b1d21","#b3182b"),e(.78),await t(),l.UG.as=c("KAAN","#0d0e11","#d0202e"),l.UG.dost=c("HURJET","#8f999f","#e9e6e0"),e(.85),await t();let u=new Set,f=O=>O.traverse(v=>v.material&&[].concat(v.material).forEach(p=>{p.isMeshStandardMaterial&&(p.userData.e??=p.envMapIntensity,u.add(p))})),h=new Or(i),d={},y=new qs;{let O=s.children.find(S=>S.geometry?.type==="SphereGeometry"),v=new Oe(O.geometry,O.material);y.add(v);let p=new Oe(new xs(9e3,24).rotateX(-Math.PI/2),new Yt({color:"#2c2f26"}));p.position.y=-900,y.add(p),y.y=p}let x=O=>{if(a.ayarla(O),!d[O]){let v=Ai[O];y.y.material.color.setRGB(...v.l.map((p,S)=>p*.05+v.a[S]*.12)),d[O]=h.fromScene(y,.03,.1,3e4).texture}s.environment=d[O],u.forEach(v=>v.envMapIntensity=v.userData.e*.8)},g=new al(i,new Cn(4,4,{type:Qn,samples:4})),m=new Yr(new be(4,4),.34,.6,1),E=m.setSize.bind(m);m.setSize=(O,v)=>E(Math.round(O*.5),Math.round(v*.5));let M=new qr({uniforms:{tDiffuse:{value:null},uPx:{value:new be},uT:{value:0},uK:{value:0},uY:{value:0},uH:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform vec2 uPx;uniform float uT,uK,uY,uH;vec3 T(vec2 q){vec3 c=texture2D(tDiffuse,q).rgb*1.75;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      void main(){vec2 d=v-.5;vec3 c=T(v),a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y)),lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.28,lo*.93,hi*1.05);
      float r=dot(d,d)*2.2;c*=1.-smoothstep(.3,1.1,r)*(.45+uK*1.5);c*=1.-uK*.45;c=mix(c,vec3(.75,.05,.02),uY*smoothstep(.12,.95,r)*.75);c+=(fract(sin(dot(v*700.,vec2(12.9898,78.233))+uT)*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`});M.material.toneMapped=!1,g.addPass(new ol(s,r)),g.addPass(m),g.addPass(M);let b=i.getContext().getExtension("WEBGL_debug_renderer_info"),C=/Intel|UHD|Iris|Vega/i.test(b?i.getContext().getParameter(b.UNMASKED_RENDERER_WEBGL):""),R=1,L=1,W=Math.min(devicePixelRatio,ea?1.5:2),w=1,I=0,J=Math.max(.6,Math.min(1,W)*.7),te=0,he=yt("#hud"),B=he.getContext("2d"),q=()=>{R=innerWidth,L=innerHeight,i.setPixelRatio(W),i.setSize(R,L,!1),g.setPixelRatio(W),g.setSize(R,L),M.uniforms.uPx.value.set(1/(R*W),1/(L*W));let O=Math.min(devicePixelRatio,1.5);he.width=R*O,he.height=L*O,B.setTransform(O,0,0,O,0,0),r.aspect=R/L},Y=O=>{te=O;let v=O>=3?0:O>=1?2:4;for(let p of[g.renderTarget1,g.renderTarget2])p.samples!==v&&(p.samples=v,p.dispose());m.enabled=O<1,w=[1,2,4,4,6][O],a.gorsel(O<4)};C&&Y(1),q(),addEventListener("resize",q);let K=0,T=0,H=O=>{if(O>.09||document.hidden||(K+=O,++T<30))return;let v=K/T*1e3;K=T=0,v>(te<2?18.2:20)&&(W>J+.01?(W=Math.max(J,W*(v>27?.78:.9)),q()):te<4&&Y(te+1))},V={},G=null,_=new er(Qr.F16),Z=()=>{let O=sr[qn]||0,v=ss[O].sk;qn==="F16"?md(ea,v):n.kapla(qn,v),u.forEach(p=>p.envMapIntensity=p.userData.e*.8)},Q=O=>{if(qn=O,ir("ucak",O),G&&s.remove(G),!V[O]){if(O==="F16"){let p=fl({gear:!1,tanks:!1,bombs:!1,flame:!0});for(let S of[...p.children])S.isLight&&p.remove(S);V[O]=p}else V[O]=n.ucak(O);f(V[O])}G=V[O],G.show(!0),s.add(G);let v=_;_=new er(Qr[O]),_.pos.copy(v.pos),_.q.copy(v.q),_.eksen(),_.vel=sn(),Z(),l.oyuncu=_},oe=[],Ee=0,ye=yt("#telsiz"),Ne=(...O)=>oe.push(...O),Qe=O=>{if(Ee-=O,Ee<=0)if(ye.classList.contains("ac")&&Ee>-.25&&oe.length,oe.length){let v=oe.shift(),p=v[0];ye.dataset.k=p,ye.children[0].textContent=Id[p][0],ye.children[1].textContent=yl[v],ye.classList.add("ac"),Ee=Math.max(2,yl[v].length*.062)+.4,o.soyle(v).then(S=>{S&&(Ee=S+.45)})}else ye.classList.remove("ac")},We=0,it=(O,v=1.6,p=0)=>{let S=yt("#uyari");S.textContent=O,S.className=p?"iyi":"",We=v},ee=(O,v="",p=null)=>{let S=yt("#amac");S.children[0].textContent!==O&&(S.children[0].textContent=O),S.children[1].textContent!==v&&(S.children[1].textContent=v),S.children[2].style.display=p===null?"none":"block",p!==null&&(S.children[2].firstChild.style.transform=`scaleX(${p})`,S.children[2].firstChild.style.background=p>.7?"#f04a2c":"")},tn=(O,v,p,S)=>{ct(),yt("#oBas").textContent=O,yt("#oYazi").textContent=v,yt("#oEk").innerHTML=p||"";let A=yt("#oDug");A.innerHTML="",S.forEach(([N,D],k)=>{let $=document.createElement("button");$.type="button",$.textContent=N,k||($.className="ana"),$.onclick=D,A.append($)}),Ba("orta"),A.firstChild.focus({preventScroll:!0})},Ze='<ul class="pc"><li><b>Fare</b>u\xE7a\u011F\u0131 y\xF6nlendir</li><li><b>Sol t\u0131k</b>top</li><li><b>Sa\u011F t\u0131k</b>kilitli f\xFCze</li><li><b>B</b>bomba b\u0131rak</li><li><b>F</b>fi\u015Fek, f\xFCzeyi \u015Fa\u015F\u0131rt\u0131r</li><li><b>Shift</b>tam gaz</li><li><b>W / S</b>gaz a\xE7, k\u0131s</li><li><b>A / D</b>yat\u0131\u015F</li><li><b>R / T</b>tonoz, takla</li><li><b>C</b>kamera</li></ul><ul class="tel"><li><b>Sol taraf</b>s\xFCr\xFCkle, y\xF6nlendir</li><li><b>Top</b>bas\u0131l\u0131 tut</li><li><b>F\xFCze</b>k\u0131rm\u0131z\u0131 kilitte bas</li><li><b>Fi\u015Fek</b>f\xFCze gelince bas</li></ul>',at='<ul class="pc"><li><b>Fare</b>u\xE7a\u011F\u0131 y\xF6nlendir</li><li><b>Shift</b>tam gaz</li><li><b>W / S</b>gaz a\xE7, k\u0131s</li><li><b>G</b>renkli duman</li><li><b>R / T</b>tonoz, takla</li><li><b>N</b>g\xFCn\xFCn saati</li><li><b>C</b>kamera: arka, burun, sinema</li><li><b>Esc</b>durdur</li></ul><ul class="tel"><li><b>Sol taraf</b>s\xFCr\xFCkle, y\xF6nlendir</li><li><b>Duman</b>a\xE7, kapat</li><li><b>Tonoz</b>kendi ekseninde d\xF6n</li></ul>',fe=null,Ft=!0,tt=0,z=sn(0,0,1),P=0,ne=0,de=!0,ue=0,ce=null,Ge=0,Te=0,De=1,Ve=0,ht=0,ve=0,mt=null,ft=0,et=0,Pe=null,Ie=[],Xe=null,xt=0,wt=sn(0,0,1),$e=sn(0,1,0),Se=sn(),X={},_e={},we=sn(),st=sn(),Ue={},It=new Ys(40,1.3,8,56),Ct=()=>{for(let O of Ie)s.remove(O.m);Ie=[]},Ht=()=>({fuze:_.T.fuze,bomba:_.T.bomba,flare:_.T.flare,rf:0,rb:0,rl:0}),ke=Ht(),Lt=()=>{let O=[["F\xFCze",ke.fuze,"Sa\u011F t\u0131k"],["Bomba",ke.bomba,"B"],["Fi\u015Fek",ke.flare,"F"]],v=O.map(p=>p[1]).join();Lt.s!==v&&(Lt.s=v,yt("#silah").innerHTML=O.map(p=>`<li class="${p[1]?"":"bos"}"><b>${p[1]}</b>${p[0]}<kbd class="pc">${p[2]}</kbd></li>`).join(""))},Wt=(O,v=240)=>{let p=An(O);_.sifir();let S=Math.max(v,Jt(p,O)+90),A=Math.atan2(An(O+700)-p,700),N=A,D=-1e9;for(let k=-8;k<=8;k++){let $=A+k*.07,ie=1e9;for(let le=60;le<=1500;le+=60)ie=Math.min(ie,S-Jt(p+Math.sin($)*le,O+Math.cos($)*le)+le*.05);ie=Math.min(ie,90)-Math.abs(k)*3,ie>D&&(D=ie,N=$)}_.koy(p,S,O,N),_.can=_.T.can,_.olu=0,_.vel.copy(_.f).multiplyScalar(_.spd),_n(),wt.copy(_.f),Se.copy(_.pos).addScaledVector(_.f,-_.T.d),G.show(!0)},_n=()=>{P=_.yaw,ne=_.pitch,z.copy(_.f)},mi=O=>{for(let v=0;v<jr;v++){let p=O[v];p?Qs[v].set(...p):Qs[v].set(0,1e7,1,0)}},Ls=O=>{let v=JSON.stringify(O);for(let p in yl)(v.includes(p)||/k_(can|vur|dus)/.test(p))&&o.yukle(p)},Nn=(O,v=0)=>{let p=ki[O];l.temizle(),Ct(),Pe&&(s.remove(Pe.m),Pe=null),Xe=null,mi(p.duz),x(Cs.get("saat")||p.saat),Ls(p),l.sessiz=!1,l.zor=[.6,1,1.45][xl],(!fe||fe.i!==O||v===0)&&Object.assign(Ue,{t:0,yara:0,olum:0,puan:0,atis:0,isabet:0}),fe={tip:"gorev",i:O,g:p,ad:-1,gor:0,bitti:0},tt%=2,document.body.classList.remove("serbest"),ke=Ht(),oe=[],Ee=0,Wt(p.adim[v].z-(v&&p.adim[v].t!=="kac"?1500:0)),Ce(v),Ba("ucus"),on(0),Ye(),ve=0,ce=null,ue=0},rs=()=>{l.temizle(),Ct(),Pe&&(s.remove(Pe.m),Pe=null),Xe=null,mi([]),x(si),l.sessiz=!0,fe={tip:"serbest"},document.body.classList.add("serbest"),oe=[],Ee=0,ye.classList.remove("ac"),Wt(0,230),ee("Serbest u\xE7u\u015F",Ai[si].ad),Ba("ucus"),on(0),Ye()},on=O=>yt("#perde").classList.toggle("ac",!!O),Tt=(O,v,p)=>{let S=sn(_.f.x,0,_.f.z).normalize(),A=_.pos.clone().addScaledVector(S,O).addScaledVector(sn(-S.z,0,S.x),v);return A.y=Math.max(Jt(A.x,A.z)+160,_.pos.y+p),A},Yn=(O,v,p={})=>{let S=Math.min(172,_.T.mx*.8);for(let A=0;A<O;A++){let N=v?-900-A*160:1900+A*260,D=Tt(N,(A-(O-1)/2)*170,40+A*25),k=v?_.yaw:_.yaw+Math.PI;l.dusmanUcak("av",D,{ad:"Av u\xE7a\u011F\u0131",v:S,yaw:k,can:42,isabet:.4+xl*.15,pr:Math.min(.74,_.T.pr*.72),rr:2.6,flare:1,...p})}},Ce=O=>{let v=fe.g,p=v.adim[O];if(fe.ad=O,fe.a=p,fe.at=0,fe.dalga=0,fe.bek=0,Ne(...p.s),Xe=null,p.t==="halka"){for(let S=0;S<p.n;S++){let A=p.z+1100+S*620,N=An(A)+30*Math.sin(S*2.1),D=new Oe(It,new Yt({color:new Le(2.4,1.35,.35)}));D.position.set(N,85+24*Math.sin(S*1.7),A),D.rotation.y=Math.atan2(An(A+20)-An(A-20),40),s.add(D),Ie.push({m:D,s:0})}fe.hi=0,fe.hg=0}if(p.t==="vur")for(let[S,A,N,D={}]of p.h){let k=S==="hangar"&&l.hedef.find(ie=>ie.tur==="hangar");if(k){k.ana=!D.ust;continue}let $=D.nz?[An(D.nz),D.nz]:v.duz[D.d||0];l.yerHedef(S,$[0]+A,$[1]+N,{...D,menzil:S==="sam"?1900:0})}if(p.t==="kac"&&(fe.zs=Math.max(_.pos.z,p.z)+p.yol,fe.sure=p.yol/(_.T.v0*.92)+22,Xe=sn(An(fe.zs),180,fe.zs),Yn(p.av,!0),fe.ft=5),p.t==="hava"&&(fe.bek=2.5,p.dost)){let S=new Oe(l.UG.dost,new en({vertexColors:!0,roughness:.45,metalness:.3}));s.add(S),Pe={m:S,p:_.pos.clone().addScaledVector(_.sag,-60),t:5,q:_.q.clone()}}},ri=()=>{let O=fe.g;Ue.puan+=l.puan,Ue.atis+=l.atis,Ue.isabet+=l.isabet,l.puan=l.atis=l.isabet=0,fe.ad+1<O.adim.length?(Ce(fe.ad+1),it("YEN\u0130 G\xD6REV",1.8,1),_.can=Math.min(_.T.can,_.can+_.T.can*.4)):(fe.bitti=.001,O.bitis&&Ne(O.bitis),Ne(O.son),it("G\xD6REV TAMAM",3,1))},ar=O=>{let v=fe,p=v.a;if(v.bitti){v.bitti+=O,_.can=Math.max(_.can,30),(v.bitti>5&&!oe.length&&Ee<=.2||v.bitti>16)&&U();return}if(!_.olu){if(v.at+=O,Ue.t+=O,p.t==="halka"){let S=Ie[v.hi];if(!S)return ri();Xe=S.m.position,_.pos.z>S.m.position.z&&(Math.hypot(_.pos.x-S.m.position.x,_.pos.y-S.m.position.y)<44&&(v.hg++,o.cal("kapi"),it("G\xDCZEL",.7,1)),S.m.visible=!1,v.hi++),Ie.forEach((A,N)=>A.m.scale.setScalar(N===v.hi?1+.03*Math.sin(et*6):.8)),ee(p.m,`${v.hg}/${p.n}`)}else if(p.t==="vur"){let S=l.hedef.filter(N=>N.ana&&N.yer),A=S.filter(N=>!N.olu);if(ee(p.m,`${S.length-A.length}/${S.length}`,p.irtifa?v.gor:null),p.irtifa){let N=_.pos.y-Jt(_.pos.x,_.pos.z),D=A.some(k=>k.tur==="radar"&&k.pos.distanceTo(_.pos)<4200)&&N>p.irtifa;v.gor=Be(v.gor+(D?O/6:-O/9)),D&&v.gor>.35&&it("AL\xC7AL \xB7 RADAR SEN\u0130 G\xD6R\xDCYOR",.2),v.gor>=1&&!v.gordu&&(v.gordu=1,Ne("k_2c"),Yn(2,!1))}!A.length&&S.length?ri():p.irtifa&&v.vs!==A.length&&(v.vs>A.length&&A.length===2&&Ne("k_2b"),v.vs=A.length)}else if(p.t==="kac"){let S=v.sure-v.at,A=v.zs-_.pos.z;if(Xe.x=An(v.zs),ee(p.m,`${Math.max(0,A/1e3).toFixed(1).replace(".",",")} km \xB7 ${Math.max(0,Math.ceil(S))} sn`),v.ft-=O,v.ft<=0&&l.fuze.filter(N=>N.h===_).length<2){v.ft=9/l.zor+Math.random()*4;let N=_.pos.clone().addScaledVector(_.f,-1e3);N.y=Math.max(N.y,Jt(N.x,N.z)+60),l.fuzeAt(N,_.spd+40,_.pos.clone().sub(N),_,!0,{don:.95,mx:_.spd+150,guc:32*l.zor,om:12}),v.fs||(v.fs=1,Ne("k_3c"))}if(A<=0)return ri();S<=0&&!v.bitti&&(_.can=0,j("S\xFCre bitti. D\xFC\u015Fman b\xF6lgesi kapand\u0131."))}else if(p.t==="hava"){let S=l.hedef.filter(A=>A.tur==="ucak"&&!A.olu);if(ee(p.m,p.boss?"":`Dalga ${Math.min(v.dalga+(v.bek>0?1:0),p.dalga.length)}/${p.dalga.length} \xB7 ${S.length} u\xE7ak`,null),v.bek>0){if(v.bek-=O,v.bek<=0){let A=p.dalga[v.dalga++];Array.isArray(A)?v.as=l.dusmanUcak("as",Tt(2100,0,120),{ad:"G\xF6lge",v:Math.min(200,_.T.mx*.92),yaw:_.yaw+Math.PI,can:560,r:11,isabet:.8,pr:Math.min(.98,_.T.pr*.88),rr:3.4,flare:5,ust:1,p:2e3}):Yn(A),it(Array.isArray(A)?"G\xD6LGE GELD\u0130":"D\xDC\u015EMAN U\xC7AKLARI",2)}}else v.as&&!v.yr&&v.as.can<300&&(v.yr=1,Ne("g_5b"),Yn(2,!1)),p.orta&&!v.os&&v.dalga===2&&S.length===1&&(v.os=1,Ne(p.orta)),(p.boss?v.as.olu:!S.length)&&(v.dalga<p.dalga.length?v.bek=3.5:ri())}}},U=()=>{let O=fe.i,v=Ue.olum===0&&Ue.yara<_.T.can*.6?3:Ue.olum<2?2:1,p=!Ps[O],S=Ue.atis?Math.round(Ue.isabet/Ue.atis*100):0;Ps[O]=Math.max(Ps[O],v),ir("yildiz",Ps),fe=null,o.dur(),l.sessiz=!0;let A=ss.find(N=>N.kilit===O+1&&p);tn(O===4?"Kara Filo bitti":"G\xF6rev tamam",(O===4?"Planlar yand\u0131, G\xF6lge d\xFC\u015Ft\xFC. G\xF6ky\xFCz\xFC yine senin.":ki[O+1]?"S\u0131radaki: "+ki[O+1].ad+".":"")+(A?` ${A.ad} kaplamas\u0131 a\xE7\u0131ld\u0131.`:""),`<div class="yildiz" aria-label="${v} y\u0131ld\u0131z">${"\u2605".repeat(v)}<span style="opacity:.25">${"\u2605".repeat(3-v)}</span></div><dl><div><dt>S\xFCre</dt><dd>${Math.floor(Ue.t/60)}:${String(Math.floor(Ue.t%60)).padStart(2,"0")}</dd></div><div><dt>Puan</dt><dd>${Ue.puan}</dd></div><div><dt>Top isabeti</dt><dd>%${S}</dd></div></dl>`,[...O<4?[["Sonraki g\xF6rev",()=>{wi=O+1,pe(),ae(wi)}]]:[["Serbest u\xE7",()=>{o.ac(),rs()}]],["Tekrar oyna",()=>ae(O)],["Men\xFC",re]])},j=O=>{_.olu||(_.olu=.001,xt=0,_.neden=O,l.patlat(_.pos,1.8),G.show(!1),Ue.olum++,o.dur(),oe=[],Ee=0)};l.olay=(O,v,p)=>{if(O==="yara"){if(_.olu||fe?.bitti)return;_.can-=v,Ue.yara+=v,ht=1,ve=et,l.sars=Math.max(l.sars,p==="fuze"?1:.25),o.cal("vurus",null,p==="fuze"?1.2:.6),_.can<_.T.can*.3&&!fe.kc&&(fe.kc=1,Ne("k_can")),_.can<=0&&j(p==="fuze"?"F\xFCze isabet etti. Uyar\u0131 gelince fi\u015Fek at ve sert d\xF6n.":"U\xE7a\u011F\u0131n fazla hasar ald\u0131. Pe\u015Findeki d\xFC\u015Fman\u0131 tonozla \u015Fa\u015F\u0131rt.")}else O==="isabet"?Ve=1:O==="oldu"&&(v===ce&&(ce=null,ue=0),Ve=1,p&&it(v.ad.toLocaleUpperCase("tr")+(v.tur==="ucak"?" D\xDC\u015ET\xDC":" YOK ED\u0130LD\u0130"),1.3,1),p&&v.tur==="ucak"&&!oe.length&&Ee<0&&Math.random()<.5&&!fe.a.boss&&Ne("k_dus"))};let ae=O=>{wi=O;let v=ki[O];o.ac(),tn(`${O+1}. ${v.ad}`,v.ozet,Ze,[["Kalk\u0131\u015F",()=>Nn(O)],["Men\xFC",re]])},re=()=>{o.dur(),l.temizle(),Ct(),Pe&&(s.remove(Pe.m),Pe=null),Xe=null,l.sessiz=!0,fe=null,tt=0,ct(),mi([]),x(rr==="serbest"?si:ki[wi].saat),_.sifir(),_.koy(An(-3e3),360,-3e3,0),_.olu=0,G.show(!0),B.clearRect(0,0,R,L),oe=[],ye.classList.remove("ac"),on(0),pe(),Ba("menu")},se=(O,v,p)=>Math.round(Be((O-v)/(p-v))*9+1),pe=()=>{yt("#menu").dataset.m=rr;for(let A of yt("#mod").children)A.setAttribute("aria-pressed",A.dataset.m===rr);let O=Ps.findIndex(A=>!A),v=O<0?4:O;wi=Math.min(wi,v),yt("#gList").innerHTML=ki.map((A,N)=>`<button type="button" aria-pressed="${N===wi}" ${N>v?"disabled":""}><b>${N+1}</b>${A.ad}<em>${N>v?"Kilitli":"\u2605".repeat(Ps[N])}</em></button>`).join(""),[...yt("#gList").children].forEach((A,N)=>A.onclick=()=>{wi=N,x(ki[N].saat),pe()}),yt("#gOzet p").textContent=ki[wi].ozet,kd(yt("#zorluk"),A=>A===xl),kd(yt("#saatler"),A=>Object.keys(Ai)[A]===si);let p=Qr[qn];yt("#uAd").textContent=p.ad,yt("#uOz").innerHTML=[["H\u0131z",se(p.mx+p.ab,120,365)],["\xC7eviklik",se(p.pr*p.rr,1,4.9)],["G\xF6vde",se(p.can,75,150)],["F\xFCze",p.fuze],["Bomba",p.bomba]].map(A=>`<div><dt>${A[0]}</dt><dd>${A[1]}</dd></div>`).join("");let S=sr[qn]||0;yt("#kList").innerHTML=ss.map((A,N)=>`<button type="button" aria-label="${A.ad}" aria-pressed="${N===S}" ${A.kilit&&!Ps[A.kilit-1]?"disabled":""} style="background-image:linear-gradient(135deg,${A.r[0]} 50%,${A.r[1]} 50%)"></button>`).join(""),[...yt("#kList").children].forEach((A,N)=>{A.onclick=()=>{sr[qn]=N,ir("kaplama",sr),Z(),pe()},A.onpointerenter=()=>yt("#kAd").textContent=ss[N].ad+(A.disabled?`: ${ss[N].kilit}. g\xF6revi bitirince a\xE7\u0131l\u0131r`:""),A.onpointerleave=()=>yt("#kAd").textContent=ss[sr[qn]||0].ad}),yt("#kAd").textContent=ss[S].ad};yt("#zorluk").innerHTML=["Kolay","Normal","Zor"].map(O=>`<button type="button">${O}</button>`).join(""),[...yt("#zorluk").children].forEach((O,v)=>O.onclick=()=>{xl=v,ir("zor",v),pe()}),yt("#saatler").innerHTML=Object.values(Ai).map(O=>`<button type="button">${O.ad}</button>`).join(""),[...yt("#saatler").children].forEach((O,v)=>O.onclick=()=>{si=Object.keys(Ai)[v],ir("saat",si),x(si),pe()});for(let O of yt("#mod").children)O.onclick=()=>{rr=O.dataset.m,ir("mod",rr),x(rr==="serbest"?si:ki[wi].saat),pe()};let He=O=>{Q(zd[(zd.indexOf(qn)+O+9)%9]),pe()};yt("#uL").onclick=()=>He(-1),yt("#uR").onclick=()=>He(1),yt("#basla").onclick=()=>{o.ac(),rr==="serbest"?tn("Serbest u\xE7u\u015F","\xC7arparsan sorun de\u011Fil, hemen yeniden havalan\u0131rs\u0131n.",at,[["Kalk\u0131\u015F",rs],["Men\xFC",re]]):ae(wi)};let qe=()=>{document.body.dataset.hal!=="ucus"||_.olu||(o.dur(),tn("Durduruldu",fe.tip==="gorev"?`G\xF6rev: ${fe.a.m}.`:"Haz\u0131r olunca devam et.",fe.tip==="gorev"?Ze:at,[["Devam et",()=>{Ba("ucus"),Ye(),Bi=performance.now()}],...fe.tip==="gorev"?[["Ba\u015Ftan ba\u015Fla",()=>Nn(fe.i)]]:[],[o.acik?"Sesi kapat":"Sesi a\xE7",O=>{o.sessiz(o.acik),O.currentTarget.textContent=o.acik?"Sesi kapat":"Sesi a\xE7"}],["Men\xFC",re]]))};yt("#bAra").onclick=qe,yt("#bKam").onclick=()=>Kt();let Ye=()=>{if(!nr&&!Cs.has("test"))try{yt("#c").requestPointerLock()?.catch?.(()=>{})}catch{}},ct=()=>{for(let O in _e)_e[O]=!1;for(let O in X)X[O]=!1;nt=Ke=0,document.pointerLockElement&&document.exitPointerLock()},nt=0,Ke=0,Dt=0,fn=0;document.addEventListener("pointerlockchange",()=>{let O=!!document.pointerLockElement;document.body.classList.toggle("kilitli",O),O||qe()});let Kt=()=>{tt=(tt+1)%(fe?.tip==="serbest"?3:2),ln=0,tt===2&&it("S\u0130NEMA KAMERASI",1,1)},ln=0,gt=sn(),Je=()=>document.body.dataset.hal==="ucus";addEventListener("mousemove",O=>{!Je()||nr||(document.pointerLockElement?(!de&&Math.abs(O.movementX)+Math.abs(O.movementY)>2&&(de=!0,_n()),de&&(P-=O.movementX*.0021,ne=Be(ne-O.movementY*.0021,-1.35,1.35))):(Dt=(O.clientX/R-.5)*2,fn=(O.clientY/L-.5)*2,document.body.classList.add("fare"),de=!0))}),addEventListener("mousedown",O=>{!Je()||nr||O.target.closest("button")||(document.pointerLockElement||Ye(),O.button===0&&(X.ates=!0),O.button===2&&rn())}),addEventListener("mouseup",O=>{O.button===0&&(X.ates=!1)}),addEventListener("contextmenu",O=>O.preventDefault()),addEventListener("wheel",O=>{Je()&&(_.c.thr=Be(_.c.thr-O.deltaY*6e-4))},{passive:!0});let gi={KeyB:()=>Mn(),KeyF:()=>Fi(),KeyE:()=>rn(),KeyR:()=>zn("tonoz"),KeyT:()=>zn("takla"),KeyC:()=>Kt(),KeyG:()=>Ft=!Ft,KeyN:()=>{if(fe?.tip!=="serbest")return;let O=Object.keys(Ai);si=O[(O.indexOf(si)+1)%4],ir("saat",si),x(si),ee("Serbest u\xE7u\u015F",Ai[si].ad)},KeyP:qe,Escape:qe};addEventListener("keydown",O=>{let v=document.body.dataset.hal;v==="menu"&&!O.repeat&&(O.code==="ArrowRight"&&!O.target.closest("#menu")&&He(1),O.code==="ArrowLeft"&&!O.target.closest("#menu")&&He(-1)),v==="ucus"&&(/Arrow|Space|Tab/.test(O.code)&&O.preventDefault(),O.repeat||gi[O.code]?.(),_e[O.code]=!0)}),addEventListener("keyup",O=>_e[O.code]=!1),addEventListener("blur",()=>{for(let O in _e)_e[O]=!1;X.ates=!1,Je()&&!Cs.has("test")&&qe()});let Gt=null,wn=[0,0],vi=yt("#kol");addEventListener("pointerdown",O=>{!nr||!Je()||O.target.closest("button")||O.clientX>R*.55||(Gt=O.pointerId,wn=[O.clientX,O.clientY],vi.style.left=O.clientX-58+"px",vi.style.bottom=L-O.clientY-58+"px",de=!0)}),addEventListener("pointermove",O=>{if(O.pointerId!==Gt)return;let v=p=>Be(p/52,-1,1);nt=v(O.clientX-wn[0]),Ke=v(O.clientY-wn[1]),vi.firstElementChild.style.transform=`translate(${nt*40}px,${Ke*40}px)`});for(let O of["pointerup","pointercancel"])addEventListener(O,v=>{v.pointerId===Gt&&(Gt=null,nt=Ke=0,vi.firstElementChild.style.transform="")});for(let O of document.querySelectorAll("#dok button")){let v=O.dataset.t;O.onpointerdown=p=>{p.preventDefault(),O.classList.add("bas"),{fuze:rn,bomba:Mn,flare:Fi,duman:()=>Ft=!Ft,tonoz:()=>zn("tonoz")}[v]?.(),X[v]=!0},O.onpointerup=O.onpointercancel=O.onpointerleave=()=>{O.classList.remove("bas"),X[v]=!1}}let Kn=()=>fe?.tip==="gorev"&&Je()&&!_.olu,zn=O=>{Je()&&!_.olu&&(_.figur(O),O==="takla"&&(de=!1))},rn=()=>{if(Kn()){if(!ke.fuze)return it("F\xDCZE B\u0130TT\u0130 \xB7 DOLUYOR",1);if(!ce||ue<1)return it(ce?"K\u0130L\u0130T BEKLE":"HEDEFE D\xD6N",.8);ke.fuze--,De*=-1,l.fuzeAt(_.pos.clone().addScaledVector(_.sag,De*_.T.d*.1).addScaledVector(_.ust,-1),_.spd,_.f,ce,!1,{don:2.1,guc:ce.yer?85:75}),ue=.55}},Mn=()=>{if(Kn()){if(!ke.bomba)return it("BOMBA B\u0130TT\u0130 \xB7 DOLUYOR",1);ke.bomba--,l.bombaAt(_.pos.clone().addScaledVector(_.ust,-2),_.vel)}},Fi=()=>{if(Kn()){if(!ke.flare)return it("F\u0130\u015EEK B\u0130TT\u0130 \xB7 DOLUYOR",1);ke.flare--,l.flareAt(_)}},bt=sn(),Hn=sn(),Is=new un,na=O=>{let v=1e9,p=null;for(let S of l.hedef){if(S.olu)continue;let A=S.pos.distanceTo(_.pos);if(A>4200)continue;let N=Math.acos(Be(bt.copy(S.pos).sub(_.pos).normalize().dot(de?z:_.f),-1,1)),D=N*(S.ana?1:1.5)*(S===ce?.6:1)+A/9e3;N<.6&&D<v&&(v=D,p=S)}if(p!==ce&&(ce=p,ue=0),ce){let S=ce.pos.distanceTo(_.pos),A=bt.copy(ce.pos).sub(_.pos).normalize().dot(_.f),N=ue;ue=Be(ue+(A>.965&&S<2700?O/.85:-O*1.6)),Ge-=O,ue>0&&ue<1&&A>.965&&Ge<=0&&(Ge=.17,o.cal("kilit")),ue>=1&&N<1&&o.cal("kilitli")}Te-=O,(X.ates||_e.Space)&&Te<=0&&(Te=.065,De*=-1,bt.copy(_.f),ce&&(Hn.copy(l.onle(_.pos,ce.pos,ce.vel,900+_.spd)).sub(_.pos).normalize(),Hn.dot(_.f)>.9955&&bt.lerp(Hn,.85).normalize()),bt.x+=(Math.random()-.5)*.006,bt.y+=(Math.random()-.5)*.006,l.mermi(Hn.copy(_.pos).addScaledVector(_.f,8).addScaledVector(_.sag,De*1.1).addScaledVector(_.ust,-.3),bt.multiplyScalar(900+_.spd),5.5*_.T.top,!1),l.P.ekle(Hn.x,Hn.y,Hn.z,_.vel.x,_.vel.y,_.vel.z,.045,1.4,0,1,.7,.3,1),De>0&&o.cal("top"),l.sars=Math.max(l.sars,.09));for(let[S,A,N]of[["fuze","rf",11],["bomba","rb",9],["flare","rl",7]])ke[S]<_.T[S]&&(ke[A]+=O,ke[A]>N&&(ke[A]=0,ke[S]++));Lt(),et-ve>7&&_.can<_.T.can&&(_.can=Math.min(_.T.can,_.can+O*3.5)),yt("#can").style.transform=`scaleX(${Be(_.can/_.T.can)})`,yt("#can").style.background=_.can<_.T.can*.35?"#f04a2c":"",(ft-=O)<=0&&(ft=.05,mt=l.dusus(_.pos,_.vel,mt||sn()))},or=0,Ds=0,Oi=O=>{if(fe?.tip==="serbest"&&Ft||!Je()&&!1){or+=O;let v=.0085;for(;or>v;){or-=v;let p=ss[sr[qn]||0].r,S=Oi.c&&Oi.k===p?Oi.c:(Oi.k=p,Oi.c=[new Le(p[0]),new Le("#f4f2ec"),new Le(p[1])]);Ds=(Ds+1)%3;let A=[-1.5,0,1.5][Ds],N=S[Ds];bt.copy(_.pos).addScaledVector(_.f,-9-or*_.spd).addScaledVector(_.sag,A*1.3),l.P.ekle(bt.x,bt.y,bt.z,(Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2,7,2.3,3.6,Math.min(1,N.r*1.7+.04),Math.min(1,N.g*1.7+.04),Math.min(1,N.b*1.7+.04),0)}}if(_.g>5.2)for(let v of[-1,1])bt.copy(_.pos).addScaledVector(_.sag,v*_.T.d*.19).addScaledVector(_.f,-2),l.P.ekle(bt.x,bt.y,bt.z,0,0,0,.4,.35,.6,.9,.92,.95,0);fe?.tip==="gorev"&&_.can<_.T.can*.35&&l.P.duman(bt.copy(_.pos).addScaledVector(_.f,-6),.8,.12,1.3)},Bi=performance.now(),bn=0,Us=0,_l=()=>/HURKUS|AKINCI|TB2|AKSUNGUR/.test(qn),Ri=O=>{bn+=O;let v=document.body.dataset.hal,p=v==="ucus";if(p){et+=O;let k=_.c;if(_.olu){if(_.olu+=O,_.olu>2.1&&!_.sn)if(fe.tip==="serbest")_.sn=1,on(1),setTimeout(()=>{if(!fe)return;let $=_.pos.z;Wt($,260),_.sn=0,l.P.temiz(),on(0)},380);else{let $=fe.i,ie=fe.ad;_.sn=1,tn("U\xE7a\u011F\u0131 kaybettin",_.neden,"",[["Kald\u0131\u011F\u0131n yerden devam",()=>{_.sn=0,Nn($,ie)}],["Ba\u015Ftan ba\u015Fla",()=>{_.sn=0,Nn($)}],["Men\xFC",()=>{_.sn=0,re()}]])}}else{let $=(_e.KeyD||_e.ArrowRight?1:0)-(_e.KeyA||_e.ArrowLeft?1:0),ie=(_e.ArrowUp?1:0)-(_e.ArrowDown?1:0);if(k.ab=!!(_e.ShiftLeft||_e.ShiftRight||X.ab),k.thr=Be(k.thr+((_e.KeyW?1:0)-(_e.KeyS?1:0))*O*.6),ie&&(de=!1),de){if(!document.pointerLockElement){let le=je=>Math.abs(je)<.06?0:Math.sign(je)*Math.pow(Math.abs(je),1.4),xe=nr?nt:Dt,Me=nr?Ke:fn;P-=le(xe)*O*1.5,ne=Be(ne-le(Me)*O*1.2,-1.3,1.3);let Fe=P-_.yaw;Fe=Math.atan2(Math.sin(Fe),Math.cos(Fe)),P=_.yaw+Be(Fe,-.95,.95),ne=Be(ne,_.pitch-.8,_.pitch+.8)}z.set(Math.sin(P)*Math.cos(ne),Math.sin(ne),Math.cos(P)*Math.cos(ne)),Cs.get("test")!=="elle"&&_.yonel(z),$&&(k.x=$,k.y*=.6)}else k.x=$,k.y=ie,k.z=(_e.KeyE,0-(_e.KeyQ?1:0));_.adim(O,!de),_.vel.copy(_.f).multiplyScalar(_.spd),_.pos.y-1.5<Jt(_.pos.x,_.pos.z)&&j("Yere \xE7arpt\u0131n. Al\xE7al\u0131rken burnunu erken kald\u0131r.")}fe?.tip==="gorev"&&(_.olu||na(O),ar(O)),_.olu||Oi(O),Qe(O)}else v==="menu"&&(_.pos.z+=O*85,_.pos.x=me(_.pos.x,An(_.pos.z),.01),_.pos.y=360+6*Math.sin(bn*.5),Is.setFromEuler(new kr(.03*Math.sin(bn*.7),0,.1*Math.sin(bn*.45))),_.q.copy(Is),_.eksen(),_.vel.set(0,0,85),_.c.thr=.5);if(Pe){let k=1-Math.exp(-O*1.6),$=bt.copy(_.pos).addScaledVector(_.sag,-55).addScaledVector(_.f,-30);if($.y=Math.max($.y+8,Jt($.x,$.z)+40),Pe.p.addScaledVector(_.vel,O).lerp($,k),Pe.q.slerp(_.q,1-Math.exp(-O*2.2)),Pe.m.position.copy(Pe.p),Pe.m.quaternion.copy(Pe.q),Pe.t-=O,Pe.t<=0&&p){Pe.t=8+Math.random()*5;let ie=l.hedef.find(le=>le.tur==="ucak"&&!le.olu&&le.pos.distanceTo(Pe.p)<1700);ie&&l.fuzeAt(Pe.p,_.spd,_.f,ie,!1,{don:1.3,guc:24})}}(p||v==="menu")&&l.guncelle(O,bn),G.position.copy(_.pos),G.quaternion.copy(_.q),Us+=((_.c.ab&&_.T.ab>0&&!_.olu?1:.1+.2*_.c.thr)-Us)*(1-Math.exp(-O*7)),G.burn(Us,bn),G.kontrol?.(-_.sx*.35,_.sy*.3);let S=tt===1&&p&&!_.olu;_.olu||G.show(!S),G.updateMatrixWorld(!0);let A=k=>1-Math.exp(-O*k),N=l.sars*.9+(_.c.ab&&p?.035:0)+_.stall*.05;if(v==="menu"||v==="orta"&&!fe){let k=bn*.11+2.5,$=_.T.d*(R<L?1.55:1.12);r.position.set(_.pos.x+Math.sin(k)*$,_.pos.y+$*.24,_.pos.z+Math.cos(k)*$),r.up.set(0,1,0),r.lookAt(_.pos),r.fov=46,R>820?r.setViewOffset(R,L,-R*.16,L*.06,R,L):r.setViewOffset(R,L,0,-L*.1,R,L)}else{if(r.clearViewOffset(),_.olu)r.position.y+=O*8,r.up.set(0,1,0),r.lookAt(_.pos);else if(tt===2&&fe?.tip==="serbest"){ln-=O;let k=gt.distanceTo(_.pos);if(ln<=0||k>620){ln=6.5;let $=Math.random()<.5?-1:1;gt.copy(_.pos).addScaledVector(_.f,_.spd*2.1).addScaledVector(bt.set(-_.f.z,0,_.f.x).normalize(),$*(22+Math.random()*26)),gt.y=Math.max(_.pos.y+_.f.y*_.spd*2.1+(Math.random()-.45)*26,Jt(gt.x,gt.z)+4)}r.position.copy(gt),r.up.set(0,1,0),r.lookAt(_.pos),r.fov=Be(Math.atan(_.T.d*1.5/Math.max(k,1))*114.6,5,58)}else if(S)r.position.copy(_.pos).addScaledVector(_.f,_.T.d*.34).addScaledVector(_.ust,.7),r.up.copy(_.ust),r.lookAt(bt.copy(r.position).addScaledVector(_.f,50)),r.fov=68;else{let k=_.T.d*(1.02+(_.spd-_.T.v0)*9e-4);de&&!_.fig?(wt.lerp(z,A(9)).normalize(),$e.lerp(bt.set(0,1,0),A(4)).normalize()):(wt.lerp(_.f,A(5)).normalize(),$e.lerp(_.ust,A(_.fig?.9:2.6)).normalize()),Se.copy(_.pos).addScaledVector(wt,-k).addScaledVector($e,k*.24),Se.y=Math.max(Se.y,Jt(Se.x,Se.z)+3),r.position.copy(Se),r.up.copy($e),r.lookAt(bt.copy(Se).addScaledVector(wt,60)),r.fov=me(r.fov,60+Be((_.spd-_.T.v0)*.07,-4,12),A(3))}r.position.x+=Math.sin(bn*53)*N,r.position.y+=Math.sin(bn*47+1)*N,R<L&&(r.fov=Math.min(r.fov+14,82))}r.updateProjectionMatrix(),r.updateMatrixWorld(),a.guncelle(r,_.pos,bn),l.P.guncelle(bn,L*W*.5/Math.tan(r.fov*Math.PI/360),a.U.uL.value),ht=Math.max(0,ht-O*1.8),Ve=Math.max(0,Ve-O*5);let D=M.uniforms;if(D.uT.value=bn%10,D.uK.value=p?_.gk:0,D.uY.value=p?Math.max(ht*.8,_.can<_.T.can*.3&&fe?.tip==="gorev"?.35+.15*Math.sin(bn*5):0):0,I++%w===0&&(i.shadowMap.needsUpdate=!0),window.T?.cizme||g.render(),p){let k=Ri.O??={};if(Object.assign(k,{u:_,cam:r,S:fe?.tip==="gorev"?l:null,nisan:de&&tt!==2?z:null,sade:tt===2,hedef:ce,kilit:ue,nokta:Xe,dusus:fe?.tip==="gorev"?mt:null,cal:Ve,radar:!nr}),k.yakinYer=k.uzerinde=!1,k.dusus){for(let $ of l.hedef)if($.yer&&!$.olu){let ie=$.pos.distanceTo(mt);$.pos.distanceTo(_.pos)<2200&&(k.yakinYer=!0),ie<$.r+14&&(k.uzerinde=!0)}}Nd(B,R,L,k),We-=O,k.S&&k.tehdit<1e8&&!_.olu?((We<=0||k.tehdit<700)&&it(k.tehdit<650?"F\xDCZE YAKIN \xB7 F\u0130\u015EEK AT":"F\xDCZE GEL\u0130YOR",.15),Ri.b=(Ri.b||0)-O,Ri.b<=0&&(Ri.b=Be(k.tehdit/2200,.09,.5),o.cal("uyari"))):_.stall>.4&&We<=0&&it("HIZ D\xDC\u015E\xDCK \xB7 BURNU \u0130ND\u0130R",.15),We<=0&&(yt("#uyari").textContent=""),_.olu||o.motor(_,_l(),S)}},Ml=()=>{let O=performance.now(),v=Math.min(.05,(O-Bi)/1e3);H((O-Bi)/1e3),Bi=O,(document.body.dataset.hal!=="orta"||!fe)&&Ri(v),requestAnimationFrame(Ml)};Q(qn),x("gunduz"),re(),l.yerHedef("radar",0,-2900,{}),l.yerHedef("depo",40,-2900,{}),l.dusmanUcak("av",sn(0,380,-2900),{}),l.dusmanUcak("as",sn(60,380,-2900),{}),l.fuzeAt(sn(0,370,-2900),100,sn(0,0,1),null,!1),l.bombaAt(sn(10,370,-2900),sn()),l.mermi(sn(0,360,-2900),sn(0,0,100),1,!1),l.P.patla(sn(0,360,-2890),1),f(s),x("gunduz"),e(.93),await t(),Ri(.016),e(.97),await t();for(let O in Ai)x(O);Cs.has("test")&&(window.T={S:l,get u(){return _},basla:Nn,serbest:rs,kare:Ri,TIP:Qr,ucakAc:Q,giy:Z,kap:sr,menu:re,PAD:Qs,zemin:Jt,nehir:An,D:a,cam:r,get oyun(){return fe},get mm(){return ke},kd:X,tus:_e,fuzeBas:rn,bombaBas:Mn,flareBas:Fi,figur:zn,ileri:ri,sonuc:Ue,nisan:(O,v)=>{P=O,ne=v,de=!0,Dt=fn=0},get hed(){return ce},get kilit(){return ue},ren:i,V:sn,saatAc:x,get pr(){return W},get kademe(){return te},halka:()=>Ie[fe?.hi]?.m.position,hafif:Y,comp:g,bloom:m}),re(),Bi=performance.now(),document.body.classList.add("ready"),Cs.get("test")!=="dur"&&Ml()}Fx().catch(i=>{console.error(i),yt("#yukle p").textContent="Oyun a\xE7\u0131lamad\u0131. Taray\u0131c\u0131nda WebGL a\xE7\u0131k m\u0131 kontrol et."});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
