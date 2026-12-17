var Wc="160";var op=0,Jh=1,lp=2;var Wf=1,Xc=2,Ni=3,Ei=0,mn=1,$t=2;var bi=0,rr=1,Gn=2,jh=3,Qh=4,qc=5,vs=100,cp=101,hp=102,eu=103,tu=104,up=200,Yc=201,fp=202,dp=203,nc=204,na=205,pp=206,mp=207,gp=208,vp=209,xp=210,yp=211,_p=212,Mp=213,bp=214,Sp=0,Ep=1,Tp=2,uo=3,Ap=4,wp=5,Rp=6,Cp=7,Xf=0,Pp=1,Lp=2,Si=0,Ip=1,Dp=2,Up=3,Np=4,kp=5,zp=6,nu="attached",Op="detached",qf=300,lr=301,cr=302,ic=303,sc=304,Jo=306,Fi=1e3,Hn=1001,ia=1002,an=1003,fo=1004;var Kr=1005;var yn=1006,Kc=1007;var es=1008;var Qi=1009,Fp=1010,Bp=1011,Zc=1012,Yf=1013,Ji=1014,zi=1015,zn=1016,Kf=1017,Zf=1018,_s=1020,Hp=1021,$n=1023,Gp=1024,Vp=1025,Ms=1026,hr=1027,Wp=1028,$f=1029,Xp=1030,Jf=1031,jf=1033,yl=33776,_l=33777,Ml=33778,bl=33779,iu=35840,su=35841,ru=35842,au=35843,Qf=36196,ou=37492,lu=37496,cu=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,vu=37816,xu=37817,yu=37818,_u=37819,Mu=37820,bu=37821,Sl=36492,Su=36494,Eu=36495,qp=36283,Tu=36284,Au=36285,wu=36286;var ur=2300,Ss=2301,El=2302,Ru=2400,Cu=2401,Pu=2402,Yp=2500;var ed=0,jo=1,ya=2,td=3e3,bs=3001,Kp=3200,Zp=3201,nd=0,$p=1,kn="",Bt="srgb",on="srgb-linear",$c="display-p3",Qo="display-p3-linear",po="linear",Xt="srgb",mo="rec709",go="p3";var Ns=7680;var Lu=519,Jp=512,jp=513,Qp=514,id=515,em=516,tm=517,nm=518,im=519,rc=35044;var Iu="300 es",ac=1035,Oi=2e3,vo=2001,ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Zr=Math.PI/180,fr=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function Jc(i,e){return(i%e+e)%e}function sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rm(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function am(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function om(i,e=1){return e-Math.abs(Jc(i,e*2)-e)}function lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function um(i,e){return i+Math.random()*(e-i)}function fm(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(Du=i);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(i){return i*Zr}function mm(i){return i*fr}function oc(i){return(i&i-1)===0&&i!==0}function gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var sd={DEG2RAD:Zr,RAD2DEG:fr,generateUUID:Jn,clamp:pn,euclideanModulo:Jc,mapLinear:sm,inverseLerp:rm,lerp:$r,damp:am,pingpong:om,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:um,randFloatSpread:fm,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:oc,ceilPowerOfTwo:gm,floorPowerOfTwo:xo,setQuaternionFromProperEuler:vm,normalize:Ft,denormalize:Mi},Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],M=s[0],p=s[3],m=s[6],b=s[1],y=s[4],g=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*M+o*b+l*R,r[3]=a*p+o*y+l*C,r[6]=a*m+o*g+l*I,r[1]=c*M+h*b+u*R,r[4]=c*p+h*y+u*C,r[7]=c*m+h*g+u*I,r[2]=f*M+d*b+v*R,r[5]=f*p+d*y+v*C,r[8]=f*m+d*g+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new wt;function rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xm(){let i=sa("canvas");return i.style.display="block",i}var Uu={};function Jr(i){i in Uu||(Uu[i]=!0,console.warn(i))}var Nu=new wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ku=new wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),La={[on]:{transfer:po,primaries:mo,toReference:i=>i,fromReference:i=>i},[Bt]:{transfer:Xt,primaries:mo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Qo]:{transfer:po,primaries:go,toReference:i=>i.applyMatrix3(ku),fromReference:i=>i.applyMatrix3(Nu)},[$c]:{transfer:Xt,primaries:go,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ku),fromReference:i=>i.applyMatrix3(Nu).convertLinearToSRGB()}},ym=new Set([on,Qo]),It={enabled:!0,_workingColorSpace:on,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ym.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=La[e].toReference,s=La[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return La[i].primaries},getTransfer:function(i){return i===kn?po:La[i].transfer}};function ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Al(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,yo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=sa("canvas")),ks.width=e.width,ks.height=e.height;let n=ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ar(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ar(t[n]/255)*255):t[n]=ar(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,_o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Jn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mm=0,_n=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=yn,a=es,o=$n,l=Qi,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Jn(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===bs?Bt:kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Bt?bs:td}set encoding(e){Jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===bs?Bt:kn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=qf;_n.DEFAULT_ANISOTROPY=1;var Ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,g=(d+1)/2,R=(m+1)/2,C=(h+f)/4,I=(u+M)/4,$=(v+p)/4;return y>g&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=I/n):g>R?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=C/s,r=$/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=$/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-v)*(p-v)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-v)/b,this.y=(u-M)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends ts{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Jr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===bs?Bt:kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _o(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cc=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=M;return}if(u!==M||l!==f||c!==d||h!==v){let p=1-o,m=l*f+c*d+h*v+u*M,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),C=Math.atan2(R,m*b);p=Math.sin(p*C)/R,o=Math.sin(o*C)/R}let g=o*b;if(l=l*p+f*g,c=c*p+d*g,h=h*p+v*g,u=u*p+M*g,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-o*d,e[t+2]=c*v+h*d+o*f-l*u,e[t+3]=h*v-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new N,zu=new Qt,Dn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),Da.subVectors(this.max,Or),zs.subVectors(e.a,Or),Os.subVectors(e.b,Or),Fs.subVectors(e.c,Or),qi.subVectors(Os,zs),Yi.subVectors(Fs,Os),fs.subVectors(zs,Fs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return!Cl(t,zs,Os,Fs,Da)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,zs,Os,Fs,Da))?!1:(Ua.crossVectors(qi,Yi),t=[Ua.x,Ua.y,Ua.z],Cl(t,zs,Os,Fs,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new N,new N,new N,new N,new N,new N,new N,new N],ci=new N,Ia=new Dn,zs=new N,Os=new N,Fs=new N,qi=new N,Yi=new N,fs=new N,Or=new N,Da=new N,Ua=new N,ds=new N;function Cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bm=new Dn,Fr=new N,Pl=new N,Vn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Pl)),this.expandByPoint(Fr.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new N,Ll=new N,Na=new N,Ki=new N,Il=new N,ka=new N,Dl=new N,dr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Ki.dot(this.direction),l=-Ki.dot(Na),c=Ki.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let M=1/h;u*=M,f*=M,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(Na,f),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),ka.subVectors(n,e),Dl.crossVectors(Il,ka);let a=this.direction.dot(Dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,e);let l=o*this.direction.dot(ka.crossVectors(Ki,ka));if(l<0)return null;let c=o*this.direction.dot(Il.cross(Ki));if(c<0||l+c>a)return null;let h=-o*Ki.dot(Dl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,v,M,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,M,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,M,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,v=c*h,M=c*u;t[0]=f+M*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,v=c*h,M=c*u;t[0]=f-M*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,M=o*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+M,t[1]=l*u,t[5]=M*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=M-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-M*u}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+M,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=M*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Em)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Zi.crossVectors(n,Fn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Zi.crossVectors(n,Fn)),Zi.normalize(),za.crossVectors(Fn,Zi),s[0]=Zi.x,s[4]=za.x,s[8]=Fn.x,s[1]=Zi.y,s[5]=za.y,s[9]=Fn.y,s[2]=Zi.z,s[6]=za.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],M=n[6],p=n[10],m=n[14],b=n[3],y=n[7],g=n[11],R=n[15],C=s[0],I=s[4],$=s[8],E=s[12],w=s[1],X=s[5],J=s[9],re=s[13],k=s[2],V=s[6],se=s[10],pe=s[14],oe=s[3],Z=s[7],z=s[11],T=s[15];return r[0]=a*C+o*w+l*k+c*oe,r[4]=a*I+o*X+l*V+c*Z,r[8]=a*$+o*J+l*se+c*z,r[12]=a*E+o*re+l*pe+c*T,r[1]=h*C+u*w+f*k+d*oe,r[5]=h*I+u*X+f*V+d*Z,r[9]=h*$+u*J+f*se+d*z,r[13]=h*E+u*re+f*pe+d*T,r[2]=v*C+M*w+p*k+m*oe,r[6]=v*I+M*X+p*V+m*Z,r[10]=v*$+M*J+p*se+m*z,r[14]=v*E+M*re+p*pe+m*T,r[3]=b*C+y*w+g*k+R*oe,r[7]=b*I+y*X+g*V+R*Z,r[11]=b*$+y*J+g*se+R*z,r[15]=b*E+y*re+g*pe+R*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],M=e[7],p=e[11],m=e[15];return v*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+M*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],M=e[13],p=e[14],m=e[15],b=u*p*c-M*f*c+M*l*d-o*p*d-u*l*m+o*f*m,y=v*f*c-h*p*c-v*l*d+a*p*d+h*l*m-a*f*m,g=h*M*c-v*u*c+v*o*d-a*M*d-h*o*m+a*u*m,R=v*u*l-h*M*l-v*o*f+a*M*f+h*o*p-a*u*p,C=t*b+n*y+s*g+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=b*I,e[1]=(M*f*r-u*p*r-M*s*d+n*p*d+u*s*m-n*f*m)*I,e[2]=(o*p*r-M*l*r+M*s*c-n*p*c-o*s*m+n*l*m)*I,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*I,e[4]=y*I,e[5]=(h*p*r-v*f*r+v*s*d-t*p*d-h*s*m+t*f*m)*I,e[6]=(v*l*r-a*p*r-v*s*c+t*p*c+a*s*m-t*l*m)*I,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*I,e[8]=g*I,e[9]=(v*u*r-h*M*r-v*n*d+t*M*d+h*n*m-t*u*m)*I,e[10]=(a*M*r-v*o*r+v*n*c-t*M*c-a*n*m+t*o*m)*I,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*I,e[12]=R*I,e[13]=(h*M*s-v*u*s+v*n*f-t*M*f-h*n*p+t*u*p)*I,e[14]=(v*o*s-a*M*s-v*n*l+t*M*l+a*n*p-t*o*p)*I,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,M=a*h,p=a*u,m=o*u,b=l*c,y=l*h,g=l*u,R=n.x,C=n.y,I=n.z;return s[0]=(1-(M+m))*R,s[1]=(d+g)*R,s[2]=(v-y)*R,s[3]=0,s[4]=(d-g)*C,s[5]=(1-(f+m))*C,s[6]=(p+b)*C,s[7]=0,s[8]=(v+y)*I,s[9]=(p-b)*I,s[10]=(1-(f+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let c=1/r,h=1/a,u=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Oi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,v;if(o===Oi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===vo)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Oi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h,v,M;if(o===Oi)v=(a+r)*u,M=-2*u;else if(o===vo)v=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=M,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bs=new N,hi=new ft,Sm=new N(0,0,0),Em=new N(1,1,1),Zi=new N,za=new N,Fn=new N,Ou=new ft,Fu=new Qt,pr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pr.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,Bu=new N,Hs=new Qt,Li=new ft,Oa=new N,Br=new N,Am=new N,wm=new Qt,Hu=new N(1,0,0),Gu=new N(0,1,0),Vu=new N(0,0,1),Rm={type:"added"},Cm={type:"removed"},Wt=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new pr,n=new Qt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new wt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Br,Oa,this.up):Li.lookAt(Oa,Br,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Li),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Rm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new N(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new N,Ii=new N,Ul=new N,Di=new N,Gs=new N,Vs=new N,Wu=new N,Nl=new N,kl=new N,zl=new N,Fa=!1,ys=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Ii.subVectors(n,t),Ul.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Ii),l=ui.dot(Ul),c=Ii.dot(Ii),h=Ii.dot(Ul),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getUV(e,t,n,s,r,a,o,l){return Fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fa=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Ii.subVectors(e,t),ui.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ui.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Fa=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),Nl.subVectors(e,n);let l=Gs.dot(Nl),c=Vs.dot(Nl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let h=Gs.dot(kl),u=Vs.dot(kl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);zl.subVectors(e,r);let d=Gs.dot(zl),v=Vs.dot(zl);if(v>=0&&d<=v)return t.copy(r);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Vs,o);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return Wu.subVectors(r,s),o=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector(Wu,o);let m=1/(p+M+f);return a=M*m,o=f*m,t.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=Jc(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return It.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=Al(e.r),this.g=Al(e.g),this.b=Al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return It.fromWorkingColorSpace(wn.copy(this),e),Math.round(pn(wn.r*255,0,255))*65536+Math.round(pn(wn.g*255,0,255))*256+Math.round(pn(wn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Bt){It.fromWorkingColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ba);let n=$r($i.h,Ba.h,t),s=$r($i.s,Ba.s,t),r=$r($i.l,Ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ye;Ye.NAMES=ad;var Pm=0,Un=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=rr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=na,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new N,Ha=new Ue,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var So=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Eo=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Lm=0,Zn=new ft,Fl=new Wt,Ws=new N,Bn=new Dn,Hr=new Dn,dn=new N,Ct=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rd(e)?Eo:So)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new at(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Bn.min,Hr.min),Bn.expandByPoint(dn),dn.addVectors(Bn.max,Hr.max),Bn.expandByPoint(dn)):(Bn.expandByPoint(Hr.min),Bn.expandByPoint(Hr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),dn.add(Ws)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new N,h[w]=new N;let u=new N,f=new N,d=new N,v=new Ue,M=new Ue,p=new Ue,m=new N,b=new N;function y(w,X,J){u.fromArray(s,w*3),f.fromArray(s,X*3),d.fromArray(s,J*3),v.fromArray(a,w*2),M.fromArray(a,X*2),p.fromArray(a,J*2),f.sub(u),d.sub(u),M.sub(v),p.sub(v);let re=1/(M.x*p.y-p.x*M.y);isFinite(re)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-M.y).multiplyScalar(re),b.copy(d).multiplyScalar(M.x).addScaledVector(f,-p.x).multiplyScalar(re),c[w].add(m),c[X].add(m),c[J].add(m),h[w].add(b),h[X].add(b),h[J].add(b))}let g=this.groups;g.length===0&&(g=[{start:0,count:n.length}]);for(let w=0,X=g.length;w<X;++w){let J=g[w],re=J.start,k=J.count;for(let V=re,se=re+k;V<se;V+=3)y(n[V+0],n[V+1],n[V+2])}let R=new N,C=new N,I=new N,$=new N;function E(w){I.fromArray(r,w*3),$.copy(I);let X=c[w];R.copy(X),R.sub(I.multiplyScalar(I.dot(X))).normalize(),C.crossVectors($,X);let re=C.dot(h[w])<0?-1:1;l[w*4]=R.x,l[w*4+1]=R.y,l[w*4+2]=R.z,l[w*4+3]=re}for(let w=0,X=g.length;w<X;++w){let J=g[w],re=J.start,k=J.count;for(let V=re,se=re+k;V<se;V+=3)E(n[V+0]),E(n[V+1]),E(n[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new zt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new ft,ps=new dr,Ga=new Vn,qu=new N,Xs=new N,qs=new N,Ys=new N,Bl=new N,Va=new N,Wa=new Ue,Xa=new Ue,qa=new Ue,Yu=new N,Ku=new N,Zu=new N,Ya=new N,Ka=new N,je=class extends Wt{constructor(e=new Ct,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bl.fromBufferAttribute(u,e),a?Va.addScaledVector(Bl,h):Va.addScaledVector(Bl.sub(t),h))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Ga.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ga,qu)===null||ps.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=f.length;v<M;v++){let p=f[v],m=a[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,R=y;g<R;g+=3){let C=o.getX(g),I=o.getX(g+1),$=o.getX(g+2);s=Za(this,m,e,n,c,h,u,C,I,$),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=v,m=M;p<m;p+=3){let b=o.getX(p),y=o.getX(p+1),g=o.getX(p+2);s=Za(this,a,e,n,c,h,u,b,y,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=f.length;v<M;v++){let p=f[v],m=a[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let g=b,R=y;g<R;g+=3){let C=g,I=g+1,$=g+2;s=Za(this,m,e,n,c,h,u,C,I,$),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=v,m=M;p<m;p+=3){let b=p,y=p+1,g=p+2;s=Za(this,a,e,n,c,h,u,b,y,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Im(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ei,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:i}}function Za(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xs),i.getVertexPosition(l,qs),i.getVertexPosition(c,Ys);let h=Im(i,e,t,n,Xs,qs,Ys,Ya);if(h){s&&(Wa.fromBufferAttribute(s,o),Xa.fromBufferAttribute(s,l),qa.fromBufferAttribute(s,c),h.uv=ys.getInterpolation(Ya,Xs,qs,Ys,Wa,Xa,qa,new Ue)),r&&(Wa.fromBufferAttribute(r,o),Xa.fromBufferAttribute(r,l),qa.fromBufferAttribute(r,c),h.uv1=ys.getInterpolation(Ya,Xs,qs,Ys,Wa,Xa,qa,new Ue),h.uv2=h.uv1),a&&(Yu.fromBufferAttribute(a,o),Ku.fromBufferAttribute(a,l),Zu.fromBufferAttribute(a,c),h.normal=ys.getInterpolation(Ya,Xs,qs,Ys,Yu,Ku,Zu,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};ys.getNormal(Xs,qs,Ys,u.normal),h.face=u}return h}var Rn=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function v(M,p,m,b,y,g,R,C,I,$,E){let w=g/I,X=R/$,J=g/2,re=R/2,k=C/2,V=I+1,se=$+1,pe=0,oe=0,Z=new N;for(let z=0;z<se;z++){let T=z*X-re;for(let q=0;q<V;q++){let B=q*w-J;Z[M]=B*b,Z[p]=T*y,Z[m]=k,c.push(Z.x,Z.y,Z.z),Z[M]=0,Z[p]=0,Z[m]=C>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(q/I),u.push(1-z/$),pe+=1}}for(let z=0;z<$;z++)for(let T=0;T<I;T++){let q=f+T+V*z,B=f+T+V*(z+1),W=f+(T+1)+V*(z+1),te=f+(T+1)+V*z;l.push(q,B,te),l.push(B,W,te),oe+=6}o.addGroup(d,oe,E),d+=oe,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function Dm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function od(i){return i.getRenderTarget()===null?i.outputColorSpace:It.workingColorSpace}var Er={clone:mr,merge:In},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kt=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Zs=1,hc=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Ks,Zs,e,t);s.layers=this.layers,this.add(s);let r=new kt(Ks,Zs,e,t);r.layers=this.layers,this.add(r);let a=new kt(Ks,Zs,e,t);a.layers=this.layers,this.add(a);let o=new kt(Ks,Zs,e,t);o.layers=this.layers,this.add(o);let l=new kt(Ks,Zs,e,t);l.layers=this.layers,this.add(l);let c=new kt(Ks,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ao=class extends _n{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Jr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===bs?Bt:kn),this.texture=new Ao(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:bi});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=yn),new hc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hl=new N,km=new N,zm=new wt,ki=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zm.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Vn,$a=new N,ra=class{constructor(e=new ki,t=new ki,n=new ki,s=new ki,r=new ki,a=new ki){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],v=s[9],M=s[10],p=s[11],m=s[12],b=s[13],y=s[14],g=s[15];if(n[0].setComponents(l-r,f-c,p-d,g-m).normalize(),n[1].setComponents(l+r,f+c,p+d,g+m).normalize(),n[2].setComponents(l+a,f+h,p+v,g+b).normalize(),n[3].setComponents(l-a,f-h,p-v,g-b).normalize(),n[4].setComponents(l-o,f-u,p-M,g-y).normalize(),t===Oi)n[5].setComponents(l+o,f+u,p+M,g+y).normalize();else if(t===vo)n[5].setComponents(o,u,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ld(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Om(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),c.onUploadCallback();let M;if(u instanceof Float32Array)M=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)M=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)M=i.SHORT;else if(u instanceof Uint32Array)M=i.UNSIGNED_INT;else if(u instanceof Int32Array)M=i.INT;else if(u instanceof Int8Array)M=i.BYTE;else if(u instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:M,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let M=0,p=v.length;M<p;M++){let m=v[M];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var en=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],v=[],M=[],p=[];for(let m=0;m<h;m++){let b=m*f-a;for(let y=0;y<c;y++){let g=y*u-r;v.push(g,-b,0),M.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let y=b+c*m,g=b+c*(m+1),R=b+1+c*(m+1),C=b+1+c*m;d.push(y,g,C),d.push(g,R,C)}this.setIndex(d),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(M,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`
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
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,O0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Fm,alphahash_pars_fragment:Bm,alphamap_fragment:Hm,alphamap_pars_fragment:Gm,alphatest_fragment:Vm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Km,begin_vertex:Zm,beginnormal_vertex:$m,bsdfs:Jm,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:a0,color_vertex:o0,common:l0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:f0,emissivemap_fragment:d0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:v0,envmap_common_pars_fragment:x0,envmap_pars_fragment:y0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:b0,fog_pars_vertex:S0,fog_fragment:E0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_fragment:w0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:k0,lights_physical_fragment:z0,lights_physical_pars_fragment:O0,lights_fragment_begin:F0,lights_fragment_maps:B0,lights_fragment_end:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:K0,map_particle_pars_fragment:Z0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:J0,morphcolor_vertex:j0,morphnormal_vertex:Q0,morphtarget_pars_vertex:eg,morphtarget_vertex:tg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:ag,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:fg,packing:dg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:vg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:Mg,shadowmap_vertex:bg,shadowmask_pars_fragment:Sg,skinbase_vertex:Eg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:wg,specularmap_fragment:Rg,specularmap_pars_fragment:Cg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Lg,transmission_fragment:Ig,transmission_pars_fragment:Dg,uv_pars_fragment:Ug,uv_pars_vertex:Ng,uv_vertex:kg,worldpos_vertex:zg,background_vert:Og,background_frag:Fg,backgroundCube_vert:Bg,backgroundCube_frag:Hg,cube_vert:Gg,cube_frag:Vg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Yg,equirect_vert:Kg,equirect_frag:Zg,linedashed_vert:$g,linedashed_frag:Jg,meshbasic_vert:jg,meshbasic_frag:Qg,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:vv},Ve={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},_i={basic:{uniforms:In([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:In([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:In([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:In([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:In([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:In([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:In([Ve.points,Ve.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:In([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:In([Ve.common,Ve.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:In([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:In([Ve.sprite,Ve.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:In([Ve.common,Ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:In([Ve.lights,Ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};_i.physical={uniforms:In([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Ja={r:0,b:0,g:0};function xv(i,e,t,n,s,r,a){let o=new Ye(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(p,m){let b=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?M(o,l):y&&y.isColor&&(M(y,1),b=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Jo)?(h===void 0&&(h=new je(new Rn(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:mr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=It.getTransfer(y.colorSpace)!==Xt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new je(new en(2,2),new xt({name:"BackgroundMaterial",uniforms:mr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=It.getTransfer(y.colorSpace)!==Xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function M(p,m){p.getRGB(Ja,od(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,M(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,M(o,l)},render:v}}function yv(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(k,V,se,pe,oe){let Z=!1;if(a){let z=M(pe,se,V);c!==z&&(c=z,d(c.object)),Z=m(k,pe,se,oe),Z&&b(k,pe,se,oe)}else{let z=V.wireframe===!0;(c.geometry!==pe.id||c.program!==se.id||c.wireframe!==z)&&(c.geometry=pe.id,c.program=se.id,c.wireframe=z,Z=!0)}oe!==null&&t.update(oe,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,$(k,V,se,pe),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(oe).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function v(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function M(k,V,se){let pe=se.wireframe===!0,oe=o[k.id];oe===void 0&&(oe={},o[k.id]=oe);let Z=oe[V.id];Z===void 0&&(Z={},oe[V.id]=Z);let z=Z[pe];return z===void 0&&(z=p(f()),Z[pe]=z),z}function p(k){let V=[],se=[],pe=[];for(let oe=0;oe<s;oe++)V[oe]=0,se[oe]=0,pe[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:se,attributeDivisors:pe,object:k,attributes:{},index:null}}function m(k,V,se,pe){let oe=c.attributes,Z=V.attributes,z=0,T=se.getAttributes();for(let q in T)if(T[q].location>=0){let W=oe[q],te=Z[q];if(te===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(te=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(te=k.instanceColor)),W===void 0||W.attribute!==te||te&&W.data!==te.data)return!0;z++}return c.attributesNum!==z||c.index!==pe}function b(k,V,se,pe){let oe={},Z=V.attributes,z=0,T=se.getAttributes();for(let q in T)if(T[q].location>=0){let W=Z[q];W===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(W=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(W=k.instanceColor));let te={};te.attribute=W,W&&W.data&&(te.data=W.data),oe[q]=te,z++}c.attributes=oe,c.attributesNum=z,c.index=pe}function y(){let k=c.newAttributes;for(let V=0,se=k.length;V<se;V++)k[V]=0}function g(k){R(k,0)}function R(k,V){let se=c.newAttributes,pe=c.enabledAttributes,oe=c.attributeDivisors;se[k]=1,pe[k]===0&&(i.enableVertexAttribArray(k),pe[k]=1),oe[k]!==V&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,V),oe[k]=V)}function C(){let k=c.newAttributes,V=c.enabledAttributes;for(let se=0,pe=V.length;se<pe;se++)V[se]!==k[se]&&(i.disableVertexAttribArray(se),V[se]=0)}function I(k,V,se,pe,oe,Z,z){z===!0?i.vertexAttribIPointer(k,V,se,oe,Z):i.vertexAttribPointer(k,V,se,pe,oe,Z)}function $(k,V,se,pe){if(n.isWebGL2===!1&&(k.isInstancedMesh||pe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let oe=pe.attributes,Z=se.getAttributes(),z=V.defaultAttributeValues;for(let T in Z){let q=Z[T];if(q.location>=0){let B=oe[T];if(B===void 0&&(T==="instanceMatrix"&&k.instanceMatrix&&(B=k.instanceMatrix),T==="instanceColor"&&k.instanceColor&&(B=k.instanceColor)),B!==void 0){let W=B.normalized,te=B.itemSize,ge=t.get(B);if(ge===void 0)continue;let j=ge.buffer,H=ge.type,xe=ge.bytesPerElement,Ce=n.isWebGL2===!0&&(H===i.INT||H===i.UNSIGNED_INT||B.gpuType===Yf);if(B.isInterleavedBufferAttribute){let be=B.data,Y=be.stride,ae=B.offset;if(be.isInstancedInterleavedBuffer){for(let Ae=0;Ae<q.locationSize;Ae++)R(q.location+Ae,be.meshPerAttribute);k.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)g(q.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ae=0;Ae<q.locationSize;Ae++)I(q.location+Ae,te/q.locationSize,H,W,Y*xe,(ae+te/q.locationSize*Ae)*xe,Ce)}else{if(B.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)R(q.location+be,B.meshPerAttribute);k.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let be=0;be<q.locationSize;be++)g(q.location+be);i.bindBuffer(i.ARRAY_BUFFER,j);for(let be=0;be<q.locationSize;be++)I(q.location+be,te/q.locationSize,H,W,te*xe,te/q.locationSize*be*xe,Ce)}}else if(z!==void 0){let W=z[T];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(q.location,W);break;case 3:i.vertexAttrib3fv(q.location,W);break;case 4:i.vertexAttrib4fv(q.location,W);break;default:i.vertexAttrib1fv(q.location,W)}}}}C()}function E(){J();for(let k in o){let V=o[k];for(let se in V){let pe=V[se];for(let oe in pe)v(pe[oe].object),delete pe[oe];delete V[se]}delete o[k]}}function w(k){if(o[k.id]===void 0)return;let V=o[k.id];for(let se in V){let pe=V[se];for(let oe in pe)v(pe[oe].object),delete pe[oe];delete V[se]}delete o[k.id]}function X(k){for(let V in o){let se=o[V];if(se[k.id]===void 0)continue;let pe=se[k.id];for(let oe in pe)v(pe[oe].object),delete pe[oe];delete se[k.id]}}function J(){re(),h=!0,c!==l&&(c=l,d(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:J,resetDefaultState:re,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:X,initAttributes:y,enableAttribute:g,disableUnusedAttributes:C}}function _v(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,v;if(s)d=i,v="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[v](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let M=0;M<f;M++)v+=u[M];t.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Mv(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,g=a||e.has("OES_texture_float"),R=y&&g,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:v,maxAttributes:M,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:y,floatFragmentTextures:g,floatVertexTextures:R,maxSamples:C}}function bv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ki,o=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,y=b*4,g=m.clippingState||null;l.value=g,g=h(v,f,y,d);for(let R=0;R!==y;++R)g[R]=t[R];m.clippingState=g,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,v!==!0||p===null){let m=d+M*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,g=d;y!==M;++y,g+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function Sv(i){let e=new WeakMap;function t(a,o){return o===ic?a.mapping=lr:o===sc&&(a.mapping=cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ic||o===sc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new uc(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=4,$u=[.125,.215,.35,.446,.526,.582],xs=20,Gl=new ns,Ju=new Ye,Vl=null,Wl=0,Xl=0,gs=(1+Math.sqrt(5))/2,$s=1/gs,ju=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,gs,$s),new N(0,gs,-$s),new N($s,0,gs),new N(-$s,0,gs),new N(gs,$s,0),new N(-gs,$s,0)],gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Wl,Xl),e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:zn,format:$n,colorSpace:on,depthBuffer:!1},s=Qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ev(r)),this._blurMaterial=Tv(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,n,s){let o=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ju),h.toneMapping=Si,h.autoClear=!1;let d=new Ut({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),v=new je(new Rn,d),M=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,M=!0):(d.color.copy(Ju),M=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;ja(s,b*y,m>2?y:0,y,y),h.setRenderTarget(s),M&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===lr||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Gl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ju[(s-1)%ju.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xs-1),M=r/v,p=isFinite(r)?1+Math.floor(h*M):xs;p>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xs}`);let m=[],b=0;for(let I=0;I<xs;++I){let $=I/M,E=Math.exp(-$*$/2);m.push(E),I===0?b+=E:I<p&&(b+=2*E)}for(let I=0;I<m.length;I++)m[I]=m[I]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-n;let g=this._sizeLods[s],R=3*g*(s>y-nr?s-y+nr:0),C=4*(this._cubeSize-g);ja(t,R,C,3*g,2*g),l.setRenderTarget(t),l.render(u,Gl)}};function Ev(i){let e=[],t=[],n=[],s=i,r=i-nr+1+$u.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-nr?l=$u[a-i+nr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,M=3,p=2,m=1,b=new Float32Array(M*v*d),y=new Float32Array(p*v*d),g=new Float32Array(m*v*d);for(let C=0;C<d;C++){let I=C%3*2/3-1,$=C>2?0:-1,E=[I,$,0,I+2/3,$,0,I+2/3,$+1,0,I,$,0,I+2/3,$+1,0,I,$+1,0];b.set(E,M*v*C),y.set(f,p*v*C);let w=[C,C,C,C,C,C];g.set(w,m*v*C)}let R=new Ct;R.setAttribute("position",new zt(b,M)),R.setAttribute("uv",new zt(y,p)),R.setAttribute("faceIndex",new zt(g,m)),e.push(R),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qu(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tv(i,e,t){let n=new Float32Array(xs),s=new N(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function ef(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function tf(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function Av(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ic||l===sc,h=l===lr||l===cr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new gr(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rv(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let M=f.morphAttributes[v];for(let p=0,m=M.length;p<m;p++)e.remove(M[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)e.update(f[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let M=d[v];for(let p=0,m=M.length;p<m;p++)e.update(M[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,v=u.attributes.position,M=0;if(d!==null){let b=d.array;M=d.version;for(let y=0,g=b.length;y<g;y+=3){let R=b[y+0],C=b[y+1],I=b[y+2];f.push(R,C,C,I,I,R)}}else if(v!==void 0){let b=v.array;M=v.version;for(let y=0,g=b.length/3-1;y<g;y+=3){let R=y+0,C=y+1,I=y+2;f.push(R,C,C,I,I,R)}}else return;let p=new(rd(f)?Eo:So)(f,1);p.version=M;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Cv(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,v){i.drawElements(r,v,o,d*l),t.update(v,r,1)}function u(d,v,M){if(M===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,v,o,d*l,M),t.update(v,r,M)}function f(d,v,M){if(M===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<M;m++)this.render(d[m]/l,v[m]);else{p.multiDrawElementsWEBGL(r,v,0,o,d,0,M);let m=0;for(let b=0;b<M;b++)m+=v[b];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Pv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,e){return i[0]-e[0]}function Iv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Dv(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Ht,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=d!==void 0?d.length:0,M=r.get(h);if(M===void 0||M.count!==v){let k=function(){J.dispose(),r.delete(h),h.removeEventListener("dispose",k)};M!==void 0&&M.texture.dispose();let b=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,g=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],$=0;b===!0&&($=1),y===!0&&($=2),g===!0&&($=3);let E=h.attributes.position.count*$,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let X=new Float32Array(E*w*4*v),J=new Mo(X,E,w,v);J.type=zi,J.needsUpdate=!0;let re=$*4;for(let V=0;V<v;V++){let se=R[V],pe=C[V],oe=I[V],Z=E*w*4*V;for(let z=0;z<se.count;z++){let T=z*re;b===!0&&(a.fromBufferAttribute(se,z),X[Z+T+0]=a.x,X[Z+T+1]=a.y,X[Z+T+2]=a.z,X[Z+T+3]=0),y===!0&&(a.fromBufferAttribute(pe,z),X[Z+T+4]=a.x,X[Z+T+5]=a.y,X[Z+T+6]=a.z,X[Z+T+7]=0),g===!0&&(a.fromBufferAttribute(oe,z),X[Z+T+8]=a.x,X[Z+T+9]=a.y,X[Z+T+10]=a.z,X[Z+T+11]=oe.itemSize===4?a.w:1)}}M={count:v,texture:J,size:new Ue(E,w)},r.set(h,M),h.addEventListener("dispose",k)}let p=0;for(let b=0;b<f.length;b++)p+=f[b];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",M.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",M.size)}else{let d=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==d){v=[];for(let y=0;y<d;y++)v[y]=[y,0];n[h.id]=v}for(let y=0;y<d;y++){let g=v[y];g[0]=y,g[1]=f[y]}v.sort(Iv);for(let y=0;y<8;y++)y<d&&v[y][1]?(o[y][0]=v[y][0],o[y][1]=v[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Lv);let M=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let g=o[y],R=g[0],C=g[1];R!==Number.MAX_SAFE_INTEGER&&C?(M&&h.getAttribute("morphTarget"+y)!==M[R]&&h.setAttribute("morphTarget"+y,M[R]),p&&h.getAttribute("morphNormal"+y)!==p[R]&&h.setAttribute("morphNormal"+y,p[R]),s[y]=C,m+=C):(M&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let b=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Uv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var wo=class extends _n{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ms,h!==Ms&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Ji),n===void 0&&h===hr&&(n=_s),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cd=new _n,hd=new wo(1,1);hd.compareFunction=id;var ud=new Mo,fd=new cc,dd=new Ao,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),cn(t,n)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),cn(t,n)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),cn(t,n)}}function Gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?hd:cd;t.setTexture2D(e||r,s)}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dd,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ud,s)}function ex(i){switch(i){case 5126:return Nv;case 35664:return kv;case 35665:return zv;case 35666:return Ov;case 35674:return Fv;case 35675:return Bv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Kv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function tx(i,e){i.uniform1fv(this.addr,e)}function nx(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function ix(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function sx(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function rx(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ax(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ox(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lx(i,e){i.uniform1iv(this.addr,e)}function cx(i,e){i.uniform2iv(this.addr,e)}function hx(i,e){i.uniform3iv(this.addr,e)}function ux(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function dx(i,e){i.uniform2uiv(this.addr,e)}function px(i,e){i.uniform3uiv(this.addr,e)}function mx(i,e){i.uniform4uiv(this.addr,e)}function gx(i,e,t){let n=this.cache,s=e.length,r=el(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||cd,r[a])}function vx(i,e,t){let n=this.cache,s=e.length,r=el(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fd,r[a])}function xx(i,e,t){let n=this.cache,s=e.length,r=el(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||dd,r[a])}function yx(i,e,t){let n=this.cache,s=e.length,r=el(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ud,r[a])}function _x(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return yx}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ex(t.type)}},dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function lf(i,e){i.seq.push(e),i.map[e.id]=e}function Mx(i,e,t){let n=i.name,s=n.length;for(ql.lastIndex=0;;){let r=ql.exec(n),a=ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lf(t,c===void 0?new fc(o,i,e):new dc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new pc(o),lf(t,u)),t=u}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Mx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bx=37297,Sx=0;function Ex(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Tx(i){let e=It.getPrimaries(It.workingColorSpace),t=It.getPrimaries(i),n;switch(e===t?n="":e===go&&t===mo?n="LinearDisplayP3ToLinearSRGB":e===mo&&t===go&&(n="LinearSRGBToLinearDisplayP3"),i){case on:case Qo:return[n,"LinearTransferOETF"];case Bt:case $c:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ex(i.getShaderSource(e),a)}else return s}function Ax(i,e){let t=Tx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function wx(i,e){let t;switch(e){case Ip:t="Linear";break;case Dp:t="Reinhard";break;case Up:t="OptimizedCineon";break;case Np:t="ACESFilmic";break;case zp:t="AgX";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Rx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ir).join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ir).join(`
`)}function Px(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ir(i){return i!==""}function uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(Ix,Ux)}var Dx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ux(i,e){let t=bt[e];if(t===void 0){let n=Dx.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mc(t)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(i){return i.replace(Nx,kx)}function kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Ox(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function Bx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xf:e="ENVMAP_BLENDING_MULTIPLY";break;case Pp:e="ENVMAP_BLENDING_MIX";break;case Lp:e="ENVMAP_BLENDING_ADD";break}return e}function Hx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Gx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zx(t),c=Ox(t),h=Fx(t),u=Bx(t),f=Hx(t),d=t.isWebGL2?"":Rx(t),v=Cx(t),M=Px(r),p=s.createProgram(),m,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ir).join(`
`),m.length>0&&(m+=`
`),b=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ir).join(`
`),b.length>0&&(b+=`
`)):(m=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),b=[d,pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?bt.tonemapping_pars_fragment:"",t.toneMapping!==Si?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=mc(a),a=uf(a,t),a=ff(a,t),o=mc(o),o=uf(o,t),o=ff(o,t),a=df(a),o=df(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let g=y+m+a,R=y+b+o,C=cf(s,s.VERTEX_SHADER,g),I=cf(s,s.FRAGMENT_SHADER,R);s.attachShader(p,C),s.attachShader(p,I),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function $(J){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(p).trim(),k=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(I).trim(),se=!0,pe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,I);else{let oe=hf(s,C,"vertex"),Z=hf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+oe+`
`+Z)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(k===""||V==="")&&(pe=!1);pe&&(J.diagnostics={runnable:se,programLog:re,vertexShader:{log:k,prefix:m},fragmentShader:{log:V,prefix:b}})}s.deleteShader(C),s.deleteShader(I),E=new or(s,p),w=Lx(s,p)}let E;this.getUniforms=function(){return E===void 0&&$(this),E};let w;this.getAttributes=function(){return w===void 0&&$(this),w};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(p,bx)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=I,this}var Vx=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Wx(i,e,t,n,s,r,a){let o=new bo,l=new gc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return E===0?"uv":`uv${E}`}function p(E,w,X,J,re){let k=J.fog,V=re.geometry,se=E.isMeshStandardMaterial?J.environment:null,pe=(E.isMeshStandardMaterial?t:e).get(E.envMap||se),oe=pe&&pe.mapping===Jo?pe.image.height:null,Z=v[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,T=z!==void 0?z.length:0,q=0;V.morphAttributes.position!==void 0&&(q=1),V.morphAttributes.normal!==void 0&&(q=2),V.morphAttributes.color!==void 0&&(q=3);let B,W,te,ge;if(Z){let Qe=_i[Z];B=Qe.vertexShader,W=Qe.fragmentShader}else B=E.vertexShader,W=E.fragmentShader,l.update(E),te=l.getVertexShaderID(E),ge=l.getFragmentShaderID(E);let j=i.getRenderTarget(),H=re.isInstancedMesh===!0,xe=re.isBatchedMesh===!0,Ce=!!E.map,be=!!E.matcap,Y=!!pe,ae=!!E.aoMap,Ae=!!E.lightMap,Se=!!E.bumpMap,ce=!!E.normalMap,Pe=!!E.displacementMap,ze=!!E.emissiveMap,P=!!E.metalnessMap,A=!!E.roughnessMap,ne=E.anisotropy>0,Ee=E.clearcoat>0,_e=E.iridescence>0,Q=E.sheen>0,Fe=E.transmission>0,Ie=ne&&!!E.anisotropyMap,We=Ee&&!!E.clearcoatMap,Xe=Ee&&!!E.clearcoatNormalMap,Ze=Ee&&!!E.clearcoatRoughnessMap,we=_e&&!!E.iridescenceMap,ct=_e&&!!E.iridescenceThicknessMap,qe=Q&&!!E.sheenColorMap,et=Q&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Be=!!E.specularColorMap,nt=!!E.specularIntensityMap,pt=Fe&&!!E.transmissionMap,Tt=Fe&&!!E.thicknessMap,it=!!E.gradientMap,Ne=!!E.alphaMap,G=E.alphaTest>0,Ge=!!E.alphaHash,Oe=!!E.extensions,O=!!V.attributes.uv1,ue=!!V.attributes.uv2,Re=!!V.attributes.uv3,Je=Si;return E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Je=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:B,fragmentShader:W,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:ge,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:xe,instancing:H,instancingColor:H&&re.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:on,map:Ce,matcap:be,envMap:Y,envMapMode:Y&&pe.mapping,envMapCubeUVHeight:oe,aoMap:ae,lightMap:Ae,bumpMap:Se,normalMap:ce,displacementMap:f&&Pe,emissiveMap:ze,normalMapObjectSpace:ce&&E.normalMapType===$p,normalMapTangentSpace:ce&&E.normalMapType===nd,metalnessMap:P,roughnessMap:A,anisotropy:ne,anisotropyMap:Ie,clearcoat:Ee,clearcoatMap:We,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Ze,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:ct,sheen:Q,sheenColorMap:qe,sheenRoughnessMap:et,specularMap:$e,specularColorMap:Be,specularIntensityMap:nt,transmission:Fe,transmissionMap:pt,thicknessMap:Tt,gradientMap:it,opaque:E.transparent===!1&&E.blending===rr,alphaMap:Ne,alphaTest:G,alphaHash:Ge,combine:E.combine,mapUv:Ce&&M(E.map.channel),aoMapUv:ae&&M(E.aoMap.channel),lightMapUv:Ae&&M(E.lightMap.channel),bumpMapUv:Se&&M(E.bumpMap.channel),normalMapUv:ce&&M(E.normalMap.channel),displacementMapUv:Pe&&M(E.displacementMap.channel),emissiveMapUv:ze&&M(E.emissiveMap.channel),metalnessMapUv:P&&M(E.metalnessMap.channel),roughnessMapUv:A&&M(E.roughnessMap.channel),anisotropyMapUv:Ie&&M(E.anisotropyMap.channel),clearcoatMapUv:We&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:et&&M(E.sheenRoughnessMap.channel),specularMapUv:$e&&M(E.specularMap.channel),specularColorMapUv:Be&&M(E.specularColorMap.channel),specularIntensityMapUv:nt&&M(E.specularIntensityMap.channel),transmissionMapUv:pt&&M(E.transmissionMap.channel),thicknessMapUv:Tt&&M(E.thicknessMap.channel),alphaMapUv:Ne&&M(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ce||ne),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:O,vertexUv2s:ue,vertexUv3s:Re,pointsUvs:re.isPoints===!0&&!!V.attributes.uv&&(Ce||Ne),fog:!!k,useFog:E.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:re.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:q,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ce&&E.map.isVideoTexture===!0&&It.getTransfer(E.map.colorSpace)===Xt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===$t,flipSided:E.side===mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Oe&&E.extensions.derivatives===!0,extensionFragDepth:Oe&&E.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let X in E.defines)w.push(X),w.push(E.defines[X]);return E.isRawShaderMaterial===!1&&(b(w,E),y(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function b(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function g(E){let w=v[E.type],X;if(w){let J=_i[w];X=Er.clone(J.uniforms)}else X=E.uniforms;return X}function R(E,w){let X;for(let J=0,re=c.length;J<re;J++){let k=c[J];if(k.cacheKey===w){X=k,++X.usedTimes;break}}return X===void 0&&(X=new Gx(i,w,E,r),c.push(X)),X}function C(E){if(--E.usedTimes===0){let w=c.indexOf(E);c[w]=c[c.length-1],c.pop(),E.destroy()}}function I(E){l.remove(E)}function $(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:c,dispose:$}}function Xx(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,v,M,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:M,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=M,m.group=p),e++,m}function o(u,f,d,v,M,p){let m=a(u,f,d,v,M,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,v,M,p){let m=a(u,f,d,v,M,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||qx),n.length>1&&n.sort(f||mf),s.length>1&&s.sort(f||mf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Yx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gf,i.set(n,[a])):s>=r.length?(a=new gf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ye};break;case"SpotLight":t={position:new N,direction:new N,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jx(i,e){let t=new Kx,n=Zx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new ft,o=new ft;function l(h,u){let f=0,d=0,v=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let M=0,p=0,m=0,b=0,y=0,g=0,R=0,C=0,I=0,$=0,E=0;h.sort(Jx);let w=u===!0?Math.PI:1;for(let J=0,re=h.length;J<re;J++){let k=h[J],V=k.color,se=k.intensity,pe=k.distance,oe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=V.r*se*w,d+=V.g*se*w,v+=V.b*se*w;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(k.sh.coefficients[Z],se);E++}else if(k.isDirectionalLight){let Z=t.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity*w),k.castShadow){let z=k.shadow,T=n.get(k);T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,s.directionalShadow[M]=T,s.directionalShadowMap[M]=oe,s.directionalShadowMatrix[M]=k.shadow.matrix,g++}s.directional[M]=Z,M++}else if(k.isSpotLight){let Z=t.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(V).multiplyScalar(se*w),Z.distance=pe,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,s.spot[m]=Z;let z=k.shadow;if(k.map&&(s.spotLightMap[I]=k.map,I++,z.updateMatrices(k),k.castShadow&&$++),s.spotLightMatrix[m]=z.matrix,k.castShadow){let T=n.get(k);T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,s.spotShadow[m]=T,s.spotShadowMap[m]=oe,C++}m++}else if(k.isRectAreaLight){let Z=t.get(k);Z.color.copy(V).multiplyScalar(se),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),s.rectArea[b]=Z,b++}else if(k.isPointLight){let Z=t.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity*w),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){let z=k.shadow,T=n.get(k);T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,T.shadowCameraNear=z.camera.near,T.shadowCameraFar=z.camera.far,s.pointShadow[p]=T,s.pointShadowMap[p]=oe,s.pointShadowMatrix[p]=k.shadow.matrix,R++}s.point[p]=Z,p++}else if(k.isHemisphereLight){let Z=t.get(k);Z.skyColor.copy(k.color).multiplyScalar(se*w),Z.groundColor.copy(k.groundColor).multiplyScalar(se*w),s.hemi[y]=Z,y++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=v;let X=s.hash;(X.directionalLength!==M||X.pointLength!==p||X.spotLength!==m||X.rectAreaLength!==b||X.hemiLength!==y||X.numDirectionalShadows!==g||X.numPointShadows!==R||X.numSpotShadows!==C||X.numSpotMaps!==I||X.numLightProbes!==E)&&(s.directional.length=M,s.spot.length=m,s.rectArea.length=b,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=g,s.directionalShadowMap.length=g,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=g,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=C+I-$,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=E,X.directionalLength=M,X.pointLength=p,X.spotLength=m,X.rectAreaLength=b,X.hemiLength=y,X.numDirectionalShadows=g,X.numPointShadows=R,X.numSpotShadows=C,X.numSpotMaps=I,X.numLightProbes=E,s.version=$x++)}function c(h,u){let f=0,d=0,v=0,M=0,p=0,m=u.matrixWorldInverse;for(let b=0,y=h.length;b<y;b++){let g=h[b];if(g.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),f++}else if(g.isSpotLight){let R=s.spot[v];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let R=s.rectArea[M];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(g.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(g.width*.5,0,0),R.halfHeight.set(0,g.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),M++}else if(g.isPointLight){let R=s.point[d];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(g.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function vf(i,e){let t=new jx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qx(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new vf(i,e),t.set(r,[l])):a>=o.length?(l=new vf(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var xc=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`;function n1(i,e,t){let n=new ra,s=new Ue,r=new Ue,a=new Ht,o=new xc({depthPacking:Zp}),l=new yc,c={},h=t.maxTextureSize,u={[Ei]:mn,[mn]:Ei,[$t]:$t},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Ct;v.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new je(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wf;let m=this.type;this.render=function(C,I,$){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),J=i.state;J.setBlending(bi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let re=m!==Ni&&this.type===Ni,k=m===Ni&&this.type!==Ni;for(let V=0,se=C.length;V<se;V++){let pe=C[V],oe=pe.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;s.copy(oe.mapSize);let Z=oe.getFrameExtents();if(s.multiply(Z),r.copy(oe.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,oe.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,oe.mapSize.y=r.y)),oe.map===null||re===!0||k===!0){let T=this.type!==Ni?{minFilter:an,magFilter:an}:{};oe.map!==null&&oe.map.dispose(),oe.map=new gn(s.x,s.y,T),oe.map.texture.name=pe.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();let z=oe.getViewportCount();for(let T=0;T<z;T++){let q=oe.getViewport(T);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),J.viewport(a),oe.updateMatrices(pe,T),n=oe.getFrustum(),g(I,$,oe.camera,pe,this.type)}oe.isPointLightShadow!==!0&&this.type===Ni&&b(oe,$),oe.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,w,X)};function b(C,I){let $=e.update(M);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,$,f,M,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,$,d,M,null)}function y(C,I,$,E){let w=null,X=$.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(X!==void 0)w=X;else if(w=$.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let J=w.uuid,re=I.uuid,k=c[J];k===void 0&&(k={},c[J]=k);let V=k[re];V===void 0&&(V=w.clone(),k[re]=V,I.addEventListener("dispose",R)),w=V}if(w.visible=I.visible,w.wireframe=I.wireframe,E===Ni?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:u[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,$.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let J=i.properties.get(w);J.light=$}return w}function g(C,I,$,E,w){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Ni)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld);let re=e.update(C),k=C.material;if(Array.isArray(k)){let V=re.groups;for(let se=0,pe=V.length;se<pe;se++){let oe=V[se],Z=k[oe.materialIndex];if(Z&&Z.visible){let z=y(C,Z,E,w);C.onBeforeShadow(i,C,I,$,re,z,oe),i.renderBufferDirect($,null,re,z,C,oe),C.onAfterShadow(i,C,I,$,re,z,oe)}}}else if(k.visible){let V=y(C,k,E,w);C.onBeforeShadow(i,C,I,$,re,V,null),i.renderBufferDirect($,null,re,V,C,null),C.onAfterShadow(i,C,I,$,re,V,null)}}let J=C.children;for(let re=0,k=J.length;re<k;re++)g(J[re],I,$,E,w)}function R(C){C.target.removeEventListener("dispose",R);for(let $ in c){let E=c[$],w=C.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function i1(i,e,t){let n=t.isWebGL2;function s(){let G=!1,Ge=new Ht,Oe=null,O=new Ht(0,0,0,0);return{setMask:function(ue){Oe!==ue&&!G&&(i.colorMask(ue,ue,ue,ue),Oe=ue)},setLocked:function(ue){G=ue},setClear:function(ue,Re,Je,Ke,Qe){Qe===!0&&(ue*=Ke,Re*=Ke,Je*=Ke),Ge.set(ue,Re,Je,Ke),O.equals(Ge)===!1&&(i.clearColor(ue,Re,Je,Ke),O.copy(Ge))},reset:function(){G=!1,Oe=null,O.set(-1,0,0,0)}}}function r(){let G=!1,Ge=null,Oe=null,O=null;return{setTest:function(ue){ue?xe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ue){Ge!==ue&&!G&&(i.depthMask(ue),Ge=ue)},setFunc:function(ue){if(Oe!==ue){switch(ue){case Sp:i.depthFunc(i.NEVER);break;case Ep:i.depthFunc(i.ALWAYS);break;case Tp:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case Ap:i.depthFunc(i.EQUAL);break;case wp:i.depthFunc(i.GEQUAL);break;case Rp:i.depthFunc(i.GREATER);break;case Cp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=ue}},setLocked:function(ue){G=ue},setClear:function(ue){O!==ue&&(i.clearDepth(ue),O=ue)},reset:function(){G=!1,Ge=null,Oe=null,O=null}}}function a(){let G=!1,Ge=null,Oe=null,O=null,ue=null,Re=null,Je=null,Ke=null,Qe=null;return{setTest:function(_t){G||(_t?xe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(_t){Ge!==_t&&!G&&(i.stencilMask(_t),Ge=_t)},setFunc:function(_t,Lt,jt){(Oe!==_t||O!==Lt||ue!==jt)&&(i.stencilFunc(_t,Lt,jt),Oe=_t,O=Lt,ue=jt)},setOp:function(_t,Lt,jt){(Re!==_t||Je!==Lt||Ke!==jt)&&(i.stencilOp(_t,Lt,jt),Re=_t,Je=Lt,Ke=jt)},setLocked:function(_t){G=_t},setClear:function(_t){Qe!==_t&&(i.clearStencil(_t),Qe=_t)},reset:function(){G=!1,Ge=null,Oe=null,O=null,ue=null,Re=null,Je=null,Ke=null,Qe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},v=new WeakMap,M=[],p=null,m=!1,b=null,y=null,g=null,R=null,C=null,I=null,$=null,E=new Ye(0,0,0),w=0,X=!1,J=null,re=null,k=null,V=null,se=null,pe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),oe=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),oe=Z>=2);let T=null,q={},B=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),te=new Ht().fromArray(B),ge=new Ht().fromArray(W);function j(G,Ge,Oe,O){let ue=new Uint8Array(4),Re=i.createTexture();i.bindTexture(G,Re),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Oe;Je++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ge,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(Ge+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return Re}let H={};H[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(H[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xe(i.DEPTH_TEST),l.setFunc(uo),ze(!1),P(Jh),xe(i.CULL_FACE),ce(bi);function xe(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function Ce(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function be(G,Ge){return d[G]!==Ge?(i.bindFramebuffer(G,Ge),d[G]=Ge,n&&(G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ge),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ge)),!0):!1}function Y(G,Ge){let Oe=M,O=!1;if(G)if(Oe=v.get(Ge),Oe===void 0&&(Oe=[],v.set(Ge,Oe)),G.isWebGLMultipleRenderTargets){let ue=G.texture;if(Oe.length!==ue.length||Oe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=ue.length;Re<Je;Re++)Oe[Re]=i.COLOR_ATTACHMENT0+Re;Oe.length=ue.length,O=!0}}else Oe[0]!==i.COLOR_ATTACHMENT0&&(Oe[0]=i.COLOR_ATTACHMENT0,O=!0);else Oe[0]!==i.BACK&&(Oe[0]=i.BACK,O=!0);O&&(t.isWebGL2?i.drawBuffers(Oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Oe))}function ae(G){return p!==G?(i.useProgram(G),p=G,!0):!1}let Ae={[vs]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};if(n)Ae[eu]=i.MIN,Ae[tu]=i.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(Ae[eu]=G.MIN_EXT,Ae[tu]=G.MAX_EXT)}let Se={[up]:i.ZERO,[Yc]:i.ONE,[fp]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[xp]:i.SRC_ALPHA_SATURATE,[gp]:i.DST_COLOR,[pp]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[vp]:i.ONE_MINUS_DST_COLOR,[mp]:i.ONE_MINUS_DST_ALPHA,[yp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[Mp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(G,Ge,Oe,O,ue,Re,Je,Ke,Qe,_t){if(G===bi){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),G!==qc){if(G!==b||_t!==X){if((y!==vs||C!==vs)&&(i.blendEquation(i.FUNC_ADD),y=vs,C=vs),_t)switch(G){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,R=null,I=null,$=null,E.set(0,0,0),w=0,b=G,X=_t}return}ue=ue||Ge,Re=Re||Oe,Je=Je||O,(Ge!==y||ue!==C)&&(i.blendEquationSeparate(Ae[Ge],Ae[ue]),y=Ge,C=ue),(Oe!==g||O!==R||Re!==I||Je!==$)&&(i.blendFuncSeparate(Se[Oe],Se[O],Se[Re],Se[Je]),g=Oe,R=O,I=Re,$=Je),(Ke.equals(E)===!1||Qe!==w)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Qe),E.copy(Ke),w=Qe),b=G,X=!1}function Pe(G,Ge){G.side===$t?Ce(i.CULL_FACE):xe(i.CULL_FACE);let Oe=G.side===mn;Ge&&(Oe=!Oe),ze(Oe),G.blending===rr&&G.transparent===!1?ce(bi):ce(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);let O=G.stencilWrite;c.setTest(O),O&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ne(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(G){J!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),J=G)}function P(G){G!==op?(xe(i.CULL_FACE),G!==re&&(G===Jh?i.cullFace(i.BACK):G===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),re=G}function A(G){G!==k&&(oe&&i.lineWidth(G),k=G)}function ne(G,Ge,Oe){G?(xe(i.POLYGON_OFFSET_FILL),(V!==Ge||se!==Oe)&&(i.polygonOffset(Ge,Oe),V=Ge,se=Oe)):Ce(i.POLYGON_OFFSET_FILL)}function Ee(G){G?xe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function _e(G){G===void 0&&(G=i.TEXTURE0+pe-1),T!==G&&(i.activeTexture(G),T=G)}function Q(G,Ge,Oe){Oe===void 0&&(T===null?Oe=i.TEXTURE0+pe-1:Oe=T);let O=q[Oe];O===void 0&&(O={type:void 0,texture:void 0},q[Oe]=O),(O.type!==G||O.texture!==Ge)&&(T!==Oe&&(i.activeTexture(Oe),T=Oe),i.bindTexture(G,Ge||H[G]),O.type=G,O.texture=Ge)}function Fe(){let G=q[T];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xe(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ze(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(G){te.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),te.copy(G))}function pt(G){ge.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ge.copy(G))}function Tt(G,Ge){let Oe=u.get(Ge);Oe===void 0&&(Oe=new WeakMap,u.set(Ge,Oe));let O=Oe.get(G);O===void 0&&(O=i.getUniformBlockIndex(Ge,G.name),Oe.set(G,O))}function it(G,Ge){let O=u.get(Ge).get(G);h.get(Ge)!==O&&(i.uniformBlockBinding(Ge,O,G.__bindingPointIndex),h.set(Ge,O))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},T=null,q={},d={},v=new WeakMap,M=[],p=null,m=!1,b=null,y=null,g=null,R=null,C=null,I=null,$=null,E=new Ye(0,0,0),w=0,X=!1,J=null,re=null,k=null,V=null,se=null,te.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:xe,disable:Ce,bindFramebuffer:be,drawBuffers:Y,useProgram:ae,setBlending:ce,setMaterial:Pe,setFlipSided:ze,setCullFace:P,setLineWidth:A,setPolygonOffset:ne,setScissorTest:Ee,activeTexture:_e,bindTexture:Q,unbindTexture:Fe,compressedTexImage2D:Ie,compressedTexImage3D:We,texImage2D:$e,texImage3D:Be,updateUBOMapping:Tt,uniformBlockBinding:it,texStorage2D:qe,texStorage3D:et,texSubImage2D:Xe,texSubImage3D:Ze,compressedTexSubImage2D:we,compressedTexSubImage3D:ct,scissor:nt,viewport:pt,reset:Ne}}function s1(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,A){return d?new OffscreenCanvas(P,A):sa("canvas")}function M(P,A,ne,Ee){let _e=1;if((P.width>Ee||P.height>Ee)&&(_e=Ee/Math.max(P.width,P.height)),_e<1||A===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let Q=A?xo:Math.floor,Fe=Q(_e*P.width),Ie=Q(_e*P.height);u===void 0&&(u=v(Fe,Ie));let We=ne?v(Fe,Ie):u;return We.width=Fe,We.height=Ie,We.getContext("2d").drawImage(P,0,0,Fe,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Fe+"x"+Ie+")."),We}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function p(P){return oc(P.width)&&oc(P.height)}function m(P){return o?!1:P.wrapS!==Hn||P.wrapT!==Hn||P.minFilter!==an&&P.minFilter!==yn}function b(P,A){return P.generateMipmaps&&A&&P.minFilter!==an&&P.minFilter!==yn}function y(P){i.generateMipmap(P)}function g(P,A,ne,Ee,_e=!1){if(o===!1)return A;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=A;if(A===i.RED&&(ne===i.FLOAT&&(Q=i.R32F),ne===i.HALF_FLOAT&&(Q=i.R16F),ne===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(Q=i.R8UI),ne===i.UNSIGNED_SHORT&&(Q=i.R16UI),ne===i.UNSIGNED_INT&&(Q=i.R32UI),ne===i.BYTE&&(Q=i.R8I),ne===i.SHORT&&(Q=i.R16I),ne===i.INT&&(Q=i.R32I)),A===i.RG&&(ne===i.FLOAT&&(Q=i.RG32F),ne===i.HALF_FLOAT&&(Q=i.RG16F),ne===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RGBA){let Fe=_e?po:It.getTransfer(Ee);ne===i.FLOAT&&(Q=i.RGBA32F),ne===i.HALF_FLOAT&&(Q=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(Q=Fe===Xt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function R(P,A,ne){return b(P,ne)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){return P===an||P===fo||P===Kr?i.NEAREST:i.LINEAR}function I(P){let A=P.target;A.removeEventListener("dispose",I),E(A),A.isVideoTexture&&h.delete(A)}function $(P){let A=P.target;A.removeEventListener("dispose",$),X(A)}function E(P){let A=n.get(P);if(A.__webglInit===void 0)return;let ne=P.source,Ee=f.get(ne);if(Ee){let _e=Ee[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&w(P),Object.keys(Ee).length===0&&f.delete(ne)}n.remove(P)}function w(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let ne=P.source,Ee=f.get(ne);delete Ee[A.__cacheKey],a.memory.textures--}function X(P){let A=P.texture,ne=n.get(P),Ee=n.get(A);if(Ee.__webglTexture!==void 0&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(ne.__webglFramebuffer[_e]))for(let Q=0;Q<ne.__webglFramebuffer[_e].length;Q++)i.deleteFramebuffer(ne.__webglFramebuffer[_e][Q]);else i.deleteFramebuffer(ne.__webglFramebuffer[_e]);ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer[_e])}else{if(Array.isArray(ne.__webglFramebuffer))for(let _e=0;_e<ne.__webglFramebuffer.length;_e++)i.deleteFramebuffer(ne.__webglFramebuffer[_e]);else i.deleteFramebuffer(ne.__webglFramebuffer);if(ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer),ne.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ne.__webglMultisampledFramebuffer),ne.__webglColorRenderbuffer)for(let _e=0;_e<ne.__webglColorRenderbuffer.length;_e++)ne.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(ne.__webglColorRenderbuffer[_e]);ne.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ne.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let _e=0,Q=A.length;_e<Q;_e++){let Fe=n.get(A[_e]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(A[_e])}n.remove(A),n.remove(P)}let J=0;function re(){J=0}function k(){let P=J;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),J+=1,P}function V(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function se(P,A){let ne=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){let Ee=P.image;if(Ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(ne,P,A);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+A)}function pe(P,A){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){te(ne,P,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+A)}function oe(P,A){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){te(ne,P,A);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+A)}function Z(P,A){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){ge(ne,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+A)}let z={[Fi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},T={[an]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},q={[Jp]:i.NEVER,[im]:i.ALWAYS,[jp]:i.LESS,[id]:i.LEQUAL,[Qp]:i.EQUAL,[nm]:i.GEQUAL,[em]:i.GREATER,[tm]:i.NOTEQUAL};function B(P,A,ne){if(ne?(i.texParameteri(P,i.TEXTURE_WRAP_S,z[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,z[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,z[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,T[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,T[A.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Hn||A.wrapT!==Hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,C(A.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,C(A.minFilter)),A.minFilter!==an&&A.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Ee=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===an||A.minFilter!==Kr&&A.minFilter!==es||A.type===zi&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===zn&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(P,Ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function W(P,A){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I));let Ee=A.source,_e=f.get(Ee);_e===void 0&&(_e={},f.set(Ee,_e));let Q=V(A);if(Q!==P.__cacheKey){_e[Q]===void 0&&(_e[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),_e[Q].usedTimes++;let Fe=_e[P.__cacheKey];Fe!==void 0&&(_e[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&w(A)),P.__cacheKey=Q,P.__webglTexture=_e[Q].texture}return ne}function te(P,A,ne){let Ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ee=i.TEXTURE_3D);let _e=W(P,A),Q=A.source;t.bindTexture(Ee,P.__webglTexture,i.TEXTURE0+ne);let Fe=n.get(Q);if(Q.version!==Fe.__version||_e===!0){t.activeTexture(i.TEXTURE0+ne);let Ie=It.getPrimaries(It.workingColorSpace),We=A.colorSpace===kn?null:It.getPrimaries(A.colorSpace),Xe=A.colorSpace===kn||Ie===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Ze=m(A)&&p(A.image)===!1,we=M(A.image,Ze,!1,s.maxTextureSize);we=ze(A,we);let ct=p(we)||o,qe=r.convert(A.format,A.colorSpace),et=r.convert(A.type),$e=g(A.internalFormat,qe,et,A.colorSpace,A.isVideoTexture);B(Ee,A,ct);let Be,nt=A.mipmaps,pt=o&&A.isVideoTexture!==!0&&$e!==Qf,Tt=Fe.__version===void 0||_e===!0,it=R(A,we,ct);if(A.isDepthTexture)$e=i.DEPTH_COMPONENT,o?A.type===zi?$e=i.DEPTH_COMPONENT32F:A.type===Ji?$e=i.DEPTH_COMPONENT24:A.type===_s?$e=i.DEPTH24_STENCIL8:$e=i.DEPTH_COMPONENT16:A.type===zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ms&&$e===i.DEPTH_COMPONENT&&A.type!==Zc&&A.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ji,et=r.convert(A.type)),A.format===hr&&$e===i.DEPTH_COMPONENT&&($e=i.DEPTH_STENCIL,A.type!==_s&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=_s,et=r.convert(A.type))),Tt&&(pt?t.texStorage2D(i.TEXTURE_2D,1,$e,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,$e,we.width,we.height,0,qe,et,null));else if(A.isDataTexture)if(nt.length>0&&ct){pt&&Tt&&t.texStorage2D(i.TEXTURE_2D,it,$e,nt[0].width,nt[0].height);for(let Ne=0,G=nt.length;Ne<G;Ne++)Be=nt[Ne],pt?t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,Be.width,Be.height,qe,et,Be.data):t.texImage2D(i.TEXTURE_2D,Ne,$e,Be.width,Be.height,0,qe,et,Be.data);A.generateMipmaps=!1}else pt?(Tt&&t.texStorage2D(i.TEXTURE_2D,it,$e,we.width,we.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,qe,et,we.data)):t.texImage2D(i.TEXTURE_2D,0,$e,we.width,we.height,0,qe,et,we.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,$e,nt[0].width,nt[0].height,we.depth);for(let Ne=0,G=nt.length;Ne<G;Ne++)Be=nt[Ne],A.format!==$n?qe!==null?pt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,Be.width,Be.height,we.depth,qe,Be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ne,$e,Be.width,Be.height,we.depth,0,Be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,Be.width,Be.height,we.depth,qe,et,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ne,$e,Be.width,Be.height,we.depth,0,qe,et,Be.data)}else{pt&&Tt&&t.texStorage2D(i.TEXTURE_2D,it,$e,nt[0].width,nt[0].height);for(let Ne=0,G=nt.length;Ne<G;Ne++)Be=nt[Ne],A.format!==$n?qe!==null?pt?t.compressedTexSubImage2D(i.TEXTURE_2D,Ne,0,0,Be.width,Be.height,qe,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,Ne,$e,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,Be.width,Be.height,qe,et,Be.data):t.texImage2D(i.TEXTURE_2D,Ne,$e,Be.width,Be.height,0,qe,et,Be.data)}else if(A.isDataArrayTexture)pt?(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,$e,we.width,we.height,we.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,qe,et,we.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,we.width,we.height,we.depth,0,qe,et,we.data);else if(A.isData3DTexture)pt?(Tt&&t.texStorage3D(i.TEXTURE_3D,it,$e,we.width,we.height,we.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,qe,et,we.data)):t.texImage3D(i.TEXTURE_3D,0,$e,we.width,we.height,we.depth,0,qe,et,we.data);else if(A.isFramebufferTexture){if(Tt)if(pt)t.texStorage2D(i.TEXTURE_2D,it,$e,we.width,we.height);else{let Ne=we.width,G=we.height;for(let Ge=0;Ge<it;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,$e,Ne,G,0,qe,et,null),Ne>>=1,G>>=1}}else if(nt.length>0&&ct){pt&&Tt&&t.texStorage2D(i.TEXTURE_2D,it,$e,nt[0].width,nt[0].height);for(let Ne=0,G=nt.length;Ne<G;Ne++)Be=nt[Ne],pt?t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,qe,et,Be):t.texImage2D(i.TEXTURE_2D,Ne,$e,qe,et,Be);A.generateMipmaps=!1}else pt?(Tt&&t.texStorage2D(i.TEXTURE_2D,it,$e,we.width,we.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,qe,et,we)):t.texImage2D(i.TEXTURE_2D,0,$e,qe,et,we);b(A,ct)&&y(Ee),Fe.__version=Q.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ge(P,A,ne){if(A.image.length!==6)return;let Ee=W(P,A),_e=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ne);let Q=n.get(_e);if(_e.version!==Q.__version||Ee===!0){t.activeTexture(i.TEXTURE0+ne);let Fe=It.getPrimaries(It.workingColorSpace),Ie=A.colorSpace===kn?null:It.getPrimaries(A.colorSpace),We=A.colorSpace===kn||Fe===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ze=A.image[0]&&A.image[0].isDataTexture,we=[];for(let Ne=0;Ne<6;Ne++)!Xe&&!Ze?we[Ne]=M(A.image[Ne],!1,!0,s.maxCubemapSize):we[Ne]=Ze?A.image[Ne].image:A.image[Ne],we[Ne]=ze(A,we[Ne]);let ct=we[0],qe=p(ct)||o,et=r.convert(A.format,A.colorSpace),$e=r.convert(A.type),Be=g(A.internalFormat,et,$e,A.colorSpace),nt=o&&A.isVideoTexture!==!0,pt=Q.__version===void 0||Ee===!0,Tt=R(A,ct,qe);B(i.TEXTURE_CUBE_MAP,A,qe);let it;if(Xe){nt&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Be,ct.width,ct.height);for(let Ne=0;Ne<6;Ne++){it=we[Ne].mipmaps;for(let G=0;G<it.length;G++){let Ge=it[G];A.format!==$n?et!==null?nt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G,0,0,Ge.width,Ge.height,et,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G,Be,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G,0,0,Ge.width,Ge.height,et,$e,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G,Be,Ge.width,Ge.height,0,et,$e,Ge.data)}}}else{it=A.mipmaps,nt&&pt&&(it.length>0&&Tt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Be,we[0].width,we[0].height));for(let Ne=0;Ne<6;Ne++)if(Ze){nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,we[Ne].width,we[Ne].height,et,$e,we[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Be,we[Ne].width,we[Ne].height,0,et,$e,we[Ne].data);for(let G=0;G<it.length;G++){let Oe=it[G].image[Ne].image;nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G+1,0,0,Oe.width,Oe.height,et,$e,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G+1,Be,Oe.width,Oe.height,0,et,$e,Oe.data)}}else{nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,et,$e,we[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Be,et,$e,we[Ne]);for(let G=0;G<it.length;G++){let Ge=it[G];nt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G+1,0,0,et,$e,Ge.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,G+1,Be,et,$e,Ge.image[Ne])}}}b(A,qe)&&y(i.TEXTURE_CUBE_MAP),Q.__version=_e.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function j(P,A,ne,Ee,_e,Q){let Fe=r.convert(ne.format,ne.colorSpace),Ie=r.convert(ne.type),We=g(ne.internalFormat,Fe,Ie,ne.colorSpace);if(!n.get(A).__hasExternalTextures){let Ze=Math.max(1,A.width>>Q),we=Math.max(1,A.height>>Q);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Q,We,Ze,we,A.depth,0,Fe,Ie,null):t.texImage2D(_e,Q,We,Ze,we,0,Fe,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,_e,n.get(ne).__webglTexture,0,Se(A)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,_e,n.get(ne).__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(P,A,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let Ee=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ne||ce(A)){let _e=A.depthTexture;_e&&_e.isDepthTexture&&(_e.type===zi?Ee=i.DEPTH_COMPONENT32F:_e.type===Ji&&(Ee=i.DEPTH_COMPONENT24));let Q=Se(A);ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,Ee,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Ee,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,Ee,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){let Ee=Se(A);ne&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,i.DEPTH24_STENCIL8,A.width,A.height):ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let Ee=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let _e=0;_e<Ee.length;_e++){let Q=Ee[_e],Fe=r.convert(Q.format,Q.colorSpace),Ie=r.convert(Q.type),We=g(Q.internalFormat,Fe,Ie,Q.colorSpace),Xe=Se(A);ne&&ce(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,We,A.width,A.height):ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,We,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,We,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),se(A.depthTexture,0);let Ee=n.get(A.depthTexture).__webglTexture,_e=Se(A);if(A.depthTexture.format===Ms)ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(A.depthTexture.format===hr)ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Ce(P){let A=n.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");xe(A.__webglFramebuffer,P)}else if(ne){A.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ee]),A.__webglDepthbuffer[Ee]=i.createRenderbuffer(),H(A.__webglDepthbuffer[Ee],P,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),H(A.__webglDepthbuffer,P,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,A,ne){let Ee=n.get(P);A!==void 0&&j(Ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Ce(P)}function Y(P){let A=P.texture,ne=n.get(P),Ee=n.get(A);P.addEventListener("dispose",$),P.isWebGLMultipleRenderTargets!==!0&&(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=A.version,a.memory.textures++);let _e=P.isWebGLCubeRenderTarget===!0,Q=P.isWebGLMultipleRenderTargets===!0,Fe=p(P)||o;if(_e){ne.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(o&&A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Ie]=[];for(let We=0;We<A.mipmaps.length;We++)ne.__webglFramebuffer[Ie][We]=i.createFramebuffer()}else ne.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ie=0;Ie<A.mipmaps.length;Ie++)ne.__webglFramebuffer[Ie]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let Ie=P.texture;for(let We=0,Xe=Ie.length;We<Xe;We++){let Ze=n.get(Ie[We]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&ce(P)===!1){let Ie=Q?A:[A];ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let We=0;We<Ie.length;We++){let Xe=Ie[We];ne.__webglColorRenderbuffer[We]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[We]);let Ze=r.convert(Xe.format,Xe.colorSpace),we=r.convert(Xe.type),ct=g(Xe.internalFormat,Ze,we,Xe.colorSpace,P.isXRRenderTarget===!0),qe=Se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,ne.__webglColorRenderbuffer[We])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),H(ne.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),B(i.TEXTURE_CUBE_MAP,A,Fe);for(let Ie=0;Ie<6;Ie++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)j(ne.__webglFramebuffer[Ie][We],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,We);else j(ne.__webglFramebuffer[Ie],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);b(A,Fe)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let Ie=P.texture;for(let We=0,Xe=Ie.length;We<Xe;We++){let Ze=Ie[We],we=n.get(Ze);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),B(i.TEXTURE_2D,Ze,Fe),j(ne.__webglFramebuffer,P,Ze,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,0),b(Ze,Fe)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?Ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,Ee.__webglTexture),B(Ie,A,Fe),o&&A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)j(ne.__webglFramebuffer[We],P,A,i.COLOR_ATTACHMENT0,Ie,We);else j(ne.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,Ie,0);b(A,Fe)&&y(Ie),t.unbindTexture()}P.depthBuffer&&Ce(P)}function ae(P){let A=p(P)||o,ne=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let Ee=0,_e=ne.length;Ee<_e;Ee++){let Q=ne[Ee];if(b(Q,A)){let Fe=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ie=n.get(Q).__webglTexture;t.bindTexture(Fe,Ie),y(Fe),t.unbindTexture()}}}function Ae(P){if(o&&P.samples>0&&ce(P)===!1){let A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],ne=P.width,Ee=P.height,_e=i.COLOR_BUFFER_BIT,Q=[],Fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),We=P.isWebGLMultipleRenderTargets===!0;if(We)for(let Xe=0;Xe<A.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xe=0;Xe<A.length;Xe++){Q.push(i.COLOR_ATTACHMENT0+Xe),P.depthBuffer&&Q.push(Fe);let Ze=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(Ze===!1&&(P.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),We&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Xe]),Ze===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Fe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Fe])),We){let we=n.get(A[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,ne,Ee,0,0,ne,Ee,_e,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),We)for(let Xe=0;Xe<A.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Xe]);let Ze=n.get(A[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function Se(P){return Math.min(s.maxSamples,P.samples)}function ce(P){let A=n.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pe(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function ze(P,A){let ne=P.colorSpace,Ee=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===ac||ne!==on&&ne!==kn&&(It.getTransfer(ne)===Xt?o===!1?e.has("EXT_sRGB")===!0&&Ee===$n?(P.format=ac,P.minFilter=yn,P.generateMipmaps=!1):A=yo.sRGBToLinear(A):(Ee!==$n||_e!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}this.allocateTextureUnit=k,this.resetTextureUnits=re,this.setTexture2D=se,this.setTexture2DArray=pe,this.setTexture3D=oe,this.setTextureCube=Z,this.rebindTextures=be,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ce}function r1(i,e,t){let n=t.isWebGL2;function s(r,a=kn){let o,l=It.getTransfer(a);if(r===Qi)return i.UNSIGNED_BYTE;if(r===Kf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Zf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Fp)return i.BYTE;if(r===Bp)return i.SHORT;if(r===Zc)return i.UNSIGNED_SHORT;if(r===Yf)return i.INT;if(r===Ji)return i.UNSIGNED_INT;if(r===zi)return i.FLOAT;if(r===zn)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Hp)return i.ALPHA;if(r===$n)return i.RGBA;if(r===Gp)return i.LUMINANCE;if(r===Vp)return i.LUMINANCE_ALPHA;if(r===Ms)return i.DEPTH_COMPONENT;if(r===hr)return i.DEPTH_STENCIL;if(r===ac)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Wp)return i.RED;if(r===$f)return i.RED_INTEGER;if(r===Xp)return i.RG;if(r===Jf)return i.RG_INTEGER;if(r===jf)return i.RGBA_INTEGER;if(r===yl||r===_l||r===Ml||r===bl)if(l===Xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===yl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_l)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===yl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_l)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ml)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===iu||r===su||r===ru||r===au)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===iu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===su)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ru)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===au)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ou||r===lu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ou)return l===Xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===lu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===cu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu||r===gu||r===vu||r===xu||r===yu||r===_u||r===Mu||r===bu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===cu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===du)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_u)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sl||r===Su||r===Eu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Sl)return l===Xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Su)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Eu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===qp||r===Tu||r===Au||r===wu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Sl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Tu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Au)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_s?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var _c=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},a1={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mc=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,M=t.getContextAttributes(),p=null,m=null,b=[],y=[],g=new Ue,R=null,C=new kt;C.layers.enable(1),C.viewport=new Ht;let I=new kt;I.layers.enable(2),I.viewport=new Ht;let $=[C,I],E=new _c;E.layers.enable(1),E.layers.enable(2);let w=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=b[B];return W===void 0&&(W=new jr,b[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=b[B];return W===void 0&&(W=new jr,b[B]=W),W.getGripSpace()},this.getHand=function(B){let W=b[B];return W===void 0&&(W=new jr,b[B]=W),W.getHandSpace()};function J(B){let W=y.indexOf(B.inputSource);if(W===-1)return;let te=b[W];te!==void 0&&(te.update(B.inputSource,B.frame,c||a),te.dispatchEvent({type:B.type,data:B.inputSource}))}function re(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",k);for(let B=0;B<b.length;B++){let W=y[B];W!==null&&(y[B]=null,b[B].disconnect(W))}w=null,X=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(g.width,g.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",re),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(g),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let W={antialias:s.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new gn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let W=null,te=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=M.stencil?hr:Ms,te=M.stencil?_s:Ji);let j={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new gn(f.textureWidth,f.textureHeight,{format:$n,type:Qi,depthTexture:new wo(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0});let H=e.properties.get(m);H.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(B){for(let W=0;W<B.removed.length;W++){let te=B.removed[W],ge=y.indexOf(te);ge>=0&&(y[ge]=null,b[ge].disconnect(te))}for(let W=0;W<B.added.length;W++){let te=B.added[W],ge=y.indexOf(te);if(ge===-1){for(let H=0;H<b.length;H++)if(H>=y.length){y.push(te),ge=H;break}else if(y[H]===null){y[H]=te,ge=H;break}if(ge===-1)break}let j=b[ge];j&&j.connect(te)}}let V=new N,se=new N;function pe(B,W,te){V.setFromMatrixPosition(W.matrixWorld),se.setFromMatrixPosition(te.matrixWorld);let ge=V.distanceTo(se),j=W.projectionMatrix.elements,H=te.projectionMatrix.elements,xe=j[14]/(j[10]-1),Ce=j[14]/(j[10]+1),be=(j[9]+1)/j[5],Y=(j[9]-1)/j[5],ae=(j[8]-1)/j[0],Ae=(H[8]+1)/H[0],Se=xe*ae,ce=xe*Ae,Pe=ge/(-ae+Ae),ze=Pe*-ae;W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ze),B.translateZ(Pe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let P=xe+Pe,A=Ce+Pe,ne=Se-ze,Ee=ce+(ge-ze),_e=be*Ce/A*P,Q=Y*Ce/A*P;B.projectionMatrix.makePerspective(ne,Ee,_e,Q,P,A),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function oe(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;E.near=I.near=C.near=B.near,E.far=I.far=C.far=B.far,(w!==E.near||X!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,X=E.far);let W=B.parent,te=E.cameras;oe(E,W);for(let ge=0;ge<te.length;ge++)oe(te[ge],W);te.length===2?pe(E,C,I):E.projectionMatrix.copy(C.projectionMatrix),Z(B,E,W)};function Z(B,W,te){te===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=fr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let z=null;function T(B,W){if(h=W.getViewerPose(c||a),v=W,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ge=!1;te.length!==E.cameras.length&&(E.cameras.length=0,ge=!0);for(let j=0;j<te.length;j++){let H=te[j],xe=null;if(d!==null)xe=d.getViewport(H);else{let be=u.getViewSubImage(f,H);xe=be.viewport,j===0&&(e.setRenderTargetTextures(m,be.colorTexture,f.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(m))}let Ce=$[j];Ce===void 0&&(Ce=new kt,Ce.layers.enable(j),Ce.viewport=new Ht,$[j]=Ce),Ce.matrix.fromArray(H.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(H.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(xe.x,xe.y,xe.width,xe.height),j===0&&(E.matrix.copy(Ce.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ge===!0&&E.cameras.push(Ce)}}for(let te=0;te<b.length;te++){let ge=y[te],j=b[te];ge!==null&&j!==void 0&&j.update(ge,W,c||a)}z&&z(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),v=null}let q=new ld;q.setAnimationLoop(T),this.setAnimationLoop=function(B){z=B},this.dispose=function(){}}};function o1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,od(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,y,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,y){let g=y.program;n.uniformBlockBinding(b,g)}function c(b,y){let g=s[b.id];g===void 0&&(v(b),g=h(b),s[b.id]=g,b.addEventListener("dispose",p));let R=y.program;n.updateUBOMapping(b,R);let C=e.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let y=u();b.__bindingPointIndex=y;let g=i.createBuffer(),R=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],g=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,I=g.length;C<I;C++){let $=Array.isArray(g[C])?g[C]:[g[C]];for(let E=0,w=$.length;E<w;E++){let X=$[E];if(d(X,C,E,R)===!0){let J=X.__offset,re=Array.isArray(X.value)?X.value:[X.value],k=0;for(let V=0;V<re.length;V++){let se=re[V],pe=M(se);typeof se=="number"||typeof se=="boolean"?(X.__data[0]=se,i.bufferSubData(i.UNIFORM_BUFFER,J+k,X.__data)):se.isMatrix3?(X.__data[0]=se.elements[0],X.__data[1]=se.elements[1],X.__data[2]=se.elements[2],X.__data[3]=0,X.__data[4]=se.elements[3],X.__data[5]=se.elements[4],X.__data[6]=se.elements[5],X.__data[7]=0,X.__data[8]=se.elements[6],X.__data[9]=se.elements[7],X.__data[10]=se.elements[8],X.__data[11]=0):(se.toArray(X.__data,k),k+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,X.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,g,R){let C=b.value,I=y+"_"+g;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let $=R[I];if(typeof C=="number"||typeof C=="boolean"){if($!==C)return R[I]=C,!0}else if($.equals(C)===!1)return $.copy(C),!0}return!1}function v(b){let y=b.uniforms,g=0,R=16;for(let I=0,$=y.length;I<$;I++){let E=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,X=E.length;w<X;w++){let J=E[w],re=Array.isArray(J.value)?J.value:[J.value];for(let k=0,V=re.length;k<V;k++){let se=re[k],pe=M(se),oe=g%R;oe!==0&&R-oe<pe.boundary&&(g+=R-oe),J.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=g,g+=pe.storage}}}let C=g%R;return C>0&&(g+=R-C),b.__size=g,b.__cache={},this}function M(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var aa=class{constructor(e={}){let{canvas:t=xm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),v=new Int32Array(4),M=null,p=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let y=this,g=!1,R=0,C=0,I=null,$=-1,E=null,w=new Ht,X=new Ht,J=null,re=new Ye(0),k=0,V=t.width,se=t.height,pe=1,oe=null,Z=null,z=new Ht(0,0,V,se),T=new Ht(0,0,V,se),q=!1,B=new ra,W=!1,te=!1,ge=null,j=new ft,H=new Ue,xe=new N,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function be(){return I===null?pe:1}let Y=n;function ae(L,ee){for(let he=0;he<L.length;he++){let fe=L[he],le=t.getContext(fe,ee);if(le!==null)return le}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wc}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),Y===null){let ee=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&ee.shift(),Y=ae(ee,L),Y===null)throw ae(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ae,Se,ce,Pe,ze,P,A,ne,Ee,_e,Q,Fe,Ie,We,Xe,Ze,we,ct,qe,et,$e,Be,nt,pt;function Tt(){Ae=new wv(Y),Se=new Mv(Y,Ae,e),Ae.init(Se),Be=new r1(Y,Ae,Se),ce=new i1(Y,Ae,Se),Pe=new Pv(Y),ze=new Xx,P=new s1(Y,Ae,ce,ze,Se,Be,Pe),A=new Sv(y),ne=new Av(y),Ee=new Om(Y,Se),nt=new yv(Y,Ae,Ee,Se),_e=new Rv(Y,Ee,Pe,nt),Q=new Uv(Y,_e,Ee,Pe),qe=new Dv(Y,Se,P),Ze=new bv(ze),Fe=new Wx(y,A,ne,Ae,Se,nt,Ze),Ie=new o1(y,ze),We=new Yx,Xe=new Qx(Ae,Se),ct=new xv(y,A,ne,ce,Q,f,l),we=new n1(y,Q,Se),pt=new l1(Y,Pe,Se,ce),et=new _v(Y,Ae,Pe,Se),$e=new Cv(Y,Ae,Pe,Se),Pe.programs=Fe.programs,y.capabilities=Se,y.extensions=Ae,y.properties=ze,y.renderLists=We,y.shadowMap=we,y.state=ce,y.info=Pe}Tt();let it=new Mc(y,Y);this.xr=it,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(L){L!==void 0&&(pe=L,this.setSize(V,se,!1))},this.getSize=function(L){return L.set(V,se)},this.setSize=function(L,ee,he=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=L,se=ee,t.width=Math.floor(L*pe),t.height=Math.floor(ee*pe),he===!0&&(t.style.width=L+"px",t.style.height=ee+"px"),this.setViewport(0,0,L,ee)},this.getDrawingBufferSize=function(L){return L.set(V*pe,se*pe).floor()},this.setDrawingBufferSize=function(L,ee,he){V=L,se=ee,pe=he,t.width=Math.floor(L*he),t.height=Math.floor(ee*he),this.setViewport(0,0,L,ee)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,ee,he,fe){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,ee,he,fe),ce.viewport(w.copy(z).multiplyScalar(pe).floor())},this.getScissor=function(L){return L.copy(T)},this.setScissor=function(L,ee,he,fe){L.isVector4?T.set(L.x,L.y,L.z,L.w):T.set(L,ee,he,fe),ce.scissor(X.copy(T).multiplyScalar(pe).floor())},this.getScissorTest=function(){return q},this.setScissorTest=function(L){ce.setScissorTest(q=L)},this.setOpaqueSort=function(L){oe=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(L=!0,ee=!0,he=!0){let fe=0;if(L){let le=!1;if(I!==null){let Le=I.texture.format;le=Le===jf||Le===Jf||Le===$f}if(le){let Le=I.texture.type,tt=Le===Qi||Le===Ji||Le===Zc||Le===_s||Le===Kf||Le===Zf,ot=ct.getClearColor(),lt=ct.getClearAlpha(),mt=ot.r,dt=ot.g,ht=ot.b;tt?(d[0]=mt,d[1]=dt,d[2]=ht,d[3]=lt,Y.clearBufferuiv(Y.COLOR,0,d)):(v[0]=mt,v[1]=dt,v[2]=ht,v[3]=lt,Y.clearBufferiv(Y.COLOR,0,v))}else fe|=Y.COLOR_BUFFER_BIT}ee&&(fe|=Y.DEPTH_BUFFER_BIT),he&&(fe|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),We.dispose(),Xe.dispose(),ze.dispose(),A.dispose(),ne.dispose(),Q.dispose(),nt.dispose(),pt.dispose(),Fe.dispose(),it.dispose(),it.removeEventListener("sessionstart",Qe),it.removeEventListener("sessionend",_t),ge&&(ge.dispose(),ge=null),Lt.stop()};function Ne(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let L=Pe.autoReset,ee=we.enabled,he=we.autoUpdate,fe=we.needsUpdate,le=we.type;Tt(),Pe.autoReset=L,we.enabled=ee,we.autoUpdate=he,we.needsUpdate=fe,we.type=le}function Ge(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Oe(L){let ee=L.target;ee.removeEventListener("dispose",Oe),O(ee)}function O(L){ue(L),ze.remove(L)}function ue(L){let ee=ze.get(L).programs;ee!==void 0&&(ee.forEach(function(he){Fe.releaseProgram(he)}),L.isShaderMaterial&&Fe.releaseShaderCache(L))}this.renderBufferDirect=function(L,ee,he,fe,le,Le){ee===null&&(ee=Ce);let tt=le.isMesh&&le.matrixWorld.determinant()<0,ot=Te(L,ee,he,fe,le);ce.setMaterial(fe,tt);let lt=he.index,mt=1;if(fe.wireframe===!0){if(lt=_e.getWireframeAttribute(he),lt===void 0)return;mt=2}let dt=he.drawRange,ht=he.attributes.position,Nt=dt.start*mt,En=(dt.start+dt.count)*mt;Le!==null&&(Nt=Math.max(Nt,Le.start*mt),En=Math.min(En,(Le.start+Le.count)*mt)),lt!==null?(Nt=Math.max(Nt,0),En=Math.min(En,lt.count)):ht!=null&&(Nt=Math.max(Nt,0),En=Math.min(En,ht.count));let Yt=En-Nt;if(Yt<0||Yt===1/0)return;nt.setup(le,fe,ot,he,lt);let Tn,Dt=et;if(lt!==null&&(Tn=Ee.get(lt),Dt=$e,Dt.setIndex(Tn)),le.isMesh)fe.wireframe===!0?(ce.setLineWidth(fe.wireframeLinewidth*be()),Dt.setMode(Y.LINES)):Dt.setMode(Y.TRIANGLES);else if(le.isLine){let gt=fe.linewidth;gt===void 0&&(gt=1),ce.setLineWidth(gt*be()),le.isLineSegments?Dt.setMode(Y.LINES):le.isLineLoop?Dt.setMode(Y.LINE_LOOP):Dt.setMode(Y.LINE_STRIP)}else le.isPoints?Dt.setMode(Y.POINTS):le.isSprite&&Dt.setMode(Y.TRIANGLES);if(le.isBatchedMesh)Dt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)Dt.renderInstances(Nt,Yt,le.count);else if(he.isInstancedBufferGeometry){let gt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Is=Math.min(he.instanceCount,gt);Dt.renderInstances(Nt,Yt,Is)}else Dt.render(Nt,Yt)};function Re(L,ee,he){L.transparent===!0&&L.side===$t&&L.forceSinglePass===!1?(L.side=mn,L.needsUpdate=!0,rn(L,ee,he),L.side=Ei,L.needsUpdate=!0,rn(L,ee,he),L.side=$t):rn(L,ee,he)}this.compile=function(L,ee,he=null){he===null&&(he=L),p=Xe.get(he),p.init(),b.push(p),he.traverseVisible(function(le){le.isLight&&le.layers.test(ee.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),L!==he&&L.traverseVisible(function(le){le.isLight&&le.layers.test(ee.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights(y._useLegacyLights);let fe=new Set;return L.traverse(function(le){let Le=le.material;if(Le)if(Array.isArray(Le))for(let tt=0;tt<Le.length;tt++){let ot=Le[tt];Re(ot,he,le),fe.add(ot)}else Re(Le,he,le),fe.add(Le)}),b.pop(),p=null,fe},this.compileAsync=function(L,ee,he=null){let fe=this.compile(L,ee,he);return new Promise(le=>{function Le(){if(fe.forEach(function(tt){ze.get(tt).currentProgram.isReady()&&fe.delete(tt)}),fe.size===0){le(L);return}setTimeout(Le,10)}Ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Je=null;function Ke(L){Je&&Je(L)}function Qe(){Lt.stop()}function _t(){Lt.start()}let Lt=new ld;Lt.setAnimationLoop(Ke),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(L){Je=L,it.setAnimationLoop(L),L===null?Lt.stop():Lt.start()},it.addEventListener("sessionstart",Qe),it.addEventListener("sessionend",_t),this.render=function(L,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(ee),ee=it.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,ee,I),p=Xe.get(L,b.length),p.init(),b.push(p),j.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),B.setFromProjectionMatrix(j),te=this.localClippingEnabled,W=Ze.init(this.clippingPlanes,te),M=We.get(L,m.length),M.init(),m.push(M),jt(L,ee,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(oe,Z),this.info.render.frame++,W===!0&&Ze.beginShadows();let he=p.state.shadowsArray;if(we.render(he,L,ee),W===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),ct.render(M,L),p.setupLights(y._useLegacyLights),ee.isArrayCamera){let fe=ee.cameras;for(let le=0,Le=fe.length;le<Le;le++){let tt=fe[le];St(M,L,tt,tt.viewport)}}else St(M,L,ee);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(y,L,ee),nt.resetDefaultState(),$=-1,E=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,m.pop(),m.length>0?M=m[m.length-1]:M=null};function jt(L,ee,he,fe){if(L.visible===!1)return;if(L.layers.test(ee.layers)){if(L.isGroup)he=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ee);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||B.intersectsSprite(L)){fe&&xe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(j);let tt=Q.update(L),ot=L.material;ot.visible&&M.push(L,tt,ot,he,xe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||B.intersectsObject(L))){let tt=Q.update(L),ot=L.material;if(fe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xe.copy(L.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),xe.copy(tt.boundingSphere.center)),xe.applyMatrix4(L.matrixWorld).applyMatrix4(j)),Array.isArray(ot)){let lt=tt.groups;for(let mt=0,dt=lt.length;mt<dt;mt++){let ht=lt[mt],Nt=ot[ht.materialIndex];Nt&&Nt.visible&&M.push(L,tt,Nt,he,xe.z,ht)}}else ot.visible&&M.push(L,tt,ot,he,xe.z,null)}}let Le=L.children;for(let tt=0,ot=Le.length;tt<ot;tt++)jt(Le[tt],ee,he,fe)}function St(L,ee,he,fe){let le=L.opaque,Le=L.transmissive,tt=L.transparent;p.setupLightsView(he),W===!0&&Ze.setGlobalState(y.clippingPlanes,he),Le.length>0&&vn(le,Le,ee,he),fe&&ce.viewport(w.copy(fe)),le.length>0&&On(le,ee,he),Le.length>0&&On(Le,ee,he),tt.length>0&&On(tt,ee,he),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function vn(L,ee,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;let Le=Se.isWebGL2;ge===null&&(ge=new gn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")?zn:Qi,minFilter:es,samples:Le?4:0})),y.getDrawingBufferSize(H),Le?ge.setSize(H.x,H.y):ge.setSize(xo(H.x),xo(H.y));let tt=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(re),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear();let ot=y.toneMapping;y.toneMapping=Si,On(L,he,fe),P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge);let lt=!1;for(let mt=0,dt=ee.length;mt<dt;mt++){let ht=ee[mt],Nt=ht.object,En=ht.geometry,Yt=ht.material,Tn=ht.group;if(Yt.side===$t&&Nt.layers.test(fe.layers)){let Dt=Yt.side;Yt.side=mn,Yt.needsUpdate=!0,ai(Nt,he,fe,En,Yt,Tn),Yt.side=Dt,Yt.needsUpdate=!0,lt=!0}}lt===!0&&(P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge)),y.setRenderTarget(tt),y.setClearColor(re,k),y.toneMapping=ot}function On(L,ee,he){let fe=ee.isScene===!0?ee.overrideMaterial:null;for(let le=0,Le=L.length;le<Le;le++){let tt=L[le],ot=tt.object,lt=tt.geometry,mt=fe===null?tt.material:fe,dt=tt.group;ot.layers.test(he.layers)&&ai(ot,ee,he,lt,mt,dt)}}function ai(L,ee,he,fe,le,Le){L.onBeforeRender(y,ee,he,fe,le,Le),L.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(y,ee,he,fe,L,Le),le.transparent===!0&&le.side===$t&&le.forceSinglePass===!1?(le.side=mn,le.needsUpdate=!0,y.renderBufferDirect(he,ee,fe,le,L,Le),le.side=Ei,le.needsUpdate=!0,y.renderBufferDirect(he,ee,fe,le,L,Le),le.side=$t):y.renderBufferDirect(he,ee,fe,le,L,Le),L.onAfterRender(y,ee,he,fe,le,Le)}function rn(L,ee,he){ee.isScene!==!0&&(ee=Ce);let fe=ze.get(L),le=p.state.lights,Le=p.state.shadowsArray,tt=le.state.version,ot=Fe.getParameters(L,le.state,Le,ee,he),lt=Fe.getProgramCacheKey(ot),mt=fe.programs;fe.environment=L.isMeshStandardMaterial?ee.environment:null,fe.fog=ee.fog,fe.envMap=(L.isMeshStandardMaterial?ne:A).get(L.envMap||fe.environment),mt===void 0&&(L.addEventListener("dispose",Oe),mt=new Map,fe.programs=mt);let dt=mt.get(lt);if(dt!==void 0){if(fe.currentProgram===dt&&fe.lightsStateVersion===tt)return xn(L,ot),dt}else ot.uniforms=Fe.getUniforms(L),L.onBuild(he,ot,y),L.onBeforeCompile(ot,y),dt=Fe.acquireProgram(ot,lt),mt.set(lt,dt),fe.uniforms=ot.uniforms;let ht=fe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ht.clippingPlanes=Ze.uniform),xn(L,ot),fe.needsLights=fn(L),fe.lightsStateVersion=tt,fe.needsLights&&(ht.ambientLightColor.value=le.state.ambient,ht.lightProbe.value=le.state.probe,ht.directionalLights.value=le.state.directional,ht.directionalLightShadows.value=le.state.directionalShadow,ht.spotLights.value=le.state.spot,ht.spotLightShadows.value=le.state.spotShadow,ht.rectAreaLights.value=le.state.rectArea,ht.ltc_1.value=le.state.rectAreaLTC1,ht.ltc_2.value=le.state.rectAreaLTC2,ht.pointLights.value=le.state.point,ht.pointLightShadows.value=le.state.pointShadow,ht.hemisphereLights.value=le.state.hemi,ht.directionalShadowMap.value=le.state.directionalShadowMap,ht.directionalShadowMatrix.value=le.state.directionalShadowMatrix,ht.spotShadowMap.value=le.state.spotShadowMap,ht.spotLightMatrix.value=le.state.spotLightMatrix,ht.spotLightMap.value=le.state.spotLightMap,ht.pointShadowMap.value=le.state.pointShadowMap,ht.pointShadowMatrix.value=le.state.pointShadowMatrix),fe.currentProgram=dt,fe.uniformsList=null,dt}function Mt(L){if(L.uniformsList===null){let ee=L.currentProgram.getUniforms();L.uniformsList=or.seqWithValue(ee.seq,L.uniforms)}return L.uniformsList}function xn(L,ee){let he=ze.get(L);he.outputColorSpace=ee.outputColorSpace,he.batching=ee.batching,he.instancing=ee.instancing,he.instancingColor=ee.instancingColor,he.skinning=ee.skinning,he.morphTargets=ee.morphTargets,he.morphNormals=ee.morphNormals,he.morphColors=ee.morphColors,he.morphTargetsCount=ee.morphTargetsCount,he.numClippingPlanes=ee.numClippingPlanes,he.numIntersection=ee.numClipIntersection,he.vertexAlphas=ee.vertexAlphas,he.vertexTangents=ee.vertexTangents,he.toneMapping=ee.toneMapping}function Te(L,ee,he,fe,le){ee.isScene!==!0&&(ee=Ce),P.resetTextureUnits();let Le=ee.fog,tt=fe.isMeshStandardMaterial?ee.environment:null,ot=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:on,lt=(fe.isMeshStandardMaterial?ne:A).get(fe.envMap||tt),mt=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,dt=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),ht=!!he.morphAttributes.position,Nt=!!he.morphAttributes.normal,En=!!he.morphAttributes.color,Yt=Si;fe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Tn=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Dt=Tn!==void 0?Tn.length:0,gt=ze.get(fe),Is=p.state.lights;if(W===!0&&(te===!0||L!==E)){let Pn=L===E&&fe.id===$;Ze.setState(fe,L,Pn)}let Ot=!1;fe.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==Is.state.version||gt.outputColorSpace!==ot||le.isBatchedMesh&&gt.batching===!1||!le.isBatchedMesh&&gt.batching===!0||le.isInstancedMesh&&gt.instancing===!1||!le.isInstancedMesh&&gt.instancing===!0||le.isSkinnedMesh&&gt.skinning===!1||!le.isSkinnedMesh&&gt.skinning===!0||le.isInstancedMesh&&gt.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&gt.instancingColor===!1&&le.instanceColor!==null||gt.envMap!==lt||fe.fog===!0&&gt.fog!==Le||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==Ze.numPlanes||gt.numIntersection!==Ze.numIntersection)||gt.vertexAlphas!==mt||gt.vertexTangents!==dt||gt.morphTargets!==ht||gt.morphNormals!==Nt||gt.morphColors!==En||gt.toneMapping!==Yt||Se.isWebGL2===!0&&gt.morphTargetsCount!==Dt)&&(Ot=!0):(Ot=!0,gt.__version=fe.version);let oi=gt.currentProgram;Ot===!0&&(oi=rn(fe,ee,le));let Ds=!1,Yn=!1,Nr=!1,Kt=oi.getUniforms(),wi=gt.uniforms;if(ce.useProgram(oi.program)&&(Ds=!0,Yn=!0,Nr=!0),fe.id!==$&&($=fe.id,Yn=!0),Ds||E!==L){Kt.setValue(Y,"projectionMatrix",L.projectionMatrix),Kt.setValue(Y,"viewMatrix",L.matrixWorldInverse);let Pn=Kt.map.cameraPosition;Pn!==void 0&&Pn.setValue(Y,xe.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&Kt.setValue(Y,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Kt.setValue(Y,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,Yn=!0,Nr=!0)}if(le.isSkinnedMesh){Kt.setOptional(Y,le,"bindMatrix"),Kt.setOptional(Y,le,"bindMatrixInverse");let Pn=le.skeleton;Pn&&(Se.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),Kt.setValue(Y,"boneTexture",Pn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(Kt.setOptional(Y,le,"batchingTexture"),Kt.setValue(Y,"batchingTexture",le._matricesTexture,P));let Ri=he.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0&&Se.isWebGL2===!0)&&qe.update(le,he,oi),(Yn||gt.receiveShadow!==le.receiveShadow)&&(gt.receiveShadow=le.receiveShadow,Kt.setValue(Y,"receiveShadow",le.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(wi.envMap.value=lt,wi.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),Yn&&(Kt.setValue(Y,"toneMappingExposure",y.toneMappingExposure),gt.needsLights&&Gt(wi,Nr),Le&&fe.fog===!0&&Ie.refreshFogUniforms(wi,Le),Ie.refreshMaterialUniforms(wi,fe,pe,se,ge),or.upload(Y,Mt(gt),wi,P)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(or.upload(Y,Mt(gt),wi,P),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Kt.setValue(Y,"center",le.center),Kt.setValue(Y,"modelViewMatrix",le.modelViewMatrix),Kt.setValue(Y,"normalMatrix",le.normalMatrix),Kt.setValue(Y,"modelMatrix",le.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Pn=fe.uniformsGroups;for(let Us=0,kr=Pn.length;Us<kr;Us++)if(Se.isWebGL2){let Ca=Pn[Us];pt.update(Ca,oi),pt.bind(Ca,oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return oi}function Gt(L,ee){L.ambientLightColor.needsUpdate=ee,L.lightProbe.needsUpdate=ee,L.directionalLights.needsUpdate=ee,L.directionalLightShadows.needsUpdate=ee,L.pointLights.needsUpdate=ee,L.pointLightShadows.needsUpdate=ee,L.spotLights.needsUpdate=ee,L.spotLightShadows.needsUpdate=ee,L.rectAreaLights.needsUpdate=ee,L.hemisphereLights.needsUpdate=ee}function fn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,ee,he){ze.get(L.texture).__webglTexture=ee,ze.get(L.depthTexture).__webglTexture=he;let fe=ze.get(L);fe.__hasExternalTextures=!0,fe.__hasExternalTextures&&(fe.__autoAllocateDepthBuffer=he===void 0,fe.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,ee){let he=ze.get(L);he.__webglFramebuffer=ee,he.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(L,ee=0,he=0){I=L,R=ee,C=he;let fe=!0,le=null,Le=!1,tt=!1;if(L){let lt=ze.get(L);lt.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(Y.FRAMEBUFFER,null),fe=!1):lt.__webglFramebuffer===void 0?P.setupRenderTarget(L):lt.__hasExternalTextures&&P.rebindTextures(L,ze.get(L.texture).__webglTexture,ze.get(L.depthTexture).__webglTexture);let mt=L.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(tt=!0);let dt=ze.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(dt[ee])?le=dt[ee][he]:le=dt[ee],Le=!0):Se.isWebGL2&&L.samples>0&&P.useMultisampledRTT(L)===!1?le=ze.get(L).__webglMultisampledFramebuffer:Array.isArray(dt)?le=dt[he]:le=dt,w.copy(L.viewport),X.copy(L.scissor),J=L.scissorTest}else w.copy(z).multiplyScalar(pe).floor(),X.copy(T).multiplyScalar(pe).floor(),J=q;if(ce.bindFramebuffer(Y.FRAMEBUFFER,le)&&Se.drawBuffers&&fe&&ce.drawBuffers(L,le),ce.viewport(w),ce.scissor(X),ce.setScissorTest(J),Le){let lt=ze.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+ee,lt.__webglTexture,he)}else if(tt){let lt=ze.get(L.texture),mt=ee||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,lt.__webglTexture,he||0,mt)}$=-1},this.readRenderTargetPixels=function(L,ee,he,fe,le,Le,tt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&tt!==void 0&&(ot=ot[tt]),ot){ce.bindFramebuffer(Y.FRAMEBUFFER,ot);try{let lt=L.texture,mt=lt.format,dt=lt.type;if(mt!==$n&&Be.convert(mt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ht=dt===zn&&(Ae.has("EXT_color_buffer_half_float")||Se.isWebGL2&&Ae.has("EXT_color_buffer_float"));if(dt!==Qi&&Be.convert(dt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(dt===zi&&(Se.isWebGL2||Ae.has("OES_texture_float")||Ae.has("WEBGL_color_buffer_float")))&&!ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=L.width-fe&&he>=0&&he<=L.height-le&&Y.readPixels(ee,he,fe,le,Be.convert(mt),Be.convert(dt),Le)}finally{let lt=I!==null?ze.get(I).__webglFramebuffer:null;ce.bindFramebuffer(Y.FRAMEBUFFER,lt)}}},this.copyFramebufferToTexture=function(L,ee,he=0){let fe=Math.pow(2,-he),le=Math.floor(ee.image.width*fe),Le=Math.floor(ee.image.height*fe);P.setTexture2D(ee,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,he,0,0,L.x,L.y,le,Le),ce.unbindTexture()},this.copyTextureToTexture=function(L,ee,he,fe=0){let le=ee.image.width,Le=ee.image.height,tt=Be.convert(he.format),ot=Be.convert(he.type);P.setTexture2D(he,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,he.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,he.unpackAlignment),ee.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,fe,L.x,L.y,le,Le,tt,ot,ee.image.data):ee.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,fe,L.x,L.y,ee.mipmaps[0].width,ee.mipmaps[0].height,tt,ee.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,fe,L.x,L.y,tt,ot,ee.image),fe===0&&he.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(L,ee,he,fe,le=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=L.max.x-L.min.x+1,tt=L.max.y-L.min.y+1,ot=L.max.z-L.min.z+1,lt=Be.convert(fe.format),mt=Be.convert(fe.type),dt;if(fe.isData3DTexture)P.setTexture3D(fe,0),dt=Y.TEXTURE_3D;else if(fe.isDataArrayTexture||fe.isCompressedArrayTexture)P.setTexture2DArray(fe,0),dt=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,fe.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,fe.unpackAlignment);let ht=Y.getParameter(Y.UNPACK_ROW_LENGTH),Nt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),En=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Yt=Y.getParameter(Y.UNPACK_SKIP_ROWS),Tn=Y.getParameter(Y.UNPACK_SKIP_IMAGES),Dt=he.isCompressedTexture?he.mipmaps[le]:he.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Dt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,L.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,L.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,L.min.z),he.isDataTexture||he.isData3DTexture?Y.texSubImage3D(dt,le,ee.x,ee.y,ee.z,Le,tt,ot,lt,mt,Dt.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(dt,le,ee.x,ee.y,ee.z,Le,tt,ot,lt,Dt.data)):Y.texSubImage3D(dt,le,ee.x,ee.y,ee.z,Le,tt,ot,lt,mt,Dt),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ht),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Nt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,En),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Yt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tn),le===0&&fe.generateMipmaps&&Y.generateMipmap(dt),ce.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),ce.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,ce.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===$c?"display-p3":"srgb",t.unpackColorSpace=It.workingColorSpace===Qo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Bt?bs:td}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===bs?Bt:on}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},bc=class extends aa{};bc.prototype.isWebGL1Renderer=!0;var Ro=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cn=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new N,Es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oa=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,Gr=new N,js=new N,Qs=new N,er=new Ue,Vr=new Ue,pd=new ft,Qa=new N,Wr=new N,eo=new N,xf=new Ue,Yl=new Ue,yf=new Ue,Co=class extends Wt{constructor(e=new oa){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Es(n,3,0,!1)),Js.setAttribute("uv",new Es(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),pd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;to(Qa.set(-.5,-.5,0),Qs,a,js,s,r),to(Wr.set(.5,-.5,0),Qs,a,js,s,r),to(eo.set(.5,.5,0),Qs,a,js,s,r),xf.set(0,0),Yl.set(1,0),yf.set(1,1);let o=e.ray.intersectTriangle(Qa,Wr,eo,!1,Gr);if(o===null&&(to(Wr.set(-.5,.5,0),Qs,a,js,s,r),Yl.set(0,1),o=e.ray.intersectTriangle(Qa,eo,Wr,!1,Gr),o===null))return;let l=e.ray.origin.distanceTo(Gr);l<e.near||l>e.far||t.push({distance:l,point:Gr.clone(),uv:ys.getInterpolation(Gr,Qa,Wr,eo,xf,Yl,yf,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function to(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*er.x-s*er.y,Vr.y=s*er.x+r*er.y):Vr.copy(er),i.copy(e),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(pd)}var _f=new N,Mf=new Ht,bf=new Ht,c1=new N,Sf=new ft,no=new N,Kl=new Vn,Ef=new ft,Zl=new dr,Po=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,no),this.boundingBox.expandByPoint(no)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,no),this.boundingSphere.expandByPoint(no)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(s),e.ray.intersectsSphere(Kl)!==!1&&(Ef.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(Ef),!(this.boundingBox!==null&&Zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mf.fromBufferAttribute(s.attributes.skinIndex,e),bf.fromBufferAttribute(s.attributes.skinWeight,e),_f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=bf.getComponent(r);if(a!==0){let o=Mf.getComponent(r);Sf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(c1.copy(_f).applyMatrix4(Sf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},la=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sc=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=an,h=an,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tf=new ft,h1=new ft,Lo=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:h1;Tf.multiplyMatrices(o,t[r]),Tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sc(t,e,e,$n,zi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new la),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},jn=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new ft,Af=new ft,io=[],wf=new Dn,u1=new ft,Xr=new je,qr=new Vn,fi=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),wf.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),qr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Af.multiplyMatrices(n,tr),Xr.matrixWorld=Af,Xr.raycast(e,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,t.push(l)}io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ts=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rf=new N,Cf=new N,Pf=new ft,$l=new dr,so=new Vn,xr=class extends Wt{constructor(e=new Ct,t=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Rf.fromBufferAttribute(t,s-1),Cf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Rf.distanceTo(Cf);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;Pf.copy(s).invert(),$l.copy(e.ray).applyMatrix4(Pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new N,h=new N,u=new N,f=new N,d=this.isLineSegments?2:1,v=n.index,p=n.attributes.position;if(v!==null){let m=Math.max(0,a.start),b=Math.min(v.count,a.start+a.count);for(let y=m,g=b-1;y<g;y+=d){let R=v.getX(y),C=v.getX(y+1);if(c.fromBufferAttribute(p,R),h.fromBufferAttribute(p,C),$l.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let $=e.ray.origin.distanceTo(f);$<e.near||$>e.far||t.push({distance:$,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),b=Math.min(p.count,a.start+a.count);for(let y=m,g=b-1;y<g;y+=d){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),$l.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(f);C<e.near||C>e.far||t.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Lf=new N,If=new N,yr=class extends xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(If);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Io=class extends xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ca=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new ft,Ec=new dr,ro=new Vn,ao=new N,Bi=class extends Wt{constructor(e=new Ct,t=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;Df.copy(s).invert(),Ec.copy(e.ray).applyMatrix4(Df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,M=d;v<M;v++){let p=c.getX(v);ao.fromBufferAttribute(u,p),Uf(ao,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,M=d;v<M;v++)ao.fromBufferAttribute(u,v),Uf(ao,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uf(i,e,t,n,s,r,a){let o=Ec.distanceSqToPoint(i);if(o<t){let l=new N;Ec.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var _r=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ue:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],a=[],o=new N,l=new ft;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ha=class extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new Ue,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends ha{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var oo=new N,Jl=new Qc,jl=new Qc,Ql=new Qc,ua=class extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),c=oo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),v<1e-4&&(v=M),p<1e-4&&(p=M),Jl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,M,p),jl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,M,p),Ql.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,M,p)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),jl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ql.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Jl.calc(l),jl.calc(l),Ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function f1(i,e){let t=1-i;return t*t*e}function d1(i,e){return 2*(1-i)*i*e}function p1(i,e){return i*i*e}function Qr(i,e,t,n){return f1(i,e)+d1(i,t)+p1(i,n)}function m1(i,e){let t=1-i;return t*t*t*e}function g1(i,e){let t=1-i;return 3*t*t*i*e}function v1(i,e){return 3*(1-i)*i*i*e}function x1(i,e){return i*i*i*e}function ea(i,e,t,n,s){return m1(i,e)+g1(i,t)+v1(i,n)+x1(i,s)}var Do=class extends Qn{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ac=class extends Qn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends Qn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Qn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Qn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Qn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Nf(o,l.x,c.x,h.x,u.x),Nf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:ua,CubicBezierCurve:Do,CubicBezierCurve3:Ac,EllipseCurve:ha,LineCurve:Uo,LineCurve3:wc,QuadraticBezierCurve:No,QuadraticBezierCurve3:ko,SplineCurve:zo}),Cc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Rc[s.type]().fromJSON(s))}return this}},Oo=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new No(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Do(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ha(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Mr=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,M=[],p=n/2,m=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function b(){let g=new N,R=new N,C=0,I=(t-e)/n;for(let $=0;$<=r;$++){let E=[],w=$/r,X=w*(t-e)+e;for(let J=0;J<=s;J++){let re=J/s,k=re*l+o,V=Math.sin(k),se=Math.cos(k);R.x=X*V,R.y=-w*n+p,R.z=X*se,u.push(R.x,R.y,R.z),g.set(V,I,se).normalize(),f.push(g.x,g.y,g.z),d.push(re,1-w),E.push(v++)}M.push(E)}for(let $=0;$<s;$++)for(let E=0;E<r;E++){let w=M[E][$],X=M[E+1][$],J=M[E+1][$+1],re=M[E][$+1];h.push(w,X,re),h.push(X,J,re),C+=6}c.addGroup(m,C,0),m+=C}function y(g){let R=v,C=new Ue,I=new N,$=0,E=g===!0?e:t,w=g===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),v++;let X=v;for(let J=0;J<=s;J++){let k=J/s*l+o,V=Math.cos(k),se=Math.sin(k);I.x=E*se,I.y=p*w,I.z=E*V,u.push(I.x,I.y,I.z),f.push(0,w,0),C.x=V*.5+.5,C.y=se*.5*w+.5,d.push(C.x,C.y),v++}for(let J=0;J<s;J++){let re=R+J,k=X+J;g===!0?h.push(k,k+1,re):h.push(k+1,k,re),$+=3}c.addGroup(m,$,g===!0?1:2),m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class i extends tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pc=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new N,g=new N,R=new N;for(let C=0;C<t.length;C+=3)d(t[C+0],y),d(t[C+1],g),d(t[C+2],R),l(y,g,R,b)}function l(b,y,g,R){let C=R+1,I=[];for(let $=0;$<=C;$++){I[$]=[];let E=b.clone().lerp(g,$/C),w=y.clone().lerp(g,$/C),X=C-$;for(let J=0;J<=X;J++)J===0&&$===C?I[$][J]=E:I[$][J]=E.clone().lerp(w,J/X)}for(let $=0;$<C;$++)for(let E=0;E<2*(C-$)-1;E++){let w=Math.floor(E/2);E%2===0?(f(I[$][w+1]),f(I[$+1][w]),f(I[$][w])):(f(I[$][w+1]),f(I[$+1][w+1]),f(I[$+1][w]))}}function c(b){let y=new N;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(b),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let b=new N;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let g=p(b)/2/Math.PI+.5,R=m(b)/Math.PI+.5;a.push(g,1-R)}v(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],g=a[b+2],R=a[b+4],C=Math.max(y,g,R),I=Math.min(y,g,R);C>.9&&I<.1&&(y<.2&&(a[b+0]+=1),g<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){let g=b*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function v(){let b=new N,y=new N,g=new N,R=new N,C=new Ue,I=new Ue,$=new Ue;for(let E=0,w=0;E<r.length;E+=9,w+=6){b.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),g.set(r[E+6],r[E+7],r[E+8]),C.set(a[w+0],a[w+1]),I.set(a[w+2],a[w+3]),$.set(a[w+4],a[w+5]),R.copy(b).add(y).add(g).divideScalar(3);let X=p(R);M(C,w+0,b,X),M(I,w+2,y,X),M($,w+4,g,X)}}function M(b,y,g,R){R<0&&b.x===1&&(a[y]=b.x-1),g.x===0&&g.z===0&&(a[y]=R/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var da=class extends Oo{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oo().fromJSON(s))}return this}},y1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=md(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=E1(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let v=t;v<s;v+=t)u=i[v],f=i[v+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return pa(r,a,t,o,l,d,0),a}};function md(i,e,t,n,s){let r,a;if(s===N1(i,e,t,n)>0)for(r=e;r<t;r+=n)a=kf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=kf(r,i[r],i[r+1],a);return a&&tl(a,a.next)&&(ga(a),a=a.next),a}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&C1(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?M1(i,n,s,r):_1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=b1(As(i),e,t),pa(i,e,t,n,s,r,2)):a===2&&S1(i,e,t,n,s,r):pa(As(i),e,t,n,s,r,1);break}}}function _1(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&sr(s,o,r,l,a,c,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function M1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,M=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Lc(d,v,e,t,n),b=Lc(M,p,e,t,n),y=i.prevZ,g=i.nextZ;for(;y&&y.z>=m&&g&&g.z<=b;){if(y.x>=d&&y.x<=M&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&sr(o,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=M&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&sr(o,h,l,u,c,f,g.x,g.y)&&Zt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=M&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&sr(o,h,l,u,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=b;){if(g.x>=d&&g.x<=M&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&sr(o,h,l,u,c,f,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function b1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!tl(s,r)&&gd(s,n,n.next,r)&&ma(s,r)&&ma(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ga(n),ga(n.next),n=i=r),n=n.next}while(n!==i);return As(n)}function S1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&I1(a,o)){let l=vd(a,o);a=As(a,a.next),l=As(l,l.next),pa(a,e,t,n,s,r,0),pa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function E1(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=md(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(L1(c));for(s.sort(T1),r=0;r<s.length;r++)t=A1(s[r],t);return t}function T1(i,e){return i.x-e.x}function A1(i,e){let t=w1(i,e);if(!t)return e;let n=vd(t,i);return As(n,n.next),As(t,t.next)}function w1(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&sr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),ma(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&R1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function R1(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function C1(i,e,t,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P1(s)}function P1(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function I1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D1(i,e)&&(ma(i,e)&&ma(e,i)&&U1(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||tl(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tl(i,e){return i.x===e.x&&i.y===e.y}function gd(i,e,t,n){let s=co(Zt(i,e,t)),r=co(Zt(i,e,n)),a=co(Zt(t,n,i)),o=co(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&lo(i,t,e)||r===0&&lo(i,n,e)||a===0&&lo(t,i,n)||o===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function D1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ma(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function U1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=new Ic(i.i,i.x,i.y),n=new Ic(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kf(i,e,t,n){let s=new Ic(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ta=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zf(e),Of(n,e);let a=e.length;t.forEach(zf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Of(n,t[l]);let o=y1.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fo=class i extends Pc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bo=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new N,v=new Ue;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let M=0;M<s;M++){let p=M*(n+1);for(let m=0;m<n;m++){let b=m+p,y=b,g=b+n+1,R=b+n+2,C=b+1;o.push(y,g,C),o.push(g,R,C)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ho=class i extends Ct{constructor(e=new da([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,v=f.holes;ta.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=v.length;p<m;p++){let b=v[p];ta.isClockWise(b)===!0&&(v[p]=b.reverse())}let M=ta.triangulateShape(d,v);for(let p=0,m=v.length;p<m;p++){let b=v[p];d=d.concat(b)}for(let p=0,m=d.length;p<m;p++){let b=d[p];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let p=0,m=M.length;p<m;p++){let b=M[p],y=b[0]+u,g=b[1]+u,R=b[2]+u;n.push(y,g,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return k1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function k1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var br=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,d=[],v=[],M=[],p=[];for(let m=0;m<=n;m++){let b=[],y=m/n,g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+y*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),p.push(C+g,1-y),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=h[m][b+1],g=h[m][b],R=h[m+1][b],C=h[m+1][b+1];(m!==0||a>0)&&d.push(y,g,C),(m!==n-1||l<Math.PI)&&d.push(g,R,C)}this.setIndex(d),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(M,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Go=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let M=v/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(M),u.y=(e+t*Math.cos(p))*Math.sin(M),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let M=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,b=(s+1)*d+v;a.push(M,p,b),a.push(p,m,b)}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vo=class i extends Ct{constructor(e=new ko(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ue,h=new N,u=[],f=[],d=[],v=[];M(),this.setIndex(v),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function M(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),b(),m()}function p(y){h=e.getPointAt(y/t,h);let g=a.normals[y],R=a.binormals[y];for(let C=0;C<=s;C++){let I=C/s*Math.PI*2,$=Math.sin(I),E=-Math.cos(I);l.x=E*g.x+$*R.x,l.y=E*g.y+$*R.y,l.z=E*g.z+$*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let R=(s+1)*(y-1)+(g-1),C=(s+1)*y+(g-1),I=(s+1)*y+g,$=(s+1)*(y-1)+g;v.push(R,C,$),v.push(C,I,$)}}function b(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)c.x=y/t,c.y=g/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wo=class extends Un{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var hn=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends hn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ho(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function z1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function O1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ff(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function xd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,o=2*t-n;break;case Pu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:a=e,l=2*n-t;break;case Pu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),M=v*v,p=M*v,m=-f*p+2*f*M-f*v,b=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*v+1,y=(-1-d)*p+(1.5+d)*M+.5*v,g=d*p-d*M;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+y*a[l+R]+g*a[u+R];return r}},Uc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Nc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&z1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let M=t[u+v];if(M!==t[f+v]||M!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ss;var ss=class extends ti{};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ur;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends ti{};Xo.prototype.ValueTypeName="color";var Hi=class extends ti{};Hi.prototype.ValueTypeName="number";var kc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ti=class extends ti{InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.DefaultInterpolation=Ss;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends ti{};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ur;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends ti{};Gi.prototype.ValueTypeName="vector";var qo=class{constructor(e,t=-1,n,s=Yp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(B1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=O1(l);l=Ff(l,1,h),c=Ff(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Hi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,v,M){if(d.length!==0){let p=[],m=[];xd(d,p,m,v),p.length!==0&&M.push(new u(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let M=0;M<f[v].morphTargets.length;M++)d[f[v].morphTargets[M]]=-1;for(let M in d){let p=[],m=[];for(let b=0;b!==f[v].morphTargets.length;++b){let y=f[v];p.push(y.time),m.push(y.morphTarget===M?1:0)}s.push(new Hi(".morphTargetInfluence["+M+"]",p,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Gi,d+".position",f,"pos",s),n(Ti,d+".quaternion",f,"rot",s),n(Gi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function F1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Xo;case"quaternion":return Ti;case"bool":case"boolean":return ss;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function B1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F1(i.type);if(i.times===void 0){let t=[],n=[];xd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},H1=new zc,Vi=class{constructor(e){this.manager=e!==void 0?e:H1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},Oc=class extends Error{constructor(e,t){super(e),this.response=t}},va=class extends Vi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ui[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,v=d!==0,M=0,p=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:g})=>{if(y)m.close();else{M+=g.byteLength;let R=new ProgressEvent("progress",{lengthComputable:v,loaded:M,total:d});for(let C=0,I=h.length;C<I;C++){let $=h[C];$.onProgress&&$.onProgress(R)}m.enqueue(g),b()}})}}});return new Response(p)}else throw new Oc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(v=>d.decode(v))}}}).then(c=>{ji.add(e,c);let h=Ui[e];delete Ui[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Fc=class extends Vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=sa("img");function l(){h(),ji.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Yo=class extends Vi{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new Fc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Sr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ni=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new ft,Bf=new N,Hf=new N,xa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bc=class extends xa{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ws=class extends Sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gf=new ft,Yr=new N,tc=new N,Hc=class extends xa{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Yr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf)}},ii=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gc=class extends xa{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jt=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var as=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ko=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Zo=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ji.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(e,l),r.manager.itemStart(e)}};var $o=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vf(){return(typeof performance>"u"?Date:performance).now()}var eh="\\[\\]\\.:\\/",G1=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",V1="[^"+eh.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",th),X1=/(WCOD+)?/.source.replace("WCOD",V1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),Y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),K1=new RegExp("^"+W1+X1+q1+Y1+"$"),Z1=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(e){let t=K1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Vc;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);var nl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$1=new ns(-1,1,1,-1,0,1),nh=class extends Ct{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},J1=new nh,Ar=class{constructor(e){this._mesh=new je(J1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wr=class extends pi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ar(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var _a=class extends pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},il=class extends pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var sl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ue);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wr(nl),this.copyPass.material.blending=bi,this.clock=new $o}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}_a!==void 0&&(a instanceof _a?n=!0:a instanceof il&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rl=class extends pi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ye}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var yd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Rr=class i extends pi{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new gn(r,a,{type:zn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new gn(r,a,{type:zn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=yd;this.highPassUniforms=Er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=nl;this.copyUniforms=Er.clone(h.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ye,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new Ar(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Rr.BlurDirectionX=new Ue(1,0);Rr.BlurDirectionY=new Ue(0,1);var Rt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),me=(i,e,t)=>i+(e-i)*t,ie=(i,e,t)=>Rt((i-e)/(t-e)),Me=i=>i*i*(3-2*i);var os=i=>1-Math.pow(1-i,3),al=(i,e,t,n=.18)=>Math.min(Me(ie(i,e,e+n)),1-Me(ie(i,t-n,t)));function Mn(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function sn(i,e){if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=Me(ie(i,e[t-1][0],e[t][0])),s=e[t-1][1],r=e[t][1];return Array.isArray(s)?s.map((a,o)=>me(a,r[o],n)):me(s,r,n)}return e[e.length-1][1]}function bn(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new _r(r);return n&&(a.colorSpace=Bt),s&&(a.wrapS=a.wrapT=Fi),a.anisotropy=8,a}var Ma={uH:{value:800}};function mi(i,{soft:e=1,fog:t=0}={}){let n=new Ct,s=i.length,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new Ye;i.forEach((u,f)=>{r.set(u.p,f*3),l.set(u.c||"#ffd9a0").multiplyScalar(u.i||1),a.set([l.r,l.g,l.b],f*3),o[f]=u.s||1}),n.setAttribute("position",new zt(r,3)),n.setAttribute("color",new zt(a,3)),n.setAttribute("size",new zt(o,1));let c=new xt({transparent:!0,depthWrite:!1,blending:Gn,uniforms:{uH:Ma.uH,uSoft:{value:e},uFog:{value:t},uI:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}",fragmentShader:"varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}"}),h=new Bi(n,c);return h.frustumCulled=!1,h}var Cr=(i,e,t=1,n=-.05)=>{let s=Mn(t),r=[];for(;r.length<i;){let a=me(n,1,s()),o=s()*6.283,l=Math.sqrt(1-a*a);r.push({p:[Math.cos(o)*l*e,a*e,Math.sin(o)*l*e],s:e*(.0022+.003*s()*s()),i:.25+.75*s()*s(),c:s()<.2?"#ffd9b0":s()<.3?"#b9cdff":"#ffffff"})}return r};function Pr(i){let e=new Set;i.traverse(t=>{if(!t.isMesh||e.has(t.geometry))return;let n=t.geometry,s=n.userData;if(e.add(n),!s.s)return;let r=(a,o)=>{let l=n.attributes[a];if(!l)return;let c=l.array,h=l.itemSize,u=new Float32Array(c.length);for(let f=0;f<c.length;f++)u[f]=o(c[f],f%h);n.setAttribute(a,new zt(u,h))};r("position",a=>a*s.s),r("normal",a=>a/127),s.uv&&r("uv",(a,o)=>s.uv[o]+a/65535*s.uv[2+o]),n.boundingSphere=n.boundingBox=null,n.computeBoundingSphere()})}function ih(i,e){if(e===ed)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ya||e===jo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ya)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var hs=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Sh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new va(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ed){try{a[Pt.KHR_BINARY_GLTF]=new Eh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Lh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Pt.KHR_MATERIALS_UNLIT:a[u]=new lh;break;case Pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Th(r,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:a[u]=new Ah;break;case Pt.KHR_MESH_QUANTIZATION:a[u]=new wh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function j1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},oh=class{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Jt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ii(h),c.distance=u;break;case"spot":c=new ws(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,cs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},lh=class{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},hh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(o,o)}return Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],on)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Bt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(o[0],o[1],o[2],on),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},gh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(o[0],o[1],o[2],on),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Bt)),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ei}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_h=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mh=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bh=class{constructor(e){this.name=Pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Sh=class{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let v of u){let M=new ft,p=new N,m=new Qt,b=new N(1,1,1),y=new fi(v.geometry,v.material,f);for(let g=0;g<f;g++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,g),l.SCALE&&b.fromBufferAttribute(l.SCALE,g),y.setMatrixAt(g,M.compose(p,m,b));for(let g in l)if(g==="_COLOR_0"){let R=l[g];y.instanceColor=new jn(R.array,R.itemSize,R.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&v.geometry.setAttribute(g,l[g]);Wt.prototype.copy.call(y,v),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ed="glTF",ba=12,_d={JSON:1313821514,BIN:5130562},Eh=class{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ed)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ba,r=new DataView(e,ba),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===_d.JSON){let c=new Uint8Array(e,ba+a,o);this.content=n.decode(c)}else if(l===_d.BIN){let c=ba+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Th=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Ch[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ch[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Lr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let v in d.attributes){let M=d.attributes[v],p=l[v];p!==void 0&&(M.normalized=p)}u(d)},o,c,on,f)})})}},Ah=class{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wh=class{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}},ol=class extends is{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,v=e*c,M=v-c,p=-2*d+3*f,m=d-f,b=1-p,y=m-f+u;for(let g=0;g!==o;g++){let R=a[M+g+o],C=a[M+g+l]*h,I=a[v+g+o],$=a[v+g]*h;r[g]=b*R+y*C+p*I+m*$}return r}},Q1=new Qt,Rh=class extends ol{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Q1.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Md={9728:an,9729:yn,9984:fo,9985:Kc,9986:Kr,9987:es},bd={33071:Hn,33648:ia,10497:Fi},sh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:Ss,STEP:ur},rh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new hn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function iy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(i){let e,t=i.extensions&&i.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ah(t.attributes):e=i.indices+":"+ah(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ah(i.targets[n]);return e}function ah(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var ay=new ft,Lh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new j1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new Yo(this.options.manager):this.textureLoader=new Zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new va(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rs(r,o,s),cs(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(as.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=sh[s.type],o=Lr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new zt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=sh[s.type],c=Lr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,M,p;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(b);y||(M=new c(o,m*d,s.count*d/h),y=new vr(M,d/h),t.cache.add(b,y)),p=new Es(y,l,f%d/h,v)}else o===null?M=new c(s.count*l):M=new c(o,f,s.count*l),p=new zt(M,l,v);if(s.sparse!==void 0){let m=sh.SCALAR,b=Lr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,R=new b(a[1],y,s.sparse.count*m),C=new c(a[2],g,s.sparse.count*l);o!==null&&(p=new zt(p.array.slice(),p.itemSize,p.normalized));for(let I=0,$=R.length;I<$;I++){let E=R[I];if(p.setX(E,C[I*l]),l>=2&&p.setY(E,C[I*l+1]),l>=3&&p.setZ(E,C[I*l+2]),l>=4&&p.setW(E,C[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Md[f.magFilter]||yn,h.minFilter=Md[f.minFilter]||es,h.wrapS=bd[f.wrapS]||Fi,h.wrapT=bd[f.wrapT]||Fi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(M){let p=new _n(M);p.needsUpdate=!0,f(p)}),t.load(as.resolveURL(u,r.path),v,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||ry(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ca,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ts,Un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return hn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Pt.KHR_MATERIALS_UNLIT]){let u=s[Pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],on),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=$t);let h=r.alphaMode||rh.OPAQUE;if(h===rh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===rh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new Ye().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),cs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rs(s,u,r),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Sd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=sy(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Sd(new Ct,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?ty(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,v=h.length;d<v;d++){let M=h[d],p=a[d],m,b=c[d];if(p.mode===si.TRIANGLES||p.mode===si.TRIANGLE_STRIP||p.mode===si.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Po(M,b):new je(M,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===si.TRIANGLE_STRIP?m.geometry=ih(m.geometry,jo):p.mode===si.TRIANGLE_FAN&&(m.geometry=ih(m.geometry,ya));else if(p.mode===si.LINES)m=new yr(M,b);else if(p.mode===si.LINE_STRIP)m=new xr(M,b);else if(p.mode===si.LINE_LOOP)m=new Io(M,b);else if(p.mode===si.POINTS)m=new Bi(M,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&iy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),cs(m,r),p.extensions&&Rs(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,v=u.length;d<v;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Rs(s,u[0],r),u[0];let f=new Et;r.extensions&&Rs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,v=u.length;d<v;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(sd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new ft;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Lo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],v=s.samplers[d.sampler],M=d.target,p=M.node,m=s.parameters!==void 0?s.parameters[v.input]:v.input,b=s.parameters!==void 0?s.parameters[v.output]:v.output;M.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(v),h.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],v=u[2],M=u[3],p=u[4],m=[];for(let b=0,y=f.length;b<y;b++){let g=f[b],R=d[b],C=v[b],I=M[b],$=p[b];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let E=n._createAnimationTracks(g,R,C,I,$);if(E)for(let w=0;w<E.length;w++)m.push(E[w])}return new qo(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ay)});for(let d=0,v=u.length;d<v;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new la:c.length>1?h=new Et:c.length===1?h=c[0]:h=new Wt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),cs(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let u=new ft;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Et;n.name&&(r.name=s.createUniqueName(n.name)),cs(r,n),n.extensions&&Rs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Un||f instanceof _n)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ls[r.path]){case ls.weights:c=Hi;break;case ls.rotation:c=Ti;break;case ls.position:case ls.scale:c=Gi;break;default:switch(n.itemSize){case 1:c=Hi;break;case 2:case 3:default:c=Gi;break}break}let h=s.interpolation!==void 0?ey[s.interpolation]:Ss,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let v=new c(l[f]+"."+ls[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ph(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ti?Rh:ol;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oy(i,e,t){let n=e.attributes,s=new Dn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=Ph(Lr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let M=Ph(Lr[f.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Sd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Ch[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return It.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),cs(i,e),oy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ny(i,e.targets,t):i})}var Ea=4e3,Ih=5200,gi=(i,e)=>[(5-i)*200,(e+1)*200],Sa=(i,e)=>[2e3+(5+i)*200,(e+1)*200],ly=(i,e)=>[(i+1)*200,3200+(3.6-e)*200],cy=(i,e)=>[(15-i)*200,4200+(3.6-e)*200];function Dh(i,e,t,n,s="#fff",r="#d3132b"){i.fillStyle=s,i.beginPath(),i.arc(e-n*.35,t,n,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.1,t,n*.8,0,7),i.fill(),i.fillStyle=s,i.beginPath();for(let a=0;a<5;a++){let o=Math.PI+a*4*Math.PI/5;i.lineTo(e+n*.82+Math.cos(o)*n*.5,t+Math.sin(o)*n*.5)}i.fill()}function Cs(i,[e,t],n){for(let[s,r]of[[1,"#b3182b"],[.68,"#e9e6e0"],[.36,"#b3182b"]])i.fillStyle=r,i.beginPath(),i.arc(e,t,n*s,0,7),i.fill()}function hy(i,e){let t=Mn(16),n=(f,d)=>{i.beginPath(),d.forEach((v,M)=>i[M?"lineTo":"moveTo"](...f(...v))),i.closePath()},s=(f,d,v=2.2,M=.55)=>{i.strokeStyle=e?`rgba(0,0,0,${Math.min(1,M*1.6)})`:`rgba(18,22,26,${M})`,i.lineWidth=e?v*1.5:v,i.beginPath(),d.forEach((p,m)=>i[m?"lineTo":"moveTo"](...f(...p))),i.stroke(),i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(20,24,28,.30)";for(let p=1;p<d.length;p++){let m=f(...d[p-1]),b=f(...d[p]),y=b[0]-m[0],g=b[1]-m[1],R=Math.hypot(y,g);if(!(R<60))for(let C=8;C<R;C+=13){let I=m[0]+y*C/R-g/R*7,$=m[1]+g*C/R+y/R*7;i.fillRect(I-1,$-1,2.2,2.2)}}},r=(f,d,v,M,p,m,b)=>s(f,[[d,v],[M,v],[M,p],[d,p],[d,v]],m,b),a=[gi,Sa],o=[ly,cy],l=f=>{f(1),f(-1)};if(e)i.fillStyle="#808080",i.fillRect(0,0,Ea,Ih);else{let f="#8e989f",d="#737d85",v="#4f585f";i.fillStyle=d,i.fillRect(0,0,2e3,3200),i.fillStyle=f,i.fillRect(2e3,0,2e3,3200),i.fillStyle=d,i.fillRect(0,3200,Ea,2e3),i.fillStyle=v,n(gi,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12],[-1.1,12],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]),i.fill();for(let M of o)i.fillStyle=v,n(M,[[4.6,3.6],[4.9,.3],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]),i.fill(),i.fillStyle=f,n(M,[[-1,-.3],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]),i.fill();i.fillStyle="rgba(70,76,82,.55)";for(let M of a)n(M,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]),i.fill();for(let M of o)n(M,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]),i.fill();for(let M=0;M<2600;M++){let p=t()*Ea,m=t()*Ih,b=20+t()*120,y=i.createRadialGradient(p,m,0,p,m,b),g=t()<.5?"255,255,255":"0,0,0";y.addColorStop(0,`rgba(${g},${.012+.03*t()})`),y.addColorStop(1,`rgba(${g},0)`),i.fillStyle=y,i.fillRect(p-b,m-b,2*b,2*b)}for(let M=0;M<900;M++){let p=t()<.7,m=t()*Ea,b=p?t()*3e3:3200+t()*2e3,y=40+t()*260,g=.03+.07*t(),R=p?i.createLinearGradient(0,b,0,b+y):i.createLinearGradient(m,0,m+(b<4200?y:-y),0);R.addColorStop(0,`rgba(20,20,20,${g})`),R.addColorStop(1,"rgba(20,20,20,0)"),i.fillStyle=R,p?i.fillRect(m,b,2+t()*9,y):i.fillRect(b<4200?m:m-y,b,y,2+t()*6)}for(let M of a){let[p,m]=M(0,12.1),b=i.createLinearGradient(0,m,0,m+420);b.addColorStop(0,"rgba(25,22,20,0)"),b.addColorStop(1,"rgba(25,22,20,.55)"),i.fillStyle=b,i.fillRect(p-230,m,460,460)}}let c=f=>10.12-(4.72-f)*.839,h=f=>11.12+(4.72-f)*.015;for(let f of a)l(d=>{s(f,[[d*1.15,c(1.15)+.5],[d*4.7,c(4.7)+.16]],3.4,.8),s(f,[[d*1.3,h(1.3)-.78],[d*3.55,h(3.55)-.46],[d*3.55,h(3.55)]],3.6,.85),s(f,[[d*1.3,h(1.3)-.78],[d*1.3,h(1.3)]],3.6,.85);for(let v of[1.9,2.5,3.1,3.75,4.35])s(f,[[d*v,c(v)+.3],[d*v,h(v)-.6]],1.8,.4);for(let v of[.36,.56])s(f,[[d*1.2,c(1.2)+3.9*v],[d*4.65,c(4.65)+1*v]],1.8,.38);r(f,d*2.05,9.3,d*2.4,9.75,2,.45),r(f,d*2.65,9.9,d*3,10.2,2,.45),s(f,[[d*1.12,12.7],[d*2.7,13.75]],1.8,.4),s(f,[[d*1.1,13.6],[d*2.72,14.05]],1.8,.4),s(f,[[d*1.9,12.75],[d*1.9,14.2]],1.6,.35),s(f,[[d*.62,4.4],[d*.8,7.2],[d*.88,11.6]],2,.5),s(f,[[d*.45,11.9],[d*1.05,11.9]],2.6,.6),s(f,[[d*.52,12.6],[d*1.05,12.6],[d*1.05,14]],3,.7)});for(let f of[1.95,2.6,5.4,6.2,7.1,8,8.9,9.8,10.7,11.6,12.5,13.15]){let d=f<3?.55:.9;for(let v of a)s(v,[[-d,f],[d,f]],f==1.95?3.4:2.1,f==1.95?.8:.5);for(let v of o)s(v,[[f,1],[f,-1.4]],f==1.95?3.4:2.1,f==1.95?.8:.5)}for(let f of[-.28,.28])s(gi,[[f,6.1],[f,12.4]],2,.45),s(Sa,[[f,5.2],[f,12.8]],2,.45);for(let[f,d,v,M]of[[-.2,6.5,.2,7],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])r(gi,f,d,v,M,2,.5);for(let[f,d,v,M]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])r(Sa,f,d,v,M,2,.5);r(gi,-.11,8.9,.11,9.35,3,.8);for(let f of o){s(f,[[2,.02],[5.6,.02]],2,.45),s(f,[[2,-.3],[4.6,-.38]],2,.4),s(f,[[6,-.55],[12.5,-.35]],2,.4);for(let[d,v,M,p]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7,-.8,7.8,-1]])r(f,d,v,M,p,2,.5);s(f,[[12.15,1],[13,2.98]],3.6,.85),s(f,[[10.5,1.2],[13.4,1.2]],2,.5),s(f,[[11.35,2.1],[13.5,2.1]],1.8,.4),s(f,[[12.1,2.72],[13.6,2.72]],2.4,.55),s(f,[[10.6,1.15],[12.6,2.95]],1.8,.4)}if(e)return;let u=(f,d,v,M,p,m="#1d2226",b="center",y=0)=>{i.save(),i.translate(...f(d,v)),i.rotate(y),i.fillStyle=m,i.font=`700 ${p}px "Arial Narrow",Arial,sans-serif`,i.textAlign=b,i.textBaseline="middle",i.fillText(M,0,0),i.restore()};for(let f of o){let[d,v]=f(12.62,2.42),M=170,p=112;i.save(),i.translate(d,v),i.fillStyle="#c8102e",i.fillRect(-M/2,-p/2,M,p),Dh(i,-8,0,30,"#fff","#c8102e"),i.restore(),u(f,12.05,1.62,"93-0669",62,"#23292e"),u(f,11.75,1.36,"T\xDCRK HAVA KUVVETLER\u0130",24,"#23292e"),Cs(i,f(8.6,-.28),52),u(f,6.1,-.98,"669",64,"#2a3035"),u(f,3.1,.2,"KURTARMA \u25B8",20,"#d8b13a"),u(f,6.6,-.62,"D\u0130KKAT \xB7 HAVA ALI\u011EI",17,"#a52a2a"),i.fillStyle="#a3262c";let[m,b]=f(5.62,-1.4);i.fillRect(m-5,b,10,130)}Cs(i,gi(3.35,10.15),88),Cs(i,gi(-3.35,10.15),88),Cs(i,Sa(3.35,10.15),88),Cs(i,Sa(-3.35,10.15),88),i.strokeStyle="rgba(220,215,200,.5)",i.lineWidth=4,i.strokeRect(gi(.16,0)[0],gi(0,8.82)[1],64,122),u(gi,2.2,9.15,"BASMAYIN",18,"#23292e"),u(gi,-2.2,9.15,"BASMAYIN",18,"#23292e")}function Td(i,e){let t=document.createElement("canvas");t.width=Ea*i,t.height=Ih*i;let n=t.getContext("2d");n.scale(i,i),hy(n,e);let s=new _r(t);return s.flipY=!1,s.anisotropy=8,e||(s.colorSpace=Bt),s}var Ta;async function Ad(i,e){Ta=(await new hs().loadAsync("assets/f16.glb",a=>a.total&&e?.(a.loaded/a.total))).scene,Pr(Ta);let n=Td(i?.5:.75,!1),s=Td(.5,!0),r=new Set;Ta.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0;let o=a.material;r.has(o)||(r.add(o),o.name==="Body"&&(o.color.set("#fff"),o.map=n,o.bumpMap=s,o.bumpScale=1.2,o.roughness=.46,o.metalness=.3),o.name==="Glass"&&(o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);
#include <opaque_fragment>`)},o.transparent=!0,o.depthWrite=!1,o.side=$t,o.envMapIntensity=2.2),(o.name==="Nozzle"||o.name==="NozzleIn")&&(o.side=$t))}),Ta.traverse(a=>{a.isMesh&&a.material.name==="Glass"&&(a.castShadow=!1,a.renderOrder=3)})}var Uh=()=>new xt({transparent:!0,depthWrite:!1,side:$t,blending:Gn,uniforms:{uT:{value:0},uP:{value:0}},vertexShader:"varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=.55+.45*cos(l*34.-.6);vec3 c=mix(vec3(1.,.55,.22),vec3(.35,.35,1.),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.32,.08),smoothstep(.3,1.,l));
    float a=f*pow(1.-l,1.5)*(.6+dia*1.5*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});function ri({gear:i=!0,tanks:e=!0,bombs:t=!0,flame:n=!1}={}){let s=Ta.clone(!0),r={};s.traverse(o=>{o.name&&(r[o.name]??=o)}),r.Gear.visible=i,r.Tanks.visible=e,r.Bombs.visible=t;let a=new Et;if(a.add(s),a.n=r,n){let o=r.Burner.material.clone();r.Burner.material=o,o.emissive.set("#ff5a14");let l=(f,d,v)=>{let M=new tn(f,d,v,32,24,!0);return M.translate(0,-v/2,0),M},c=new je(l(.4,.1,6.5),Uh()),h=new je(l(.26,.03,4.2),c.material);for(let f of[c,h])f.rotation.x=Math.PI/2,f.position.z=-6.7,f.renderOrder=5,a.add(f);let u=new ii("#ff8a3c",0,60,1.7);u.position.set(0,.3,-9.5),a.add(u),a.burn=(f,d)=>{c.material.uniforms.uP.value=f,c.material.uniforms.uT.value=d,c.visible=h.visible=f>.01,o.emissiveIntensity=.4+f*5,u.intensity=f*95*(1+.06*Math.sin(d*60))},a.burn(0,0)}return a.show=o=>{for(let l of a.children)l.isLight?o||(l.intensity=0):l.visible=o&&(!l.material?.uniforms?.uP||l.material.uniforms.uP.value>.01)},a}function wd(i){let e=new Cn;e.background=new Ye("#05070d"),e.fog=new Ro("#080b13",.0021),e.environmentIntensity=.1;let t=Mn(4),n=23,s=new Et;s.scale.z=-1,e.add(s);let r=bn(i?1536:2304,i?2048:3072,(T,q,B)=>{let W=q/1536;T.scale(W,W),q/=W,B/=W,T.fillStyle="#8b8b88",T.fillRect(0,0,q,B);for(let te=0;te<22e3;te++){let ge=t()<.5?0:255;T.fillStyle=`rgba(${ge},${ge},${ge},${.02+.04*t()})`;let j=.5+t()*t()*9;T.fillRect(t()*q,t()*B,j,j)}for(let te=0;te<10;te++)for(let ge=0;ge<8;ge++)T.fillStyle=`rgba(${t()<.5?"20,20,24":"230,230,225"},${.02+.06*t()})`,T.fillRect(ge*q/8,te*B/10,q/8,B/10);T.strokeStyle="rgba(25,25,28,.7)",T.lineWidth=2.5;for(let te=1;te<8;te++)T.beginPath(),T.moveTo(te*q/8,0),T.lineTo(te*q/8,B),T.stroke();for(let te=0;te<10;te++)T.beginPath(),T.moveTo(0,te*B/10),T.lineTo(q,te*B/10),T.stroke();for(let te=0;te<26;te++){let ge=t()*q,j=t()*B,H=t()*6.28;T.strokeStyle="rgba(15,15,17,.8)",T.lineWidth=1+t()*2,T.beginPath(),T.moveTo(ge,j);for(let xe=0;xe<22;xe++)H+=(t()-.5)*1.1,ge+=Math.cos(H)*13,j+=Math.sin(H)*13,T.lineTo(ge,j);T.stroke()}for(let te=0;te<70;te++){let ge=q/2+(t()-.5)*q*.3,j=T.createLinearGradient(0,0,0,B);j.addColorStop(0,"rgba(10,10,12,.0)"),j.addColorStop(.5,`rgba(10,10,12,${.1*t()})`),j.addColorStop(1,"rgba(10,10,12,0)"),T.fillStyle=j,T.fillRect(ge,0,4+t()*16,B)}T.fillStyle="rgba(232,232,226,.92)",T.fillRect(q*.035,0,q*.022,B),T.fillRect(q*.943,0,q*.022,B),T.fillRect(q/2-10,0,20,B*.55)},{repeat:!0});r.repeat.set(1,40);let a=bn(1024,1024,(T,q,B)=>{T.fillStyle="#3b3d3a",T.fillRect(0,0,q,B);for(let W=0;W<26e3;W++){let te=t()*90|0;T.fillStyle=`rgba(${te},${te+4},${te},.35)`,T.fillRect(t()*q,t()*B,1+t()*3,1+t()*6)}},{repeat:!0});a.repeat.set(90,130);let o=(T,q,B,W,te,ge=700)=>{let j=new je(new en(T,q),B);return j.rotation.x=-Math.PI/2,j.position.set(W,te,ge),j.receiveShadow=!0,s.add(j),j},l=T=>new hn(T);o(1800,2600,l({map:a,roughness:1}),0,-.06),o(n*2,2400,l({map:r,bumpMap:r,bumpScale:1.5,roughness:.72}),0,0);let c=r.clone();c.repeat.set(3,10),o(120,620,l({map:c,roughness:.8,color:"#a9a9a9"}),-118,-.03,60);let h=l({map:a,color:"#8f9294",roughness:1});o(9,2400,h,n+4.5,-.02),o(9,2400,h,-n-4.5,-.02);let u=l({color:"#d9d9d4",roughness:.7});for(let T=0;T<12;T++){let q=T<6?-20+T*3:5+(T-6)*3;o(1.7,34,u,q,.015,330)}let f=[];for(let T=-480;T<1500;T+=30)for(let q of[-n-1.4,n+1.4])f.push({p:[q,.42,T],s:T>900?2.2:1.5,c:T>900?"#ffb13d":"#fff0cf",i:1.4});for(let T=-21;T<=21;T+=3)f.push({p:[T,.5,1500],s:5,c:"#ff2d1f",i:2});for(let T=-480;T<1500;T+=45)f.push({p:[-60,.4,T],s:1,c:"#3f74ff",i:1.6});let d=new fi(new tn(.1,.16,.36,8),l({color:"#222"}),140),v=new ft,M=0;for(let T=-480;T<1500&&M<140;T+=30)for(let q of[-n-1.4,n+1.4])d.setMatrixAt(M++,v.makeTranslation(q,.18,T));d.count=M,s.add(d);let p=l({color:"#14171b",roughness:.75,metalness:.3}),m=l({color:"#22262c",roughness:.6,metalness:.5}),b=(T,q,B,W,te,ge,j=p)=>{let H=new je(new Rn(T,q,B),j);return H.position.set(W,te,ge),s.add(H),H};for(let T of[-150,-85,-20,45,110,190,270]){b(.35,19,.35,-64,9.5,T),b(3,.5,.6,-64,19,T);for(let q of[-1,1])f.push({p:[-63.6,19,T+q*.9],s:8,c:"#ffb54d",i:1.5})}let y=bn(512,64,(T,q,B)=>{T.fillStyle="#000",T.fillRect(0,0,q,B);for(let W=0;W<3;W++)for(let te=0;te<32;te++)t()<.72&&(T.fillStyle=t()<.8?"#ffae45":"#ffe2ac",T.globalAlpha=.4+.6*t(),T.fillRect(te*16+3,W*21+5,10,11))});for(let[T,q]of[[-120,46],[-60,46],[10,54],[86,46]]){b(34,8,q,-132,4,T);let B=new je(new tn(17.2,17.2,q+1,28,1,!1,0,Math.PI),m);B.rotation.set(Math.PI/2,0,Math.PI/2,"YXZ"),B.rotation.set(-Math.PI/2,0,0),B.geometry.rotateY(-Math.PI/2),B.scale.z=.42,B.position.set(-132,8,T),s.add(B),f.push({p:[-114.6,7,T],s:5,c:"#ffd9a0",i:1})}let g=b(16,11,78,-128,5.5,178);g.material=[0,1,2,3,4,5].map(T=>T==0?new Ut({map:y}):p);for(let T of[250,266,290]){let q=new je(new tn(5,5,12,20),l({color:"#8b97a8",roughness:.5}));q.position.set(-110,6,T),s.add(q),f.push({p:[-104,11,T],s:2,c:"#cfe0ff",i:1})}let R=new Et,C=(T,q,B)=>{let W=new je(T,q);W.position.y=B,R.add(W)};C(new tn(2.6,3.4,27,12),p,13.5),C(new tn(5.2,3.4,2,12),m,28),C(new tn(5.6,4.9,3.4,12),new Ut({color:"#5a4526"}),30.6),C(new tn(5.9,5.9,.6,12),m,32.6),C(new tn(.1,.1,7,6),p,36),R.position.set(-100,0,134),s.add(R),f.push({p:[-100,39.6,134],s:7,c:"#ff2a1a",i:1.6},{p:[-95,30.6,134],s:9,c:"#ffd08a",i:.7});let I=new Ts({color:"#7d8ea8"}),$=[];for(let T=0;T<9;T++){let q=3.2*(1-T/11),B=3.2*(1-(T+1)/11),W=T*3.4,te=[[-1,-1],[1,-1],[1,1],[-1,1]];te.forEach((ge,j)=>{let H=te[(j+1)%4];$.push(ge[0]*q,W,ge[1]*q,ge[0]*B,W+3.4,ge[1]*B,ge[0]*q,W,ge[1]*q,H[0]*B,W+3.4,H[1]*B,ge[0]*q,W,ge[1]*q,H[0]*q,W,H[1]*q)})}let E=new Ct;E.setAttribute("position",new at($,3));let w=new yr(E,I);w.position.set(-88,0,420),s.add(w),f.push({p:[-88,32,420],s:9,c:"#ff3524",i:1.6});for(let T=0;T<2;T++){let q=new da;q.moveTo(-1600,-5);for(let te=-1600;te<=1600;te+=40)q.lineTo(te,14+T*16+22*Math.abs(Math.sin(te*.004+T*2))+9*Math.sin(te*.013+T)+t()*5);q.lineTo(1600,-5);let B=new Ho(q),W=new Ut({color:T?"#0b101a":"#070a11",fog:!1,side:2});for(let[te,ge,j]of[[-620-T*60,400,Math.PI/2],[0,1900+T*80,Math.PI]]){let H=new je(B,W);H.position.set(te,0,ge),H.rotation.y=j,s.add(H)}}let X=mi(f,{fog:.0016});s.add(X);let J=mi(Cr(900,2600,7,.02));e.add(J),e.add(new ni("#5b76a8","#0b0c10",.5));let re=new Jt("#9db8ea",1.15);re.castShadow=!0,re.shadow.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(re.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:120}),re.shadow.bias=-6e-4,re.shadow.normalBias=.04,e.add(re,re.target);let k=[];for(let T=0;T<3;T++){let q=new ws("#ffd9a6",3e3,150,.82,.95,1.6);e.add(q,q.target),k.push(q)}let V=ri({flame:!0});e.add(V);let se=new ws("#ffe2b0",260,90,.3,.8,1.5);se.position.set(0,-1.3,2.4),se.target.position.set(0,-3.2,26),V.add(se,se.target);let pe=mi([{p:[0,-1.45,2.25],s:1.5,c:"#ffe6bd",i:1.8},{p:[4.8,0,-2.5],s:.45,c:"#ff2a1a",i:1.4},{p:[-4.8,0,-2.5],s:.45,c:"#22ff66",i:1.4},{p:[0,2.98,-6.2],s:.4,c:"#ffffff",i:1}]);V.add(pe);let oe=new Jt("#ffdcae",.55);oe.position.set(30,14,10),e.add(oe);let Z=new kt(34,1,.1,6e3),z=new N;return{scene:e,camera:Z,update(T,q,B){let W=T<2?me(-230,0,os(ie(T,.8,2.05))):sn(T,[[2,0],[2.9,9]])+900*Math.pow(ie(T,2.85,4.5),2.5),te=ie(T,3.55,4.5),ge=1.92+150*Math.pow(te,2.3),j=Me(ie(T,3.4,3.75))*.2+Me(ie(T,3.75,4.3))*.2;V.position.set(0,ge-Math.sin(j)*1.2*(1-te),-W),V.rotation.set(-j,Math.PI,0,"YXZ");let H=Me(ie(T,2.85,3.1));V.burn(H,q),V.n.Gear.scale.y=1-Me(ie(T,3.95,4.25)),V.n.Gear.visible=T<4.25;let xe=H*(1-te)*.05,Ce=ce=>Math.sin(q*ce)*Math.sin(q*ce*1.7+1),be=sn(T,[[.8,[31,3.2,22]],[2,[17.5,2.7,13.5]],[2.9,[15.5,2.2,17]],[3.35,[13,2,26]],[3.9,[17,3,250]],[4.5,[24,16,520]]]),Y=B<1?1.45:1;Z.position.set(be[0]*Y+Ce(31)*xe,be[1]+Ce(37)*xe,-be[2]);let ae=B<1?0:1,Ae=sn(T,[[.8,-4],[2,3.2*ae],[2.9,3*ae],[3.4,0]]),Se=sn(T,[[.8,-16],[2,-4.6*ae],[2.9,-3.6*ae],[3.3,0]]);z.set(Ae*.2,ge-.1+sn(T,[[2,B<1?-1.6:.35],[3.2,.6],[4.2,0]]),-W-Se),Z.lookAt(z),Z.fov=(B<1?50:34)+sn(T,[[2.9,0],[3.6,9],[4.5,4]]),re.position.set(26,38,-W+22),re.target.position.set(0,0,-W),k.forEach((ce,Pe)=>{let ze=(Math.round(W/65)+Pe-1)*65;ce.position.set(-60,21,-ze),ce.target.position.set(-4,0,-ze-4),ce.intensity=3e3*(1-ie(Math.abs(ze-W),50,98))*(1-ie(W,280,420))})}}}var uy=i=>{let e=[0,3,-4,2,6,-3,1,5,-5,3,-2,4,0],t=19,n=i/t+6+60,s=Math.floor(n),r=n-s;return me(e[s%13],e[(s+1)%13],r)+.35*Math.sin(i*1.3)+.16*Math.sin(i*2.9)};function Rd(i){let e=new Cn;e.background=new Ye("#040508"),e.environmentIntensity=.22;let t=Mn(77),n={value:0},s={value:0},r=340,a=mi(Cr(1100,3e3,3,-1));e.add(a);let o=[new Et,new Et];e.add(...o);let l=15,c=bn(i?2048:4096,i?2048:4096,(ae,Ae)=>{let Se=Ae/260;ae.scale(Se,Se),ae.translate(130,130),ae.fillStyle="#101216",ae.fillRect(-130,-130,260,260);for(let ce=0;ce<5e3;ce++)ae.fillStyle=`rgba(${t()<.5?"0,0,0":"120,125,135"},.05)`,ae.fillRect(t()*260-130,t()*260-130,t()*2,t()*2);ae.fillStyle="#191c22";for(let ce of[-1,1])for(let Pe of[-1,1])ae.fillRect(ce>0?l:-130,Pe>0?l:-130,130-l,130-l);ae.strokeStyle="rgba(150,155,165,.5)",ae.lineWidth=.25;for(let ce of[-1,1])for(let Pe of[-1,1])ae.strokeRect(ce>0?l:-130,Pe>0?l:-130,130-l,130-l);ae.fillStyle="rgba(190,195,205,.55)";for(let ce=l+7;ce<130;ce+=6)for(let Pe of[-1,1])for(let ze of[-7,7])ae.fillRect(Pe*ce-1.3,ze-.12,2.6,.24),ae.fillRect(ze-.12,Pe*ce-1.3,.24,2.6);ae.fillStyle="rgba(225,175,60,.6)";for(let ce of[-1,1])for(let Pe of[-.35,.35])ae.fillRect(ce>0?l+5:-130,Pe-.1,125-l,.2),ae.fillRect(Pe-.1,ce>0?l+5:-130,.2,125-l);ae.fillStyle="rgba(200,204,212,.62)";for(let ce=-l+1.5;ce<l-1;ce+=2)for(let Pe of[-1,1])ae.fillRect(ce,Pe*(l+2.5)-1.6,1,3.2),ae.fillRect(Pe*(l+2.5)-1.6,ce,3.2,1)}),h=new xt({side:2,uniforms:{map:{value:c},uVis:n,uHot:{value:0}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform sampler2D map;uniform float uVis,uHot;void main(){vec2 u=w.xz/260.+.5;vec3 c=texture2D(map,vec2(u.x,1.-u.y)).rgb;float lamp=0.;vec2 q=abs(w.xz);vec2 c1=vec2(mod(q.x-18.,32.)-0.,0.);
      float d=min(abs(q.y-17.),abs(q.x-17.));lamp=exp(-d*.10);c*=vec3(.75,.85,1.1)*.8+vec3(1.,.62,.2)*lamp*1.3;float r=length(w.xz);c+=vec3(1.,.32,.06)*uHot*exp(-r*.035)*.7;c=mix(c,vec3(.05,.05,.055),smoothstep(120.,130.,max(q.x,q.y)));gl_FragColor=vec4(c*uVis*exp(-r*.004),1.);}`}),u=bn(2048,256,(ae,Ae,Se)=>{let ce=["#5b5f69","#33363d","#8a6a4c","#c08a58","#7d4a32","#a8643e","#d9a873","#6e3d2a","#93553a","#3b2a26","#241b1c"];ce.forEach((Pe,ze)=>{ae.fillStyle=Pe,ae.beginPath(),ae.moveTo(0,Se);for(let P=0;P<=Ae;P+=16)ae.lineTo(P,ze*Se/ce.length+(ze?7*Math.sin(P*.018+ze)+5*Math.sin(P*.05+ze*3):0));ae.lineTo(Ae,Se),ae.fill()});for(let Pe=0;Pe<9e3;Pe++)ae.fillStyle=`rgba(${t()<.5?"0,0,0":"255,220,180"},${.05+.12*t()})`,ae.fillRect(t()*Ae,t()*Se,1+t()*7,1+t()*2);for(let Pe=0;Pe<260;Pe++)ae.fillStyle=`rgba(20,14,12,${.2+.4*t()})`,ae.beginPath(),ae.ellipse(t()*Ae,t()*Se,2+t()*6,1+t()*3,t(),0,7),ae.fill()},{repeat:!0}),f=new xt({side:2,uniforms:{map:{value:u},uHot:h.uniforms.uHot,uT:s,uG:{value:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform sampler2D map;uniform float uHot,uT,uG;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float d=vU.y;vec3 c=texture2D(map,vec2(vU.x,1.-d)).rgb;c*=mix(1.05,.28,d)*(.55+uHot*1.2);
      float v=abs(n(vU*vec2(150.,7.))-.5)+.35*abs(n(vU*vec2(330.,15.))-.5);float lava=smoothstep(.055,.0,v)*smoothstep(.5,.95,d)+1.6*smoothstep(.95,.98,d);
      c+=vec3(1.,.09,.035)*lava*(1.5+.35*sin(uT*2.+vU.x*70.));c+=vec3(1.,.3,.05)*uHot*smoothstep(.2,1.,d)*.5;gl_FragColor=vec4(c*uG,1.);}`});o.forEach((ae,Ae)=>{let Se=Ae?1:-1,ce=700,Pe=[],ze=[],P=[],A=[],ne=[],Ee=8;for(let Ie=0;Ie<=ce;Ie++){let We=me(-r,r,Ie/ce),Xe=uy(We);if(Pe.push(We,0,Xe,We,0,Se*r),Ie<ce){let Ze=Ie*2;ze.push(Ze,Ze+1,Ze+2,Ze+1,Ze+3,Ze+2)}for(let Ze=0;Ze<=Ee;Ze++){let we=Ze/Ee;if(P.push(We,-we*26,Xe-Se*we*(2.4+1.3*Math.sin(We*.16+Ze*.5)+.22*Math.sin(We*1.7+Ze))),A.push(We/90,we),Ie<ce&&Ze<Ee){let ct=Ie*(Ee+1)+Ze,qe=ct+Ee+1;ne.push(ct,qe,ct+1,ct+1,qe,qe+1)}}}let _e=new Ct;_e.setAttribute("position",new at(Pe,3)),_e.setIndex(ze),ae.add(new je(_e,h));let Q=new Ct;Q.setAttribute("position",new at(P,3)),Q.setAttribute("uv",new at(A,2)),Q.setIndex(ne);let Fe=new je(Q,f);ae.add(Fe),ae.wall=Fe});let d=new xt({uniforms:{uVis:n,uHot:h.uniforms.uHot},vertexShader:"attribute float seed;varying vec3 w,n;varying float vS,vH;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;vS=seed;vH=(instanceMatrix*vec4(0.,.5,0.,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:`varying vec3 w,n;varying float vS,vH;uniform float uVis,uHot;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 c=vec3(.012,.014,.02);if(n.y<.5){float u=abs(n.x)>.5?w.z:w.x;vec2 g=vec2(u/1.9,w.y/3.2);vec2 f=fract(g),i=floor(g);float r=h(vec3(i,vS+n.x*3.+n.z*7.));
        float on=step(.30,r)*step(.10,h(vec3(i.y,vS,n.x)));float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.74);
        vec3 wc=mix(vec3(1.,.27,.025),vec3(1.,.46,.09),h(vec3(i.yx,vS)));if(w.y>3.4&&w.y<vH-1.5)c+=wc*m*on*(.35+.75*r);
        if(w.y<3.2){c+=vec3(1.,.80,.5)*step(.5,h(vec3(floor(u/8.),vS,n.x)))*step(.6,w.y)*1.3;}}
        else{c=vec3(.018,.02,.027);}
        float d=length(w.xz);c+=vec3(1.,.3,.06)*uHot*exp(-d*.03)*(n.y<.5?.5:.12);gl_FragColor=vec4(c*uVis,1.);}`}),v=[[],[]],M=(ae,Ae,Se,ce)=>{let Pe=2;for(let ze=0;ze<Pe;ze++)for(let P=0;P<Pe;P++){if(t()<.12&&ze+P>0)continue;let A=20+t()*5,ne=20+t()*5,Ee=(t()<.25?46:16)+t()*38;v[ce>0?1:0].push([Se*(ae+13+ze*27),ce*(Ae+13+P*27),A,ne,Ee])}};for(let ae=0;ae<4;ae++)for(let Ae=0;Ae<3;Ae++)for(let Se of[-1,1])for(let ce of[-1,1])M(21+ae*84,21+Ae*84,Se,ce);let p=new Rn(1,1,1);p.translate(0,.5,0);let m=new ft;v.forEach((ae,Ae)=>{let Se=p.clone(),ce=new fi(Se,d,ae.length);Se.setAttribute("seed",new jn(new Float32Array(ae.map(()=>t()*50)),1)),ae.forEach((Pe,ze)=>ce.setMatrixAt(ze,m.makeScale(Pe[2],Pe[4],Pe[3]).setPosition(Pe[0],0,Pe[1]))),ce.frustumCulled=!1,o[Ae].add(ce)});let b=[[],[]],y=[];for(let ae=18;ae<230;ae+=26)for(let Ae of[-1,1])for(let Se of[-1,1])b[Se>0?1:0].push({p:[Ae*ae,8,Se*17.5],s:6.2,c:"#ffc233",i:.95}),ae>20&&b[Se>0?1:0].push({p:[Ae*17.5,8,Se*ae],s:6.2,c:"#ffc233",i:.95});let g=b.map((ae,Ae)=>{let Se=mi(ae,{soft:1.5});return o[Ae].add(Se),Se});for(let ae=0;ae<36;ae++)y.push({v:6+t()*7,o:t()*400,l:t()<.5?1:-1,ax:t()<.6});let R=[0,1].map(ae=>{let Ae=mi(Array.from({length:y.length*2},(Se,ce)=>({p:[0,-999,0],s:2.2,c:ce%2?"#ff2a18":"#fff1d6",i:1.1})));return o[ae].add(Ae),Ae});e.add(new ni("#6d8ac0","#1b1714",.35));let C=new Jt("#b8cdf5",3.2);C.position.set(3,9,5),e.add(C);let I=new Jt("#e9dcc8",1.5);I.position.set(9,-5,8),e.add(I);let $=620,E=ri({gear:!1,flame:!0});e.add(E);let w=mi([{p:[4.8,0,-2.5],s:.6,c:"#ff2a1a",i:1.6},{p:[-4.8,0,-2.5],s:.6,c:"#22ff66",i:1.6},{p:[0,2.98,-6.2],s:.5,c:"#ffffff",i:1.2}]);E.add(w);let X=E.n.JDAM_L,J=new Et,re=X.clone(!0);re.position.set(-3.02,.56,2.25),J.add(re),e.add(J);let k=new ii("#cfe0ff",18,14,2);e.add(k);let V=new je(new en(1,1),new xt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Gn,uniforms:{uA:{value:0},uT:s},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uA,uT;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.;a*=.5;}return s;}
      void main(){float r=length(v);float q=b(v*2.6+b(v*3.+uA*2.)*1.6-uA);float d=smoothstep(1.,.05,r+q*.75-.15);float heat=d*(1.-uA*.75);vec3 c=mix(vec3(.5,.06,.01),vec3(1.,.45,.06),smoothstep(.15,.5,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.6,1.,heat));gl_FragColor=vec4(c*heat*2.*(1.-smoothstep(.55,1.,uA)),1.);}`}));V.rotation.x=-Math.PI/2,V.position.y=8,V.renderOrder=8,e.add(V);let se=(ae,Ae)=>{let Se=new je(new Bo(1-Ae,1,128),new Ut({color:ae,transparent:!0,depthWrite:!1,depthTest:!1,blending:Gn}));return Se.rotation.x=-Math.PI/2,Se.position.y=30,Se.renderOrder=9,e.add(Se),Se},pe=se("#ffa52e",.07),oe=se("#e8dcc2",.13),Z=i?120:260,z=new fi(new Rn(1,1,1),new hn({color:"#7a5a40",roughness:.9,emissive:"#ff6a1a",emissiveIntensity:.5}),Z),T=Array.from({length:Z},()=>({a:t()*6.28,v:14+t()*60,u:40+t()*105,s:.3+t()*1.3,r:t()*9,k:.4+t()}));z.frustumCulled=!1,e.add(z);let q=bn(512,512,(ae,Ae)=>{for(let Se=0;Se<90;Se++){let ce=t()*6.28,Pe=t()*150,ze=Ae/2+Math.cos(ce)*Pe,P=Ae/2+Math.sin(ce)*Pe*.7,A=30+t()*80,ne=ae.createRadialGradient(ze,P,0,ze,P,A);ne.addColorStop(0,"rgba(150,170,205,.10)"),ne.addColorStop(1,"rgba(150,170,205,0)"),ae.fillStyle=ne,ae.fillRect(0,0,Ae,Ae)}}),B=Array.from({length:16},(ae,Ae)=>{let Se=new Co(new oa({map:q,transparent:!0,depthWrite:!1,opacity:.5,rotation:t()*6}));return Se.scale.setScalar(130+t()*130),Se.position.set((t()-.5)*240,330+t()*130,(t()-.5)*200),e.add(Se),Se}),W=new kt(42,1,.1,8e3),te=new Qt,ge=new Qt,j=new Wt,H=new ft,xe=new N(0,1,0),Ce=new N,be=new N,Y=new pr;return ge.setFromEuler(Y.set(-Math.PI/2,0,0)),{scene:e,camera:W,update(ae,Ae,Se){s.value=Ae;let ce=5.45,Pe=7.75,ze=me(-70,46,ie(ae,4.55,ce))+620*Math.pow(ie(ae,ce,6.7),1.5);E.position.set(0,$+Math.sin(Ae*.8)*.12+90*Math.pow(ie(ae,ce,6.7),2),ze),E.rotation.set(-.05-.3*ie(ae,ce+.1,6.4),0,.1*Math.sin(Ae*.5)+.5*Me(ie(ae,ce+.1,6.2)),"YXZ"),E.burn(.25+.75*Me(ie(ae,ce+.05,ce+.4)),Ae),E.show(ae<6.8);let P=ie(ae,ce,Pe),A=Math.pow(P,1.25);E.n.JDAM_L.visible=ae<ce,J.visible=ae>=ce&&ae<Pe,k.intensity=J.visible?18:0,be.set(me(3.02,0,Me(ie(P,0,.3))),me($-.56,2,A),me(43.75,0,Me(ie(P,0,.55)))),J.position.copy(be),J.rotation.set(Me(ie(P,0,.33))*Math.PI/2,0,0),J.rotateZ(P*9),J.updateMatrix(),k.position.set(1.5,1.5,-3).applyMatrix4(J.matrix);let ne=Se<1?1.7:1,Ee=Me(ie(ae,ce-.05,ce+.55)),_e=me(13*ne,0,Me(ie(ae,ce,ce+.75))),Q=Math.max(be.y+me(-7,13*ne,Ee)*1,132*(Se<1?1.15:1)),Fe=sn(ae,[[4.55,[13,-6,26]],[ce,[12,-3.6,8]]]),Ie=ae<ce?Ce.set(Fe[0]*ne,$+Fe[1]*ne,ze+Fe[2]):Ce.set(me(12*ne,0,Me(ie(ae,ce,6.1))),me($-3.6*ne,Q,Me(ie(ae,ce,6.05))),me(54,be.z*.96,Me(ie(ae,ce,6.1))));W.position.copy(Ie),j.position.copy(Ie);let We=ae<ce?E.position:be;H.lookAt(Ie,ae<ce?new N(0,$-.4,ze-.5):be,xe),te.setFromRotationMatrix(H),W.quaternion.slerpQuaternions(te,ge,Me(ie(ae,ce+.12,6.1)));let Xe=ie(ae,Pe,Pe+.95),Ze=os(ie(ae,Pe+.1,Pe+.9)),we=(1-Xe)*(Xe>0?1:0)*1.6;W.position.x+=Math.sin(Ae*71)*we,W.position.z+=Math.sin(Ae*83+1)*we,W.rotation.z+=.02*Math.sin(Ae*.2);let ct=(Se<1?49:i?42:33)*Ze;return o[0].position.z=-ct,o[1].position.z=ct,o.forEach(qe=>qe.wall.visible=Ze>0),n.value=Me(ie(ae,5.95,6.7))*me(1,.5,Ze),h.uniforms.uHot.value=Xe>0?Math.pow(1-Xe,1.3)*2+.12:0,f.uniforms.uG.value=Me(ie(Ze,0,.3)),g.forEach(qe=>qe.material.uniforms.uI.value=Me(ie(ae,6.1,6.9))*me(1,0,ie(Ze,.1,.5))),R.forEach((qe,et)=>{let $e=qe.geometry.attributes.position;qe.material.uniforms.uI.value=n.value*(1-ie(Ze,0,.3)),y.forEach((Be,nt)=>{let pt=((Be.o+Ae*Be.v)%400-200)*Be.l,Tt=Be.l*(Be.ax?3.6:-3.6),it=Math.abs(pt)<200;for(let Ne=0;Ne<2;Ne++){let G=pt+(Ne?-2.3:2.3)*Be.l,Ge=Be.ax?G:Tt,Oe=Be.ax?Tt:G;$e.setXYZ(nt*2+Ne,Ge,it&&Oe>0==(et==1)?.8:-999,Oe)}}),$e.needsUpdate=!0}),V.visible=Xe>0&&Xe<1,V.material.uniforms.uA.value=Xe,V.scale.setScalar(30+95*os(Xe)),[[pe,0,62],[oe,.06,104]].forEach(([qe,et,$e])=>{let Be=ie(Xe,et,.75+et);qe.visible=Be>0&&Be<1,qe.scale.setScalar(Math.max(.01,$e*os(Be))),qe.material.opacity=.75*(1-Be)}),z.visible=Xe>0&&Xe<1,z.visible&&(T.forEach((qe,et)=>{let $e=Xe*1.5;j.position.set(Math.cos(qe.a)*qe.v*$e,qe.u*$e-38*$e*$e,Math.sin(qe.a)*qe.v*$e*.8),j.rotation.set(qe.r+$e*9*qe.k,qe.r*2+$e*7,0),j.scale.set(qe.s*1.5,qe.s*.6,qe.s).multiplyScalar(1-ie(Xe,.75,1)),j.updateMatrix(),z.setMatrixAt(et,j.matrix)}),z.instanceMatrix.needsUpdate=!0),B.forEach(qe=>{qe.material.opacity=.09*Me(ie(ae,5.6,6))*Rt(Math.abs(W.position.y-qe.position.y)/30)*Rt(ae<7.2?1:0)}),a.material.uniforms.uI.value=1-Me(ie(ae,6,6.6)),W.fov=Se<1?56:42,Xe>0&&Xe<.12?1-Xe/.12:0}}}function Cd(i){let e=new Cn;e.background=new Ye("#1b2029");let t=Mn(9),n=H=>new hn(H),s=new Et;e.add(s);let r=(H,xe,Ce,be,Y,ae,Ae,Se=!0,ce=s)=>{let Pe=new je(new Rn(H,xe,Ce),Ae);return Pe.position.set(be,Y,ae),Pe.castShadow=Se,Pe.receiveShadow=!0,ce.add(Pe),Pe},a=(H,xe,Ce,be,Y,ae,Ae,Se=s,ce=20)=>{let Pe=new je(new tn(H,xe,Ce,ce),Ae);return Pe.position.set(be,Y,ae),Pe.castShadow=Pe.receiveShadow=!0,Se.add(Pe),Pe},o=n({color:"#e2a90c",roughness:.42,metalness:.2}),l=n({color:"#343c49",roughness:.55,metalness:.55}),c=n({color:"#16181b",roughness:.7}),h=n({color:"#c01f1c",roughness:.35}),u=n({color:"#d9d9d4",roughness:.5}),f=n({color:"#e4561a",roughness:.6}),d=n({color:"#7b828b",roughness:.5,metalness:.4}),v=bn(1024,512,(H,xe,Ce)=>{for(let be=0;be<64;be++){let Y=H.createLinearGradient(be*16,0,be*16+16,0);Y.addColorStop(0,"#5d6675"),Y.addColorStop(.3,"#aab2be"),Y.addColorStop(.6,"#98a1ae"),Y.addColorStop(1,"#4d5563"),H.fillStyle=Y,H.fillRect(be*16,0,16,Ce)}for(let be=0;be<500;be++)H.fillStyle=`rgba(30,30,35,${.02+.05*t()})`,H.fillRect(t()*xe,t()*Ce,2+t()*8,30+t()*160);H.fillStyle="rgba(20,24,30,.5)",H.fillRect(0,Ce*.5,xe,3)},{repeat:!0});v.repeat.set(7,2);let M=n({map:v,bumpMap:v,bumpScale:4,roughness:.5,metalness:.35});r(110,20,.4,0,10,-17,M,!1),r(.4,20,60,40,10,10,M,!1);for(let H=-44;H<=40;H+=8.2)r(.5,20,.7,H,10,-16.4,l),r(.9,.5,1,H,.25,-16.3,o,!1);for(let H of[5.2,13.6])r(110,.28,.3,0,H,-16.5,H<6?o:l,!1);r(110,.16,.2,0,5.7,-16.5,o,!1);for(let H=-40;H<=40;H+=8.2)r(.3,.4,60,H,18.5,8,l,!1);for(let H=-14;H<30;H+=6)r(110,.25,.25,0,17.8,H,l,!1);let p=new Et;p.name="crane",s.add(p),r(60,1,.6,8,11.6,-8,o,!0,p),r(60,1,.6,8,11.6,-5.4,o,!0,p),r(3,1.1,3.4,15,12.3,-6.7,c,!0,p),r(.7,.9,30,28,12.5,2,o,!0,p),a(.04,.04,3.4,15,9.9,-6.7,c,p,6),a(.22,.14,.6,15,8,-6.7,o,p);for(let H=-24;H<30;H+=9)r(5.4,.12,.5,H,16.6,-3,new Ut({color:"#fff3d8"}),!1);let m=bn(2048,512,(H,xe)=>{H.textBaseline="middle",H.fillStyle="rgba(226,230,236,.80)",H.font="700 170px Arial,sans-serif",H.fillText("5. ANA JET \xDCSS\xDC \xB7 MERZ\u0130FON",20,170,xe-40),H.fillStyle="rgba(226,169,12,.85)",H.font="700 92px Arial,sans-serif",H.fillText("BAKIM HANGARI 04  \xB7  G\u0130R\u0130\u015E \u0130ZNE TAB\u0130D\u0130R",24,350,xe-60)}),b=new je(new en(30,7.5),n({map:m,transparent:!0,roughness:.7}));b.position.set(-9,9.6,-15.98),s.add(b);let y=bn(2048,2048,(H,xe,Ce)=>{H.fillStyle="#8d8a82",H.fillRect(0,0,xe,Ce);for(let be=0;be<9e3;be++){let Y=t()<.5?0:255;H.fillStyle=`rgba(${Y},${Y},${Y},.03)`,H.fillRect(t()*xe,t()*Ce,2+t()*12,2+t()*12)}H.strokeStyle="rgba(40,38,35,.6)",H.lineWidth=2;for(let be=0;be<=8;be++)H.beginPath(),H.moveTo(be*xe/8,0),H.lineTo(be*xe/8,Ce),H.moveTo(0,be*Ce/8),H.lineTo(xe,be*Ce/8),H.stroke();for(let be=0;be<40;be++){H.strokeStyle=`rgba(20,18,16,${.05+.1*t()})`,H.lineWidth=5+t()*8,H.beginPath();let Y=t()*6;H.arc(t()*xe,t()*Ce,60+t()*260,Y,Y+1),H.stroke()}}),g=new je(new en(90,60),n({map:y,roughness:.3,metalness:.08,transparent:!0,opacity:.8}));g.rotation.x=-Math.PI/2,g.position.set(0,0,12),g.receiveShadow=!0,g.renderOrder=-1,e.add(g);let R=(H,xe,Ce,be,Y)=>{let ae=new je(new en(H,xe),Y);ae.rotation.x=-Math.PI/2,ae.position.set(Ce,.012,be),ae.receiveShadow=!0,e.add(ae)},C=n({color:"#d9a310",roughness:.45});R(60,.14,4,-8.5,C),R(60,.14,4,9.5,C),R(40,.12,4,0,C),R(1.6,1.1,-7.4,4.6,n({color:"#8d1f1d",roughness:.6}));let I=new Et;e.add(I);let $=(...H)=>r(...H,!0,I),E=(H,xe,Ce,be)=>{for(let Y of xe)for(let ae of Ce)a(be,be,.22,Y,be,ae,c,H).rotation.x=Math.PI/2},w=new Et;w.position.set(11.8,0,6),w.rotation.y=2.5,I.add(w),r(2.5,1,1.4,0,.95,0,o,!0,w),r(1.1,.35,1.2,-.5,1.6,0,o,!0,w),r(.8,.5,.02,.5,1.05,.71,c,!0,w);for(let H=0;H<4;H++)r(.06,.35,.02,-.9+H*.16,1,.71,c,!0,w);E(w,[-.85,.85],[-.62,.62],.28),a(.04,.04,1.6,1.9,.55,0,c,w,8).rotation.z=1.2;let X=(H,xe,Ce)=>{$(1.5,1.05,.7,H,.68,xe,Ce);for(let be=0;be<4;be++)$(1.4,.02,.02,H,.35+be*.22,xe+.36,c);$(1.6,.06,.8,H,1.23,xe,d)};X(-2.5,-13.6,h),X(-.6,-13.6,h),X(8.4,-14,o);let J=new Et;J.position.set(2.6,0,-11.8),I.add(J),r(3.4,.7,1.7,0,.75,0,u,!0,J),r(1.3,.7,1.5,-.5,1.4,0,u,!0,J),r(1.32,.45,1.35,-.5,1.45,0,c,!0,J),E(J,[-1.1,1.1],[-.8,.8],.36);for(let H of[13.5,-6,20])a(.2,.2,.9,H,.6,-15.4,h,I),a(.06,.06,.3,H,1.2,-15.4,c,I,8);for(let[H,xe]of[[-9.2,8.2],[-6.4,-5.5],[10.2,9.2],[-10.6,-2.5]])a(.03,.2,.62,H,.35,xe,f,I),a(.115,.15,.13,H,.38,xe,u,I),$(.5,.05,.5,H,.025,xe,f);let re=new Et;re.position.set(17.2,0,-6.5),I.add(re);for(let H of[-.8,.8])for(let xe of[-.7,.7])a(.05,.05,3.2,H,1.6,xe,o,re,8);r(1.8,.1,1.6,0,2.3,0,d,!0,re);for(let H of[2.8,3.2])for(let xe of[-.7,.7])a(.04,.04,1.6,0,H,xe,o,re,8).rotation.z=Math.PI/2;for(let H=0;H<7;H++)r(.5,.06,1.2,-1-H*.2,2.1-H*.32,0,o,!0,re);let k=new ua([[10.8,.9,5.6],[9.6,.1,5.2],[7.6,.05,4.6],[5.6,.05,3],[3.4,.06,1.8],[2.6,.7,.7]].map(H=>new N(...H))),V=new je(new Vo(k,60,.045,8),c);V.castShadow=!0,I.add(V);let se=ri();se.position.set(1.8,1.92,0),se.rotation.y=Math.PI/2,e.add(se);for(let H of[.62,-.12])for(let xe of[-1.18,1.18])$(.16,.14,.35,H,.07,xe,o);let pe=H=>(H.traverse(xe=>{xe.isMesh&&(xe.castShadow=xe.receiveShadow=!1)}),H),oe=new Et;oe.scale.y=-1,oe.add(pe(se.clone(!0))),i||oe.add(pe(s.clone(!0)),pe(I.clone(!0))),e.add(oe);let Z=oe.getObjectByName("crane");e.add(new ni("#a9bedd","#4b4236",.55));let z=new Jt("#ffdfa6",4.6);z.position.set(17,21,17),z.target.position.set(1,0,-1),z.castShadow=!0;let T=i?1024:3072;z.shadow.mapSize.set(T,T),Object.assign(z.shadow.camera,{left:-30,right:30,top:22,bottom:-22,near:1,far:75}),z.shadow.bias=-4e-4,z.shadow.normalBias=.03,e.add(z,z.target);let q=(H,xe,Ce)=>{let be=new je(new en(H,xe),new Ut({side:2,colorWrite:!1,depthWrite:!1}));be.castShadow=!0,be.position.copy(z.position).lerp(z.target.position,.22),be.lookAt(z.position),be.translateX(Ce),e.add(be)};q(30,60,-23.5),q(1.1,60,2.2),q(1.1,60,13);let B=new ii("#9fc0ff",60,50,1.5);B.position.set(-10,7,10),e.add(B);let W=!1,te=new kt(36,1,.1,200),ge=new N,j={};return oe.children[0].traverse(H=>{H.name&&(j[H.name]??=H)}),{scene:e,camera:te,setLoad(H,xe){se.n[H].visible=j[H].visible=xe,z.shadow.needsUpdate=!0},update(H,xe,Ce){let be=Ce<1,Y=sn(H,be?[[9.8,[17,5,27.5]],[12.1,[12.4,3.7,25]]]:[[9.8,[4.2,3,17.5]],[12.1,[.6,2.3,14.5]]]);te.position.set(Y[0]+Math.sin(xe*.3)*.08,Y[1]+Math.sin(xe*.23)*.05,Y[2]);let ae=sn(H,be?[[9.8,[2,-1.5,0]],[12.1,[1.6,-1.2,0]]]:[[9.8,[-2.2,2.4,-2]],[12.1,[-2,2.2,-2]]]);te.lookAt(ge.set(...ae)),te.fov=be?50:40,W||(W=!0,z.shadow.autoUpdate=!1,z.shadow.needsUpdate=!0),p.position.x=me(3,-3,(H-9.8)/2.2),Z&&(Z.position.x=p.position.x)}}}var fy=[[2.6,.1,-1.2],[0,1.15,3.1],[0,-.95,2.9],[0,.3,-6.4]];function Pd(){let i=new Cn;i.background=new Ye("#0b0b0d");let e=ri({gear:!1,flame:!0}),t=new Et;t.add(e),i.add(t);let n=new Jt("#fff0d8",2.1),s=new Jt("#ffc88c",1.5),r=new Jt("#86a5d8",.9);i.add(n,s,r),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:70}),n.shadow.normalBias=.03,n.shadow.bias=-4e-4;let a=new kt(30,1,.1,600),o=new N,l=c=>{e.n.Tanks.visible=e.n.Bombs.visible=c};return{scene:i,camera:a,jet:e,intro(c,h){n.position.set(8,14,18),s.position.set(-14,3,-8),r.position.set(-8,-6,10),l(!0),t.position.set(me(-5,1.6,Me(c)),me(4,1.9,c)+Math.sin(c*5)*.6,me(-210,36,Math.pow(c,.82)*.55+Math.pow(c,4)*.45)),t.rotation.set(.03,0,me(-.34,.16,Me(c))),e.rotation.set(0,0,0),e.burn(.5,c*3),a.position.set(0,0,30),a.lookAt(0,.8,0),a.fov=h<1?44:30},update(c,h,u){let f=u<1;if(l(!1),c<15){n.position.set(6,20,-9),s.position.set(-16,7,7),r.position.set(4,-10,9);let d=sn(c-12,[[.55,0],[.9,1],[1.3,1],[1.65,2],[2.05,2],[2.4,3]]),v=sn(d,[[0,0],[1,-.5],[2,-2.35],[3,-.35]]),M=sn(d,[[0,0],[1,.12],[2,.18],[3,-.5]]);t.rotation.set(0,Math.PI/2+M,0),t.position.set(0,0,0),e.rotation.set(0,0,v+.02*Math.sin(h*.6)),e.burn(Me(ie(d,2.4,3))*.9,h);let p=sn(d,[[0,34],[1,29],[2,29],[3,31]])*(f?1.75:1),m=1-os(ie(c,11.9,12.45)),b=f?0:-4.6,y=f?5.4:0;a.up.set(0,0,-1),a.position.set(b,p+m*26,y),a.lookAt(b,0,y),a.up.set(0,1,0),a.fov=f?38:30}else{n.position.set(5,16,12),s.position.set(-12,5,-10),r.position.set(0,-8,8);let d=Me(ie(c,15,16.1));t.rotation.set(0,Math.PI/2,0),e.rotation.set(0,0,-.06+.04*Math.sin(h*.5)),e.burn(.55,h),t.position.set(me(-24,f?2:9.2,d)+Math.sin(h*.4)*.12,(f?6.6:5.4)+Math.sin(h*.7)*.08,0);let v=ie(c,16.9,17.9);e.burn(.55+.45*Me(ie(v,0,.4)),h),t.position.x+=70*v*v*v,t.position.y+=5*v*v,e.rotation.x=-.25*Me(v),a.position.set(0,.4,f?52:32),a.lookAt(0,f?0:.2,0),a.fov=30}},facing(c){return c===3?!0:(o.set(0,c===2?-1:1,0).transformDirection(e.matrixWorld),o.y>.25)},project(c,h,u){return o.set(...fy[c]),e.localToWorld(o),o.project(a),[(o.x*.5+.5)*h,(-o.y*.5+.5)*u]}}}var Ld=-28*Math.PI/180,Nh=.145,kh=.15,zh=[];for(let i=0;i<8;i++){let e=Math.PI/2*i/7;zh.push([Nh-.045+.045*Math.cos(e),kh-.045+.045*Math.sin(e)])}var dy=[...zh,...zh.slice().reverse().map(([i,e])=>[-i,e]),[-Nh+.02,-kh],[Nh-.02,-kh]].map(([i,e])=>new N(i,-.012+e*Math.cos(Ld),.6+e*Math.sin(Ld)));function Id(i,e,t,n){let s=new Et;s.visible=!1,i.add(s);let r=new N,a=n?.625:1,o=(Z,z)=>{let T=bn(Z*a|0,z*a|0,()=>{});return T.image.getContext("2d").scale(a,a),T.flipY=!1,T.colorSpace=kn,T.generateMipmaps=!1,T.minFilter=yn,{t:T,g:T.image.getContext("2d"),w:Z,h:z}},l=o(512,512),c=o(512,512),h=o(512,108),u={},f=1,d=-1,v=!1,M=new hs().loadAsync("assets/cockpit.glb").then(Z=>{Pr(Z.scene),Z.scene.traverse(z=>{if(z.name&&(u[z.name]??=z),!z.isMesh)return;let T=z.material,q=T.name;T.envMap=e,T.envMapIntensity=.35,z.frustumCulled=!1;let B={C_MfdL:l,C_MfdR:c,C_Ded:h}[q];B&&(z.material=new Ut({map:B.t,side:2}),z.material.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));`)}),(q==="C_Glass"||q==="C_GlassEdge")&&(T.depthWrite=!1,T.side=2,z.renderOrder=6,T.envMapIntensity=.5,T.roughness=q==="C_Glass"?.12:.55)}),s.add(Z.scene),v=!0}).catch(Z=>console.error("Kokpit y\xFCklenemedi",Z)),p=[[-.4,.46,-.17,.4],[0,.47,-.17,.4],[.35,.455,-.185,.36],[.65,.42,-.205,.265],[.95,.345,-.235,.12],[1.25,.235,-.28,-.08],[1.5,.1,-.33,-.3]],m=Z=>{let z=0;for(;z<5&&p[z+1][0]<Z;)z++;let T=(Z-p[z][0])/(p[z+1][0]-p[z][0]);return[1,2,3].map(q=>{let B=p[Math.max(0,z-1)][q],W=p[z][q],te=p[z+1][q],ge=p[Math.min(6,z+2)][q];return q<3?W+(te-W)*T:.5*(2*W+(te-B)*T+(2*B-5*W+4*te-ge)*T*T+(3*W-B-3*te+ge)*T*T*T)})},b=[],y=[],g=56,R=56;for(let Z=0;Z<=g;Z++){let z=-.4+1.9*Z/g,[T,q,B]=m(z),W=q+.036;for(let te=0;te<=R;te++){let ge=(te/R-.5)*Math.PI;if(b.push((T+.006)*Math.sin(ge)*(1+.05*Math.cos(ge)),W+(B-W)*Math.cos(ge),z),Z<g&&te<R){let j=Z*(R+1)+te;y.push(j,j+1,j+R+1,j+1,j+R+2,j+R+1)}}}let C=new Ct;C.setAttribute("position",new at(b,3)),C.setIndex(y),C.computeVertexNormals();let I=new N(-.42,.2,.88).normalize(),$=new Qt,E={sun:{value:new N},up:{value:new N}},w=new je(C,new xt({side:$t,transparent:!0,depthWrite:!1,blending:qc,blendSrc:Yc,blendDst:na,uniforms:E,vertexShader:"varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p,n;uniform vec3 sun,up;float h(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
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
      gl_FragColor=vec4(r+vec3(.055,.038,.016)*al,al);}`}));w.frustumCulled=!1,w.renderOrder=5,s.add(w);let X=(Z,z)=>{let T=Z.g;return T.globalAlpha=1,T.fillStyle="#020504",T.fillRect(0,0,Z.w,Z.h),T.strokeStyle=T.fillStyle=z,T.lineWidth=3,T.font='700 25px "JetBrains Mono",monospace',T.textBaseline="middle",T.textAlign="center",T},J=(Z,...z)=>{Z.beginPath();for(let T=0;T<z.length;T+=2)Z[T?"lineTo":"moveTo"](z[T],z[T+1]);Z.stroke()},re="#5dff8c",k="#62e6ff",V="#ffb53d";function se(Z,z){let T=X(l,re),q=Z.st;T.fillText("CRM",92,26),T.fillText("RWS",175,26),T.fillText("NORM",265,26),T.fillText("OVRD",355,26),T.fillText("CNTL",440,26),T.fillText("SWAP",75,488),T.fillText("FCR",170,488),T.fillText("HSD",345,488),T.fillText("DCLT",440,488),T.textAlign="left",T.fillText("2,5",16,110),T.fillText("KM",16,138),T.fillText("A",16,230),T.fillText("4B",16,290);let B=70,W=62,te=384,ge=384;T.globalAlpha=.4,T.strokeRect(B,W,te,ge);for(let H=1;H<4;H++)J(T,B+te*H/4,W+ge-14,B+te*H/4,W+ge),J(T,B,W+ge*H/4,B+14,W+ge*H/4);T.globalAlpha=1;let j=B+te/2+te/2*Math.sin(z*1.9);T.globalAlpha=.75,J(T,j,W,j,W+ge),T.globalAlpha=1,T.save(),T.translate(B+te/2,W+ge/2),T.rotate(-q.roll),T.translate(0,Rt(q.pitch*57.3*4,-120,120)),J(T,-105,14,-105,0,-32,0),J(T,32,0,105,0,105,14),T.restore(),Z.gates.forEach((H,xe)=>{if(xe<q.next)return;let Ce=H.x-Z.pos.x,be=H.z-Z.pos.z,Y=Math.hypot(Ce,be),ae=Math.atan2(Ce,be)-q.yaw;if(ae=Math.atan2(Math.sin(ae),Math.cos(ae)),Y>2500||Math.abs(ae)>1.05)return;let Ae=B+te/2-ae/1.05*te/2,Se=W+ge-Y/2500*ge;xe===q.next&&(T.strokeStyle=T.fillStyle=V,T.beginPath(),T.arc(Ae,Se,15,0,7),T.stroke(),J(T,Ae,Se-15,Ae,Se-34),T.textAlign="center",T.fillText(Math.round(H.y/10),Ae,Se+32),T.strokeStyle=T.fillStyle=re),T.fillRect(Ae-7,Se-7,14,14)}),l.t.needsUpdate=!0}function pe(Z){let z=X(c,k),T=Z.st,q=.155,B=256,W=330;z.fillText("DEP",92,26),z.fillText("DCPL",180,26),z.fillText("NORM",285,26),z.fillText("CNTL",430,26),z.fillText("SWAP",75,488),z.fillText("FCR",170,488),z.fillText("HSD",345,488),z.fillText("DCLT",440,488),z.save(),z.beginPath(),z.rect(0,46,512,420),z.clip(),z.globalAlpha=.35;for(let xe of[95,190,285])z.beginPath(),z.arc(B,W,xe,0,7),z.stroke();z.globalAlpha=1;let te=Math.cos(T.yaw),ge=Math.sin(T.yaw),j=(xe,Ce)=>{let be=xe-Z.pos.x,Y=Ce-Z.pos.z;return[B-(be*te-Y*ge)*q,W-(be*ge+Y*te)*q]},H=Math.floor((Z.pos.z-900)/60)*60;for(let[xe,Ce,be]of[[0,"#1d4f86",20],[95,"#2f7d52",3],[-95,"#2f7d52",3]]){z.strokeStyle=Ce,z.lineWidth=be,z.beginPath();for(let Y=0;Y<52;Y++){let ae=H+Y*60;z[Y?"lineTo":"moveTo"](...j(t(ae)+xe,ae))}z.stroke()}z.lineWidth=3,Z.gates.forEach((xe,Ce)=>{let[be,Y]=j(xe.x,xe.z);z.strokeStyle=z.fillStyle=Ce===T.next?V:xe.st>0?re:xe.st<0?"#ff4a33":"#dfe8ea",Ce===T.next&&(z.setLineDash([9,8]),J(z,B,W,be,Y),z.setLineDash([])),z.beginPath(),z.arc(be,Y,9,0,7),Ce<T.next?z.fill():z.stroke(),z.fillText(Ce+1,be+24,Y)}),z.restore(),z.strokeStyle=k,z.lineWidth=4,J(z,B,W-22,B,W+20),J(z,B-18,W,B+18,W),J(z,B-9,W+17,B+9,W+17),c.t.needsUpdate=!0}function oe(Z){let z=X(h,re),T=Z.st;z.font='700 36px "JetBrains Mono",monospace',z.textAlign="left",z.fillText(`KAPI ${String(Math.min(T.next+1,Z.n)).padStart(2,"0")}/${Z.n}`,18,32),z.fillText("S\xDCRE "+T.time.toFixed(1).replace(".",","),18,78),z.textAlign="right",z.fillText((T.spd/340).toFixed(2).replace(".",",")+" M",494,32),z.fillText(T.hit+" TAMAM",494,78),h.t.needsUpdate=!0}return{G:s,load:M,get ready(){return v},update(Z,z,T){let q=Z.st;$.copy(s.quaternion).invert(),E.sun.value.copy(I).applyQuaternion($),E.up.value.set(0,1,0).applyQuaternion($),d<0?(se(Z,z),pe(Z),oe(Z),d=0):(f+=T)>(n?.07:.035)&&(f=0,[()=>se(Z,z),()=>pe(Z),()=>oe(Z)][d=(d+1)%3]()),u.Stick&&u.Stick.rotation.set(-q.sy*.13,0,q.sx*.13),u.Throttle&&(u.Throttle.position.z=(u.Throttle.userData.z??=u.Throttle.position.z)-.02+q.thr*.04+(q.ab?.02:0))},glass(Z,z,T){return dy.map(q=>(r.copy(q).applyMatrix4(s.matrixWorld).project(Z),[(r.x+1)*z/2,(1-r.y)*T/2]))}}}var cl=14,zd=520,ll=-500,E_=cl*zd+500,Dd=36,vi=i=>230*Math.sin(i*.0011)+120*Math.sin(i*.0026+1),py=(i,e,t)=>{let n=Rt((t-i)/(e-i));return n*n*(3-2*n)};function Ud(i,e){let t=Math.abs(i-vi(e)),n=py(60,430,t),s=1-Math.abs(Math.sin(i*.0061+1.3*Math.sin(e*.0037))),r=1-Math.abs(Math.sin(e*.0083+1.1*Math.sin(i*.0049)+2));return n*(95+190*s*r+120*s+26*Math.sin(i*.021+e*.013)+11*Math.sin(i*.047-e*.039))+1.6*Math.sin(i*.05)*Math.sin(e*.043)-2}var Nd=`float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y;float c=230.*sin(z*.0011)+120.*sin(z*.0026+1.);float w=ss(60.,430.,abs(x-c));
 float r=1.-abs(sin(x*.0061+1.3*sin(z*.0037))),q=1.-abs(sin(z*.0083+1.1*sin(x*.0049)+2.));
 return w*(95.+190.*r*q+120.*r+26.*sin(x*.021+z*.013)+11.*sin(x*.047-z*.039))+1.6*sin(x*.05)*sin(z*.043)-2.;}`,Oh=new N(-.42,.2,.88).normalize(),kd="vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.40,.17),vec3(.30,.22,.34),smoothstep(0.,.22,h));c=mix(c,vec3(.035,.06,.15),smoothstep(.12,.75,h));float m=max(dot(d,s),0.);return c+vec3(1.,.5,.18)*pow(m,9.)*.55+vec3(1.,.75,.4)*pow(m,90.)*.8;}";function Od(i,e){let t=new Cn,n=new kt(58,1,.06,9e3),s=new je(new br(7e3,32,20),new xt({side:mn,depthWrite:!1,uniforms:{s:{value:Oh}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 s;${kd}void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c+=vec3(8.,5.5,3.)*smoothstep(.9993,.9997,dot(n,s));gl_FragColor=vec4(c,1.);}`}));t.add(s);let r=i?30:22,a=i?110:170,o=i?140:230,l=new en(a*r,o*r,a,o);l.rotateX(-Math.PI/2);let c=new xt({uniforms:{off:{value:new Ue},s:{value:Oh},eye:{value:new N},t:{value:0}},vertexShader:`uniform vec2 off;varying vec3 w;${Nd}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 s,eye;uniform float t;${Nd}${kd}
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      void main(){vec2 p=w.xz;float e=5.,h=H(p);vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float dist=length(eye-w),nr=exp(-dist*.0045),nm=exp(-dist*.0014);vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr);g=clamp((g-.5)*1.7+.5,0.,1.);n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.5*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.75*nr+vec3(n2(q*4.+3.)-.5,0.,n2(q*4.+7.)-.5)*.5*nr);vec3 v=normalize(eye-w);vec3 c;
      if(h<.0){vec3 wn=normalize(vec3((n2(p*.07+t*.5)-.5)*.04+(n2(p*vec2(.5,1.1)+t*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-t*2.)-.5)*.12*nr,1.,(n2(p*.07-t*.4+4.)-.5)*.04+(n2(p*vec2(.9,.6)-t*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.01,.02,.03),sky(r,s),f);c+=vec3(3.,1.6,.7)*pow(max(dot(r,s),0.),260.);}
      else{vec3 rock=mix(vec3(.20,.13,.10),vec3(.34,.24,.18),g),grass=mix(vec3(.065,.075,.035),vec3(.12,.11,.05),g),snow=vec3(.75,.78,.85);
      c=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(150.,240.,h+g*50.)));c*=.82+.18*smoothstep(.3,.6,fract(h*.045+g*.35));c=mix(c,snow,smoothstep(255.,330.,h+g*55.)*smoothstep(.45,.75,n.y));
      float l=max(dot(n,s),0.);c=c*(vec3(2.5,1.35,.72)*l+vec3(.20,.24,.40)*(.55+.45*n.y)+vec3(.26,.13,.07)*max(-n.z,0.)*.5);}
      vec3 hz=sky(normalize(vec3(-v.x,.03,-v.z)),s);c=mix(c,hz*.92,1.-exp(-pow(dist*.00036,1.5)));gl_FragColor=vec4(c,1.);}`}),h=new je(l,c);h.frustumCulled=!1,t.add(h),t.add(new ni("#7f8fc0","#5a3a26",.9));let u=new Jt("#ffb070",3.4);u.position.copy(Oh),t.add(u);let f=new Jt("#8fa6dd",.9);f.position.set(.4,.6,-1),t.add(f);let d=ri({gear:!1,tanks:!1,bombs:!1,flame:!0}),v=d;v.rotation.order="YXZ",t.add(v);let M={F16:{v0:190,mn:130,mx:255,ab:85,d:21},KAAN:{v0:200,mn:140,mx:270,ab:95,d:25,goz:[0,1.62,5.4]},HURJET:{v0:175,mn:120,mx:230,ab:70,d:18,goz:[0,1.32,2.8]},HURKUS:{v0:110,mn:75,mx:150,ab:0,d:16,goz:[0,1.48,.6]},KIZILELMA:{v0:170,mn:120,mx:230,ab:0,d:20,goz:[0,-.8,5.5],iha:1},AKINCI:{v0:95,mn:65,mx:125,ab:0,d:28,goz:[0,-1.35,2.9],iha:1},TB2:{v0:72,mn:50,mx:95,ab:0,d:17,goz:[0,-.7,1.95],iha:1},ANKA3:{v0:150,mn:110,mx:200,ab:0,d:17,goz:[0,-.55,2.75],iha:1},AKSUNGUR:{v0:85,mn:60,mx:110,ab:0,d:32,goz:[0,-1.1,4.15],iha:1}},p=M.F16,m=new Go(Dd,1.1,8,56),b=[];for(let j=0;j<cl;j++){let H=(j+1)*zd,xe=62+34*Math.sin(j*1.9)+(j%4===3?45:0),Ce=vi(H)+28*Math.sin(j*2.6),be=new je(m,new Ut({color:"#ff9d2e",transparent:!0}));be.position.set(Ce,xe,H),be.rotation.y=Math.atan2(vi(H+20)-vi(H-20),40),t.add(be),b.push({m:be,x:Ce,y:xe,z:H,st:0})}let y={F16:[4.3,1.05],KAAN:[4,1.05],HURJET:[3.7,1],HURKUS:[2.8,.85],KIZILELMA:[3.2,.9],AKINCI:[1.1,.42],TB2:[1.4,.55],ANKA3:[2.4,.7],AKSUNGUR:[1,.4]};for(let j in M)[M[j].rr,M[j].pr]=y[j];let g={on:!1,mode:"hazir",view:0,ix:0,iy:0,iz:0,sx:0,sy:0,sz:0,spd:190,thr:.45,ab:!1,time:0,hit:0,next:0,yaw:0,pitch:0,roll:0,g:1,gk:0,count:0,shake:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""},R=new N,C=new N,I=new N,$=new N,E=new N,w=new Qt,X=new Qt,J=new N,re=new N,k=new N(0,1,0),V=new N(1,0,0),se=new N(0,1,0),pe=new N(0,0,1),oe=(j,H)=>w.multiply(X.setFromAxisAngle(j,H)),Z=(j,H)=>w.premultiply(X.setFromAxisAngle(j,H)),z=()=>{C.copy(pe).applyQuaternion(w),J.copy(se).applyQuaternion(w),re.set(-1,0,0).applyQuaternion(w),g.pitch=Math.asin(Rt(C.y,-1,1)),g.yaw=Math.atan2(C.x,C.z),g.roll=Math.atan2(-re.y,J.y)},T=j=>{w.setFromAxisAngle(se,j),z()},q=()=>Rt((p.v0-p.mn*.55)/(p.mx-p.mn*.55)),B=()=>{Object.assign(g,{mode:"sayim",count:3,spd:p.v0,thr:q(),ab:!1,time:0,hit:0,next:0,g:1,gk:0,sx:0,sy:0,sz:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""}),R.set(vi(ll),80,ll),T(Math.atan2(vi(ll+50)-vi(ll),50)),b.forEach(j=>{j.st=0,j.m.material.color.set("#ff9d2e"),j.m.material.opacity=1}),I.set(R.x,R.y+6,R.z-30),k.set(0,1,0)},W=Id(t,e,vi,i),te={scene:t,camera:n,st:g,pos:R,gates:b,reset:B,n:cl,cockpit:W,toggleView(){g.view^=1},tip:()=>p,ucak(j,H){t.remove(v),v=H||d,p=M[j],v.rotation.order="YXZ",t.add(v)},figur(j){g.mode!=="ucus"||g.fig||g.vrille||(g.fig={k:j,a:0,y:Math.sign(g.sx)||1})},update(j,H,xe){c.uniforms.t.value=H,g.ab=g.ab&&p.ab>0,g.mode==="sayim"&&(g.count-=j,g.count<=0&&(g.mode="ucus"));let Ce=g.mode==="ucus",be=Ce||g.mode==="sayim",Y=Pe=>1-Math.exp(-j*Pe);g.sx+=((Ce?g.ix:0)-g.sx)*Y(8),g.sy+=((Ce?g.iy:0)-g.sy)*Y(7),g.sz+=((Ce?g.iz:0)-g.sz)*Y(5);let ae=me(p.mn*.55,p.mx,g.thr)+(g.ab?p.ab:0);if(be){z();let Pe=p.mn*.7,ze=Rt((g.spd-Pe*.8)/(p.v0-Pe*.8),.12,1.25);g.stall+=((g.spd<Pe?1:0)-g.stall)*Y(3);let P=g.sx*p.rr*ze,A=g.sy*p.pr*ze,ne=g.sz*.45*ze;if(g.fig){let Q=g.fig;if(Q.k==="tonoz"){let Fe=Math.PI*2/1.15;P=Q.y*Fe,A=.08,Q.a+=Fe*j}else{let Fe=p.pr*Math.max(ze,.75)*1.05;A=Fe,P*=.2,Q.a+=Fe*j}Q.a>=Math.PI*2&&(g.fig=null,g.figur++)}else Math.abs(g.sx)<.06&&Math.abs(g.roll)<1.4&&!g.vrille&&(P-=g.roll*1.1*ze);if(g.vrille){g.vt+=j;let Q=Math.abs(g.sx)<.25&&Math.abs(g.sy)<.35&&Math.abs(g.sz)<.3&&(g.thr>.6||g.ab);g.vrille=Q?Math.max(0,g.vrille-j*.55):Math.min(1,g.vrille+j*.3),Z(se,g.vd*2.6*(.4+.6*g.vrille)*j);let Fe=-1.05,Ie=E.crossVectors(C,se);Ie.lengthSq()>1e-4&&Z(Ie.normalize(),(Fe-g.pitch)*1.8*j),oe(pe,(g.vd*.5-g.roll)*1.2*j),g.spd+=(48-g.spd)*Y(.8)*g.vrille,R.y-=j*(26+40*g.vrille),g.vrille<=0&&(g.vrille=0,g.spd=Math.max(g.spd,p.mn*.9))}else if(oe(V,-A*j),oe(pe,P*j),oe(se,-ne*j),z(),Z(se,-Math.sin(g.roll)*Math.cos(g.pitch)*.62*Math.min(1,ze)*j),g.stall>.05){let Q=E.copy(re).normalize();w.premultiply(X.setFromAxisAngle(Q,g.stall*1.2*Math.cos(g.pitch)*j*(J.y>0?-1:1))),g.stall>.6&&Ce&&!g.fig&&(Math.abs(g.sx)>.5||Math.abs(g.sz)>.5||Math.abs(g.roll)>1.2)&&(g.vrille=.6,g.vt=0,g.vd=Math.sign(g.sx||g.sz||g.roll))}w.normalize(),z(),g.spd+=(ae-g.spd)*Y(ae>g.spd?.7:.4)-9.81*C.y*.85*j-Math.abs(A)*g.spd*.05*j,g.spd=Math.max(g.spd,22);let Ee=1+A*g.spd/9.81*.42*Math.min(1,ze)+(g.vrille?-.6:0);g.g+=(Rt(Ee,-3,10.5)-g.g)*Y(4),g.gk=Rt(g.gk+(g.g>7.6?(g.g-7.6)*.22:g.g<-1.8?(-1.8-g.g)*.3:-.55)*j,0,1);let _e=R.z;if(g.vrille?R.addScaledVector(C,g.spd*j*.35):R.addScaledVector(C,g.spd*j*(g.mode==="sayim"?.35:1)),R.y>900&&(R.y=900),g.uyari=g.vrille?"V\u0130TE \xB7 KUMANDAYI BIRAK, GAZ A\xC7":g.stall>.4?"STALL \xB7 HIZ D\xDC\u015E\xDCK":g.gk>.25?"Y\xDCKSEK G":"",Ce){g.time+=j;let Q=b[g.next];if(Q&&_e<Q.z&&R.z>=Q.z){let Fe=Math.hypot(R.x-Q.x,R.y-Q.y)<Dd+3;Q.st=Fe?1:-1,Fe&&g.hit++,Q.m.material.color.set(Fe?"#4dff8e":"#ff3322"),g.next++}g.next>=cl?(g.mode="bitti",te.onEnd?.(!0)):R.y-1.2<Math.max(Ud(R.x,R.z),0)&&(g.mode="carpti",g.shake=1,te.onEnd?.(!1))}}else g.mode==="bitti"&&(R.addScaledVector(C,g.spd*j),R.y+=30*j,g.gk=Math.max(0,g.gk-j));v.position.copy(R),v.quaternion.copy(w),v.burn(g.ab?1:.12+.2*g.thr,H),b.forEach((Pe,ze)=>{let P=ze===g.next?1+.035*Math.sin(H*6):1;Pe.m.scale.setScalar(P),Pe.m.material.opacity=Pe.st?.5:ze===g.next?1:.4,Pe.m.visible=ze>=g.next-1&&ze<g.next+4}),v.updateMatrixWorld(!0),g.shake*=Math.exp(-j*2.5);let Ae=(g.ab?.06:.015)+g.shake*3+g.stall*.08+g.vrille*.12+Math.max(0,g.g-6)*.012,Se=W.G.visible=!!(g.view&&W.ready&&g.mode!=="carpti"&&v===d),ce=!!(g.view&&v!==d&&g.mode!=="carpti");if(v.show(!Se&&!(ce&&p.iha)&&g.mode!=="carpti"),v.kontrol?.(-g.sx*.35,g.sy*.3),v.ic?.(ce),Se)W.G.position.copy(R),W.G.quaternion.copy(v.quaternion),W.G.updateMatrixWorld(!0),W.update(te,H,j),n.position.copy(E.set(-g.sx*.018,-(g.g-1)*.0022+Math.sin(H*61)*Ae*.012,0).applyMatrix4(W.G.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI-g.sx*.07),n.rotateX(-.135),n.rotateZ(g.sx*.03),n.fov=60;else if(ce)n.position.copy(E.set(...p.goz).applyMatrix4(v.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI),n.rotateX(p.iha?-.06:-.03),n.fov=p.iha?48:64;else if(g.mode==="carpti")n.position.y+=j*9,n.up.set(0,1,0),n.lookAt(R);else{k.lerp(g.vrille?se:J,Y(g.fig?1.2:2.6)).normalize(),$.copy(R).addScaledVector(C,-(p.d+g.spd*.02)).addScaledVector(k,5.2),I.lerp($,Y(7));let Pe=I.distanceTo(R),ze=p.d*2+2;Pe>ze&&I.sub(R).multiplyScalar(ze/Pe).add(R),I.y=Math.max(I.y,Math.max(Ud(I.x,I.z),0)+3),n.position.copy(I),n.position.x+=Math.sin(H*53)*Ae,n.position.y+=Math.sin(H*47)*Ae,n.up.copy(k),$.copy(R).addScaledVector(C,40),n.lookAt($),n.fov=56+(g.spd-p.v0)*.06*190/p.v0}xe<1&&(n.fov+=Se?24:16),h.material.uniforms.off.value.set(Math.round(R.x/r)*r,Math.round((R.z+o*r*.36)/r)*r),c.uniforms.eye.value.copy(n.position),s.position.copy(n.position)}};te.bore=()=>E.copy(ge()).project(n);let ge=()=>new N().copy(R).addScaledVector(C,3e3);return te.debug=j=>{B(),R.set(vi(j),75,j),T(Math.atan2(vi(j+50)-vi(j),50)),oe(pe,.5),z(),g.next=b.findIndex(H=>H.z>j),g.mode="ucus",g.ix=g.sx=.4,g.ab=!0,g.spd=300,I.copy(R).add(new N(-Math.sin(g.yaw)*24,6,-Math.cos(g.yaw)*24))},B(),g.mode="hazir",te}function Fd(i,e,t,n,s){let r=n.st,a=e<700,o=s?"#f2fff5":n.cockpit.G.visible?"#58ff8a":"#7dffa0",l=Math.min(1.15,Math.max(.72,e/1300)),c=e/2,h=t/2,u=c,f=h,d=null,v=0,M=0;if(i.clearRect(0,0,e,t),r.mode==="carpti"||r.mode==="hazir")return;let p=n.cockpit.G.visible,m=t/2/Math.tan(n.camera.fov*Math.PI/360)*Math.tan(Math.PI/180);if(i.save(),p){d=n.cockpit.glass(n.camera,e,t);let X=d.map(k=>k[0]),J=d.map(k=>k[1]);v=(Math.max(...X)-Math.min(...X))/2,M=(Math.max(...J)-Math.min(...J))/2,i.beginPath(),d.forEach((k,V)=>i[V?"lineTo":"moveTo"](...k)),i.closePath(),i.clip();let re=n.bore();c=(re.x+1)*e/2,h=(1-re.y)*t/2,l=v/(a?188:215),u=(Math.max(...X)+Math.min(...X))/2,f=(Math.max(...J)+Math.min(...J))/2+M*.08}i.strokeStyle=i.fillStyle=o,i.lineWidth=p?1.9:1.6,i.shadowColor="rgba(0,24,10,1)",i.shadowBlur=p?7:4,i.font=`700 ${(p?15:13)*l}px "JetBrains Mono",monospace`,i.textBaseline="middle";let b=(...X)=>{i.beginPath();for(let J=0;J<X.length;J+=2)i[J?"lineTo":"moveTo"](X[J],X[J+1]);i.stroke()},y=p?v*.5:a?e*.34:270*l,g=p?M*.56:190*l;i.save(),i.beginPath(),i.rect(c-y*.75,h-g,y*1.5,g*2),i.clip(),i.translate(c,h),i.rotate(-r.roll);let R=p?m:8.2*l,C=r.pitch*57.3;for(let X=-40;X<=40;X+=5){let J=(C-X)*R;if(p&&X&&X%10||Math.abs(J)>g*1.2)continue;let re=X?62*l:y*.7,k=34*l;if(i.setLineDash(X<0?[7,5]:[]),b(-re-k,J,-k,J),b(k,J,re+k,J),i.setLineDash([]),X){let V=X>0?6:-6;b(-re-k,J,-re-k,J+V),b(re+k,J,re+k,J+V),i.textAlign="left",i.fillText(Math.abs(X),re+k+6,J)}}i.restore(),i.beginPath(),i.arc(c,h,7*l,0,7),i.stroke(),b(c-18*l,h,c-7*l,h),b(c+7*l,h,c+18*l,h),b(c,h-7*l,c,h-14*l);let I=(X,J,re,k,V,se)=>{i.save(),i.beginPath(),i.rect(X-90,h-g*.8,180,g*1.6),i.clip();let pe=Math.floor(J/re)*re;i.textAlign=V<0?"right":"left";for(let z=-6;z<=6;z++){let T=pe+z*re,q=h+(J-T)/re*k;if(T<0||Math.abs(q-h)<14*l)continue;let B=T/re%2===0;b(X,q,X+V*(B?12:7),q),B&&i.fillText(Math.round(T),X+V*17,q)}i.restore(),i.textAlign=V<0?"right":"left";let oe=X+V*8,Z=58*l;i.strokeRect(V<0?oe-Z:oe,h-12*l,Z,24*l),i.fillText(Math.round(J),X+V*16,h+1),i.textAlign="center",i.fillText(se,X+V*(p?18:34)*l,h+g*.8+14)};c=u,h=f,I(c-y,r.spd*3.6,50,34*l,-1,"KM/S"),I(c+y,n.pos.y,50,34*l,1,"METRE");let $=(-r.yaw*57.3%360+360)%360,E=h-g-22*l;i.textAlign="center";for(let X=-30;X<=30;X+=5){let J=Math.round($/5)*5+X,re=c+(J-$)*5.2*l;b(re,E,re,E-(J%10?5:9)),J%10===0&&Math.abs(re-c)>33*l&&i.fillText(String((J%360+360)%360/10|0).padStart(2,"0"),re,E-18*l)}if(i.strokeRect(c-20*l,E-30*l,40*l,20*l),i.fillText(String(Math.round($)%360).padStart(3,"0"),c,E-19*l),i.textAlign="left",i.fillText(r.g.toFixed(1)+" G",c-y-74*l,h-g*.8-8),i.fillText(r.ab?"ART YAKICI":"GAZ %"+Math.round(r.thr*100),c-y-74*l,h+g*.8+36),p){let X=n.bore();c=(X.x+1)*e/2,h=(1-X.y)*t/2}let w=n.gates[r.next];if(w){let X=w.m.position.clone(),J=X.distanceTo(n.pos);X.applyMatrix4(n.camera.matrixWorldInverse);let re=X.z<0;X.applyMatrix4(n.camera.projectionMatrix);let k=X.x*e/2+e/2-c,V=-X.y*t/2+t/2-h;re||(k=-k,V=-V);let se=p?v*.8:e*.4,pe=p?M*.7:t*.36,oe=!re||Math.abs(k)>se||Math.abs(V)>pe;if(oe){let T=Math.max(Math.abs(k)/se,Math.abs(V)/pe,.001);k/=T,V/=T}i.strokeStyle=i.fillStyle="#ffc04a",i.shadowColor="rgba(40,20,0,.9)";let Z=c+k,z=h+V;oe?(i.save(),i.translate(Z,z),i.rotate(Math.atan2(V,k)),i.beginPath(),i.moveTo(14,0),i.lineTo(-8,9),i.lineTo(-8,-9),i.fill(),i.restore()):i.strokeRect(Z-13*l,z-13*l,26*l,26*l),i.textAlign="center",i.fillText(Math.round(J)+" m",Z,z+27*l)}i.restore(),i.shadowBlur=0}function Bd(i){i.customProgramCacheKey=()=>"panel1",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;
float ph(float n){return fract(sin(n*91.7)*43758.55);}
float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=dot(i,vec3(1.,57.,113.));
 return mix(mix(mix(ph(n),ph(n+1.),f.x),mix(ph(n+57.),ph(n+58.),f.x),f.y),mix(mix(ph(n+113.),ph(n+114.),f.x),mix(ph(n+170.),ph(n+171.),f.x),f.y),f.z);}
float cizgi(float x,float s,float w){float d=abs(fract(x/s+.5)-.5)*s,a=fwidth(x)*.9;return (1.-smoothstep(w,w+a,d))*(1.-smoothstep(.006,.03,a));}
float percin(float x,float y,float s,float w){vec2 q=vec2(abs(fract(x/s+.5)-.5)*s-w*3.5,(fract(y/.085)-.5)*.085);float a=fwidth(y);return (1.-smoothstep(.0035,.0035+a,length(q)))*(1.-smoothstep(.004,.015,a));}
float pKir=0.,pCiz=0.;`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 p=vLp;float zc=floor(p.z/1.25),ox=ph(zc)*.6;
 float l1=cizgi(p.z,1.25,.0075),l2=cizgi(p.x+ox,1.55,.007)*step(.15,abs(p.x)),l3=cizgi(p.y+ph(zc+3.)*.3,.9,.004)*(1.-step(.15,abs(p.x)));
 float r=max(percin(p.z,p.x+p.y,1.25,.005),percin(p.x+ox,p.z,1.55,.005)*step(.15,abs(p.x)));
 pCiz=max(max(l1,l2),l3);
 float n=pn(p*1.7)*.6+pn(p*6.3)*.4,iz=pn(vec3(p.x*9.,p.y*9.,p.z*.35));
 pKir=clamp(n*.7+iz*.5-.35,0.,1.)*(.6+.4*smoothstep(.5,-1.,p.y));
 diffuseColor.rgb*=(1.-.42*pCiz)*(1.-.10*pKir)*(1.-.18*r)*(.97+.06*pn(p*2.3+vec3(zc)));}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.14*pKir+.12*pCiz-.04,.04,1.);`)},i.needsUpdate=!0}var Wn=["KAAN","HURJET","HURKUS","KIZILELMA","AKINCI","TB2","ANKA3","AKSUNGUR"],st={gir:1.05,g0:2.8,gl:1.6};st.g1=st.g0+st.gl*4;st.muh=st.g1;st.ozl=st.muh+2.8;st.son=st.ozl+1.3;st.END=st.son+.9;var yt=(i,e,t)=>new N(i,e,t),xi=i=>new Ye(i),my={KAAN:{c:"#69737b",c2:"#535c64",hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,"KAAN",.62,"#cfd6da"],[16.6,1.25,"TUSA\u015E",.34,"#2a3035"]],ro:[4.7,14,.62],zik:1},HURJET:{c:"#b9bfc3",c2:"#8d969c",serit:["#b3182b",-.02,.1],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2],fs:.9,yan:[[8.2,-.42,"H\xDCRJET",.42,"#20262b"],[11.6,1.25,"TUSA\u015E",.28,"#20262b"]],ro:[3.1,8.5,.42]},HURKUS:{c:"#dcdedd",c2:"#c3c7c8",serit:["#b3182b",-.12,.16],burun:["#b3182b",1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,"H\xDCRKU\u015E",.3,"#20262b"]],ro:[3.6,4.75,.36]},KIZILELMA:{c:"#565d63",c2:"#444a50",hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,"KIZILELMA",.36,"#d9dee0"]],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},AKINCI:{c:"#c9ced1",c2:"#aab2b7",hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,"BAYRAKTAR AKINCI",.3,"#20262b"]],ro:[5.2,4.7,.34]},TB2:{c:"#cdd2d4",c2:"#b2b9bd",hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2,.06,"BAYRAKTAR TB2",.17,"#20262b"]],ro:[4.6,2.72,.17]},ANKA3:{c:"#4c545b",c2:"#3d444a",hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},AKSUNGUR:{c:"#d5d8d8",c2:"#b9bfc1",hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,"AKSUNGUR",.3,"#20262b"],[11.7,1.02,"TUSA\u015E",.2,"#20262b"]],ro:[7.6,4.95,.3]}};function gy(i,[e,t,n,s],r){let a=my[i],o=Math.max(e,t)+1,l=t+1+2*n,c=r/o,h=Mn(i.length*31+i.charCodeAt(0));return bn(r,Math.round(l*c),u=>{u.scale(c,c);let f=(m,b)=>[e/2+.5-m,b+.5],d=(m,b)=>[m+.5,t+1+s-b],v=(m,b)=>[t+.5-m,t+1+n+s-b];u.fillStyle=a.c,u.fillRect(0,0,o,l);let M=(m,b,y=.018,g=.5)=>{u.strokeStyle=`rgba(16,20,24,${g})`,u.lineWidth=Math.max(y,1.15/c),u.beginPath(),b.forEach((R,C)=>u[C?"lineTo":"moveTo"](...m(...R))),u.stroke()};for(let m=0;m<150;m++){let b=h()*o,y=h()*(t+1),g=.02+.05*h();u.fillStyle=h()<.5?`rgba(255,255,255,${g})`:`rgba(0,0,0,${g})`,u.fillRect(b,y,.3+h()*1.2,.3+h()*1)}for(let m=0;m<900;m++){let b=h()*o,y=h()*l,g=.1+h()*.8,R=u.createRadialGradient(b,y,0,b,y,g),C=h()<.5?"255,255,255":"0,0,0";R.addColorStop(0,`rgba(${C},${.015+.035*h()})`),R.addColorStop(1,`rgba(${C},0)`),u.fillStyle=R,u.fillRect(b-g,y-g,2*g,2*g)}for(let m=0;m<420;m++){let b=h()<.6,y=h()*o,g=b?h()*t:t+1+h()*2*n,R=.2+h()*1.3,C=.04+.1*h(),I=b?0:g<t+1+n?R:-R,$=u.createLinearGradient(y,g,y+I,b?g+R:g);$.addColorStop(0,`rgba(24,22,20,${C})`),$.addColorStop(1,"rgba(24,22,20,0)"),u.fillStyle=$,b?u.fillRect(y,g,.012+h()*.04,R):u.fillRect(Math.min(y,y+I),g,R,.012+h()*.035)}let p=u.createLinearGradient(e/2-.9,0,e/2+1.9,0);if(p.addColorStop(0,a.c2+"00"),p.addColorStop(.5,a.c2),p.addColorStop(1,a.c2+"00"),u.fillStyle=p,u.fillRect(e/2-.9,1.5,2.8,t),a.burun){u.fillStyle=a.burun[0],u.fillRect(0,0,o,.5+a.burun[1]);for(let m of[d,v]){let b=m(-1,s),y=m(a.burun[1],s-n);u.fillRect(Math.min(b[0],y[0]),b[1],Math.abs(b[0]-y[0]),n)}}if(a.serit)for(let m of[d,v])u.fillStyle=a.serit[0],u.beginPath(),[[.2,a.serit[1]],[t*.6,a.serit[1]+a.serit[2]],[t,a.serit[1]+1.1],[t,a.serit[1]+.85],[t*.6,a.serit[1]-a.serit[2]*.8],[.2,a.serit[1]-a.serit[2]*.7]].forEach((b,y)=>u[y?"lineTo":"moveTo"](...m(...b))),u.fill();for(let m of a.hat)for(let b of[1,-1])M(f,m.map(([y,g])=>[y*b,g]),.022,.55);for(let m of a.enine){let b=a.zik?.14:0,y=[];for(let g=-.8;g<=.8;g+=.2)y.push([g,m+(Math.round(g*5)&1?b:0)]);M(f,y);for(let g of[d,v]){let R=[];for(let C=-1.1;C<=.8;C+=.2)R.push([m+(Math.round(C*5)&1?b*.7:0),C]);M(g,R,.018,.42)}}for(let m=0;m<16;m++){let b=(h()-.5)*e*.75,y=t*(.25+.6*h()),g=.12+h()*.2;M(f,[[b,y],[b+g,y],[b+g,y+g*1.3],[b,y+g*1.3],[b,y]],.012,.3)}for(let m of[d,v]){if(a.fin){let[b,y]=m(...a.fin),g=a.fs,R=g*.66;u.save(),u.translate(b,y),u.fillStyle="#c8102e",u.fillRect(-g/2,-R/2,g,R),Dh(u,-g*.05,0,g*.18,"#fff","#c8102e"),u.restore()}for(let[b,y,g,R,C]of a.yan)u.save(),u.translate(...m(b,y)),u.fillStyle=C,u.font='700 100px "Arial Narrow",Arial,sans-serif',u.scale(R/100,R/100),u.textAlign="center",u.textBaseline="middle",u.fillText(g,0,0),u.restore();if(a.elma){let[b,y]=m(a.elma[0],a.elma[1]),g=a.elma[2];u.fillStyle="#c8202e",u.beginPath(),u.arc(b-g*.28,y,g*.62,0,7),u.arc(b+g*.28,y,g*.62,0,7),u.fill(),u.strokeStyle="#c8202e",u.lineWidth=g*.16,u.beginPath(),u.moveTo(b,y-g*.4),u.lineTo(b+g*.18,y-g*1.05),u.stroke()}}for(let m of[1,-1])Cs(u,f(m*a.ro[0],a.ro[1]),a.ro[2])})}var Ps="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}",Fh="uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}";function Hd(i){let e=new Cn,t=new kt(32,1,.1,3e4),n={uTop:{value:xi("#123")},uHor:{value:xi("#456")},uSun:{value:yt(0,1,0)},uSunC:{value:xi("#fff")},uT:{value:0},uCir:{value:0}},s=new je(new br(2e4,40,24),new xt({side:mn,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uCir;${Ps}${Fh}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-9,e.add(s);let r=mi(Cr(i?500:1100,15e3,5,-.02));e.add(r);let a={...n,uK:{value:0},uOff:{value:new Ue},uA:{value:xi("#000")},uB:{value:xi("#fff")},uEye:{value:yt(0,0,0)},uFog:{value:4e-4},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0},uHalka:{value:yt(0,0,0)},uDz:{value:0}},o=new Mr(18e3,64);o.rotateX(-Math.PI/2);let l=new je(o,new xt({uniforms:a,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater,uDz;uniform vec3 uHalka;${Ps}${Fh}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,l.renderOrder=-8,e.add(l);let c=new Et;e.add(c),[[5200,520,.62,0],[3600,330,.4,40]].forEach(([_,x,S,U])=>{let D=[],K=[],de=Mn(9+U),ve=Array.from({length:7},()=>de()*6.28);for(let He=0;He<=360;He++){let rt=He/360*Math.PI*2,vt=0;for(let At=0;At<7;At++)vt+=Math.sin(rt*(3+At*At*1|0)+ve[At])/(1+At*.8);let ut=x*(.45+.24*vt);D.push(Math.cos(rt)*_,-60,Math.sin(rt)*_,Math.cos(rt)*_,Math.max(10,ut),Math.sin(rt)*_),He<360&&K.push(He*2,He*2+1,He*2+2,He*2+1,He*2+3,He*2+2)}let ye=new Ct;ye.setAttribute("position",new at(D,3)),ye.setIndex(K);let ke=new je(ye,new xt({side:2,uniforms:{...n,uA:a.uA,f:{value:S}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${Ps}${Fh}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));ke.renderOrder=-7,c.add(ke)});let h=new Jt("#fff",3),u=new ni("#9ab","#543",.6),f=new Jt("#9bd",.6),d=new ii("#ff8a3c",0,70,1.7);e.add(h,h.target,u,f,d),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160}),h.shadow.bias=-5e-4,h.shadow.normalBias=.03;let v=new je(new en(60,60),new Wo({opacity:.55}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,e.add(v);let M={},p={},m=new Set,b=[],y=[],g={scene:e,camera:t,ready:!1,fade:0,mode:0,hud:"",sah:"",kilit:0,uzak:0},R=_=>_.replace(/\.?\d{3}$/,""),C=yt(1,0,0),I=new Qt,$=_=>{let x={g:new Et,n:{},prop:[],disc:[],r:_};return _.traverse(S=>{let U=R(S.name);x.n[U]??=S,/^Prop[LR]?$/.test(U)&&x.prop.push(S),/Disc/.test(S.name)&&S.isMesh&&x.disc.push(S),S.userData.p0=S.position.clone(),S.userData.q0=S.quaternion.clone(),S.userData.v0=S.visible}),x.g.add(_),x.g.visible=!1,x},E=_=>_.r.traverse(x=>{let S=x.userData;S.p0&&(x.position.copy(S.p0),x.quaternion.copy(S.q0),x.visible=S.v0)}),w={KAAN:[[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7],HURJET:[[[0,0,-6.1]],.35,5],KIZILELMA:[[[0,.02,-6.4]],.38,5.5]},X=_=>{let x=w[_.r.name];if(x){_.fm=Uh(),_.alev=[];for(let[S,U,F]of x[0])for(let[D,K]of[[1,1],[.62,.66]]){let de=new tn(x[1]*D,x[1]*.22*D,x[2]*K,28,20,!0);de.translate(0,-x[2]*K/2,0);let ve=new je(de,_.fm);ve.rotation.x=Math.PI/2,ve.position.set(S,U,F),ve.renderOrder=5,_.g.add(ve),_.alev.push(ve)}}},J=_=>{let x=$(M[_].r.clone(!0)),S=[];x.r.traverse(F=>S.push(F));let U=0;return M[_].r.traverse(F=>{let D=S[U++].userData;D.p0=F.userData.p0.clone(),D.q0=F.userData.q0.clone(),D.v0=F.userData.v0}),E(x),X(x),g.prep(Wn.indexOf(_)),x},re=_=>(p[_]||(p[_]=J(_),e.add(p[_].g)),p[_].g.visible=!0,pe(p[_],1),p[_]);g.load=new hs().loadAsync("assets/filo.glb").then(_=>{let x=_.scene;Pr(x),x.traverse(S=>{if(!S.isMesh)return;let U=S.material;S.castShadow=S.receiveShadow=!0,m.add(U),U.userData.e===void 0&&(U.userData.e=1),U.name==="Glass"&&(S.castShadow=!1,S.renderOrder=3,U.transparent=!0,U.opacity=.45,U.depthWrite=!1,U.side=$t,U.userData.e=2.4),U.name==="Disc"&&(S.castShadow=S.receiveShadow=!1,S.renderOrder=4,U.transparent=!0,U.depthWrite=!1,U.side=$t,U.opacity=.13),/^Nozzle/.test(U.name)&&(U.side=$t),(U.name==="Dark"||U.name==="Cockpit"||U.name==="Tub")&&(U.side=$t),/^Nav|Beacon|Form/.test(U.name)&&(S.castShadow=!1)});for(let S of m)/^Body_/.test(S.name)&&Bd(S),S.name==="Beacon"&&b.push(S),S.name==="Form"&&y.push(S);return[...x.children].forEach(S=>{let U=M[S.name]=$(S);e.add(U.g),X(U)}),k(),g.ready=!0,g}),g.prep=_=>{let x=Wn[_],S=M[x];S.tex||(S.tex=gy(x,S.r.userData.a,i?1024:2048),S.tex.flipY=!1,S.r.traverse(U=>{U.isMesh&&/^Body/.test(U.material.name)&&(U.material.map=S.tex,U.material.color.set("#fff"),U.material.roughness=.5,U.material.metalness=.22,U.material.needsUpdate=!0)}))};function k(){let _=bn(512,i?2048:3696,(x,S,U)=>{let F=S/32,D=Mn(3);x.scale(F,U/231),x.fillStyle="#33373b",x.fillRect(0,0,32,231);for(let K=0;K<2600;K++)x.fillStyle=`rgba(${D()<.5?"0,0,0":"170,175,180"},${.03+.06*D()})`,x.fillRect(D()*32,D()*231,.2+D()*2,.2+D()*3);x.fillStyle="rgba(235,235,225,.85)",x.fillRect(1.2,0,.18,231),x.fillRect(17,44,.18,180);for(let K=2;K<215;K+=6)x.fillRect(7.85,K,.3,3.6);x.strokeStyle="rgba(235,235,225,.8)",x.lineWidth=.22;for(let K of[66,92,118,144,170,196])x.beginPath(),x.ellipse(8,K,4.2,4.2,0,0,7),x.stroke(),x.font="700 3px Arial",x.fillText(String((K-40)/26|0),11.6,K+5);x.save(),x.translate(22.5,18),x.rotate(Math.PI),x.font='700 7px "Arial Narrow",Arial',x.textAlign="center",x.fillText("L400",0,0),x.restore()});_.flipY=!1,M.ANADOLU.r.traverse(x=>{x.isMesh&&x.material.name==="ShipDeck"&&(x.material.map=_,x.material.color.set("#fff"),x.material.needsUpdate=!0)}),M.ANADOLU.g.position.y=20}g.ucak=_=>{let x=J(_);x.g.visible=!0,x.g.rotation.order="YXZ";let S=x.g,U=!0;return S.burn=(F,D)=>{x.fm&&(x.fm.uniforms.uP.value=F,x.fm.uniforms.uT.value=D,x.alev.forEach(K=>K.visible=U&&F>.01)),x.prop.forEach((K,de)=>K.rotation.z=(de?-1:1)*D*30),x.disc.forEach(K=>K.visible=U)},S.show=F=>{U=F,x.r.visible=F,x.alev&&x.alev.forEach(D=>D.visible=F&&D.visible)},S.kontrol=(F,D)=>se(x,F,0,D,F*.4),S.ic=F=>{x.n.Canopy&&(x.n.Canopy.visible=!F)},pe(x,1,_==="AKINCI"||_==="AKSUNGUR"),S};let V=(_,x)=>{_&&_.quaternion.copy(_.userData.q0).multiply(I.setFromAxisAngle(C,x))},se=(_,x,S,U,F)=>{let D=_.n;if(D.AilL)V(D.AilL,x),V(D.AilR,-x);else if(D.ElevL&&!D.StabL&&_.r.name==="ANKA3"){V(D.ElevL,U+x),V(D.ElevR,U-x);return}V(D.FlapL,-S),V(D.FlapR,-S);for(let K of["StabL","StabR","ElevL","ElevR","Elev"])V(D[K],U);V(D.CanardL,-U*.8),V(D.CanardR,-U*.8);for(let K of["Rud","RudL","RudR"])V(D[K],F)},pe=(_,x,S=!1)=>{let U=_.n;V(U.GearN0,-x*1.6);for(let[F,D]of[["GearM0",1],["GearM1",-1]]){let K=U[F];K&&(S?V(K,-x*1.6):(K.quaternion.copy(K.userData.q0),K.rotateZ(-D*x*1.5)))}for(let F of["GearN0","GearM0","GearM1"])U[F]&&(U[F].visible=x<.98)},oe=(_,x)=>V(_.n.Canopy,x*(_.r.name==="HURKUS"?1.25:-.62)),Z=(_,x)=>{_.n.DoorL.rotation.z=x*1.75,_.n.DoorR.rotation.z=-x*1.75},z=(_,x,S)=>{_.prop.forEach((U,F)=>U.rotation.z=(F?-1:1)*S*x),_.disc.forEach(U=>{U.visible=x>8,U.material.opacity=.13})},T=(_,x,S)=>{_.aci=(_.aci||0)+S*x*34,_.prop.forEach((U,F)=>U.rotation.z=(F?-1:1)*_.aci),_.disc.forEach(U=>{U.visible=x>.35,U.material.opacity=.13*Math.min(1,x)})},q=(_,x,S)=>{let U=_.fm.uniforms;U.uP.value=x,U.uT.value=S,_.alev.forEach(F=>F.visible=x>.01);for(let F of["Burner","BurnerL"])_.n[F]&&(_.n[F].material.emissive.set("#ff5a14"),_.n[F].material.emissiveIntensity=.3+x*5)},B=(_,x)=>{let S=_.g.rotation;_.rz!==void 0&&x>0?(_.vr=me(_.vr,(S.z-_.rz)/x,.12),_.vp=me(_.vp,(S.x-_.rx)/x,.12)):_.vr=_.vp=0,_.rz=S.z,_.rx=S.x,se(_,Rt(-_.vr*.55,-.38,.38)+(_.ail||0),_.flap||0,Rt(-_.vp*1.1,-.32,.32)+(_.el||0),(_.rud||0)+Rt(_.vr*.12,-.15,.15))},W=yt(0,0,0),te=yt(0,0,0),ge=yt(0,0,0),j=yt(0,0,0),H=new ft,xe=yt(0,0,0),Ce=()=>innerHeight*(t.userData.pr||1)*.5/Math.tan(t.fov*Math.PI/360),be=(_,x)=>x.set(58*Math.cos(_),26*Math.sin(2*_),9*Math.sin(_)),Y=(_,x)=>x.set(-58*Math.sin(_),52*Math.cos(2*_),9*Math.cos(_)).normalize(),ae=_=>{Y(_,W);let x=Math.cos(_);return te.set(-W.y,W.x,0).multiplyScalar(x*1.6).add(ge.set(0,0,Math.pow(Math.abs(Math.sin(_)),2)*.95+.05)).addScaledVector(W,-te.dot(W)).normalize(),xe.crossVectors(te,W).normalize(),H.makeBasis(xe,te,W)},Ae=_=>{ae(_),be(_,j)},Se=70,ce=_=>{let x=Math.cos(_),S=Math.sin(_);j.set(0,Se*(1-x),Se*S),W.set(0,S,x),te.set(0,x,-S),xe.crossVectors(te,W),H.makeBasis(xe,te,W)},Pe=new xt({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}",fragmentShader:"varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}"}),ze=(_,x)=>{let S=[],U=[],F=[],D=Mn(4);for(let ve=0;ve<3;ve++)for(let ye=0;ye<x;ye++){let ke=ye/x*Math.PI*2;_(ke),j.addScaledVector(xe,[2.6,0,-2.6][ve]).addScaledVector(W,-7),S.push(j.x+(D()-.5)*.5,j.y+(D()-.5)*.5,j.z+(D()-.5)*.5),U.push(...ve===1?[.93,.94,.96]:[.8,.035,.06]),F.push(ke,D())}let K=new Ct;K.setAttribute("position",new at(S,3)),K.setAttribute("color",new at(U,3)),K.setAttribute("a",new at(F,2));let de=new Bi(K,Pe.clone());return de.frustumCulled=!1,de.renderOrder=2,de.visible=!1,e.add(de),de},P=ze(Ae,i?700:1500),A=ze(ce,i?500:1e3),ne=(_,x)=>{_.visible=!0,_.material.uniforms.uA.value=x%(Math.PI*2)+Math.PI*2,_.material.uniforms.uH.value=Ce()},Ee=new je(new Mr(60,60,Math.PI/2-.95,1.9),new xt({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:n.uT,uI:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}"}));Ee.rotation.x=Math.PI/2,e.add(Ee);let _e=new je(new en(260,260),new xt({transparent:!0,depthWrite:!1,side:2,blending:Gn,uniforms:{uT:n.uT,uI:{value:0}},vertexShader:"varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));_e.rotation.x=-Math.PI/2,_e.position.y=-1.1,e.add(_e);let Q=new Et;e.add(Q);let Fe=new hn({color:"#b9bcb8",roughness:.8,emissive:"#8a8a86",emissiveIntensity:.8}),Ie=new Et;Q.add(Ie),[[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(_=>{let x=new je(new Rn(_[0],_[1],_[2]),Fe);x.position.set(_[3],_[4],_[5]),x.castShadow=x.receiveShadow=!0,Ie.add(x)});let We=Mn(12),Xe=new fi(new Fo(1,1),new hn({color:"#3b4426",roughness:1}),i?160:320);for(let _=0;_<Xe.count;_++){let x=We()*6.28,S=66+We()*150,U=.7+We()*1.9;Xe.setMatrixAt(_,H.makeScale(U*1.2,U,U*1.2).setPosition(Math.cos(x)*S,U*.5,Math.sin(x)*S))}Xe.castShadow=!0,Xe.frustumCulled=!1,Q.add(Xe);let Ze=new xt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},uSu:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float k,uSu;${Ps}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6)*(1.-uSu);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);c=mix(c,vec3(.86,.9,.94)*(.7+.25*f),uSu);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}),we=[0,1,2].map(()=>{let _=new je(new en(1,1),Ze.clone());return _.renderOrder=6,_.visible=!1,e.add(_),_}),ct=(_,x,S,U,F=0)=>{let D=we[_];if(D.visible=S>0&&S<1,!D.visible)return;let K=D.material.uniforms;K.k.value=S,K.uSu.value=F;let de=me(U*.22,U,Math.sqrt(S));D.scale.set(de,de,1),D.position.copy(x),D.position.y+=de*.36},qe=240,et=new Ct;{let _=new Float32Array(qe*3),x=new Float32Array(qe),S=new Float32Array(qe*3),U=Mn(77);for(let F=0;F<qe;F++)x[F]=F/(qe-1),S[F*3]=U(),S[F*3+1]=U(),S[F*3+2]=U();et.setAttribute("position",new zt(_,3)),et.setAttribute("u",new zt(x,1)),et.setAttribute("r",new zt(S,3))}let $e=new xt({transparent:!0,depthWrite:!1,uniforms:{A:{value:yt(0,0,0)},B:{value:yt(0,0,1)},uC:{value:xi("#fff")},uW:{value:1},uS:{value:2},uAl:{value:.5},uH:{value:800}},vertexShader:"attribute float u;attribute vec3 r;uniform vec3 A,B;uniform float uW,uS,uH;varying float v;void main(){float o=1.-u;vec3 q=mix(A,B,u)+(r-.5)*uS*(.12+o*o*1.8)+vec3(0.,o*o*uS*.25,0.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;v=u;gl_PointSize=clamp(uW*(.6+o*2.4)*uH/-m.z,1.,260.);}",fragmentShader:"uniform vec3 uC;uniform float uAl;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*uAl*smoothstep(0.,.35,v)*(.4+.6*v);if(a<.004)discard;gl_FragColor=vec4(uC*(1.05-.2*gl_PointCoord.y),a);}"}),Be=[0,1,2,3].map(()=>{let _=new Bi(et,$e.clone());return _.frustumCulled=!1,_.visible=!1,_.renderOrder=2,e.add(_),_}),nt=(_,x,S,U="#fff",F=1,D=2,K=.5)=>{let de=Be[_];de.visible=K>.005;let ve=de.material.uniforms;ve.A.value.copy(x),ve.B.value.copy(S),ve.uC.value.set(U),ve.uW.value=F,ve.uS.value=D,ve.uAl.value=K,ve.uH.value=Ce()},pt=new je(new tn(1.1,3.7,7.5,56,8,!0).rotateX(Math.PI/2),new xt({transparent:!0,depthWrite:!1,side:2,uniforms:{uK:{value:0},uT:n.uT},vertexShader:"varying vec2 q;varying vec3 n,vv;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 q;varying vec3 n,vv;uniform float uK,uT;${Ps}void main(){float f=fb(vec2(q.x*16.,q.y*3.-uT*7.));float e=pow(1.-abs(dot(n,vv)),1.4);float a=uK*smoothstep(0.,.3,q.y)*smoothstep(1.,.55,q.y)*(.3+.7*f)*(.35+e);gl_FragColor=vec4(vec3(.96,.97,1.),a*.8);}`}));pt.renderOrder=4,pt.visible=!1,e.add(pt);let Tt=new Et;{let _=new hn({color:"#8d959b",roughness:.6}),x=new hn({color:"#2d3237",roughness:.7}),S=(F,D,K,de,ve,ye,ke=_)=>{let He=new je(new Rn(F,D,K),ke);He.position.set(de,ve,ye),He.castShadow=!0,Tt.add(He)};S(5,2.4,20,0,.5,-1),S(3.6,2.2,6,0,2.8,-3),S(3.8,.35,6.4,0,4,-3,x),S(.25,4.5,.25,0,6,-3.6,x),S(2.4,.2,.2,0,7.6,-3.6,x);let U=new je(new fa(3.5,6,4).rotateY(Math.PI/4).rotateX(Math.PI/2),_);U.scale.set(.72,.48,1),U.position.set(0,.6,12),Tt.add(U)}e.add(Tt),Tt.visible=!1;let it=new Et;{it.add(new je(new tn(.12,.12,.9,12),new hn({color:"#c9c19a",roughness:.6})));let _=new je(new fa(1.4,.8,16,1,!0),new hn({color:"#e8742c",roughness:.8,side:2}));_.position.y=3.4,it.add(_),it.add(new je(new tn(.01,1.2,3,8,1,!0),new Ut({color:"#ddd",wireframe:!0})).translateY(1.6))}e.add(it),it.visible=!1;let Ne={KAAN:{t:"#12275c",h:"#d08a68",s:[.8,.13,.5],sc:"#ffc394",i:4.2,z:2,a:"#2a3566",b:"#f3ab8c",y:-420,f:9e-5,st:.5,e:.95,hm:1.5,cir:.3},HURJET:{t:"#0f4c9e",h:"#8fc0e6",s:[.45,.62,.64],sc:"#fff4dc",i:4,z:3,a:"#4d5b2d",b:"#a89a5e",y:-320,f:22e-5,st:0,e:.8,hm:1.3,cir:.55,dag:1},HURKUS:{t:"#3d6ca8",h:"#f3c08a",s:[.8,.2,.42],sc:"#ffd29a",i:4.2,z:3,a:"#39451f",b:"#8d8a4a",y:0,f:3e-4,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},KIZILELMA:{t:"#2a4a78",h:"#e8a878",s:[.74,.22,.5],sc:"#ffc896",i:4.6,z:1,a:"#04222f",b:"#e9ddd0",y:0,f:22e-5,st:0,e:.9,hm:1.4,cir:.7,gemi:1},AKINCI:{t:"#061a44",h:"#7fb2de",s:[.55,.45,-.55],sc:"#fff2dc",i:4.2,z:2,a:"#5f7da6",b:"#f4f3ee",y:-900,f:9e-5,st:.25,e:.7,hm:1.1,cir:0},TB2:{t:"#4a7fb5",h:"#d8c9a8",s:[-.5,.5,.5],sc:"#ffeac4",i:3.8,z:3,a:"#5a5a30",b:"#b59f68",y:-700,f:22e-5,st:0,e:.7,hm:1.2,cir:.5},ANKA3:{t:"#03060d",h:"#16263d",s:[.5,.55,-.6],sc:"#8fb0e8",i:2.8,z:2,a:"#04070f",b:"#1c2a42",y:-500,f:18e-5,st:1,e:.6,hm:.9,cir:0},AKSUNGUR:{t:"#205a9c",h:"#b8d4e6",s:[0,1,0],sc:"#fff",i:3,z:1,a:"#052a3c",b:"#e8eef0",y:-260,f:2e-4,st:0,e:.6,hm:1,cir:.5}},G={t:"#1d3566",h:"#e9a173",s:[.75,.1,-.62],sc:"#ffb37a",i:3.6,z:3,a:"#3a4220",b:"#8a7f4a",y:0,f:3e-4,st:.12,e:.7,hm:.9,cir:.5,pist:1,dag:1},Ge={t:"#2f68ac",h:"#bcd6ec",s:[.5,.6,.5],sc:"#fff3df",i:4,z:3,a:"#45522a",b:"#9c925a",y:0,f:3e-4,st:0,e:.75,hm:1.25,cir:.5,pist:1,dag:1},Oe={t:"#22305e",h:"#f08a4e",s:[-.8,.08,.5],sc:"#ff9a58",i:3,z:3,a:"#2f3a1c",b:"#7d6f40",y:0,f:35e-5,st:.25,e:.6,hm:.8,cir:.6,pist:1,dag:1},O={t:"#1e5a9e",h:"#b7d3ea",s:[.4,.7,.5],sc:"#fff6e8",i:4,z:1,a:"#063247",b:"#eef3f5",y:-260,f:2e-4,st:0,e:.8,hm:1.2,cir:.5},ue={t:"#02050f",h:"#10203d",s:[-.4,.35,.6],sc:"#a9c0ff",i:1.5,z:2,a:"#0b1426",b:"#41557a",y:-800,f:12e-5,st:1,e:.35,hm:.55,cir:0},Re=[[-.35,"#02040c","#0a1426","#7f9fd8",.9,1],[-.08,"#0b1636","#3a2c48","#ff8a5a",1,.7],[.04,"#24407a","#f08a4e","#ff9a58",2.6,.15],[.22,"#2f68ac","#f0c79a","#ffd9a8",3.8,0],[.6,"#1a56a6","#a9cde8","#fff4e2",4.2,0]],Je="",Ke=0,Qe=0,_t=0,Lt=0,jt=0,St=xi(),vn=xi(),On=yt(0,0,0),ai=(_,x)=>{let S={...Ne[_],...x};n.uTop.value.set(S.t),n.uHor.value.set(S.h),n.uSunC.value.set(S.sc),h.color.set(S.sc),h.intensity=S.i,On.set(...S.s).normalize(),n.uCir.value=S.cir,a.uK.value=S.z,a.uA.value.set(S.a),a.uB.value.set(S.b),a.uFog.value=S.f,l.position.y=S.y,r.material.uniforms.uI.value=S.st,r.visible=S.st>0,u.intensity=S.hm,u.color.set(S.t).lerp(xi("#fff"),.35),u.groundColor.set(S.b).multiplyScalar(.55),f.intensity=.55,f.position.set(-S.s[0],.35,-S.s[2]),f.color.set(S.h),a.uPist.value=S.pist||0,a.uGemi.value=S.gemi||0,a.uAtis.value=0,a.uKrater.value=0,a.uHalka.value.set(0,0,0),a.uDz.value=0,c.visible=!!S.dag,c.position.y=S.y,v.visible=!!S.pist,v.position.y=.02,Lt=S.st>.6,s.visible=l.visible=!0,e.background=null,Tn.visible=Dt.visible=Nt.visible=!1,ht.visible=!0,v.material.opacity=.55;for(let F of[...Wn,"ANADOLU"])M[F].g.visible=F===_||F==="ANADOLU"&&!!S.gemi;for(let F in p)p[F].g.visible=!1;for(let F of[P,A,Ee,_e,Q,pt,Tt,it,...we,...Be])F.visible=!1;d.intensity=0,d.color.set("#ff8a3c");for(let F of m)F.envMapIntensity=F.userData.e*S.e;Ke=Qe=0,jt=0;let U=M[_];E(U),U.uu=U.rz=void 0,U.ail=U.flap=U.el=U.rud=0,U.g.position.set(0,0,0),U.g.rotation.set(0,0,0,"YXZ"),_!=="TB2"&&pe(U,1,_==="AKINCI"||_==="AKSUNGUR"),U.alev&&q(U,0,0)},rn=(_,x,S,U,F,D,K)=>{t.up.set(0,1,0),t.position.set(_,Math.max(x,l.position.y+.7),S),t.lookAt(U,F,D),t.fov=K},Mt=(_,x,S,U=0,F=0,D=0,K=32)=>rn(U+Math.sin(_)*Math.cos(x)*S,F+Math.sin(x)*S,D+Math.cos(_)*Math.cos(x)*S,U,F,D,K),xn=(_,x,S)=>Math.sin(Math.PI*ie(_,x,S)),Te=(_,x)=>sn(_,x),Gt=(_,x,S,U,F)=>{let D=ie(x,F.k0,F.k1),K=F.vr*(Math.pow(D,1.15)+Math.max(0,x-F.k1)*.8);Qe+=U*K+Math.max(0,x-(_.uu??x))*F.L*(x>F.k0?1:0),_.uu=x;let de=Math.pow(ie(x,F.k1,1),1.5)*F.h,ve=Me(ie(x,F.k1-.07,F.k1+.03))*F.b*(1-.35*ie(x,.85,1));return _.g.position.set(0,F.y+de+(de<.05&&D>0?Math.sin(S*31)*.006:0)+Math.sin(ve)*F.mg*(1-ie(de,0,3)),0),_.g.rotation.set(-ve,0,.03*Math.sin(S*.8)*ie(de,2,20),"YXZ"),pe(_,Me(ie(x,F.k1+.1,F.k1+.25)),F.geri),_.flap=(F.fl??.3)*(1-Me(ie(x,F.k1+.2,F.k1+.35))),{v:K,h:de}},fn=(_,x,S,U,F)=>{let D=F.td,K=ie(x,0,D),de=F.H*Math.pow(1-K,1.4),ve=x<D?F.va:F.va*(1-Me(ie(x,D,D+.36)));Qe+=U*ve+Math.max(0,x-(_.uu??x))*F.L*(ve/F.va),_.uu=x;let ye=x<D?me(.02,F.b,Me(ie(x,D-.14,D))):F.b*(1-Me(ie(x,D+.03,D+.13)));_.g.position.set(0,F.y+de+Math.sin(ye)*F.mg*(1-ie(de,0,3)),0),_.g.rotation.set(-ye,0,.05*Math.sin(S*.9)*(1-K),"YXZ"),pe(_,1-Me(ie(x,0,.12)),F.geri),_.flap=.45*(1-Me(ie(x,.88,1))),d.color.set("#fff3dc"),d.position.set(0,F.y+de-.6,F.on),d.intensity=x<D+.25?70:0;let ke=.5*xn(x,D-.005,D+.14);for(let[He,rt]of[[0,F.gx],[1,-F.gx]])nt(He,ge.set(rt,.4,-F.mg-9),j.set(rt,.3,-F.mg),"#cfcfcf",1.1,1.6,ke);return{v:ve,h:de,yer:x>=D}},L=_=>Math.round(_*3.6)+" km/sa",ee=(_,x,S,U,F)=>{let D=x>.4&&x<.86;if(g.mode=D?3:0,g.kilit=D?.35+.65*Me(ie(x,.46,.54)):0,_.g.visible=!D,Q.visible=D,g.uzak=Math.max(1-Math.abs(x-.4)/.025,1-Math.abs(x-.86)/.025,0),l.position.y=D?0:-700,a.uAtis.value=D?1:0,a.uFog.value=D?12e-5:22e-5,!D)return Qe+=F*36,z(_,30,S),_.g.position.set(0,Math.sin(S*.6)*.12,0),_.g.rotation.set(-.03,0,-.12+.05*Math.sin(S*.4),"YXZ"),_.n.Goz.rotation.y=.4*Math.sin(S*.7),x<.5?Mt(Te(x,[[0,1],[.25,.2],[.4,.12]]),Te(x,[[0,.22],[.25,-.08],[.4,-.16]]),Te(x,[[0,13.5],[.25,9],[.36,3.4],[.4,1]])*(x<.34?U:1),0,Te(x,[[0,.1],[.3,-.1],[.38,-.46]]),Te(x,[[0,0],[.28,.6],[.38,1.95]]),34):Mt(2.6+.2*ie(x,.86,1),.2,12.5*U,0,.1,0,34),x<.3?"Burnun alt\u0131ndaki kamera d\xF6n\xFCyor":"Kamera g\xF6r\xFCnt\xFCs\xFCne ge\xE7iliyor";Ke=Qe=0;let K=.06*S+x*1.2,de=ie(x,.64,.84),ve=de>0;return Mt(K,.62,430,0,1.5,0,me(13,7,Me(ie(x,.42,.56)))*(U>1?1.5:1)),t.position.x+=Math.sin(S*2.3)*.25,t.position.y+=Math.sin(S*3.1)*.2,Ie.visible=!ve,a.uKrater.value=Me(ie(de,0,.25)),ct(0,ge.set(0,0,0),de,62),g.parla=ve?Math.max(0,1-de/.09):0,ve?"\u0130sabet":x>.54?"Lazerle i\u015Faretlendi":"Hedef aran\u0131yor"},he=0,fe=9,le=()=>Me(Rt(fe/1.2)),Le=(_,x)=>me(_,x,le()),tt={KAAN:["Gece pisti",{...Oe,t:"#0a1230",h:"#c2603a",sc:"#ff8a50",i:1.6,st:.5,hm:.45},(_,x,S,U,F)=>{pe(_,0),_.g.position.set(0,2.3,0),oe(_,0);let D=.55+.2*Math.sin(S*1.7)*Math.sin(S*.9);return q(_,D*.6,S),d.color.set("#ff7a30"),d.position.set(0,2.6,-12),d.intensity=90+60*D,Mt(Le(3.05,2.55)-1.6*Me(x)+.04*Math.sin(S*.13),Le(.02,.05)+.06*x,Le(24,34)*U+10*x,0,2.6+3.5*(1-x),-2*x,Le(46,34)),""}],HURJET:["\u015Eafak ge\xE7i\u015Fi",G,(_,x,S,U,F)=>(Qe+=F*120,_.g.position.set(0,40+Math.sin(S*.6)*.3,0),_.g.rotation.set(-.03,0,-.35+.05*Math.sin(S*.5),"YXZ"),q(_,.45,S),Mt(Le(.25,.55)+1.1*x+.03*Math.sin(S*.17),Le(-.05,.04),Le(22,30)*U,0,41.5+2*(1-x),0,Le(44,32)),"")],HURKUS:["Pervane",G,(_,x,S,U,F)=>(pe(_,0),_.g.position.set(0,1.78,0),oe(_,1),T(_,Le(.15,1),F),Mt(Le(.05,.35)+1.7*x+.03*Math.sin(S*.2),Le(.04,.08),Le(10,15)*U+4*x,0,1.9+1.5*(1-x),Le(2.5,0),Le(48,34)),"")],KIZILELMA:["Deniz \xFCst\xFC",{gemi:0},(_,x,S,U,F)=>(Qe+=F*260,_.g.position.set(0,14+Math.sin(S*.7)*.25,0),_.g.rotation.set(-.02,0,.06*Math.sin(S*.45),"YXZ"),q(_,.5,S),Mt(Le(-.15,.35)+2.2*x,Le(-.06,.02)+.05*x,Le(22,30)*U+6*x,0,15+2*(1-x),0,Le(46,32)),"")],AKINCI:["Bulutlar\u0131n \xFCst\xFC",{...Ne.AKINCI,s:[-.85,.06,-.5],sc:"#ffa060",h:"#f0a878",t:"#1a2a5c",i:3},(_,x,S,U,F)=>(Qe+=F*60,pe(_,1,!0),_.g.position.set(0,Math.sin(S*.5)*.3,0),_.g.rotation.set(-.02,0,.05*Math.sin(S*.3),"YXZ"),T(_,1,F),Mt(Le(2.2,1.6)-1.2*x+.03*Math.sin(S*.1),Le(.02,.1)+.1*x,Le(22,34)*U+10*x,0,2+3*(1-x),0,Le(42,32)),"")],TB2:["G\xFCn bat\u0131m\u0131",{...Oe,y:-600,pist:0,dag:0},(_,x,S,U,F)=>(Qe+=F*36,z(_,30,S),_.g.position.set(0,Math.sin(S*.6)*.12,0),_.g.rotation.set(-.03,0,-.1+.05*Math.sin(S*.4),"YXZ"),_.n.Goz.rotation.y=.5*Math.sin(S*.5),Mt(Le(.4,.7)+1.6*x,Le(-.2,-.08)+.1*x,Le(11,17)*U+4*x,0,1.4*(1-x),Le(1.5,0),Le(46,34)),"")],ANKA3:["Y\u0131ld\u0131zlar\u0131n alt\u0131nda",ue,(_,x,S,U,F)=>(Qe+=F*180,_.g.position.set(0,Math.sin(S*.5)*.2,0),_.g.rotation.set(-.02,0,.04*Math.sin(S*.35),"YXZ"),_.alev&&q(_,.35,S),Mt(Le(.5,.9)+1.5*x,Le(-.45,-.22)+.2*x,Le(22,32)*U+8*x,0,2.5*(1-x),0,Le(46,34)),"")],AKSUNGUR:["Okyanus",O,(_,x,S,U,F)=>(Qe+=F*55,pe(_,1,!0),_.g.position.set(0,Math.sin(S*.5)*.25,0),_.g.rotation.set(-.02,0,.08+.05*Math.sin(S*.35),"YXZ"),T(_,1,F),Mt(Le(-1.9,-1.4)+1.2*x+.03*Math.sin(S*.12),Le(0,.08)+.06*x,Le(32,44)*U+10*x,0,2+3*(1-x),0,Le(42,32)),"")]},ot={KAAN:[["Kalk\u0131\u015F",G,(_,x,S,U,F)=>{oe(_,1-Me(ie(x,.02,.14)));let D=Me(ie(x,.14,.22)),K=Me(ie(x,.24,.3));q(_,D*.22+K*.78,S);let de=Gt(_,x,S,F,{y:2.3,vr:82,k0:.26,k1:.6,h:70,b:.19,mg:4.4,L:650});return d.position.set(0,_.g.position.y,-13),d.intensity=D*60+K*120,Mt(Te(x,[[0,.72],[.22,1.3],[.5,2.2],[.75,2.75],[1,3]]),Te(x,[[0,.05],[.5,.05],[1,.1]]),Te(x,[[0,16],[.22,21],[.6,27],[1,36]])*U,0,_.g.position.y-.4,0,34),x<.14?"Kanopi kapan\u0131yor":x<.25?"\u0130ki motor \xE7al\u0131\u015F\u0131yor":de.h<.5?"Art yak\u0131c\u0131yla kalk\u0131\u015F ko\u015Fusu, "+L(de.v):"Tak\u0131mlar g\xF6vdeye \xE7ekiliyor"}],["Kol u\xE7u\u015Fu",{t:"#0e3d86",h:"#9cc4e8",s:[.35,.7,.6],sc:"#fff6e6",i:4.2,z:2,a:"#7d98c0",b:"#f6f6f2",y:-700,f:8e-5,st:0,e:.9,hm:1.3,cir:.4},(_,x,S,U,F)=>{let D=re("KAAN");Qe+=F*230,q(_,.3,S),q(D,.3,S);let K=Te(x,[[.45,0],[.58,-.9],[.84,-.9],[.97,0]]),de=Me(ie(x,.04,.4)),ve=me(-46,-15,de),ye=me(-13,-2.6,de),ke=me(-70,-14,de),He=Math.cos(K),rt=Math.sin(K);return Ke+=F*K*80,_.g.position.set(0,Math.sin(S*.6)*.2,0),_.g.rotation.set(-.03,0,K,"YXZ"),D.g.position.set(ve*He-ye*rt,ve*rt+ye*He+Math.sin(S*.6+1)*.25,ke),D.g.rotation.set(-.03,0,K+.08*Math.sin(S*.9)*(1-de),"YXZ"),B(D,F),Mt(Te(x,[[0,2.75],[.4,2.4],[.65,1.9],[1,1.3]]),Te(x,[[0,.16],[.5,.26],[1,.12]]),Te(x,[[0,52],[.4,46],[1,56]])*U,-7,Te(x,[[.4,-1],[.6,4],[.9,4],[1,0]]),-8,34),x<.4?"Kanat adam\u0131 sa\u011Fdan yakla\u015F\u0131yor":x<.5?"\u0130kili kol d\xFCzeni":"Birlikte sola d\xF6n\xFC\u015F"}],["Silah yuvas\u0131",{},(_,x,S,U,F)=>{Qe+=F*260;let D=x,K=Te(D,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),de=Me(ie(D,.38,.48))*(1-Me(ie(D,.7,.78))),ve=Math.pow(ie(D,.84,1),2.2);_.g.position.set(0,Math.sin(S*.7)*.15,ve*190),_.g.rotation.set(-.04-.16*Me(ie(D,.84,.95)),0,K+Math.sin(S*.5)*.04,"YXZ"),Z(_,de);let ye=ie(D,.52,.7);return[["Gok",0],["Gok2",.18]].forEach(([ke,He])=>{let rt=_.n[ke],vt=rt.userData.p0,ut=Rt((ye-He)/(1-He));rt.position.y=vt.y-3.2*Me(ie(ut,0,.35))-ut*1.5,rt.position.z=vt.z+Math.pow(ie(ut,.28,1),2)*130}),q(_,.28+.72*Me(ie(D,.8,.9)),S),d.position.set(0,0,-13+ve*190),d.intensity=40+120*ie(D,.8,.9),Mt(Te(D,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(S*.15)*.03,Te(D,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),Te(D,[[0,30],[.45,25],[.7,27],[1,34]])*U,0,0,0,32),D<.38?"Ters u\xE7u\u015Fa d\xF6n\xFCyor":D<.74?"G\xF6vde i\xE7i silah yuvas\u0131 "+(de>.5?"a\xE7\u0131k, f\xFCzeler b\u0131rak\u0131ld\u0131":"a\xE7\u0131l\u0131yor"):"Art yak\u0131c\u0131 devrede"}],["Ses h\u0131z\u0131",{t:"#020b26",h:"#4f7fbf",s:[-.5,.25,.8],sc:"#ffe8c8",i:4,z:2,a:"#40567e",b:"#c9d6e8",y:-1500,f:5e-5,st:.6,e:.8,hm:1,cir:0},(_,x,S,U,F)=>{Qe+=F*560;let D=Te(x,[[0,.9],[.15,.97],[.33,1.02],[.45,1.12],[.92,1.8]]),K=Me(ie(D,.955,.99))*(1-Me(ie(D,1.03,1.1)));q(_,1,S),d.position.set(0,0,-13),d.intensity=160,_.g.position.set(0,Math.sin(S*.9)*.1,0),_.g.rotation.set(-.02,0,Math.PI*2*Me(ie(x,.62,.8)),"YXZ"),pt.visible=K>.01,pt.material.uniforms.uK.value=K,pt.position.set(0,0,1.2),pt.rotation.copy(_.g.rotation),Mt(Te(x,[[0,.45],[.3,1.1],[.5,1.9],[.75,2.6],[1,2.95]]),Te(x,[[0,.05],[.4,.12],[1,.17]]),Te(x,[[0,30],[.3,17],[.5,18],[1,34]])*U,0,0,0,32);let de=K*.12;return t.position.x+=Math.sin(S*47)*de,t.position.y+=Math.sin(S*53)*de,g.parla=xn(x,.3,.38)*.5,"Mach "+D.toFixed(2).replace(".",",")+(K>.3?", ses duvar\u0131nda buhar konisi":D>1.03?", sesten h\u0131zl\u0131":"")}]],HURJET:[["\u0130ki ki\u015Filik kokpit",{},(_,x,S,U,F)=>{Qe+=F*140,_.g.position.set(0,Math.sin(S*.7)*.08,0),_.g.rotation.set(-.02,0,.04*Math.sin(S*.4),"YXZ"),q(_,.3,S);let D=[[0,[3.4,.5,11],[0,.2,6]],[.33,[2.3,1.5,5.6],[0,.9,3.3]],[.66,[-2,1.9,1.3],[0,.95,2.1]],[1,[-6,3.4,-9],[0,.6,1]]],K=ve=>Te(x,D.map(ye=>[ye[0],ye[1][ve]])),de=ve=>Te(x,D.map(ye=>[ye[0],ye[2][ve]]));return rn(K(0)*U,K(1)*(U>1?1.2:1),K(2)*(U>1?1.25:1),de(0),de(1),de(2),40),x<.4?"\xD6nde \xF6\u011Frenci pilot":x<.72?"Arkada e\u011Fitmen, daha y\xFCksekte oturur":"Tek motor, art yak\u0131c\u0131l\u0131"}],["Dumanla sekiz",{},(_,x,S,U,F)=>{Qe+=F*20;let D=S*.62+x*5+.4;ae(D),_.g.quaternion.setFromRotationMatrix(H),be(D,_.g.position),ne(P,D),q(_,.35,S),d.position.copy(_.g.position).addScaledVector(W,-8),d.intensity=12;let K=Me(ie(x,.3,.62))*(1-.12*Me(ie(x,.8,1))),de=_.g.position,ve=me(34,U>1?265:168,K);return jt=K,rn(me(de.x+10,0,K)+Math.sin(S*.1)*2,me(de.y-5,-22,K),me(de.z+ve,ve,K),me(de.x,0,K),me(de.y,2,K),me(de.z,0,K),me(34,42,K)),K<.5?"K\u0131rm\u0131z\u0131 beyaz duman a\xE7\u0131ld\u0131":"G\xF6ky\xFCz\xFCne sekiz \xE7iziyor"}],["Takla",{t:"#1c4f9a",h:"#f2c79a",s:[.85,.25,.35],sc:"#ffdcb0",i:4,y:-260},(_,x,S,U,F)=>{let D=S*.5+x*4.2;return ce(D),_.g.quaternion.setFromRotationMatrix(H),_.g.position.copy(j),ne(A,D),q(_,.55,S),d.position.copy(j).addScaledVector(W,-8),d.intensity=20,rn(me(250,190,x)*U,me(40,95,x),me(150,-60,x),0,Se,0,40),"K\u0131rm\u0131z\u0131 beyaz takla, \xE7ap\u0131 "+Se*2+" metre"}],["Al\xE7ak ge\xE7i\u015F",Ge,(_,x,S,U,F)=>{let D,K,de=0,ve=0,ye=130;if(x<.4)D=-520+x/.4*520,K=16;else if(x<.56){let He=(x-.4)/.16*Math.PI/2;D=ye*Math.sin(He),K=16+ye*(1-Math.cos(He)),de=He}else D=ye,K=16+ye+(x-.56)*650,de=Math.PI/2,ve=Me(ie(x,.62,.94))*Math.PI*4;_.g.position.set(0,K,D),_.g.rotation.set(-de,0,ve,"YXZ"),q(_,x>.38?1:.35,S),d.position.copy(_.g.position).add(ge.set(0,0,-7).applyQuaternion(_.g.quaternion)),d.intensity=x>.38?130:30;let ke=_.g.position;return rn(38*U,2.2+Math.max(0,ke.y-120)*.9,48,ke.x,ke.y,ke.z,me(42,26,Me(ie(x,.5,1)))),x<.4?"Pistin 16 metre \xFCst\xFCnden ge\xE7i\u015F":x<.56?"Art yak\u0131c\u0131, dikine \xE7eki\u015F":"Dikine t\u0131rman\u0131rken tonoz"}]],HURKUS:[["Motor ve kalk\u0131\u015F",{},(_,x,S,U,F)=>{let D=x,K=ie(D,.24,.56),de=Me(ie(D,.07,.2)),ve=62*Math.pow(K,1.2);Qe+=F*ve+Math.max(0,D-(_.uu??D))*900*K,_.uu=D;let ye=Math.pow(ie(D,.56,1),1.5)*46,ke=Me(ie(D,.5,.6))*(.17-.05*ie(D,.8,1));return oe(_,1-Me(ie(D,0,.08))),_.g.position.set(0,1.78+ye+(K>0&&ye<.01?Math.sin(S*31)*.008:0),0),_.g.rotation.set(-ke,0,.03*Math.sin(S*.8)*ie(ye,2,20)-.22*Me(ie(D,.82,1)),"YXZ"),ye<.4&&(_.g.position.y+=Math.sin(ke)*.35),pe(_,Me(ie(D,.68,.84))),_.flap=.25*(1-Me(ie(D,.72,.86))),T(_,de,F),Mt(Te(D,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),Te(D,[[0,.05],[.5,.06],[.75,0],[1,-.02]]),Te(D,[[0,11.5],[.3,16],[.56,17],[1,21]])*U,0,1.5+ye*.985,0,36),D<.08?"Kanopi kapan\u0131yor":D<.24?de<.95?"Motor \xE7al\u0131\u015F\u0131yor":"Kalk\u0131\u015Fa haz\u0131r":ye<.3?"H\u0131z "+L(ve):"\u0130rtifa "+Math.round(ye)+" m"}],["Akrobasi",{y:-300,pist:0,s:[.7,.3,.5]},(_,x,S,U,F)=>{Qe+=F*75,T(_,1,F);let D=Math.PI*2*Me(ie(x,.08,.34)),K=ie(x,.42,.92)*Math.PI*2,de=40;_.g.position.set(0,de*(1-Math.cos(K))+Math.sin(S*.7)*.2,de*Math.sin(K)),_.g.rotation.set(-K,0,D,"YXZ");let ve=Me(ie(x,.34,.46)),ye=_.g.position;return Mt(me(Te(x,[[0,2.5],[.34,2]]),1.57,ve),me(.12,.08,ve),me(22,96,ve)*U,0,me(ye.y,de,ve),me(ye.z,0,ve),me(34,42,ve)),x<.36?"Tonoz: kanat\xE7\u0131klar tam a\xE7\u0131k":"Takla"}],["Roket at\u0131\u015F\u0131",{y:0,pist:0,s:[.6,.55,.45]},(_,x,S,U,F)=>{Q.visible=!0,Ie.visible=x<.6,a.uAtis.value=1,a.uKrater.value=Me(ie(x,.6,.7)),T(_,1,F);let D=Math.min(x,.55)*700,K=_.g.position;K.set(0,170-.311*D,-520+.95*D);let de=-.32;if(x>.55){let ke=x-.55;K.z+=ke*300,K.y+=ke*ke*900,de=me(-.32,.35,Me(ie(x,.55,.75)))}_.g.rotation.set(-de,0,0,"YXZ");let ve=ie(x,.42,.6);if(x>.42){_.n.CiritL.visible=_.n.CiritR.visible=!1;let ke=j.set(0,170-.311*294,-520+.95*294);for(let[He,rt]of[[0,2.2],[1,-2.2]]){let vt=ge.set(rt*(1-ve),me(ke.y-1,1,ve),me(ke.z,0,ve));nt(He,yt(rt,ke.y-1,ke.z),vt,"#e7e3dc",1,2.4,.55*(1-Me(ie(x,.8,1))))}d.position.set(0,me(ke.y,1,ve),me(ke.z,0,ve)),d.intensity=ve<1?60:0}ct(0,ge.set(0,0,0),ie(x,.6,.86),70),ct(1,j.set(7,0,4),ie(x,.62,.9),48),g.parla=xn(x,.6,.64)*.6;let ye=Me(ie(x,.45,.58));return rn(me(K.x-16*U,150*U,ye),me(K.y+5,26,ye),me(K.z-20*U,-70,ye),me(K.x,0,ye),me(K.y-2,8,ye),me(K.z+12,-20,ye),me(38,40,ye)),x<.42?"Hedefe dal\u0131\u015F":x<.6?"C\u0130R\u0130T roketleri ate\u015Flendi":"\u0130sabet"}],["\u0130ni\u015F",Oe,(_,x,S,U,F)=>{let D=fn(_,x,S,F,{y:1.78,va:42,H:30,td:.5,b:.12,mg:.35,L:500,on:4,gx:1.5});return T(_,1-.6*ie(x,.6,1),F),oe(_,Me(ie(x,.88,1))),Mt(Te(x,[[0,.3],[.5,.85],[1,1.7]]),Te(x,[[0,.03],[.5,.06],[1,.12]]),Te(x,[[0,26],[.5,17],[1,13]])*U,0,1.5+D.h*.95,0,36),D.yer?D.v>2?"Tekerlekler pistte, "+L(D.v):"Kanopi a\xE7\u0131l\u0131yor":"Flaplar ve tak\u0131mlar a\xE7\u0131k, "+Math.round(D.h)+" m"}]],KIZILELMA:[["Gemiden kalk\u0131\u015F",{},(_,x,S,U,F)=>{let D=x,K=ie(D,.14,.56),de=152*(1-Math.pow(K,1.9)),ve=ie(D,.56,1),ye=-de,ke=20+1.95,He=0,rt=de+1;if(rt<44){let ut=1-rt/44;ke+=5.2*ut*ut,He=Math.atan(10.4*ut/44)}ve>0&&(ye=ve*210+ve*ve*260,ke+=ve*48-11*Math.sin(Math.min(1,ve*3)*Math.PI)*.12,He=me(.235,.12,Me(ve))),_.g.position.set(8,ke,ye),_.g.rotation.set(-He,0,-.35*Me(ie(ve,.35,.8)),"YXZ"),pe(_,Me(ie(ve,.12,.42)),!0),_.flap=.3*(1-ve);let vt=.12+.88*Me(ie(D,.08,.2));if(q(_,vt,S),d.position.set(8,ke+.4,ye-9.5),d.intensity=vt*80,D<.36){let ut=Me(ie(D,0,.36));rn(8+me(13,-5,ut)*U,ke+me(1.4,3.4,ut)*U,ye+me(17,-21,ut)*U,8,ke+.3,ye+me(0,9,ut),38)}else{let ut=Me(ie(D,.36,.62)),At=Me(ie(D,.55,.7)),Kn=me(8-5*U,44,ut),zr=me(ke+3.4*U,31,ut),li=me(ye-21*U,34,ut),us=1+.45*ie(D,.8,1);rn(me(Kn,8+19*U*us,At),me(zr,ke+4,At),me(li,ye+17*U*us,At),8,me(ke,ke+.3,At),ye+me(9*(1-ut),0,At),me(38,36,ut))}return ve>0?"U\xE7u\u015F g\xFCvertesinden ayr\u0131ld\u0131":K>0?"Kalk\u0131\u015F ko\u015Fusu, "+Math.round(de)+" m kald\u0131":"TCG Anadolu g\xFCvertesi (temsili)"}],["KAAN ile kol u\xE7u\u015Fu",{z:1,a:"#073a52",b:"#eef3f5",y:-220,gemi:0,s:[.5,.6,.55],sc:"#fff2e0",t:"#1d5aa0",h:"#b9d4ea"},(_,x,S,U,F)=>{let D=re("KAAN");Qe+=F*210,q(_,.25,S),q(D,.3,S);let K=Me(ie(x,.05,.45));return _.g.position.set(me(-34,-17,K),me(-9,-1.5,K)+Math.sin(S*.7)*.2,me(-60,-11,K)),_.g.rotation.set(-.03,0,.25*Math.sin(Math.PI*ie(x,.1,.45)),"YXZ"),D.g.position.set(0,Math.sin(S*.6)*.2,0),D.g.rotation.set(-.03,0,.03*Math.sin(S*.5),"YXZ"),B(D,F),Mt(Te(x,[[0,2.8],[.45,2.6],[.75,3.5],[1,4.1]]),Te(x,[[0,.2],[.5,.3],[1,.14]]),Te(x,[[0,58],[.5,46],[1,44]])*U,-8,0,-5,34),x<.45?"Pilotlu KAAN\u2019\u0131n kanad\u0131na giriyor":"\u0130nsanl\u0131 ve insans\u0131z birlikte (temsili)"}],["Deniz \xFCst\xFCnde al\xE7ak u\xE7u\u015F",{z:1,a:"#04222f",b:"#e9ddd0",y:-12,gemi:0,s:[.7,.12,.55]},(_,x,S,U,F)=>(Qe+=F*300,q(_,.6,S),_.g.position.set(0,Math.sin(S*1.3)*.15,0),_.g.rotation.set(-.02,0,.05*Math.sin(S*.6),"YXZ"),nt(0,yt(0,-10.6,-80),yt(0,-10.9,-7),"#e6edf2",2.4,7,.38),nt(1,yt(3,-10.9,-60),yt(1.2,-11.1,-9),"#dfe7ee",1.4,4,.25),Mt(Te(x,[[0,.55],[.5,1.5],[1,2.6]]),Te(x,[[0,-.02],[.5,.03],[1,.08]]),Te(x,[[0,22],[.5,15],[1,26]])*U,0,-1,0,34),"Dalgalar\u0131n 12 metre \xFCst\xFCnde")],["Keskin d\xF6n\xFC\u015F",{z:2,a:"#2a3566",b:"#f3ab8c",y:-600,gemi:0,st:.3},(_,x,S,U,F)=>{Qe+=F*240;let D=Te(x,[[.15,0],[.3,-1.35],[.8,-1.35],[.95,0]]),K=Me(ie(x,.28,.38))*(1-Me(ie(x,.78,.9)));Ke+=F*K*120,_.g.position.set(0,Math.sin(S*.8)*.15,0),_.g.rotation.set(-.06-K*.12,0,D,"YXZ"),_.el=K*.28,q(_,.4+K*.6,S),_.g.updateMatrixWorld();for(let[de,ve]of[[0,1],[1,-1]]){let ye=_.g.localToWorld(j.set(5*ve,0,-4.4));nt(de,ge.copy(ye).add(te.set(0,0,-55)),ye,"#fff",.7,.8,.45*K)}return Mt(Te(x,[[0,2.9],[.3,2.6],[.7,2.1],[1,1.6]]),Te(x,[[0,.15],[.4,.35],[1,.2]]),Te(x,[[0,30],[.5,26],[1,32]])*U,0,0,0,34),K>.5?"Keskin d\xF6n\xFC\u015F, kanat u\xE7lar\u0131nda buhar":"Kanard y\xFCzeyleri burnu \xE7eviriyor"}]],AKINCI:[["Kalk\u0131\u015F",G,(_,x,S,U,F)=>{let D=Me(ie(x,0,.2));T(_,D,F);let K=Gt(_,x,S,F,{y:1.9,vr:55,k0:.2,k1:.62,h:40,b:.12,mg:2.4,L:420,geri:!0});return _.n.Goz.rotation.y=.5*Math.sin(S*.5),Mt(Te(x,[[0,.55],[.3,1.1],[.6,1.9],[1,2.6]]),Te(x,[[0,.08],[.6,.06],[1,.1]]),Te(x,[[0,24],[.4,28],[1,38]])*U,0,_.g.position.y,0,36),x<.2?"Pervaneler d\xF6n\xFCyor":K.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(K.v):"Tak\u0131mlar motor g\xF6vdelerine \xE7ekiliyor"}],["Rekor irtifa",{},(_,x,S,U,F)=>{let D=x;return Qe+=F*70,z(_,26,S),_.g.position.set(0,Math.sin(S*.5)*.25,0),_.g.rotation.set(-.035,0,.1*Math.sin(S*.22)+Te(D,[[.3,0],[.5,-.16],[.75,0]]),"YXZ"),_.n.Goz.rotation.y=1.3*Math.sin(S*.5),Ee.visible=!0,Ee.position.set(0,.1,5.2),Ee.material.uniforms.uI.value=Me(ie(D,.36,.5)),Mt(Te(D,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(S*.2),Te(D,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),Te(D,[[0,22],[.4,25],[.65,40],[1,26]])*U,0,.4,Te(D,[[.3,0],[.62,9],[1,0]]),32),(D>.36&&D<.8?"Radar \xF6n\xFCn\xFC tar\u0131yor \xB7 ":"")+"\u0130rtifa "+Math.round(me(9e3,13752,Me(ie(D,.05,.8)))).toLocaleString("tr-TR")+" m"+(D>.8?" (rekor)":"")}],["F\xFCze at\u0131\u015F\u0131",{y:-900},(_,x,S,U,F)=>{Qe+=F*70,z(_,26,S),_.g.position.set(0,Math.sin(S*.5)*.2,0),_.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),_.g.updateMatrixWorld();let D=_.n.Yuk0L,K=D.userData.p0,de=ie(x,.22,.4),ve=ie(x,.38,1);D.position.set(K.x,K.y-4.5*de*de-ve*8,K.z+Math.pow(ve,1.7)*1100);let ye=D.getWorldPosition(yt(0,0,0));if(ve>0){let He=D.parent.localToWorld(yt(K.x,K.y-4.5,K.z));nt(0,He,ye,"#e9e6e0",1.3,3,.5),d.position.copy(ye),d.intensity=70}let ke=Me(ie(x,.38,.62));return Mt(me(Te(x,[[0,2.2],[.3,1.4]]),3.02,ke),Te(x,[[0,.12],[.35,.04],[1,.1]]),me(Te(x,[[0,28],[.3,18]]),46,ke)*U,me(0,ye.x,ke),me(0,ye.y,ke),me(0,ye.z,ke),34),x<.22?"Kanat alt\u0131nda uzun menzilli f\xFCze":x<.4?"F\xFCze b\u0131rak\u0131ld\u0131":"Motoru ate\u015Flendi (temsili)"}],["Gece devriyesi",ue,(_,x,S,U,F)=>(Qe+=F*70,z(_,26,S),_.g.position.set(0,Math.sin(S*.5)*.2,0),_.g.rotation.set(-.03,0,.06*Math.sin(S*.25),"YXZ"),_.n.Goz.rotation.y=Math.sin(S*.3),Mt(me(-.6,-2.5,Me(x))+.02*Math.sin(S*.2),Te(x,[[0,.1],[.5,.22],[1,.08]]),Te(x,[[0,30],[.5,24],[1,32]])*U,0,.4,0,32),"U\xE7u\u015Fun "+Math.round(me(14,24,x))+". saati, \xE7akar \u0131\u015F\u0131klar yan\u0131yor")]],TB2:[["Kalk\u0131\u015F",Ge,(_,x,S,U,F)=>{let D=Me(ie(x,0,.16));T(_,D,F);let K=Gt(_,x,S,F,{y:.98,vr:34,k0:.16,k1:.55,h:30,b:.1,mg:.55,L:300,fl:.3});return Mt(Te(x,[[0,.9],[.3,1.4],[.6,2.2],[1,2.7]]),Te(x,[[0,.1],[.6,.08],[1,.14]]),Te(x,[[0,11],[.4,14],[1,22]])*U,0,_.g.position.y,0,36),x<.16?"\u0130tici pervane d\xF6n\xFCyor":K.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(K.v):"Yer kontrol istasyonundan y\xF6netiliyor"}],["Devriye",{},(_,x,S,U,F)=>ee(_,x*.4,S,U,F)],["Kamera g\xF6r\xFCnt\xFCs\xFC",{},(_,x,S,U,F)=>ee(_,.4+x*.46,S,U,F)],["\u0130ni\u015F",Oe,(_,x,S,U,F)=>{T(_,1-.7*ie(x,.6,1),F);let D=fn(_,x,S,F,{y:.98,va:30,H:24,td:.52,b:.1,mg:.55,L:300,on:1.5,gx:.55});return Mt(Te(x,[[0,.35],[.5,1],[1,2.1]]),Te(x,[[0,.05],[.5,.08],[1,.16]]),Te(x,[[0,15],[.5,11],[1,10]])*U,0,.7+D.h*.95,0,36),D.yer?"Pistte, "+L(D.v):"Otomatik ini\u015F, "+Math.round(D.h)+" m"}]],ANKA3:[["U\xE7an kanat",{t:"#123f86",h:"#a7c8e8",s:[.3,.8,.4],sc:"#fff4e4",i:4.2,z:2,a:"#6d88b2",b:"#f2f2ee",y:-650,f:1e-4,st:0,e:.85,hm:1.3,cir:.4},(_,x,S,U,F)=>(Qe+=F*120,_.g.position.set(0,Math.sin(S*.6)*.1,0),_.g.rotation.set(-.02,0,.3*Math.sin(x*Math.PI*2),"YXZ"),Z(_,0),Mt(me(-.4,2.7,Me(x)),Te(x,[[0,.45],[.5,1],[1,.35]]),Te(x,[[0,20],[.5,24],[1,19]])*U,0,0,0,34),x<.5?"Dikey kuyruk yok, y\xF6n\xFC arka kenardaki y\xFCzeyler verir":"Hava giri\u015Fi s\u0131rtta, a\u015Fa\u011F\u0131dan g\xF6r\xFCnmez")],["Radar dalgalar\u0131",{},(_,x,S,U,F)=>{let D=x;return Qe+=F*120,_.g.position.set(0,Math.sin(S*.6)*.1,0),_.g.rotation.set(-.02,0,.07*Math.sin(S*.35),"YXZ"),Z(_,0),_e.visible=!0,_e.material.uniforms.uI.value=Me(ie(D,.22,.38))*(1-Me(ie(D,.86,.97))),Mt(Te(D,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),Te(D,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),Te(D,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*U,0,0,Te(D,[[.3,0],[.6,7],[.85,5],[1,0]]),34),D<.25?"Gece, kuyruksuz g\xF6vde":"Radar dalgalar\u0131 yana sa\xE7\u0131l\u0131yor"}],["Al\xE7ak irtifa",{t:"#24407a",h:"#f0a060",s:[.8,.12,-.4],sc:"#ffb070",i:3.4,z:3,a:"#3a3a22",b:"#8c7a50",y:-55,f:4e-4,st:.1,e:.6,hm:.8,cir:.5,dag:1},(_,x,S,U,F)=>{Qe+=F*230;let D=.55*Math.sin(S*.9+x*6);return Ke+=F*D*80,_.g.position.set(0,Math.sin(S*.9)*1.2,0),_.g.rotation.set(-.02,0,D,"YXZ"),Mt(Te(x,[[0,2.8],[.5,2.3],[1,.5]]),Te(x,[[0,.06],[.5,.16],[1,.05]]),Te(x,[[0,22],[.5,18],[1,26]])*U,0,0,0,36),"Yere 55 metre: radar\u0131n alt\u0131nda"}],["\u0130\xE7 yuvadan bomba",{t:"#24497f",h:"#e9b98c",s:[.5,.4,.6],sc:"#ffd9b0",i:3.8,z:3,a:"#4a5030",b:"#a3956a",y:-420,f:25e-5,st:0,e:.7,hm:1.1,cir:.5,dag:1},(_,x,S,U,F)=>{let D=_.g.position;D.set(0,Math.sin(S*.6)*.1,x*500),_.g.rotation.set(-.02,0,0,"YXZ"),Z(_,Me(ie(x,.08,.18))*(1-Me(ie(x,.42,.52))));let K=_.n.Bomb,de=K.userData.p0,ve=ie(x,.2,.72);K.position.set(de.x,de.y-420*ve*ve,de.z-ve*40),K.rotation.x=ve*.5,_.g.updateMatrixWorld();let ye=K.getWorldPosition(yt(0,0,0)),ke=yt(0,-420,.72*500+de.z-40);ct(0,ke,ie(x,.72,.97),150),ct(1,yt(10,-420,ke.z+8),ie(x,.74,.99),100),g.parla=xn(x,.72,.76)*.5;let He=Me(ie(x,.3,.62)),rt=x<.72?ye:ke;return rn(me(D.x+16*U,60*U,He),me(D.y+3,D.y-80,He),me(D.z-6,D.z-60,He),me(D.x,rt.x,He),me(D.y,rt.y,He),me(D.z,rt.z,He),me(34,30,He)),x<.2?"G\xF6vde i\xE7i yuva a\xE7\u0131l\u0131yor":x<.72?"Bomba d\xFC\u015F\xFCyor":"Hedef vuruldu"}]],AKSUNGUR:[["Kalk\u0131\u015F",G,(_,x,S,U,F)=>{let D=Me(ie(x,0,.2));T(_,D,F);let K=Gt(_,x,S,F,{y:1.8,vr:48,k0:.2,k1:.62,h:40,b:.1,mg:3.1,L:420,geri:!0});return _.n.Goz.rotation.y=.4*Math.sin(S*.5),Mt(Te(x,[[0,.6],[.3,1.1],[.6,1.9],[1,2.6]]),Te(x,[[0,.1],[.6,.07],[1,.12]]),Te(x,[[0,26],[.4,30],[1,40]])*U,0,_.g.position.y,0,36),x<.2?"\u0130ki dizel motor \xE7al\u0131\u015F\u0131yor":K.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(K.v):"Tak\u0131mlar kiri\u015Flere \xE7ekiliyor"}],["50 saat",{},(_,x,S,U,F)=>{let D=x;Qe+=F*55,z(_,26,S);let K=Rt(D*1.12-.05)*50,de=(K+8)%24,ve=(de-6)/12*Math.PI,ye=Math.sin(ve)*.95;_.g.position.set(0,Math.sin(S*.5)*.2,0),_.g.rotation.set(-.03,0,.08*Math.sin(S*.25),"YXZ"),_.n.Goz.rotation.y=Math.sin(S*.4);let ke=1;for(;ke<Re.length-1&&ye>Re[ke][0];)ke++;let He=Re[ke-1],rt=Re[ke],vt=Rt((ye-He[0])/(rt[0]-He[0]));n.uTop.value.set(He[1]).lerp(St.set(rt[1]),vt),n.uHor.value.set(He[2]).lerp(St.set(rt[2]),vt),vn.set(He[3]).lerp(St.set(rt[3]),vt);let ut=ye<-.05;Lt=ut,On.set(Math.cos(ve)*.8*(ut?-1:1),ut?.5:Math.max(ye,.03),.55).normalize(),n.uSunC.value.copy(vn).multiplyScalar(ut?.25:1),h.color.copy(vn),h.intensity=me(He[4],rt[4],vt),r.visible=!0,r.material.uniforms.uI.value=me(He[5],rt[5],vt),u.color.copy(n.uTop.value).lerp(St.set("#fff"),.2),u.intensity=me(.45,1.1,Rt(ye+.4));for(let At of m)At.envMapIntensity=At.userData.e*me(.22,.65,Rt(ye*2+.5));return a.uA.value.set("#052a3c").multiplyScalar(me(.15,1,Rt(ye*2+.5))),a.uB.value.set("#e8eef0").multiplyScalar(me(.1,1,Rt(ye*2+.5))),Mt(me(.75,-.65,Me(D))+.02*Math.sin(S*.2),Te(D,[[0,.1],[.5,.24],[1,.06]]),Te(D,[[0,29],[.5,32],[1,26]])*U,0,.5,-.5,32),"U\xE7u\u015Fun "+Math.round(K)+". saati, yerel saat "+String(Math.floor(de)).padStart(2,"0")+".00"}],["Denizalt\u0131 arama",{...O,y:-300,s:[.3,.5,-.7],t:"#3d5a7a",h:"#c4ccd2",sc:"#f2f0ea",i:3},(_,x,S,U,F)=>{z(_,26,S);let D=_.g.position;D.set(0,Math.sin(S*.5)*.2,x*700-150),_.g.rotation.set(-.03,0,.05*Math.sin(S*.3),"YXZ"),_.g.updateMatrixWorld();let K=_.n.SonoL,de=yt(K.userData.p0.x,-1,.15*700-150+K.userData.p0.z),ve=ie(x,.15,.55);K.visible=x<.15,it.visible=x>=.15&&ve<1;let ye=it.position.set(de.x,de.y-299*(1-Math.pow(1-ve,1.7)),de.z+18*ve);it.children[1].visible=ve>.08;let ke=Math.max(0,(x-.55)*42);ct(0,yt(ye.x,-300,ye.z),ie(x,.55,.66),16,1),a.uHalka.value.set(ye.x,ye.z,x>.55?ke:0),a.uDz.value=Me(ie(x,.72,.92));let He=Me(ie(x,.12,.3)),rt=Me(ie(x,.5,.7)),vt=yt(me(D.x,ye.x,He),me(D.y,ye.y,He),me(D.z,ye.z,He));return rt>0&&(vt.y=me(vt.y,-300,rt),vt.x+=20*rt,vt.z-=20*rt),rn(vt.x+me(me(24,-14,He),60,rt)*U,vt.y+me(me(6,8,He),150,rt),vt.z+me(me(-26,22,He),-160,rt)*U,vt.x,vt.y,vt.z,me(36,42,rt)),x<.15?"Sonar \u015Famand\u0131ras\u0131 b\u0131rak\u0131l\u0131yor":x<.55?"Para\u015F\xFCtle denize iniyor":x<.72?"Sonar suyun alt\u0131n\u0131 dinliyor":"Denizalt\u0131 izi bulundu (temsili)"}],["Hedef tekne",{...O,s:[.6,.35,.6],t:"#1d4f8e",h:"#e7c6a0",sc:"#ffe2bc"},(_,x,S,U,F)=>{z(_,26,S);let D=_.g.position;D.set(0,Math.sin(S*.5)*.2,x*400-180),_.g.rotation.set(-.03,0,.04*Math.sin(S*.3),"YXZ"),_.g.updateMatrixWorld();let K=yt(30,-260,520-x*60);Tt.visible=x<.57,Tt.position.copy(K),Tt.rotation.y=Math.PI,nt(1,yt(K.x,-259.5,K.z+70),yt(K.x,-259.6,K.z+12),"#eef3f5",1.6,5,.3*(x<.57?1:0));let de=_.n.Mam0L,ve=de.userData.p0,ye=ie(x,.25,.56),ke=de.parent.localToWorld(yt(ve.x,ve.y,ve.z));x>=.25&&(de.visible=!1);let He=yt(0,0,0);if(x>.25){let At=yt(ve.x*1,-.6,-80+ve.z);He.set(me(At.x,K.x,ye),me(At.y,K.y+2,Math.pow(ye,1.4)),me(At.z,K.z,ye)),nt(0,At,He,"#e7e3dc",1,2.2,.5*(1-Me(ie(x,.75,1)))),ye<1&&(d.position.copy(He),d.intensity=60)}ct(0,K,ie(x,.56,.86),60),ct(1,yt(K.x+6,-260,K.z-4),ie(x,.57,.9),55,1),g.parla=xn(x,.56,.6)*.5;let rt=Me(ie(x,.22,.4)),vt=Me(ie(x,.5,.62)),ut=x<.25?D:He.y?He:K;if(x<.25)Mt(2.3,.12,36*U,D.x,D.y,D.z,34);else{let At=Me(ie(x,.25,.32)),Kn=j.copy(He).lerp(K,.82);rn(me(D.x+30,K.x+90*U,At),me(D.y+10,K.y+28,At),me(D.z-40,K.z+80,At),me(D.x,Kn.x,At),me(D.y,Kn.y,At),me(D.z,Kn.z,At),me(34,46,At))}return x<.25?"Hedef tekne tespit edildi":x<.56?"Ak\u0131ll\u0131 m\xFChimmat yolda":"\u0130sabet"}]]},lt=i?40:72,mt=new Ko().copy(new en(1,1));mt.instanceCount=lt;{let _=new Float32Array(lt*4),x=new Float32Array(lt),S=Mn(31);for(let U=0;U<lt;U++)_[U*4]=(S()-.5)*1800,_[U*4+1]=-90+S()*230,_[U*4+2]=(S()-.5)*3600,_[U*4+3]=60+S()*130,x[U]=S();mt.setAttribute("o",new jn(_,4)),mt.setAttribute("r",new jn(x,1))}let dt={uSh:{value:yt(0,0,0)},uL:{value:1},uSunC:n.uSunC,uHor:n.uHor,uTop:n.uTop,uT:n.uT},ht=new je(mt,new xt({transparent:!0,depthWrite:!1,uniforms:dt,vertexShader:`attribute vec4 o;attribute float r;uniform vec3 uSh;varying vec2 v;varying float a,sd;
      void main(){vec3 c=o.xyz;c.x=mod(c.x-uSh.x+900.,1800.)-900.;c.z=mod(c.z-uSh.z+1800.,3600.)-1800.;c.y+=uSh.y;float s=o.w;
      vec4 m=modelViewMatrix*vec4(c,1.);m.xy+=position.xy*s*vec2(1.7,1.);v=uv;sd=r;float d=-m.z;
      a=smoothstep(s*.25,s*1.2,d)*smoothstep(1800.,1100.,abs(c.z))*smoothstep(900.,600.,abs(c.x))*smoothstep(s*.45+18.,s*.8+40.,length(c));gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying float a,sd;uniform vec3 uSunC,uHor,uTop;uniform float uL,uT;${Ps}
      void main(){vec2 q=v*2.-1.;float n=fb(q*1.6+sd*17.+vec2(uT*.01,0.))*.62+fb(q*4.2+sd*5.)*.38;float d=length(q*vec2(1.,1.25)-vec2(0.,.1));
      float al=smoothstep(1.,.3,d+(n-.5)*1.05)*a*.8;if(al<.01)discard;float lit=clamp(.45+q.y*.5+(n-.5)*.7,0.,1.);
      vec3 c=mix(uHor*.62+uTop*.1,uSunC*1.05+uTop*.06,lit)*uL;gl_FragColor=vec4(c,al);}`}));ht.frustumCulled=!1,ht.renderOrder=1,ht.visible=!1,e.add(ht);let Nt=ri({gear:!0,tanks:!1,bombs:!1,flame:!0});Nt.visible=!1,e.add(Nt);let En=xi("#0b0b0d"),Yt={uEye:{value:yt(0,0,0)},uCx:{value:new Ue},uL:{value:1},uBg:{value:En},uYan:{value:1}},Tn=new je(new Mr(160,96).rotateX(-Math.PI/2),new xt({uniforms:Yt,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec3 uEye,uBg;uniform vec2 uCx;uniform float uL,uYan;${Ps}
      void main(){vec2 p=w.xz,d=p-uCx;float r=length(d);vec3 v=normalize(uEye-w);
      vec3 b=vec3(.10,.104,.112)*(.62+.38*n2(p*.3))*(.9+.1*n2(p*2.7))*(.94+.06*n2(p*13.));
      vec2 g=abs(fract(p/6.)-.5)*6.;float fw=.02+length(uEye-w)*.0016;b*=1.-.38*smoothstep(fw+.03,.0,min(g.x,g.y));
      float tr=abs(length(d)-15.);b=mix(b,vec3(.30,.24,.12),smoothstep(.09+fw,.02,tr)*.9);b*=1.+.18*step(r,15.);
      float pool=exp(-r*r/(2.*20.*20.))+.25*exp(-r*r/(2.*55.*55.));
      vec3 R=reflect(-v,vec3(0.,1.,0.));vec2 q=p+R.xz*(18./max(R.y,.06))-uCx;float s=0.;
      for(int i=-1;i<=1;i++){float x=q.x-float(i)*7.5;s+=smoothstep(1.7,.35,abs(x))*smoothstep(28.,21.,abs(q.y));}
      float fr=.05+.55*pow(1.-max(v.y,0.),4.);float bl=.55+.45*n2(p*1.3);
      vec3 c=b*(.12+1.25*pool)*uL+vec3(1.,.94,.84)*s*fr*bl*uL*uYan;
      gl_FragColor=vec4(mix(c,uBg,smoothstep(38.,130.,r)),1.);}`}));Tn.renderOrder=-8,Tn.visible=!1,e.add(Tn);let Dt=new Et;for(let _ of[-7.5,0,7.5]){let x=new je(new Rn(1.1,.2,46),new Ut({color:xi("#fff1dc").multiplyScalar(6)}));x.position.set(_,18,0),Dt.add(x)}Dt.visible=!1,e.add(Dt);let gt=["F16",...Wn],Is=44,Ot=_=>_==="F16"?Nt:M[_]?.g,oi={},Ds=_=>{let x=Ot(_);if(_!=="F16"){let S=M[_];E(S),S.ail=S.flap=S.el=S.rud=0,_!=="TB2"&&pe(S,0,_==="AKINCI"||_==="AKSUNGUR"),S.alev&&q(S,0,0),S.disc.forEach(U=>U.visible=!1)}else Nt.burn(0,0);x.position.set(0,0,0),x.rotation.set(0,0,0,"YXZ"),x.updateMatrixWorld(!0)},Yn=_=>{if(oi[_])return oi[_];Ds(_);let x=Ot(_),S=new Dn;x.traverse(D=>{D.isMesh&&D.visible&&!D.material.uniforms&&S.expandByObject(D,!1)});let U=_==="F16"?[9.96,15.06]:M[_].r.userData.a,F=Math.max(U[0],U[1])*.5;return oi[_]={y:-S.min.y,R:F,c:yt(0,(S.max.y+S.min.y)/2,(S.min.z+S.max.z)/2)}},Nr="",Kt=yt(0,0,0),wi=yt(0,0,0),Ri=yt(0,0,0),Pn=_=>{if(Je!=="vit"+_){Je="vit"+_,Nr=_;for(let x of[...Wn,"ANADOLU"])M[x]&&(M[x].g.visible=!1);for(let x in p)p[x].g.visible=!1;for(let x of[P,A,Ee,_e,Q,pt,Tt,it,ht,...we,...Be])x.visible=!1;s.visible=l.visible=c.visible=r.visible=!1,e.background=En,Tn.visible=!0,Dt.visible=!1,Nt.visible=!1,g.mode=g.kilit=g.uzak=g.parla=0,jt=0,Ke=Qe=0,v.visible=!0,v.position.y=.015,v.material.opacity=.7,h.color.set("#fff1de"),u.color.set("#9aa6b8"),u.groundColor.set("#2a2622"),f.color.set("#9cb8ff"),d.color.set("#ffd9a8"),d.intensity=0;for(let x of m)x.envMapIntensity=x.userData.e*1.05;if(_&&_!=="*"){let x=Ot(_);x&&(Ds(_),x.visible=!0)}}},Us=(_,x,S,U)=>{h.intensity=3.4*x,f.intensity=2.2*S,u.intensity=.32*Math.max(x,.15),Yt.uL.value=U,Yt.uYan.value=U,h.target.position.copy(_),h.position.copy(_).add(Kt.set(9,20,15)),f.position.set(_.x-12,_.y+7,_.z-16),v.position.x=_.x,v.position.z=_.z,Yt.uCx.value.set(_.x,_.z),Tn.position.set(_.x,0,_.z),Dt.position.set(_.x,0,_.z),Yt.uEye.value.copy(t.position)},kr=(_,x)=>_<x?0:_<x+.03?1:_<x+.06?.12:_<x+.1?.9:_<x+.13?.3:1,Ca=(_,x,S)=>{!_||!S||se(_,.32*S*Math.sin(x*2.1),.35*S*(.5+.5*Math.sin(x*.8)),.26*S*Math.sin(x*1.6+1),.3*S*Math.sin(x*1.2+2))},Yh=_=>{let x=_%1.3<.07||(_+.22)%1.3<.06?Lt?9:5:.15;for(let S of b)S.emissiveIntensity=x;for(let S of y)S.emissiveIntensity=Lt?1.8:.15},Kh=(_,x,S,U,F,D,K,de)=>{t.up.set(0,1,0),t.position.set(_.x+Math.sin(x)*Math.cos(S)*U,Math.max(.45,_.y+Math.sin(S)*U),_.z+Math.cos(x)*Math.cos(S)*U),t.lookAt(_),t.fov=F,t.setViewOffset(de,1,-D*de,K,de,1)},vl={};g.secim=(_,x,S,U)=>{Pn("*");let F=Math.round(_),D=S<1;gt.forEach((vt,ut)=>{let At=Ot(vt);if(!At)return;if(!(Math.abs(ut-_)<1.25)){At.visible=!1;return}let zr=Yn(vt);if(At.visible=!0,vl[vt]=(vl[vt]??0)+(ut===F?U*.2:0),At.position.set(ut*Is,zr.y,0),At.rotation.set(0,.5+vl[vt],0,"YXZ"),vt==="F16")Nt.burn(0,x);else{let li=M[vt];li.prop.length&&T(li,0,U),li.n.Goz&&(li.n.Goz.rotation.y=.5*Math.sin(x*.6+ut))}});let K=Rt(Math.floor(_),0,gt.length-1),de=Math.min(K+1,gt.length-1),ve=_-K,ye=vt=>Ot(vt)?Yn(vt):{R:7.5,c:yt(0,0,0),y:2},ke=ye(gt[K]),He=ye(gt[de]),rt=me(ke.R,He.R,ve);return Ri.set(_*Is,me(ke.c.y+ke.y,He.c.y+He.y,ve)*.85,0),Kh(Ri,.62+.06*Math.sin(x*.17),.12+.02*Math.sin(x*.23),rt*(D?3.3:2.05)+2,D?40:30,D?0:.13,D?.2:.16,S),Us(Ri,1,1,1),Yh(x),Lt=0,0};let Pa={},xl={},np=(_,x)=>{if(Pa[_])return Pa[_];Ds(_);let S=M[_],U=Yn(_);return S.g.updateMatrixWorld(!0),Pa[_]=x.map(D=>{let K;if(Array.isArray(D[3]))K=yt(...D[3]);else{let ke=S.n[D[3]],He=new Dn;ke.traverse(rt=>{rt.isMesh&&He.expandByObject(rt,!1)}),K=He.isEmpty()?ke.getWorldPosition(yt(0,0,0)):He.getCenter(yt(0,0,0))}let de=K.clone().sub(U.c),ve=Math.atan2(de.x,de.z);Math.abs(de.x)<U.R*.3&&(ve+=de.z>0?.75:-.75);let ye=de.y<-.4?-.12:de.y>.4?.42:.16;return{L:K,az:ve,el:ye,T:U.c.clone().lerp(K,.5)}})},ip=(_,x)=>{if(xl[_])return xl[_];let S=Yn(_),U=S.c,F=np(_,x),D=[[0,[.85,.12,3.3,30,0,U.x,U.y,U.z]],[.9,[1,.14,3.4,30,0,U.x,U.y,U.z]],[1.55,[-1.3,.14,3.25,30,.17,U.x,U.y,U.z]],[2.3,[-1.6,.1,3.1,30,.17,U.x,U.y,U.z]],[2.8,[-2.75,.05,1.15,42,0,U.x,U.y,U.z-S.R*.3]]],K=-2.75,de=ke=>{for(;ke-K>Math.PI;)ke-=Math.PI*2;for(;ke-K<-Math.PI;)ke+=Math.PI*2;return K=ke,ke},ve=st.muh;D.push([ve,[de(F[0].az),F[0].el,2.3,30,.15,...F[0].T.toArray()]]),F.forEach((ke,He)=>{let rt=de(ke.az);D.push([ve+.35+He*.7,[rt,ke.el,1.75,30,.15,...ke.T.toArray()]],[ve+.6+He*.7,[rt+.08,ke.el,1.7,30,.15,...ke.T.toArray()]])});let ye=de(-1.55);return D.push([st.ozl+.25,[ye,.09,3.3,30,.2,U.x,U.y,U.z]],[st.ozl+1.1,[ye+.15,.11,3.2,30,.2,U.x,U.y,U.z]],[st.son+.25,[de(.6),.04,2.9,32,0,U.x,U.y*.9,U.z]],[st.END,[de(.8),.08,2.8,32,0,U.x,U.y*.9,U.z]]),xl[_]=D},by=-1;g.site=(_,x,S,U,F,D)=>{let K=Rt(S-_t,0,.1),de=U<1,ve=1-Me(ie(Math.abs(x-st.gir),.01,.08));for(let Nn=0;Nn<=4;Nn++)ve=Math.max(ve,1-Me(ie(Math.abs(x-(st.g0+Nn*st.gl)),.01,.08)));if(g.bulut=ve,g.hs=-1,g.ofs=de?0:.05,x<st.gir){g.yer="giris",g.ofs=0,fe=F;let Nn=Zh(Wn.indexOf(_),tt[_],"gir"+_,Rt(x/st.gir),S,U,0);return t.setViewOffset(U,1,0,de?.08:0,U,1),Nn}if(x>=st.g0&&x<st.g1){g.yer="gorev";let Nn=Math.min(3,Math.floor((x-st.g0)/st.gl)),rp=(x-st.g0)/st.gl-Nn,ap=g.kare(Wn.indexOf(_),(Nn+rp)/4,S,U);return g.fade=g.uzak,ap}_t=S,g.yer="vitrin",g.fade=0,Pn(_);let ye=M[_],ke=Yn(_),He=ye.g,rt=Wn.indexOf(_);g.prep(rt);let vt=ip(_,D),ut=sn(x,vt),At=Ri.set(ut[5],ut[6],ut[7]);He.position.set(0,ke.y,0),He.rotation.set(0,0,0,"YXZ"),He.updateMatrixWorld(!0),At.y+=ke.y;let Kn=x<st.g0?Me(ie(x,2.35,2.8)):0,zr=de?0:ut[4];Kh(At,ut[0]+.02*Math.sin(S*.21),ut[1]+.012*Math.sin(S*.27),ut[2]*ke.R*(de?1.55:1),ut[3]+(de?12:0),zr,de?x<st.muh?.14:.2:-.02-.1*(1-Me(ie(x,.5,1.3))),U),Kn>0&&(t.position.y+=Kn*ke.R*.5,t.fov+=Kn*14);let li=x<.6?F:9;Us(At,kr(li,.12),kr(li,.34),kr(li,.5));let us=Me(ie(x,st.son-.1,st.son+.5)),sp=x<1.2?Me(ie(li,.6,.9))*(1-ie(x,.7,1.2)):us;if(ye.ail=ye.flap=ye.el=ye.rud=0,se(ye,0,0,0,0),Ca(ye,S,sp),ye.n.Canopy&&oe(ye,1-us),ye.alev){let Nn=Math.max(us*.3,Kn*.9);q(ye,Nn,S)}ye.prop.length&&T(ye,Math.max(us,Kn),K),ye.n.Goz&&(ye.n.Goz.rotation.y=.6*Math.sin(S*.5));let $h=D.findIndex(Nn=>Nn[3]==="DoorL");if(ye.n.DoorL&&$h>=0){let Nn=1-Math.abs(x-(st.muh+.45+$h*.7))/.55;Z(ye,Me(Rt(Nn*1.8)))}return x>=st.muh-.1&&x<st.ozl&&(g.hs=Rt(Math.round((x-st.muh-.45)/.7),0,3)),Yh(S),Lt=0,0},g.nokta=(_,x,S,U)=>{let F=Pa[_]?.[x];if(!F)return[-99,-99,!1];let D=M[_].g;Kt.copy(F.L),D.localToWorld(Kt);let K=wi.copy(t.position);D.worldToLocal(K);let de=Yn(_),ve=K.sub(de.c).normalize().dot(Ri.copy(F.L).sub(de.c).normalize())>-.1;return Kt.project(t),[(Kt.x*.5+.5)*S,(-Kt.y*.5+.5)*U,ve]},g.bolum=4,g.kare=(_,x,S,U)=>{let F=Wn[_],D=ot[F],K=x*D.length,de=Math.min(D.length-1,Math.floor(K)),ve=K-de;return g.sah=`${de+1}/${D.length} \xB7 ${D[de][0]}`,Zh(_,D[de],F+de,ve,S,U,1)};let Zh=(_,x,S,U,F,D,K)=>{let de=Rt(F-_t,0,.1);_t=F;let ve=Wn[_],ye=M[ve];g.prep(_),Je!==S&&(ai(ve,x[1]),Je=S,g.mode=g.kilit=g.uzak=g.parla=0),g.hud=x[2](ye,U,F,D<1?1.75:1,de),B(ye,de);let ke=ye.g.position;n.uT.value=F,n.uSun.value.copy(On),a.uOff.value.set(Ke,Qe),a.uEye.value.copy(t.position),s.position.copy(t.position),r.position.copy(t.position),l.position.x=t.position.x,l.position.z=t.position.z;let He=ve==="TB2"&&Q.visible&&!ye.g.visible;h.target.position.copy(He?ge.set(0,0,0):ke),h.position.copy(h.target.position).addScaledVector(On,70),v.position.x=ke.x,v.position.z=ke.z,c.position.x=t.position.x,c.position.z=t.position.z;for(let ut of we)ut.visible&&ut.quaternion.copy(t.quaternion);let rt=F%1.3<.07||(F+.22)%1.3<.06?Lt?9:5:.15;for(let ut of b)ut.emissiveIntensity=rt;for(let ut of y)ut.emissiveIntensity=Lt?1.8:.15;ht.visible=!g.mode&&Je!=="",dt.uSh.value.set(Ke,Math.max(0,l.position.y+210),Qe),dt.uL.value=Lt?.22:Math.min(1,h.intensity/3.5);let vt=D<1;return t.setViewOffset(D,1,vt?0:-(g.ofs??.15)*D*(1-.35*jt),vt?.17:-.02,D,1),g.fade=K?g.uzak:0,g.parla||0};return g.yenile=()=>{Je=""},g}var Bh=[{t:"GBU-31",n:"GBU-31 JDAM",k:"HASSAS G\xDCD\xDCM K\u0130TL\u0130 BOMBA",d:"Standart 925 kg s\u0131n\u0131f\u0131 Mk 84 g\xF6vdesine tak\u0131lan kuyruk kiti, serbest d\xFC\u015Fen bombay\u0131 g\xFCd\xFCml\xFC m\xFChimmata \xE7evirir. B\u0131rak\u0131ld\u0131ktan sonra koordinata kendi y\xF6nelir; gece, bulut ve toz etkilemez.",s:[["Kapasite","2 adet"],["A\u011F\u0131rl\u0131k","\u2248 925 kg"],["G\xFCd\xFCm","GPS / INS"],["Menzil","\u2248 28 km"]]},{t:"AIM-120",n:"AIM-120 AMRAAM",k:"G\xD6R\xDC\u015E \xD6TES\u0130 HAVA-HAVA F\xDCZES\u0130",d:"Kendi radar\u0131n\u0131 ta\u015F\u0131r. Son a\u015Famada hedefi kendisi izledi\u011Fi i\xE7in pilot at\u0131\u015Ftan sonra d\xF6n\xFCp uzakla\u015Fabilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 160 kg"],["G\xFCd\xFCm","Aktif radar"],["H\u0131z","\u2248 Mach 4"]]},{t:"AIM-9X",n:"AIM-9X Sidewinder",k:"KISA MENZ\u0130L, ISI G\xDCD\xDCML\xDC",d:"Yak\u0131n hava muharebesi i\xE7in. K\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFCleyici ba\u015Fl\u0131\u011F\u0131 kaska ba\u011Fl\u0131 ni\u015Fang\xE2hla \xE7al\u0131\u015F\u0131r; pilot ba\u015F\u0131n\u0131 \xE7evirip bakt\u0131\u011F\u0131 hedefe kilitlenebilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 85 kg"],["G\xFCd\xFCm","K\u0131z\u0131l\xF6tesi"],["Uzunluk","3,02 m"]]},{t:"M61A1",n:"M61A1 Vulcan",k:"G\xD6VDE \u0130\xC7\u0130 20 MM TOP",d:"Kokpitin hemen arkas\u0131nda, sol tarafa g\xF6m\xFCl\xFC alt\u0131 namlulu d\xF6ner top. Namlular s\u0131rayla ate\u015Flendi\u011Fi i\xE7in y\xFCksek at\u0131\u015F h\u0131z\u0131nda bile a\u015F\u0131r\u0131 \u0131s\u0131nmaz.",s:[["Mermi","511 adet"],["At\u0131\u015F h\u0131z\u0131","6.000 / dk"],["Kalibre","20 mm"],["Namlu","6, d\xF6ner"]]}],hl=[{t:"S-01",n:"G\xF6vdeyle kayna\u015Fan kanat",b:"40\xB0 ok a\xE7\u0131s\u0131",d:"Kanat g\xF6vdeye keskin bir k\xF6\u015Feyle de\u011Fil, yumu\u015Fak bir ge\xE7i\u015Fle ba\u011Flan\u0131r. \xD6ne uzanan strake\u2019ler y\xFCksek h\xFCcum a\xE7\u0131s\u0131nda girdap \xFCretir, bu girdaplar kanat \xFCst\xFCndeki ak\u0131\u015F\u0131 tutar. Sonu\xE7: dar d\xF6n\xFC\u015Fte fazladan ta\u015F\u0131ma."},{t:"S-02",n:"Kabarc\u0131k kanopi",b:"360\xB0 g\xF6r\xFC\u015F",d:"Pilotun \xF6n\xFCn\xFC kesen bir \xE7er\xE7eve yok. Koltuk 30\xB0 geriye yat\u0131k, kumanda kolu sa\u011F yan konsolda. \u0130kisi birlikte pilotun 9 g alt\u0131nda bilincini ve kontrol\xFCn\xFC korumas\u0131na yard\u0131m eder."},{t:"S-03",n:"Kar\u0131n alt\u0131 hava al\u0131\u011F\u0131",b:"Sabit geometri",d:"Al\u0131k g\xF6vdenin alt\u0131nda oldu\u011Fu i\xE7in burun yukar\u0131 kalkt\u0131\u011F\u0131nda bile motor d\xFCzg\xFCn hava al\u0131r. Hareketli par\xE7as\u0131 olmad\u0131\u011F\u0131 i\xE7in hafiftir ve bak\u0131m\u0131 kolayd\u0131r."},{t:"S-04",n:"Tek motor, art yak\u0131c\u0131",b:"131 kN itki",d:"F110-GE-129 turbofan, hafif y\xFCkl\xFC bir F-16\u2019y\u0131 kendi a\u011F\u0131rl\u0131\u011F\u0131ndan fazla itkiyle iter. A\xE7\u0131l\u0131p kapanan l\xFCle, art yak\u0131c\u0131 devreye girince geni\u015Fler."}],ul=[{t:"KAAN",k:"Pilotlu \xB7 5. nesil sava\u015F u\xE7a\u011F\u0131",d:"TUSA\u015E\u2019\u0131n geli\u015Ftirdi\u011Fi \xE7ift motorlu sava\u015F u\xE7a\u011F\u0131. F\xFCzelerini g\xF6vde i\xE7inde ta\u015F\u0131r; kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in radarda daha az iz b\u0131rak\u0131r.",s:[["\u0130lk u\xE7u\u015F","\u015Eubat 2024"],["Azami h\u0131z","Mach 1,8"],["Uzunluk","\u2248 21 m"]]},{t:"H\xDCRJET",k:"Pilotlu \xB7 Jet e\u011Fitim u\xE7a\u011F\u0131",d:"Pilot adaylar\u0131n\u0131 F-16 ve KAAN\u2019a haz\u0131rlamak i\xE7in tasarlanan, sesten h\u0131zl\u0131 ve iki ki\u015Filik jet. Hafif taarruz g\xF6revi de yapabilir.",s:[["\u0130lk u\xE7u\u015F","Nisan 2023"],["Azami h\u0131z","Mach 1,4"],["Uzunluk","13,6 m"]]},{t:"H\xDCRKU\u015E",k:"Pilotlu \xB7 Temel e\u011Fitim u\xE7a\u011F\u0131",d:"1.600 beygirlik turboprop motorlu, iki ki\u015Filik e\u011Fitim u\xE7a\u011F\u0131. Ad\u0131n\u0131, kendi u\xE7a\u011F\u0131n\u0131 yapan havac\u0131 Vecihi H\xFCrku\u015F\u2019tan al\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2013"],["Azami h\u0131z","574 km/sa"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"]]},{t:"KIZILELMA",k:"\u0130nsans\u0131z \xB7 Jet motorlu sava\u015F u\xE7a\u011F\u0131",d:"Baykar\u2019\u0131n jet motorlu insans\u0131z sava\u015F u\xE7a\u011F\u0131. TCG Anadolu gibi k\u0131sa pistli gemilerden kalk\u0131p inebilecek \u015Fekilde tasarland\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2022"],["Kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8,5 ton"],["Uzunluk","14,7 m"]]},{t:"AKINCI",k:"\u0130nsans\u0131z \xB7 Taarruzi \u0130HA (T\u0130HA)",d:"\xC7ift turboprop motorlu, y\xFCksek irtifada u\xE7an b\xFCy\xFCk bir S\u0130HA. Testte 45.118 feet\u2019e, yani yakla\u015F\u0131k 13.750 metreye \xE7\u0131kt\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2019"],["Havada kal\u0131\u015F","24 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"]]},{t:"BAYRAKTAR TB2",k:"\u0130nsans\u0131z \xB7 Silahl\u0131 \u0130HA (S\u0130HA)",d:"T\xFCrkiye\u2019nin en tan\u0131nan S\u0130HA\u2019s\u0131. Burnunun alt\u0131ndaki kamera hedefi bulur ve lazerle i\u015Faretler, d\xF6rt ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2014"],["Rekor u\xE7u\u015F","27 sa 3 dk"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"]]},{t:"ANKA-3",k:"\u0130nsans\u0131z \xB7 U\xE7an kanat",d:"TUSA\u015E\u2019\u0131n kuyru\u011Fu olmayan jet motorlu insans\u0131z u\xE7a\u011F\u0131. D\xFCz g\xF6vdesi radar dalgalar\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana sa\xE7ar.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2023"],["Havada kal\u0131\u015F","10 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"]]},{t:"AKSUNGUR",k:"\u0130nsans\u0131z \xB7 Deniz karakol ve S\u0130HA",d:"\u0130ki dizel motoruyla g\xFCnlerce havada kalabilen TUSA\u015E S\u0130HA\u2019s\u0131. Denizalt\u0131 arama \u015Famand\u0131ras\u0131 da ta\u015F\u0131yabilir.",s:[["\u0130lk u\xE7u\u015F","Mart 2019"],["Havada kal\u0131\u015F","50 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"]]}],Gd={t:"F-16 VIPER",k:"Pilotlu \xB7 4. nesil sava\u015F u\xE7a\u011F\u0131",s:[["\u0130lk u\xE7u\u015F","1974"],["Azami h\u0131z","Mach 2"],["\xDCretilen","4.600+"]]},Ir={KAAN:{alt:"T\xFCrkiye\u2019nin be\u015Finci nesil sava\u015F u\xE7a\u011F\u0131",bas:"Radarda g\xF6lge kadar iz.",o:[["G\xF6vde i\xE7i silah yuvas\u0131","Kapaklar sadece at\u0131\u015Fta a\xE7\u0131l\u0131r","F\xFCzeler g\xF6vdenin alt\u0131ndaki kapaklar\u0131n arkas\u0131nda ta\u015F\u0131n\u0131r. Kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in u\xE7ak radara \xE7ok daha k\xFC\xE7\xFCk g\xF6r\xFCn\xFCr.","DoorL"],["Tek par\xE7a kanopi","Geni\u015F ekranl\u0131 kokpit","Pilotun \xF6n\xFCnde \xE7er\xE7eve yok. G\xF6stergelerin yerini geni\u015F bir dokunmatik ekran ve kaska yans\u0131yan ni\u015Fang\xE2h al\u0131r.","Canopy"],["E\u011Fik \xE7ift kuyruk","Gizlilik geometrisi","\u0130ki dikey kuyruk d\u0131\u015Fa do\u011Fru e\u011Fiktir. D\xFCz ve e\u011Fik y\xFCzeyler radar dalgas\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana yans\u0131t\u0131r.","RudL"],["\xC7ift motor","\u0130ki art yak\u0131c\u0131","Prototiplerde iki F110 turbofan kullan\u0131l\u0131yor; ileride yerli motorla u\xE7mas\u0131 planlan\u0131yor.","BurnerL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","21 \u015Eubat 2024"],["M\xFCrettebat","1 pilot"],["Motor","2 \xD7 F110 (prototip)"],["Uzunluk","\u2248 21 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 14 m"],["Azami h\u0131z","Mach 1,8 (hedef)"],["Silahlar","G\xF6vde i\xE7inde ve kanat alt\u0131nda"]]},HURJET:{alt:"Sesten h\u0131zl\u0131 jet e\u011Fitim u\xE7a\u011F\u0131",bas:"Pilotlar burada sesi ge\xE7er.",o:[["Kademeli iki koltuk","Arka koltuk daha y\xFCksekte","E\u011Fitmen arkada, \xF6\u011Frenciden y\xFCksekte oturur ve onun omzunun \xFCst\xFCnden ileriyi g\xF6r\xFCr.","Canopy"],["Tek motor","F404 turbofan","Art yak\u0131c\u0131l\u0131 tek motor u\xE7a\u011F\u0131 sesten h\u0131zl\u0131 u\xE7urur. Ayn\u0131 motor ailesi ba\u015Fka e\u011Fitim ve sava\u015F u\xE7aklar\u0131nda da kullan\u0131l\u0131yor.","Nozzle"],["Kanat ucu raylar\u0131","Silahl\u0131 e\u011Fitim","Kanat u\xE7lar\u0131ndaki raylar ve kanat alt\u0131 istasyonlarla silahl\u0131 e\u011Fitim ve hafif taarruz g\xF6revi yapabilir.","RailL"],["Yatay kuyruk","Burnu kald\u0131ran y\xFCzey","Kuyruktaki hareketli y\xFCzeyler burnu kald\u0131r\u0131p indirir; manevra e\u011Fitiminin b\xFCy\xFCk k\u0131sm\u0131 bunlarla yap\u0131l\u0131r.","StabL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","25 Nisan 2023"],["M\xFCrettebat","2 (\xF6\u011Frenci, e\u011Fitmen)"],["Motor","1 \xD7 F404"],["Uzunluk","13,6 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 9,8 m"],["Azami h\u0131z","Mach 1,4"],["Servis tavan\u0131","\u2248 13.700 m"]]},HURKUS:{alt:"TUSA\u015E\u2019\u0131n tasarlad\u0131\u011F\u0131 ilk e\u011Fitim u\xE7a\u011F\u0131",bas:"Her pilotun ilk okulu.",o:[["Turboprop motor","1.600 beygir","PT6A-68T motoru burundaki pervaneyi \xE7evirir. Pilot aday\u0131 jete ge\xE7meden \xF6nce burada u\xE7may\u0131 \xF6\u011Frenir.","Prop"],["\u0130ki ki\u015Filik kokpit","F\u0131rlatma koltuklar\u0131","\xD6\u011Frenci \xF6nde, e\u011Fitmen arkada oturur. \u0130ki koltuk da yerdeyken bile \xE7al\u0131\u015Fabilen f\u0131rlatma koltu\u011Fudur.","Canopy"],["Kanat alt\u0131 istasyonlar","H\xDCRKU\u015E-C","Silahl\u0131 C modeli kanat alt\u0131nda C\u0130R\u0130T roketi ve k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131yabilir.","MamL"],["Kuyruk","Akrobasiye dayan\u0131kl\u0131","G\xF6vde ve kuyruk, takla ve tonoz gibi akrobasi manevralar\u0131n\u0131n y\xFCklerine g\xF6re tasarland\u0131.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","29 A\u011Fustos 2013"],["M\xFCrettebat","2"],["Motor","PT6A-68T, 1.600 shp"],["Uzunluk","\u2248 11 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"],["Azami h\u0131z","574 km/sa"],["Servis tavan\u0131","\u2248 10.500 m"]]},KIZILELMA:{alt:"Gemiden kalkabilen insans\u0131z sava\u015F u\xE7a\u011F\u0131",bas:"Kokpiti yok, cesareti var.",o:[["Kanardlar","\xD6ndeki k\xFC\xE7\xFCk kanatlar","Burnun arkas\u0131ndaki kanardlar \xE7eviklik verir ve k\u0131sa mesafede kalk\u0131\u015Fa yard\u0131m eder.","CanardL"],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat\u0131 g\xF6vde i\xE7inde ta\u015F\u0131yabildi\u011Fi i\xE7in radar izi k\xFC\xE7\xFCk kal\u0131r. Gerekirse kanat alt\u0131 da kullan\u0131l\u0131r.","DoorL"],["Burun sens\xF6rleri","Pilot yok","Yer istasyonundan izlenir; kalk\u0131\u015F, ini\u015F ve rota takibini kendi yapar.","Goz"],["Tek jet motoru","E\u011Fik kuyruklar","\u0130lk modeller ses alt\u0131 h\u0131zda u\xE7ar. D\u0131\u015Fa e\u011Fik iki kuyruk radar dalgas\u0131n\u0131 yana sa\xE7ar.","Nozzle"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","14 Aral\u0131k 2022"],["M\xFCrettebat","Yok (insans\u0131z)"],["Uzunluk","14,7 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","10 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8.500 kg"],["Faydal\u0131 y\xFCk","1.500 kg"],["Motor","1 turbofan"]]},AKINCI:{alt:"Y\xFCksek irtifada u\xE7an taarruzi insans\u0131z hava arac\u0131",bas:"Bir g\xFCn boyunca g\xF6kte.",o:[["\xC7ift turboprop","\u0130ki motor","Her kanatta bir turboprop motor var; pervaneler u\xE7a\u011F\u0131 \xF6ne \xE7eker.","PropL"],["Burun alt\u0131 kamera","Gece ve g\xFCnd\xFCz","D\xF6nen kamera k\u0131z\u0131l\xF6tesi de g\xF6r\xFCr. G\xF6vdede radar da ta\u015F\u0131yabilir.","Goz"],["Kanat alt\u0131 istasyonlar","\u2248 1,5 ton y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 bomba ve f\xFCze ta\u015F\u0131r.","Yuk1L"],["Uydu ba\u011Flant\u0131s\u0131","G\xF6r\xFC\u015F \xF6tesi","S\u0131rttaki uydu anteni sayesinde yer istasyonundan \xE7ok uzakta kontrol edilebilir.","Sat"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","6 Aral\u0131k 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"],["Uzunluk","12,2 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.000 kg"],["\u0130rtifa rekoru","\u2248 13.750 m"],["Havada kal\u0131\u015F","\u2248 24 saat"]]},TB2:{alt:"D\xFCnyada en \xE7ok tan\u0131nan T\xFCrk S\u0130HA\u2019s\u0131",bas:"K\xFC\xE7\xFCk, sessiz, her \u015Feyi g\xF6r\xFCr.",o:[["Burun alt\u0131 kamera","Lazerle i\u015Faretler","D\xF6nen kamera g\xFCnd\xFCz ve k\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFC al\u0131r, hedefi lazerle i\u015Faretler.","Goz"],["\u0130tici pervane","Motor arkada","Motor g\xF6vdenin arkas\u0131ndad\u0131r ve pervane u\xE7a\u011F\u0131 iter. B\xF6ylece \xF6ndeki kameran\u0131n g\xF6r\xFC\u015F\xFC a\xE7\u0131k kal\u0131r.","Prop"],["D\xF6rt istasyon","Ak\u0131ll\u0131 m\xFChimmat","Kanat alt\u0131nda d\xF6rt k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.","Mam0L"],["\xC7ift kuyruk kiri\u015Fi","Ters V kuyruk","Kuyruk iki ince kiri\u015F \xFCzerinde durur ve ters V \u015Feklindedir.","ElevL"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","2014"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"],["Uzunluk","6,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 700 kg"],["Faydal\u0131 y\xFCk","\u2248 150 kg"],["Rekor u\xE7u\u015F","27 sa 3 dk"]]},ANKA3:{alt:"Kuyruksuz, jet motorlu insans\u0131z u\xE7an kanat",bas:"Kuyru\u011Fu yok, izi yok.",o:[["U\xE7an kanat","Dikey kuyruk yok","G\xF6vde ve kanat tek par\xE7ad\u0131r. Dikey kuyruk olmad\u0131\u011F\u0131 i\xE7in yandan bakan radar zor g\xF6r\xFCr.",[0,0,-.4]],["S\u0131rttaki hava giri\u015Fi","A\u015Fa\u011F\u0131dan g\xF6r\xFCnmez","Motorun hava giri\u015Fi s\u0131rtta oldu\u011Fu i\xE7in yerdeki radar motorun fan\u0131n\u0131 g\xF6remez.",[0,.55,1.2]],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat g\xF6vdenin i\xE7indeki yuvada ta\u015F\u0131n\u0131r.","DoorL"],["Arka kenar y\xFCzeyleri","Y\xF6n ve yunuslama","U\xE7a\u011F\u0131n y\xF6n\xFCn\xFC kanad\u0131n arka kenar\u0131ndaki hareketli y\xFCzeyler verir.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","28 Aral\u0131k 2023"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.500 kg"],["Faydal\u0131 y\xFCk","\u2248 1.200 kg"],["Havada kal\u0131\u015F","\u2248 10 saat"],["Motor","1 turbofan"]]},AKSUNGUR:{alt:"G\xFCnlerce havada kalabilen deniz karakol S\u0130HA\u2019s\u0131",bas:"\u0130ki g\xFCn boyunca denizin \xFCst\xFCnde.",o:[["\u0130ki dizel motor","Az yak\u0131t","Yak\u0131t\u0131 az harcayan iki motor sayesinde hafif y\xFCkle 50 saate kadar havada kalabilir.","PropL"],["Sonar \u015Famand\u0131ras\u0131","Denizalt\u0131 arama","G\xF6vde alt\u0131ndan b\u0131rak\u0131lan \u015Famand\u0131ralar suyun alt\u0131n\u0131 dinler.","SonoL"],["Alt\u0131 istasyon","\u2248 750 kg y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 m\xFChimmat, g\xF6zetleme podu ya da \u015Famand\u0131ra ta\u015F\u0131r.","Mam1L"],["24 metre kanat","Uzun ve ince","Uzun ince kanat az s\xFCrt\xFCnme yarat\u0131r; uzun s\xFCre havada kalman\u0131n s\u0131rr\u0131 budur.","AilL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","20 Mart 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"],["Uzunluk","\u2248 11,6 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 3.300 kg"],["Faydal\u0131 y\xFCk","\u2248 750 kg"],["Havada kal\u0131\u015F","50 saate kadar"]]}};var De=i=>document.querySelector(i),gl=i=>[...document.querySelectorAll(i)],un=new URLSearchParams(location.search),Xn=un.has("p")?+un.get("p"):null,Ai=matchMedia("(max-width:820px),(pointer:coarse)").matches,Aa=matchMedia("(prefers-reduced-motion:reduce)").matches,qn=["F16",...Wn],Ur=["F-16",...ul.map(i=>i.t.replace("BAYRAKTAR ",""))],qd=[Gd,...ul],pl=i=>i.toLowerCase(),Yd=()=>{let i=location.hash.slice(1).toLowerCase();return qn.find(e=>pl(e)===i)||null},qt=un.has("site")?un.get("site"):Yd(),Gh=i=>{let e=document.createElement("div");e.style.cssText="position:fixed;top:0;width:0;height:100"+i,document.body.append(e);let t=e.offsetHeight;return e.remove(),t||innerHeight},ml=17.9,Kd=ml+.9,Zd=()=>qt==="F16"?Kd:qt?st.END:0,Wi=innerHeight,fl=()=>{Wi=Ai?Gh("svh"):innerHeight;let i=Zd();De("#track").style.height=qt?Ai?(i+1)*Wi+(Gh("lvh")-Wi)+"px":(i+1)*100+"vh":"0px"};fl();"scrollRestoration"in history&&(history.scrollRestoration="manual");var $d=(i,e,t)=>{i.innerHTML=e.map((n,s)=>`<button type="button" aria-pressed="${!s}">${n.t}</button>`).join(""),[...i.children].forEach((n,s)=>n.onclick=()=>t(s))},Ra=(i,e)=>[...i.children].forEach((t,n)=>t.setAttribute("aria-pressed",e===n));function Jd(i){let e=Bh[i];Ra(De("#armTabs"),i),De("#armBody").innerHTML=`<div><h3>${e.n}</h3><p class="kick">${e.k}</p><p>${e.d}</p></div><dl>${e.s.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join("")}</dl>`}$d(De("#armTabs"),Bh,Jd);Jd(0);var Vd=-1;function jd(i){if(i===Vd)return;Vd=i;let e=hl[i];Ra(De("#engTabs"),i),De("#engBody").innerHTML=`<div class="row"><h3>${e.n}</h3><span>${e.b}</span></div><p>${e.d}</p>`,gl("#spots .spot").forEach((t,n)=>t.classList.toggle("on",n===i))}var Qd=[12.45,13.1,13.85,14.6];De("#spots").innerHTML=hl.map(i=>`<button class="spot" type="button" aria-label="${i.n}"><i></i><b>${i.t}</b></button>`).join("");var Ls=i=>scrollTo({top:i*Wi,behavior:Aa?"auto":"smooth"});$d(De("#engTabs"),hl,i=>Ls(Qd[i]));gl("#spots .spot").forEach((i,e)=>i.onclick=()=>Ls(Qd[e]));jd(0);var Wh=[["Tanks","2 yak\u0131t tank\u0131",2660],["Bombs","2 JDAM",1850],["Stores","4 hava-hava f\xFCzesi",490]],dl={Tanks:1,Bombs:1,Stores:1},ep=()=>{};De("#loadBtns").innerHTML=Wh.map(i=>`<button type="button" aria-pressed="true">${i[1]}</button>`).join("");function tp(){let i=11920+Wh.reduce((t,n)=>t+(dl[n[0]]?n[2]:0),0),e=131e3/(i*9.81);De("#loadKg").textContent=i.toLocaleString("tr-TR")+" kg",De("#loadTw").textContent=e.toFixed(2).replace(".",","),De("#loadBar").style.transform=`scaleX(${e/1.3})`,De("#loadTip").textContent=e>=1?"\u0130tki a\u011F\u0131rl\u0131ktan b\xFCy\xFCk: dikey t\u0131rman\u0131rken bile h\u0131zlanabilir.":e>.85?"Dengeli y\xFCk: \xE7evik ama dikey t\u0131rman\u0131\u015Fta h\u0131z kaybeder.":"A\u011F\u0131r y\xFCk: menzil ve vuru\u015F g\xFCc\xFC var, \xE7eviklik azald\u0131."}[...De("#loadBtns").children].forEach((i,e)=>i.onclick=()=>{let t=Wh[e][0];dl[t]^=1,i.setAttribute("aria-pressed",!!dl[t]),ep(t,!!dl[t]),tp()});tp();var vy=["Normal","Gece g\xF6r\xFC\u015F\xFC","Termal"],yi=+(un.get("m")||0),Xh=i=>{yi=i%3,De("#mode span").textContent=vy[yi],document.body.dataset.mode=yi};De("#mode").onclick=()=>Xh(yi+1);Xh(yi);var Hh={hero:De("#hero").innerHTML,card:De("#card").innerHTML,turn:De("#turn").innerHTML},xy=i=>`<dl class="nums">${i.map(e=>`<div><dd>${e[1]}</dd><dt>${e[0]}</dt></div>`).join("")}</dl>`,yy={F16:"\u2019y\u0131",KAAN:"\u2019\u0131",HURJET:"\u2019i",HURKUS:"\u2019u",KIZILELMA:"\u2019y\u0131",AKINCI:"\u2019y\u0131",TB2:"\u2019yi",ANKA3:"\u2019\xFC",AKSUNGUR:"\u2019u"},Wd=i=>Ur[qn.indexOf(i)]+yy[i],Xi=[],wa=[],Vh=-1;function Xd(){let i=qt,e=qn.indexOf(i);document.body.dataset.site=i?pl(i):"",document.body.classList.toggle("secimde",!i),De("#logoAd").textContent=i?Ur[e]==="F-16"?"F-16 VIPER":Ur[e]:"HANGAR",document.title=i?(i==="F16"?"F-16 Viper":qd[e].t)+" \xB7 Hangar":"Hangar \xB7 U\xE7a\u011F\u0131n\u0131 se\xE7";for(let t of gl(".pan"))t.style.opacity=0,t.style.visibility="hidden";if(i==="F16"||!i)De("#hero").innerHTML=Hh.hero,De("#card").innerHTML=Hh.card,De("#turn").innerHTML=Hh.turn,Xi=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m ve bi\xE7im",2.5],[4.55,"G\xF6rev u\xE7u\u015Fu",5.2],[7.8,"M\xFChimmat",9.1],[9.95,"G\xF6rev ve m\xFCrettebat",11],[12,"M\xFChendislik",12.45],[15,"Teknik \xF6zellikler",16.4],[ml,"S\u0131ra sende",Kd]],wa=[["#card",2,3],["#arms",8.45,9.85],["#crew",10.15,11.85],["#load2",10.15,11.85],["#eng",12.1,14.95],["#specs",15.45,17],["#turn",ml+.12,99]];else{let t=ul[e-1],n=Ir[i];De("#hero").innerHTML=`<p class="mono">${t.k}</p><h1>${t.t.replace("BAYRAKTAR ","")}</h1><p>${n.alt}</p>`,De("#card").innerHTML=`<p class="mono">01 \u2014 Tasar\u0131m</p><h2>${n.bas}</h2><p>${t.d}</p>${xy(t.s)}`,De("#tkEngTabs").innerHTML=n.o.map((s,r)=>`<button type="button">${String(r+1).padStart(2,"0")}</button>`).join(""),[...De("#tkEngTabs").children].forEach((s,r)=>s.onclick=()=>Ls(st.muh+.45+r*.7)),De("#tkSpots").innerHTML=n.o.map((s,r)=>`<button class="spot" type="button" aria-label="${s[0]}"><i></i><b>${String(r+1).padStart(2,"0")}</b></button>`).join(""),[...De("#tkSpots").children].forEach((s,r)=>s.onclick=()=>Ls(st.muh+.45+r*.7)),Vh=-1,De("#tkSpH").textContent="Rakamlarla "+t.t.replace("BAYRAKTAR ",""),De("#tkSpDl").innerHTML=n.tb.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join(""),De("#turn").innerHTML=`<h2>S\u0131ra sende.</h2><p>${Wd(i)} g\xFCn bat\u0131m\u0131nda dar bir vadide u\xE7ur: 14 kap\u0131, tonoz ve takla serbest.</p><div class="btns"><button class="goFly big" type="button">${Wd(i)} u\xE7ur</button><button class="goSec" type="button">Ba\u015Fka u\xE7ak se\xE7</button><button class="goTop" type="button">Ba\u015Ftan izle</button></div>`,Xi=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m",1.75],[st.g0-.2,"G\xF6rev u\xE7u\u015Fu",st.g0+.35],[st.muh,"M\xFChendislik",st.muh+.45],[st.ozl,"\xD6zellikler",st.ozl+.6],[st.son,"S\u0131ra sende",st.END]],wa=[["#card",1.2,2.4],["#tkGor",st.g0+.08,st.g1-.08],["#tkEng",st.muh+.15,st.ozl-.05],["#tkSpecs",st.ozl+.15,st.son-.05],["#turn",st.son+.15,99]]}wa=wa.map(([t,n,s])=>({el:De(t),a:n,b:s})),De("#nav").innerHTML=Xi.map(t=>`<button type="button" aria-label="${t[1]}"><span>${t[1]}</span></button>`).join(""),[...De("#nav").children].forEach((t,n)=>t.onclick=()=>Ls(Xi[n][2]))}function _y(i){if(i===Vh)return;Vh=i;let e=Ir[qt];if(!e)return;Ra(De("#tkEngTabs"),i);let t=e.o[Math.max(0,i)];De("#tkEngBody").innerHTML=`<div class="row"><h3>${t[0]}</h3><span>${t[1]}</span></div><p>${t[2]}</p>`,[...De("#tkSpots").children].forEach((n,s)=>n.classList.toggle("on",s===i))}var Sn=Math.max(0,qn.indexOf((()=>{try{return localStorage.getItem("site")}catch{}})()||"F16"));De("#seList").innerHTML=Ur.map(i=>`<button type="button">${i}</button>`).join("");function qh(){let i=qd[Sn];Ra(De("#seList"),Sn),De("#seNo").textContent=`${Sn+1} / ${qn.length}`,De("#seAd").textContent=i.t.replace("BAYRAKTAR ",""),De("#seKick").textContent=i.k,De("#seNums").innerHTML=i.s.map(n=>`<div><dd>${n[1]}</dd><dt>${n[0]}</dt></div>`).join(""),De("#seGo").textContent=Ur[Sn]+" sitesini a\xE7";let e=De("#seList"),t=e.children[Sn];e.scrollTo({left:t.offsetLeft-e.clientWidth/2+t.clientWidth/2,behavior:"smooth"})}var Dr=i=>{Sn=(Sn+i+qn.length)%qn.length,qh()};[...De("#seList").children].forEach((i,e)=>i.onclick=()=>{Sn=e,qh()});De("#seL").onclick=()=>Dr(-1);De("#seR").onclick=()=>Dr(1);qh();async function My(){let i=new aa({canvas:De("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Xn!==null});i.toneMapping=Si,i.shadowMap.enabled=!0,i.shadowMap.type=Xc;let e=O=>De("#bar").style.transform=`scaleX(${O})`,t=()=>new Promise(O=>setTimeout(O,0));await Ad(Ai,O=>e(O*.6));let n=new Cn;n.background=new Ye("#0b0d11");let s=(O,ue,Re,Je,Ke,Qe,_t)=>{let Lt=new je(new en(O,ue),new Ut({color:new Ye(Qe).multiplyScalar(_t),side:2}));Lt.position.set(Re,Je,Ke),Lt.lookAt(0,0,0),n.add(Lt)};s(16,3,0,11,.01,"#fff1da",7),s(3,16,-11,5,3,"#ffd9a6",4),s(18,2.2,3,3,13,"#bcd0ff",2.6),s(18,2.2,-3,4,-13,"#ffcf98",3.2),s(30,30,0,-12,.01,"#2a2622",1);let r=new gr(i).fromScene(n,.03).texture,a={},o={studio:Pd,runway:wd,strike:Rd,hangar:Cd,filo:Hd},l=O=>{if(!a[O]){let ue=a[O]=o[O](Ai);ue.scene.environment=r,u(ue.scene)}return a[O]},c={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},h=new Set,u=O=>O.traverse(ue=>ue.material&&[].concat(ue.material).forEach(Re=>{Re.isMeshStandardMaterial&&(Re.userData.e??=Re.envMapIntensity,h.add(Re))}));un.has("dbg")&&(window.A=a);let f=qt==="F16";(f||Xn!==null)&&(l("studio"),e(.75),await t(),l("runway"),e(.9),await t()),l("filo"),!f&&qt&&await a.filo.load,(Xn!==null||un.has("bench"))&&(l("strike"),l("hangar"),await a.filo.load);let d=i.getContext(),v=d.getExtension("WEBGL_debug_renderer_info"),M=/Intel|UHD|Iris|Vega/i.test(v?d.getParameter(v.UNMASKED_RENDERER_WEBGL):""),p=new sl(i,new gn(4,4,{type:zn,samples:4})),m=new rl(a.filo.scene,a.filo.camera),b=new Rr(new Ue(4,4),.42,.62,.9),y=b.setSize.bind(b);b.setSize=(O,ue)=>{let Re=Ai||M?.6:.85;y(Math.round(O*Re),Math.round(ue*Re))};let g=new wr({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new Ue},uMode:{value:0},uVin:{value:.75},uBul:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;
      vec3 aces(vec3 c){c*=1.12/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);c=clamp(c,0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      vec3 T(vec2 q){return aces(texture2D(tDiffuse,q).rgb);}
      uniform float uT,uFade,uFlash,uMode,uVin,uBul;uniform vec2 uPx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
      float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+1.),f.x),f.y);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0.);
      c=T(v);vec3 a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y));
      vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.30,lo*.92,hi*1.06); // kenar ta\u015F\u0131rmadan keskinle\u015Ftir
      if(uBul>.001){c=mix(c,vec3(.93,.94,.96),smoothstep(0.,1.,uBul));} // k\u0131sa, sade \u0131\u015F\u0131k ge\xE7i\u015Fi
      c*=1.-smoothstep(.25,1.05,dot(d,d)*2.2)*uVin;c+=(h(v*700.)-.5)*.014;
      if(uMode>.5){float l=dot(c,vec3(.3,.59,.11));vec2 q=d*vec2(1.,.62);
       if(uMode>2.5){l=pow(clamp(l*1.15,0.,1.),.8);l+=(h(v*500.)-.5)*.05;l*=.97+.03*sin(v.y*700.);c=vec3(l);}
       else if(uMode<1.5){l=pow(clamp(l*1.5,0.,1.),.62);l+=(h(v*500.)-.5)*.13;l*=.93+.07*sin(v.y*900.);c=mix(vec3(0.,.05,.02),vec3(.42,1.,.50),l)*(1.-smoothstep(.36,.60,length(q)));}
       else{l=pow(clamp(l*1.25,0.,1.),.72);c=mix(vec3(.02,.0,.10),vec3(.42,.0,.55),smoothstep(0.,.30,l));c=mix(c,vec3(.95,.25,.12),smoothstep(.25,.55,l));c=mix(c,vec3(1.,.78,.12),smoothstep(.5,.78,l));c=mix(c,vec3(1.,1.,.92),smoothstep(.78,1.,l));}}
      c=mix(c,vec3(1.,.86,.62),uFlash);gl_FragColor=vec4(c*(1.-uFade),1.);}`});p.addPass(m),p.addPass(b),g.material.toneMapped=!1,p.addPass(g);let R=1,C=1,I=Math.min(devicePixelRatio,2),$=Ai?Math.max(Math.min(I,1),I*.8):I,E=()=>{R=innerWidth,C=Ai?Gh("lvh"):innerHeight,i.setPixelRatio(I),i.setSize(R,C,!1),p.setPixelRatio(I),p.setSize(R,C),g.uniforms.uPx.value.set(1/(R*I),1/(C*I))};E(),addEventListener("resize",()=>{if(Ai&&innerWidth===R)return;let O=scrollY/Wi;fl(),E(),Ai&&scrollTo({top:O*Wi,behavior:"instant"})});let w=Xn??scrollY/Wi,X=performance.now(),J=X,re="",k=Xn!==null||w>.3||Aa?9:-.3,V=0,se=0,pe=0,oe=-1,Z="",z=0,T=Sn,q=0,B=null,W=!1;un.has("intro")&&(k=+un.get("intro"));let te=O=>qt!=="F16"?"filo":O<.85?"studio":O<4.55?"runway":O<9.95?"strike":O<12?"hangar":"studio",ge=(O,ue=.22,Re=.28)=>w<O?Me(ie(w,O-ue,O)):1-Me(ie(w,O,O+Re)),j=(O,ue=!0)=>{let Re=()=>{qt=O;try{O&&localStorage.setItem("site",O)}catch{}location.hash!==(O?"#"+pl(O):"")&&history.pushState(null,"",O?"#"+pl(O):location.pathname+location.search),Xd(),fl(),scrollTo({top:0,behavior:"instant"}),w=0,k=Aa?9:-.3,O==="F16"&&(l("studio"),l("runway")),Z="",X=performance.now()};if(!ue||Aa){Re();return}B=Re};addEventListener("popstate",()=>{let O=Yd();O!==qt&&j(O)});let H=O=>{let ue=new Set;return O.traverse(Re=>Re.material&&[].concat(Re.material).forEach(Je=>{for(let Ke of["map","bumpMap"])Je[Ke]?.image&&ue.add(Je[Ke])})),ue},xe=new Set,Ce=new gn(48,32,{type:zn,samples:4}),be={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],filo:[()=>a.filo.secim(0,0,1.8,0),...Wn.map(O=>()=>a.filo.site(O,1,0,1.8,9,Ir[O].o)),...Array.from({length:32},(O,ue)=>()=>a.filo.kare(ue>>2,((ue&3)+.3)/4,0,1.8)),()=>a.filo.kare(5,(2+2.65)/4,0,1.8),()=>a.filo.kare(3,3.25/4,0,1.8)]},Y=(O,ue,Re,Je)=>O.update(ue,Re,Je)||0,ae=async(O,ue)=>{let Re=l(O);if(Re.load&&await Re.load,await ue(),Re.prep)for(let Ke=0;Ke<8;Ke++)Re.prep(Ke),await ue();i.setRenderTarget(p.renderTarget1);let Je=i.compileAsync(Re.scene,Re.camera);i.setRenderTarget(null),await Promise.race([Je.catch(()=>{}),new Promise(Ke=>setTimeout(Ke,1500))]);for(let Ke of H(Re.scene))xe.has(Ke)||(xe.add(Ke),i.initTexture(Ke),await ue());for(let Ke of be[O]){if(W)break;(re!==O||O==="filo"||Xn!==null||!document.body.classList.contains("ready"))&&(typeof Ke=="function"?Ke():Y(Re,Ke,0,1.8),Re.camera.updateMatrixWorld(),i.setRenderTarget(Ce),i.render(Re.scene,Re.camera),i.setRenderTarget(null),O==="filo"&&Re.yenile()),await ue()}};Xn===null&&!un.has("fly")&&f&&await Promise.race([(async()=>{await ae("studio",t),await ae("runway",t)})().catch(console.warn),new Promise(O=>setTimeout(O,4e3))]),e(1);let Ae=()=>new Promise(O=>window.requestIdleCallback?requestIdleCallback(()=>O(),{timeout:400}):setTimeout(O,60));Xn===null&&setTimeout(async()=>{for(let O of f?["strike","hangar","filo"]:["filo","studio","runway","strike","hangar"])await ae(O,Ae).catch(console.warn);Ce.dispose()},2600);let Se=()=>{if(Xn===null||++z<=3)return!1;let O=De("#c"),ue=new Image;return ue.src=O.toDataURL("image/jpeg",.95),ue.style.cssText="position:fixed;inset:0;width:100vw;height:100vh",De("#load").remove(),O.replaceWith(ue),!0},ce=I,Pe={},ze=O=>{Math.abs(O-I)>.01&&(I=O,E())},P=O=>{if(!(O>.09||document.hidden)&&(V+=O,++se===20)){let ue=V/se*1e3;ue>20.5&&I>$?(++pe>1||ue>28)&&(Pe[re]=Math.max($,I*(ue>28?.78:.88)),ze(Pe[re]),pe=0):pe=0,V=se=0}},A=O=>{Pe[re]&&!Pe[O]&&(Pe[O]=Math.min(ce,Pe[re]*1.15)),re=O,V=se=pe=0,ze(Pe[O]??ce)};ep=(O,ue)=>a.hangar?.setLoad(O,ue);let ne=De("#hud"),Ee=ne.getContext("2d"),_e={},Q=null,Fe=0,Ie=()=>{let O=Q.st,ue=(Ke,Qe)=>(_e[Ke]?1:0)-(_e[Qe]?1:0),Re=ue("ArrowRight","ArrowLeft")+ue("KeyD","KeyA"),Je=ue("ArrowUp","ArrowDown")+ue("KeyW","KeyS");(Re||Je||Ie.key)&&(O.ix=Rt(Re,-1,1),O.iy=Rt(Je,-1,1),Ie.key=!!(Re||Je)),O.iz=ue("KeyE","KeyQ"),O.ab=!!(_e.ShiftLeft||_e.ShiftRight||_e.Space||Ie.ab)},We=(()=>{try{return localStorage.getItem("ucak")||"F16"}catch{return"F16"}})(),Xe=()=>We==="F16"?"f16-en-iyi":"en-iyi-"+We,Ze=()=>{try{return+localStorage.getItem(Xe())||0}catch{return 0}},we=O=>O.toFixed(1).replace(".",",")+" sn",ct=(O,ue,Re)=>{De("#flyMsg h2").textContent=O,De("#flyMsg .say").textContent=ue,De("#flyGo").textContent=Re,De("#flyBest").textContent=Ze()?"En iyi skorun: "+we(Ze()):"",De("#flyMsg").hidden=!1};De("#flyPick").innerHTML=Ur.map(O=>`<button type="button">${O}</button>`).join("");let qe=async O=>{We=O;try{localStorage.setItem("ucak",O)}catch{}if(Ra(De("#flyPick"),qn.indexOf(O)),O==="F16")Q.ucak("F16");else{let ue=l("filo");De("#flyGo").disabled=!0,await ue.load,Q.ucak(O,ue.ucak(O)),u(Q.scene),h.forEach(Re=>Re.envMapIntensity=Re.userData.e*c.flight),De("#flyGo").disabled=!1}document.body.classList.toggle("noab",!Q.tip().ab),De("#flyBest").textContent=Ze()?"En iyi skorun: "+we(Ze()):"",Q.reset(),Q.st.mode="hazir"};[...De("#flyPick").children].forEach((O,ue)=>O.onclick=()=>{qe(qn[ue]),O.blur()});let et=O=>{typeof O!="string"&&(O=qt||qn[Sn]),Q||(Q=Od(Ai,r),Q.scene.environment=r,a.flight=Q,u(Q.scene),Q.cockpit.load.then(()=>{u(Q.scene);let ue=Q.cockpit.G;ue.position.copy(Q.camera.position),ue.visible=!0,i.setRenderTarget(Ce),i.render(Q.scene,Q.camera),i.setRenderTarget(null),ue.visible=!1}),Q.onEnd=ue=>setTimeout(()=>{if(!W)return;let Re=Q.st,Je=Q.n-Re.hit,Ke=Re.time+Je*5;if(ue){let Qe=Ze(),_t=!Qe||Ke<Qe;if(_t)try{localStorage.setItem(Xe(),Ke)}catch{}ct(_t?"Yeni rekor!":"Parkur bitti",`${Re.hit}/${Q.n} kap\u0131, skor ${we(Ke)}`+(Je?" (ka\xE7an her kap\u0131 +5 sn).":".")+(Re.figur?` ${Re.figur} fig\xFCr yapt\u0131n.`:""),"Tekrar u\xE7")}else ct("U\xE7a\u011F\u0131 kaybettin",Re.vrille?"U\xE7ak viteye girdi ve toparlanamad\u0131. Kumanday\u0131 b\u0131rak, burnu a\u015Fa\u011F\u0131 ver, gaz\u0131 a\xE7.":`${Re.hit} kap\u0131 ge\xE7tin. Vadide al\xE7al ama yere yakla\u015F\u0131nca burnu kald\u0131r.`,"Tekrar dene")},ue?700:1400)),W=!0,document.body.classList.add("flying"),Q.st.mode="hazir",Q.reset(),Q.st.mode="hazir",ct("Vadi parkuru",`U\xE7a\u011F\u0131n\u0131 se\xE7. ${Q.n} kap\u0131dan ge\xE7, yere \xE7arpma, en k\u0131sa s\xFCrede bitir.`,"Kalk\u0131\u015F"),qe(O),De("#flyGo").focus()},$e=()=>{a.filo?.yenile?.(),W=!1,Fe=0,document.body.classList.remove("flying","dead"),De("#flyMsg").hidden=!0,X=performance.now()};document.addEventListener("click",O=>{let ue=O.target.closest(".goFly,.goSec,.goTop");ue&&(ue.classList.contains("goFly")?et():ue.classList.contains("goSec")?j(null):Ls(0))}),De("#seGo").onclick=()=>j(qn[Sn]),De("#seFly").onclick=()=>et(qn[Sn]),De("#flyExit").onclick=$e,De("#flyGo").onclick=()=>{Q.reset(),De("#flyMsg").hidden=!0,De("#flyGo").blur()},De("#flyView").onclick=O=>{Q.toggleView(),O.currentTarget.blur()};for(let[O,ue]of[["#flyRoll","tonoz"],["#flyLoop","takla"]])De(O).onpointerdown=Re=>{Re.preventDefault(),Re.stopPropagation(),Q?.figur(ue)};addEventListener("keydown",O=>{if(O.code==="KeyV"&&!O.repeat&&Xh(yi+1),!W){qt||(O.code==="ArrowRight"?(Dr(1),O.preventDefault()):O.code==="ArrowLeft"?(Dr(-1),O.preventDefault()):O.code==="Enter"&&!O.target.closest("button")&&j(qn[Sn]));return}if(O.code==="Escape")return $e();O.code==="KeyC"&&!O.repeat&&Q.toggleView(),O.code==="KeyR"&&!O.repeat&&Q.figur("tonoz"),O.code==="KeyT"&&!O.repeat&&Q.figur("takla"),_e[O.code]=!0,De("#flyMsg").hidden&&/Arrow|Space/.test(O.code)&&O.preventDefault()}),addEventListener("keyup",O=>_e[O.code]=!1),addEventListener("blur",()=>{for(let O in _e)_e[O]=!1});let Be=0,nt=null;addEventListener("wheel",O=>{if(qt||W)return;let ue=performance.now();ue-Be<450||Math.abs(O.deltaY)+Math.abs(O.deltaX)<8||(Be=ue,Dr((Math.abs(O.deltaX)>Math.abs(O.deltaY)?O.deltaX:O.deltaY)>0?1:-1))},{passive:!0}),addEventListener("pointerdown",O=>{nt=!qt&&!W&&!O.target.closest("button")?O.clientX:null}),addEventListener("pointerup",O=>{if(nt===null)return;let ue=O.clientX-nt;nt=null,Math.abs(ue)>45&&Dr(ue<0?1:-1)});let pt=0,Tt=0,it=De("#fly");it.addEventListener("pointerdown",O=>{O.pointerType!=="mouse"&&!O.target.closest("button")&&(pt=O.clientX,Tt=O.clientY)}),it.addEventListener("pointermove",O=>{if(!Q||Ie.key||O.target.closest("button"))return;let ue=Math.min(R,C),Re=Q.st,Je=Ke=>Math.sign(Ke)*Math.pow(Math.min(1,Math.abs(Ke)),1.35);O.pointerType==="mouse"?(Re.ix=Je((O.clientX-R/2)/(ue*.48)),Re.iy=Je(-(O.clientY-C/2)/(ue*.44))):(Re.ix=Je((O.clientX-pt)/(ue*.28)),Re.iy=Je(-(O.clientY-Tt)/(ue*.28)))}),it.addEventListener("pointerup",O=>{Q&&O.pointerType!=="mouse"&&!O.target.closest("button")&&(Q.st.ix=Q.st.iy=0)}),it.addEventListener("wheel",O=>{Q.st.thr=Rt(Q.st.thr-O.deltaY*6e-4),O.preventDefault()},{passive:!1});let Ne=De("#flyAb");Ne.onpointerdown=O=>{Ie.ab=!0,Ne.setPointerCapture(O.pointerId)},Ne.onpointerup=Ne.onpointercancel=()=>Ie.ab=!1;let G=()=>{let O=Math.min(devicePixelRatio,2);(ne.width!==R*O|0||ne.height!==C*O|0)&&(ne.width=R*O|0,ne.height=C*O|0),Ee.setTransform(O,0,0,O,0,0)},Ge=(O,ue)=>{let Re=Q.st,Je=R/C;re!=="flight"&&(A("flight"),h.forEach(_t=>_t.envMapIntensity=_t.userData.e*c.flight),m.scene=Q.scene,m.camera=Q.camera),Ie(),Q.update(O,ue,Je),Q.camera.aspect=Je,Q.camera.updateProjectionMatrix(),Q.camera.updateMatrixWorld(),Ma.uH.value=C*I*.5/Math.tan(Q.camera.fov*Math.PI/360);let Ke=g.uniforms,Qe=Re.gk||0;Ke.uT.value=ue%10,Ke.uFlash.value=0,Ke.uBul.value=0,Ke.uVin.value=.75+Qe*.9,Fe=Re.mode==="carpti"?Math.min(1,Fe+O/.09):Math.max(0,Fe-O/.6),Ke.uFade.value=Math.max(Fe,Qe*.35),document.body.classList.toggle("dead",Re.mode==="carpti"),Ke.uMode.value=yi,b.strength=.28,p.render(),G(),Fd(Ee,R,C,Q,yi>0),De("#flyNum").textContent=Re.mode==="sayim"?Math.ceil(Re.count):"",De("#flyStat").textContent=`${Re.hit}/${Q.n} kap\u0131 \xB7 ${we(Re.time)}`,De("#flyUyari").textContent=Re.mode==="ucus"&&Re.uyari||""},Oe=()=>{let O=performance.now(),ue=Math.min(.1,(O-X)/1e3);X=O;let Re=Xn!==null?+(un.get("t")||3):(O-J)/1e3;if(W)return Ge(Xn!==null?.016:ue,Re),Se()?void 0:(P(ue),requestAnimationFrame(Oe));B?(q=Math.min(1,q+ue/.3),q>=1&&(B(),B=null)):q=Math.max(0,q-ue/.5);let Je=g.uniforms,Ke=R/C,Qe=0;if(Je.uT.value=Re%10,!qt){let Te=l("filo");re!=="filo"&&(A("filo"),h.forEach(fn=>fn.envMapIntensity=fn.userData.e*c.filo),m.scene=Te.scene,m.camera=Te.camera);let Gt=Sn-T;return T+=Gt*(1-Math.exp(-ue*5)),Math.abs(Gt)<.001&&(T=Sn),Te.camera.userData.pr=I,Te.secim(T,Re,Ke,ue),Te.camera.aspect=Ke,Te.camera.updateProjectionMatrix(),Te.camera.updateMatrixWorld(),Ma.uH.value=C*I*.5/Math.tan(Te.camera.fov*Math.PI/360),k<9&&(k+=ue/2.3),Je.uFlash.value=0,Je.uMode.value=yi,Je.uBul.value=0,Je.uVin.value=.6,Je.uFade.value=Math.max(q,1-Me(Rt(k*1.6))),b.strength=.12,p.render(),De("#seWait").textContent=Sn>0&&!Te.ready?"U\xE7aklar y\xFCkleniyor\u2026":"",De("#seGo").disabled=Sn>0&&!Te.ready,Se()?void 0:(P(ue),requestAnimationFrame(Oe))}let _t=Zd(),Lt=Xn??Rt(scrollY/Wi,0,_t);w+=(Lt-w)*(Aa?1:1-Math.exp(-ue*6)),Math.abs(Lt-w)<4e-4&&(w=Lt),k<9&&!un.has("intro")&&(k+=ue/2.3);let jt=te(w),St=l(jt),vn=qt==="F16",On=vn?w<.85:w<1;jt!==re&&(A(jt),h.forEach(Te=>Te.envMapIntensity=Te.userData.e*c[jt]),m.scene=St.scene,m.camera=St.camera),St.camera.userData.pr=I,vn?On?(St.intro(Rt(k),Ke),St.jet.show(k<1)):(St.jet&&St.jet.show(!0),Qe=Y(St,w,Re,Ke)):St.ready&&(Qe=St.site(qt,w,Re,Ke,k,Ir[qt].o)),St.camera.aspect=Ke,St.camera.updateProjectionMatrix(),St.camera.updateMatrixWorld(),Ma.uH.value=C*I*.5/Math.tan(St.camera.fov*Math.PI/360);let ai=!vn&&(St.yer==="gorev"||St.yer==="giris");Je.uFlash.value=Qe*.85,Je.uMode.value=ai&&St.mode&&!yi?St.mode:yi,Je.uBul.value=vn?0:St.bulut||0,Je.uFade.value=Math.max(q,vn?Math.max(ge(ml,.01,.2),ge(.85,.35,.35),ge(4.55),ge(9.95),ge(12,.2,.2),ge(15,.2,.2)):St.ready?St.fade:1,!vn&&k<0?1:0),Je.uVin.value=ai?.4:.75,b.strength=vn?jt==="hangar"?.1:On?.25:.36:ai?qt==="ANKA3"||qt==="KAAN"?.26:.14:.12,p.render();let rn=On&&k>(vn?1:.55)?1-Me(ie(w,.15,.6)):0,Mt=De("#hero");Mt.style.opacity=rn,Mt.style.visibility=rn>0?"visible":"hidden",Mt.classList.toggle("in",k>(vn?1.05:.6));for(let Te of wa){let Gt=al(w,Te.a,Te.b,.22);Te.el.style.opacity=Gt,Te.el.style.visibility=Gt>.01?"visible":"hidden",Te.el.style.setProperty("--y",(1-Gt)*(w<(Te.a+Te.b)/2?26:-26)+"px")}if(vn){jd(w<12.75?0:w<13.45?1:w<14.2?2:3);let Te=al(w,12.35,14.9,.2);De("#spots").style.opacity=Te,De("#spots").style.visibility=Te>.01?"visible":"hidden",Te>.01&&gl("#spots .spot").forEach((Gt,fn)=>{let[L,ee]=a.studio.project(fn,R,C);Gt.style.transform=`translate(${L}px,${ee}px)`,Gt.classList.toggle("off",!a.studio.facing(fn))}),De("#hedef").style.opacity=0}else{ai&&(De("#tkSah").textContent=St.sah,De("#tkHud").textContent=St.hud),De("#hedef").style.opacity=ai&&St.kilit||0,De("#hedef").classList.toggle("on",ai&&(St.kilit||0)>.95),St.hs>=0&&_y(St.hs);let Te=al(w,st.muh+.1,st.ozl-.05,.2),Gt=De("#tkSpots");Gt.style.opacity=Te,Gt.style.visibility=Te>.01?"visible":"hidden",Te>.01&&St.ready&&[...Gt.children].forEach((fn,L)=>{let[ee,he,fe]=St.nokta(qt,L,R,C);fn.style.transform=`translate(${ee}px,${he}px)`,fn.classList.toggle("off",!fe)})}let xn=0;if(Xi.forEach((Te,Gt)=>{w>=Te[0]&&(xn=Gt)}),xn+""!==Z&&(Z=xn+"",oe=xn,[...De("#nav").children].forEach((Te,Gt)=>Te.setAttribute("aria-current",Gt===xn)),De("#next").textContent=xn===0?"A\u015Fa\u011F\u0131 kayd\u0131r":xn<Xi.length-1?Xi[xn+1][1]:"Ba\u015Fa d\xF6n"),De("#foot").style.opacity=k>1.3||w>.5?1:0,un.has("bench")){let Te=new Uint8Array(4);d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,Te);let Gt=performance.now();for(let fn=0;fn<30;fn++)vn?Y(St,w,Re+fn/60,Ke):St.site(qt,w,Re+fn/60,Ke,9,Ir[qt].o),p.render(),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,Te);window.BENCH=["p="+w,((performance.now()-Gt)/30).toFixed(1)+"ms",i.info.render.calls,R+"x"+C+"@"+I,d.getParameter(d.RENDERER)];return}Se()||(P(ue),requestAnimationFrame(Oe))};De("#foot").onclick=()=>Ls(oe<Xi.length-1?Xi[oe+1][2]:0),De("#logo").onclick=O=>{O.preventDefault(),qt&&j(null)},Xd(),fl(),qt&&scrollTo({top:(Xn??0)*Wi,behavior:"instant"}),document.body.classList.add("ready"),X=performance.now(),!(un.has("fly")&&(et(un.get("ucak")||void 0),window.FL=Q,+un.get("fly")>0&&(Q.debug(+un.get("fly")),un.has("v")&&(Q.toggleView(),Q.cockpit.load.then(()=>{z=0,Oe()})),De("#flyMsg").hidden=!0,un.has("v"))))&&Oe()}My().catch(i=>{console.error(i),De("#load").innerHTML="<p>3D sahne a\xE7\u0131lamad\u0131. Siteyi <b>BASLAT.bat</b> ile a\xE7t\u0131\u011F\u0131ndan ve taray\u0131c\u0131nda WebGL\u2019in a\xE7\u0131k oldu\u011Fundan emin ol.</p>"});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
