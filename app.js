var Hc="160";var ep=0,Xh=1,tp=2;var Of=1,Gc=2,Di=3,Si=0,mn=1,Zt=2;var Mi=0,or=1,Hn=2,qh=3,Yh=4,Vc=5,xs=100,np=101,ip=102,Kh=103,Zh=104,sp=200,Wc=201,rp=202,ap=203,Ql=204,ia=205,op=206,lp=207,cp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,gp=0,vp=1,xp=2,ho=3,yp=4,_p=5,Mp=6,bp=7,Ff=0,Sp=1,Ep=2,bi=0,Tp=1,Ap=2,wp=3,Rp=4,Cp=5,Pp=6,$h="attached",Lp="detached",Bf=300,hr=301,ur=302,ec=303,tc=304,$o=306,zi=1e3,Bn=1001,sa=1002,an=1003,uo=1004;var Zr=1005;var yn=1006,Xc=1007;var es=1008;var Qi=1009,Ip=1010,Dp=1011,qc=1012,Hf=1013,Ji=1014,Ni=1015,Nn=1016,Gf=1017,Vf=1018,Ms=1020,Up=1021,Kn=1023,Np=1024,kp=1025,bs=1026,fr=1027,zp=1028,Wf=1029,Op=1030,Xf=1031,qf=1033,gl=33776,vl=33777,xl=33778,yl=33779,Jh=35840,jh=35841,Qh=35842,eu=35843,Yf=36196,tu=37492,nu=37496,iu=37808,su=37809,ru=37810,au=37811,ou=37812,lu=37813,cu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,_l=36492,vu=36494,xu=36495,Fp=36283,yu=36284,_u=36285,Mu=36286;var dr=2300,Es=2301,Ml=2302,bu=2400,Su=2401,Eu=2402,Bp=2500;var Kf=0,Jo=1,_a=2,Zf=3e3,Ss=3001,Hp=3200,Gp=3201,$f=0,Vp=1,Un="",Bt="srgb",on="srgb-linear",Yc="display-p3",jo="display-p3-linear",fo="linear",Xt="srgb",po="rec709",mo="p3";var zs=7680;var Tu=519,Wp=512,Xp=513,qp=514,Jf=515,Yp=516,Kp=517,Zp=518,$p=519,nc=35044;var Au="300 es",ic=1035,ki=2e3,go=2001,ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=1234567,$r=Math.PI/180,pr=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function Kc(i,e){return(i%e+e)%e}function Jp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jp(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function Qp(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function em(i,e=1){return e-Math.abs(Kc(i,e*2)-e)}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sm(i,e){return i+Math.random()*(e-i)}function rm(i){return i*(.5-Math.random())}function am(i){i!==void 0&&(wu=i);let e=wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function om(i){return i*$r}function lm(i){return i*pr}function sc(i){return(i&i-1)===0&&i!==0}function cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jf={DEG2RAD:$r,RAD2DEG:pr,generateUUID:Zn,clamp:pn,euclideanModulo:Kc,mapLinear:Jp,inverseLerp:jp,lerp:Jr,damp:Qp,pingpong:em,smoothstep:tm,smootherstep:nm,randInt:im,randFloat:sm,randFloatSpread:rm,seededRandom:am,degToRad:om,radToDeg:lm,isPowerOfTwo:sc,ceilPowerOfTwo:cm,floorPowerOfTwo:vo,setQuaternionFromProperEuler:hm,normalize:zt,denormalize:_i},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],_=s[0],p=s[3],m=s[6],M=s[1],x=s[4],g=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*p+o*x+l*C,r[6]=a*m+o*g+l*I,r[1]=c*_+h*M+u*R,r[4]=c*p+h*x+u*C,r[7]=c*m+h*g+u*I,r[2]=f*_+d*M+v*R,r[5]=f*p+d*x+v*C,r[8]=f*m+d*g+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new At;function Qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function um(){let i=ra("canvas");return i.style.display="block",i}var Ru={};function jr(i){i in Ru||(Ru[i]=!0,console.warn(i))}var Cu=new At().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Pu=new At().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pa={[on]:{transfer:fo,primaries:po,toReference:i=>i,fromReference:i=>i},[Bt]:{transfer:Xt,primaries:po,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[jo]:{transfer:fo,primaries:mo,toReference:i=>i.applyMatrix3(Pu),fromReference:i=>i.applyMatrix3(Cu)},[Yc]:{transfer:Xt,primaries:mo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Pu),fromReference:i=>i.applyMatrix3(Cu).convertLinearToSRGB()}},fm=new Set([on,jo]),It={enabled:!0,_workingColorSpace:on,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!fm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Pa[e].toReference,s=Pa[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Pa[i].primaries},getTransfer:function(i){return i===Un?fo:Pa[i].transfer}};function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Os===void 0&&(Os=ra("canvas")),Os.width=e.width,Os.height=e.height;let n=Os.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=lr(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(lr(t[n]/255)*255):t[n]=lr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dm=0,yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Zn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(El(s[a].image)):r.push(El(s[a]))}else r=El(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pm=0,_n=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=yn,a=es,o=Kn,l=Qi,c=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Zn(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ss?Bt:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Bt?Ss:Zf}set encoding(e){jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ss?Bt:Un}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Bf;_n.DEFAULT_ANISOTROPY=1;var Ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,g=(d+1)/2,R=(m+1)/2,C=(h+f)/4,I=(u+_)/4,$=(v+p)/4;return x>g&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=I/n):g>R?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=C/s,r=$/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=$/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-v)*(p-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-v)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends ts{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(jr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ss?Bt:Un),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ac=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==v){let p=1-o,m=l*f+c*d+h*v+u*_,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let R=Math.sqrt(x),C=Math.atan2(R,m*M);p=Math.sin(p*C)/R,o=Math.sin(o*C)/R}let g=o*M;if(l=l*p+f*g,c=c*p+d*g,h=h*p+v*g,u=u*p+_*g,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-o*d,e[t+2]=c*v+h*d+o*f-l*u,e[t+3]=h*v-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new U,Lu=new jt,In=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Ia.subVectors(this.max,Fr),Fs.subVectors(e.a,Fr),Bs.subVectors(e.b,Fr),Hs.subVectors(e.c,Fr),qi.subVectors(Bs,Fs),Yi.subVectors(Hs,Bs),ds.subVectors(Fs,Hs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return!Al(t,Fs,Bs,Hs,Ia)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Fs,Bs,Hs,Ia))?!1:(Da.crossVectors(qi,Yi),t=[Da.x,Da.y,Da.z],Al(t,Fs,Bs,Hs,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],ai=new U,La=new In,Fs=new U,Bs=new U,Hs=new U,qi=new U,Yi=new U,ds=new U,Fr=new U,Ia=new U,Da=new U,ps=new U;function Al(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mm=new In,Br=new U,wl=new U,Gn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(wl)),this.expandByPoint(Br.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new U,Rl=new U,Ua=new U,Ki=new U,Cl=new U,Na=new U,Pl=new U,mr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rl.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=Ki.dot(this.direction),l=-Ki.dot(Ua),c=Ki.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(Ua,f),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){Cl.subVectors(t,e),Na.subVectors(n,e),Pl.crossVectors(Cl,Na);let a=this.direction.dot(Pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,e);let l=o*this.direction.dot(Na.crossVectors(Ki,Na));if(l<0)return null;let c=o*this.direction.dot(Cl.cross(Ki));if(c<0||l+c>a)return null;let h=-o*Ki.dot(Pl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,v=c*h,_=c*u;t[0]=f+_*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,v=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,_=o*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gm,e,vm)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Zi.crossVectors(n,On),Zi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Zi.crossVectors(n,On)),Zi.normalize(),ka.crossVectors(On,Zi),s[0]=Zi.x,s[4]=ka.x,s[8]=On.x,s[1]=Zi.y,s[5]=ka.y,s[9]=On.y,s[2]=Zi.z,s[6]=ka.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],_=n[6],p=n[10],m=n[14],M=n[3],x=n[7],g=n[11],R=n[15],C=s[0],I=s[4],$=s[8],S=s[12],A=s[1],V=s[5],J=s[9],re=s[13],k=s[2],H=s[6],se=s[10],pe=s[14],he=s[3],Z=s[7],z=s[11],T=s[15];return r[0]=a*C+o*A+l*k+c*he,r[4]=a*I+o*V+l*H+c*Z,r[8]=a*$+o*J+l*se+c*z,r[12]=a*S+o*re+l*pe+c*T,r[1]=h*C+u*A+f*k+d*he,r[5]=h*I+u*V+f*H+d*Z,r[9]=h*$+u*J+f*se+d*z,r[13]=h*S+u*re+f*pe+d*T,r[2]=v*C+_*A+p*k+m*he,r[6]=v*I+_*V+p*H+m*Z,r[10]=v*$+_*J+p*se+m*z,r[14]=v*S+_*re+p*pe+m*T,r[3]=M*C+x*A+g*k+R*he,r[7]=M*I+x*V+g*H+R*Z,r[11]=M*$+x*J+g*se+R*z,r[15]=M*S+x*re+g*pe+R*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],_=e[7],p=e[11],m=e[15];return v*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+p*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],_=e[13],p=e[14],m=e[15],M=u*p*c-_*f*c+_*l*d-o*p*d-u*l*m+o*f*m,x=v*f*c-h*p*c-v*l*d+a*p*d+h*l*m-a*f*m,g=h*_*c-v*u*c+v*o*d-a*_*d-h*o*m+a*u*m,R=v*u*l-h*_*l-v*o*f+a*_*f+h*o*p-a*u*p,C=t*M+n*x+s*g+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=M*I,e[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*I,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*m+n*l*m)*I,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*I,e[4]=x*I,e[5]=(h*p*r-v*f*r+v*s*d-t*p*d-h*s*m+t*f*m)*I,e[6]=(v*l*r-a*p*r-v*s*c+t*p*c+a*s*m-t*l*m)*I,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*I,e[8]=g*I,e[9]=(v*u*r-h*_*r-v*n*d+t*_*d+h*n*m-t*u*m)*I,e[10]=(a*_*r-v*o*r+v*n*c-t*_*c-a*n*m+t*o*m)*I,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*I,e[12]=R*I,e[13]=(h*_*s-v*u*s+v*n*f-t*_*f-h*n*p+t*u*p)*I,e[14]=(v*o*s-a*_*s-v*n*l+t*_*l+a*n*p-t*o*p)*I,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,_=a*h,p=a*u,m=o*u,M=l*c,x=l*h,g=l*u,R=n.x,C=n.y,I=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+g)*R,s[2]=(v-x)*R,s[3]=0,s[4]=(d-g)*C,s[5]=(1-(f+m))*C,s[6]=(p+M)*C,s[7]=0,s[8]=(v+x)*I,s[9]=(p-M)*I,s[10]=(1-(f+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,h=1/a,u=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ki){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,v;if(o===ki)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===go)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ki){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,d=(n+s)*h,v,_;if(o===ki)v=(a+r)*u,_=-2*u;else if(o===go)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new U,oi=new ft,gm=new U(0,0,0),vm=new U(1,1,1),Zi=new U,ka=new U,On=new U,Iu=new ft,Du=new jt,gr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xm=0,Uu=new U,Vs=new jt,Ci=new ft,za=new U,Hr=new U,ym=new U,_m=new jt,Nu=new U(1,0,0),ku=new U(0,1,0),zu=new U(0,0,1),Mm={type:"added"},bm={type:"removed"},Wt=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new gr,n=new jt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new At}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Hr,za,this.up):Ci.lookAt(za,Hr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Mm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new U(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new U,Pi=new U,Ll=new U,Li=new U,Ws=new U,Xs=new U,Ou=new U,Il=new U,Dl=new U,Ul=new U,Oa=!1,_s=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Pi.subVectors(n,t),Ll.subVectors(e,t);let a=li.dot(li),o=li.dot(Pi),l=li.dot(Ll),c=Pi.dot(Pi),h=Pi.dot(Ll),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getUV(e,t,n,s,r,a,o,l){return Oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oa=!0),this.getInterpolation(e,t,n,s,r,a,o,l)}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Pi.subVectors(e,t),li.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),li.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oa=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),Il.subVectors(e,n);let l=Ws.dot(Il),c=Xs.dot(Il);if(l<=0&&c<=0)return t.copy(n);Dl.subVectors(e,s);let h=Ws.dot(Dl),u=Xs.dot(Dl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ws,a);Ul.subVectors(e,r);let d=Ws.dot(Ul),v=Xs.dot(Ul);if(v>=0&&d<=v)return t.copy(r);let _=d*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Xs,o);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return Ou.subVectors(r,s),o=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector(Ou,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=Kc(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nl(a,r,e+1/3),this.g=Nl(a,r,e),this.b=Nl(a,r,e-1/3)}return It.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=Sl(e.r),this.g=Sl(e.g),this.b=Sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return It.fromWorkingColorSpace(An.copy(this),e),Math.round(pn(An.r*255,0,255))*65536+Math.round(pn(An.g*255,0,255))*256+Math.round(pn(An.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Bt){It.fromWorkingColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Fa);let n=Jr($i.h,Fa.h,t),s=Jr($i.s,Fa.s,t),r=Jr($i.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new qe;qe.NAMES=ed;var Sm=0,Dn=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=or,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=ia,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ql&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new U,Ba=new De,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var bo=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Em=0,Yn=new ft,kl=new Wt,qs=new U,Fn=new In,Gr=new In,dn=new U,wt=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?So:bo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Fn.min,Gr.min),Fn.expandByPoint(dn),dn.addVectors(Fn.max,Gr.max),Fn.expandByPoint(dn)):(Fn.expandByPoint(Gr.min),Fn.expandByPoint(Gr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),dn.add(qs)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<o;A++)c[A]=new U,h[A]=new U;let u=new U,f=new U,d=new U,v=new De,_=new De,p=new De,m=new U,M=new U;function x(A,V,J){u.fromArray(s,A*3),f.fromArray(s,V*3),d.fromArray(s,J*3),v.fromArray(a,A*2),_.fromArray(a,V*2),p.fromArray(a,J*2),f.sub(u),d.sub(u),_.sub(v),p.sub(v);let re=1/(_.x*p.y-p.x*_.y);isFinite(re)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(re),M.copy(d).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(re),c[A].add(m),c[V].add(m),c[J].add(m),h[A].add(M),h[V].add(M),h[J].add(M))}let g=this.groups;g.length===0&&(g=[{start:0,count:n.length}]);for(let A=0,V=g.length;A<V;++A){let J=g[A],re=J.start,k=J.count;for(let H=re,se=re+k;H<se;H+=3)x(n[H+0],n[H+1],n[H+2])}let R=new U,C=new U,I=new U,$=new U;function S(A){I.fromArray(r,A*3),$.copy(I);let V=c[A];R.copy(V),R.sub(I.multiplyScalar(I.dot(V))).normalize(),C.crossVectors($,V);let re=C.dot(h[A])<0?-1:1;l[A*4]=R.x,l[A*4+1]=R.y,l[A*4+2]=R.z,l[A*4+3]=re}for(let A=0,V=g.length;A<V;++A){let J=g[A],re=J.start,k=J.count;for(let H=re,se=re+k;H<se;H+=3)S(n[H+0]),S(n[H+1]),S(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fu=new ft,ms=new mr,Ha=new Gn,Bu=new U,Ys=new U,Ks=new U,Zs=new U,zl=new U,Ga=new U,Va=new De,Wa=new De,Xa=new De,Hu=new U,Gu=new U,Vu=new U,qa=new U,Ya=new U,je=class extends Wt{constructor(e=new wt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(zl.fromBufferAttribute(u,e),a?Ga.addScaledVector(zl,h):Ga.addScaledVector(zl.sub(t),h))}t.add(Ga)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Ha.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ha,Bu)===null||ms.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Fu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Fu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],m=a[p.materialIndex],M=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let g=M,R=x;g<R;g+=3){let C=o.getX(g),I=o.getX(g+1),$=o.getX(g+2);s=Ka(this,m,e,n,c,h,u,C,I,$),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=v,m=_;p<m;p+=3){let M=o.getX(p),x=o.getX(p+1),g=o.getX(p+2);s=Ka(this,a,e,n,c,h,u,M,x,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let p=f[v],m=a[p.materialIndex],M=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let g=M,R=x;g<R;g+=3){let C=g,I=g+1,$=g+2;s=Ka(this,m,e,n,c,h,u,C,I,$),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=v,m=_;p<m;p+=3){let M=p,x=p+1,g=p+2;s=Ka(this,a,e,n,c,h,u,M,x,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Tm(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function Ka(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ys),i.getVertexPosition(l,Ks),i.getVertexPosition(c,Zs);let h=Tm(i,e,t,n,Ys,Ks,Zs,qa);if(h){s&&(Va.fromBufferAttribute(s,o),Wa.fromBufferAttribute(s,l),Xa.fromBufferAttribute(s,c),h.uv=_s.getInterpolation(qa,Ys,Ks,Zs,Va,Wa,Xa,new De)),r&&(Va.fromBufferAttribute(r,o),Wa.fromBufferAttribute(r,l),Xa.fromBufferAttribute(r,c),h.uv1=_s.getInterpolation(qa,Ys,Ks,Zs,Va,Wa,Xa,new De),h.uv2=h.uv1),a&&(Hu.fromBufferAttribute(a,o),Gu.fromBufferAttribute(a,l),Vu.fromBufferAttribute(a,c),h.normal=_s.getInterpolation(qa,Ys,Ks,Zs,Hu,Gu,Vu,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};_s.getNormal(Ys,Ks,Zs,u.normal),h.face=u}return h}var wn=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function v(_,p,m,M,x,g,R,C,I,$,S){let A=g/I,V=R/$,J=g/2,re=R/2,k=C/2,H=I+1,se=$+1,pe=0,he=0,Z=new U;for(let z=0;z<se;z++){let T=z*V-re;for(let Y=0;Y<H;Y++){let F=Y*A-J;Z[_]=F*M,Z[p]=T*x,Z[m]=k,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[m]=C>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Y/I),u.push(1-z/$),pe+=1}}for(let z=0;z<$;z++)for(let T=0;T<I;T++){let Y=f+T+H*z,F=f+T+H*(z+1),G=f+(T+1)+H*(z+1),te=f+(T+1)+H*z;l.push(Y,F,te),l.push(F,G,te),he+=6}o.addGroup(d,he,S),d+=he,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let s in n)e[s]=n[s]}return e}function Am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function td(i){return i.getRenderTarget()===null?i.outputColorSpace:It.workingColorSpace}var Ar={clone:vr,merge:Ln},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Eo=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nt=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Js=1,oc=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt($s,Js,e,t);s.layers=this.layers,this.add(s);let r=new Nt($s,Js,e,t);r.layers=this.layers,this.add(r);let a=new Nt($s,Js,e,t);a.layers=this.layers,this.add(a);let o=new Nt($s,Js,e,t);o.layers=this.layers,this.add(o);let l=new Nt($s,Js,e,t);l.layers=this.layers,this.add(l);let c=new Nt($s,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},To=class extends _n{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(jr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ss?Bt:Un),this.texture=new To(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Mi});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=yn),new oc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ol=new U,Cm=new U,Pm=new At,Ui=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ol.subVectors(n,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pm.getNormalMatrix(e),s=this.coplanarPoint(Ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Gn,Za=new U,aa=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],v=s[9],_=s[10],p=s[11],m=s[12],M=s[13],x=s[14],g=s[15];if(n[0].setComponents(l-r,f-c,p-d,g-m).normalize(),n[1].setComponents(l+r,f+c,p+d,g+m).normalize(),n[2].setComponents(l+a,f+h,p+v,g+M).normalize(),n[3].setComponents(l-a,f-h,p-v,g-M).normalize(),n[4].setComponents(l-o,f-u,p-_,g-x).normalize(),t===ki)n[5].setComponents(l+o,f+u,p+_,g+x).normalize();else if(t===go)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lm(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,v=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&v.length===0&&i.bufferSubData(u,0,f),v.length!==0){for(let _=0,p=v.length;_<p;_++){let m=v[_];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Qt=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],v=[],_=[],p=[];for(let m=0;m<h;m++){let M=m*f-a;for(let x=0;x<c;x++){let g=x*u-r;v.push(g,-M,0),_.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let x=M+c*m,g=M+c*(m+1),R=M+1+c*(m+1),C=M+1+c*m;d.push(x,g,C),d.push(g,R,C)}this.setIndex(d),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`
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
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,L0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Im,alphahash_pars_fragment:Dm,alphamap_fragment:Um,alphamap_pars_fragment:Nm,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Om,aomap_pars_fragment:Fm,batching_pars_vertex:Bm,batching_vertex:Hm,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:Jm,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:e0,common:t0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:a0,emissivemap_pars_fragment:o0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:T0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:v0,fog_pars_fragment:x0,gradientmap_pars_fragment:y0,lightmap_fragment:_0,lightmap_pars_fragment:M0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:S0,lights_pars_begin:E0,lights_toon_fragment:A0,lights_toon_pars_fragment:w0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:L0,lights_fragment_begin:I0,lights_fragment_maps:D0,lights_fragment_end:U0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:O0,map_fragment:F0,map_pars_fragment:B0,map_particle_fragment:H0,map_particle_pars_fragment:G0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:K0,normal_fragment_begin:Z0,normal_fragment_maps:$0,normal_pars_fragment:J0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:vg,skinning_pars_vertex:xg,skinning_vertex:yg,skinnormal_vertex:_g,specularmap_fragment:Mg,specularmap_pars_fragment:bg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:wg,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Lg,background_frag:Ig,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:Ng,cube_frag:kg,depth_vert:zg,depth_frag:Og,distanceRGBA_vert:Fg,distanceRGBA_frag:Bg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:Kg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:Jg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},Ge={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},yi={basic:{uniforms:Ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Ln([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Ln([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Ln([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new qe(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Ln([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Ln([Ge.points,Ge.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Ln([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Ln([Ge.common,Ge.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Ln([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Ln([Ge.sprite,Ge.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Ln([Ge.common,Ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Ln([Ge.lights,Ge.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};yi.physical={uniforms:Ln([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var $a={r:0,b:0,g:0};function uv(i,e,t,n,s,r,a){let o=new qe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(p,m){let M=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?t:e).get(x)),x===null?_(o,l):x&&x.isColor&&(_(x,1),M=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===$o)?(h===void 0&&(h=new je(new wn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:vr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=It.getTransfer(x.colorSpace)!==Xt,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new je(new Qt(2,2),new yt({name:"BackgroundMaterial",uniforms:vr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=It.getTransfer(x.colorSpace)!==Xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB($a,td(i)),n.buffers.color.setClear($a.r,$a.g,$a.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(o,l)},render:v}}function fv(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(k,H,se,pe,he){let Z=!1;if(a){let z=_(pe,se,H);c!==z&&(c=z,d(c.object)),Z=m(k,pe,se,he),Z&&M(k,pe,se,he)}else{let z=H.wireframe===!0;(c.geometry!==pe.id||c.program!==se.id||c.wireframe!==z)&&(c.geometry=pe.id,c.program=se.id,c.wireframe=z,Z=!0)}he!==null&&t.update(he,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,$(k,H,se,pe),he!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(he).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(k){return n.isWebGL2?i.bindVertexArray(k):r.bindVertexArrayOES(k)}function v(k){return n.isWebGL2?i.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function _(k,H,se){let pe=se.wireframe===!0,he=o[k.id];he===void 0&&(he={},o[k.id]=he);let Z=he[H.id];Z===void 0&&(Z={},he[H.id]=Z);let z=Z[pe];return z===void 0&&(z=p(f()),Z[pe]=z),z}function p(k){let H=[],se=[],pe=[];for(let he=0;he<s;he++)H[he]=0,se[he]=0,pe[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:se,attributeDivisors:pe,object:k,attributes:{},index:null}}function m(k,H,se,pe){let he=c.attributes,Z=H.attributes,z=0,T=se.getAttributes();for(let Y in T)if(T[Y].location>=0){let G=he[Y],te=Z[Y];if(te===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(te=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(te=k.instanceColor)),G===void 0||G.attribute!==te||te&&G.data!==te.data)return!0;z++}return c.attributesNum!==z||c.index!==pe}function M(k,H,se,pe){let he={},Z=H.attributes,z=0,T=se.getAttributes();for(let Y in T)if(T[Y].location>=0){let G=Z[Y];G===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(G=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(G=k.instanceColor));let te={};te.attribute=G,G&&G.data&&(te.data=G.data),he[Y]=te,z++}c.attributes=he,c.attributesNum=z,c.index=pe}function x(){let k=c.newAttributes;for(let H=0,se=k.length;H<se;H++)k[H]=0}function g(k){R(k,0)}function R(k,H){let se=c.newAttributes,pe=c.enabledAttributes,he=c.attributeDivisors;se[k]=1,pe[k]===0&&(i.enableVertexAttribArray(k),pe[k]=1),he[k]!==H&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,H),he[k]=H)}function C(){let k=c.newAttributes,H=c.enabledAttributes;for(let se=0,pe=H.length;se<pe;se++)H[se]!==k[se]&&(i.disableVertexAttribArray(se),H[se]=0)}function I(k,H,se,pe,he,Z,z){z===!0?i.vertexAttribIPointer(k,H,se,he,Z):i.vertexAttribPointer(k,H,se,pe,he,Z)}function $(k,H,se,pe){if(n.isWebGL2===!1&&(k.isInstancedMesh||pe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let he=pe.attributes,Z=se.getAttributes(),z=H.defaultAttributeValues;for(let T in Z){let Y=Z[T];if(Y.location>=0){let F=he[T];if(F===void 0&&(T==="instanceMatrix"&&k.instanceMatrix&&(F=k.instanceMatrix),T==="instanceColor"&&k.instanceColor&&(F=k.instanceColor)),F!==void 0){let G=F.normalized,te=F.itemSize,ge=t.get(F);if(ge===void 0)continue;let j=ge.buffer,B=ge.type,xe=ge.bytesPerElement,Ce=n.isWebGL2===!0&&(B===i.INT||B===i.UNSIGNED_INT||F.gpuType===Hf);if(F.isInterleavedBufferAttribute){let be=F.data,q=be.stride,ae=F.offset;if(be.isInstancedInterleavedBuffer){for(let Ae=0;Ae<Y.locationSize;Ae++)R(Y.location+Ae,be.meshPerAttribute);k.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ae=0;Ae<Y.locationSize;Ae++)g(Y.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ae=0;Ae<Y.locationSize;Ae++)I(Y.location+Ae,te/Y.locationSize,B,G,q*xe,(ae+te/Y.locationSize*Ae)*xe,Ce)}else{if(F.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)R(Y.location+be,F.meshPerAttribute);k.isInstancedMesh!==!0&&pe._maxInstanceCount===void 0&&(pe._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let be=0;be<Y.locationSize;be++)g(Y.location+be);i.bindBuffer(i.ARRAY_BUFFER,j);for(let be=0;be<Y.locationSize;be++)I(Y.location+be,te/Y.locationSize,B,G,te*xe,te/Y.locationSize*be*xe,Ce)}}else if(z!==void 0){let G=z[T];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(Y.location,G);break;case 3:i.vertexAttrib3fv(Y.location,G);break;case 4:i.vertexAttrib4fv(Y.location,G);break;default:i.vertexAttrib1fv(Y.location,G)}}}}C()}function S(){J();for(let k in o){let H=o[k];for(let se in H){let pe=H[se];for(let he in pe)v(pe[he].object),delete pe[he];delete H[se]}delete o[k]}}function A(k){if(o[k.id]===void 0)return;let H=o[k.id];for(let se in H){let pe=H[se];for(let he in pe)v(pe[he].object),delete pe[he];delete H[se]}delete o[k.id]}function V(k){for(let H in o){let se=o[H];if(se[k.id]===void 0)continue;let pe=se[k.id];for(let he in pe)v(pe[he].object),delete pe[he];delete se[k.id]}}function J(){re(),h=!0,c!==l&&(c=l,d(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:J,resetDefaultState:re,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:V,initAttributes:x,enableAttribute:g,disableUnusedAttributes:C}}function dv(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,v;if(s)d=i,v="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[v](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<f;v++)this.render(h[v],u[v]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_];t.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function pv(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,g=a||e.has("OES_texture_float"),R=x&&g,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:x,floatFragmentTextures:g,floatVertexTextures:R,maxSamples:C}}function mv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ui,o=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,x=M*4,g=m.clippingState||null;l.value=g,g=h(v,f,x,d);for(let R=0;R!==x;++R)g[R]=t[R];m.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,v!==!0||p===null){let m=d+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,g=d;x!==_;++x,g+=4)a.copy(u[x]).applyMatrix4(M,o),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function gv(i){let e=new WeakMap;function t(a,o){return o===ec?a.mapping=hr:o===tc&&(a.mapping=ur),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ec||o===tc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new lc(l.height/2);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ns=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sr=4,Wu=[.125,.215,.35,.446,.526,.582],ys=20,Fl=new ns,Xu=new qe,Bl=null,Hl=0,Gl=0,vs=(1+Math.sqrt(5))/2,js=1/vs,qu=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,vs,js),new U(0,vs,-js),new U(js,0,vs),new U(-js,0,vs),new U(vs,js,0),new U(-vs,js,0)],xr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Bl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Hl,Gl),e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Nn,format:Kn,colorSpace:on,depthBuffer:!1},s=Yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=xv(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,n,s){let o=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Xu),h.toneMapping=bi,h.autoClear=!1;let d=new Dt({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),v=new je(new wn,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(Xu),_=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let x=this._cubeSize;Ja(s,M*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(v,o),h.render(e,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ja(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qu[(s-1)%qu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),_=r/v,p=isFinite(r)?1+Math.floor(h*_):ys;p>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ys}`);let m=[],M=0;for(let I=0;I<ys;++I){let $=I/_,S=Math.exp(-$*$/2);m.push(S),I===0?M+=S:I<p&&(M+=2*S)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-n;let g=this._sizeLods[s],R=3*g*(s>x-sr?s-x+sr:0),C=4*(this._cubeSize-g);Ja(t,R,C,3*g,2*g),l.setRenderTarget(t),l.render(u,Fl)}};function vv(i){let e=[],t=[],n=[],s=i,r=i-sr+1+Wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-sr?l=Wu[a-i+sr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,_=3,p=2,m=1,M=new Float32Array(_*v*d),x=new Float32Array(p*v*d),g=new Float32Array(m*v*d);for(let C=0;C<d;C++){let I=C%3*2/3-1,$=C>2?0:-1,S=[I,$,0,I+2/3,$,0,I+2/3,$+1,0,I,$,0,I+2/3,$+1,0,I,$+1,0];M.set(S,_*v*C),x.set(f,p*v*C);let A=[C,C,C,C,C,C];g.set(A,m*v*C)}let R=new wt;R.setAttribute("position",new kt(M,_)),R.setAttribute("uv",new kt(x,p)),R.setAttribute("faceIndex",new kt(g,m)),e.push(R),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yu(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xv(i,e,t){let n=new Float32Array(ys),s=new U(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ku(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Zu(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function yv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ec||l===tc,h=l===hr||l===ur;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new xr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new xr(i));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _v(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let _=f.morphAttributes[v];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)e.update(f[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let _=d[v];for(let p=0,m=_.length;p<m;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,v=u.attributes.position,_=0;if(d!==null){let M=d.array;_=d.version;for(let x=0,g=M.length;x<g;x+=3){let R=M[x+0],C=M[x+1],I=M[x+2];f.push(R,C,C,I,I,R)}}else if(v!==void 0){let M=v.array;_=v.version;for(let x=0,g=M.length/3-1;x<g;x+=3){let R=x+0,C=x+1,I=x+2;f.push(R,C,C,I,I,R)}}else return;let p=new(Qf(f)?So:bo)(f,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bv(i,e,t,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,v){i.drawElements(r,v,o,d*l),t.update(v,r,1)}function u(d,v,_){if(_===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,v,o,d*l,_),t.update(v,r,_)}function f(d,v,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(d[m]/l,v[m]);else{p.multiDrawElementsWEBGL(r,v,0,o,d,0,_);let m=0;for(let M=0;M<_;M++)m+=v[M];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Sv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ev(i,e){return i[0]-e[0]}function Tv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Av(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new Ht,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==v){let k=function(){J.dispose(),r.delete(h),h.removeEventListener("dispose",k)};_!==void 0&&_.texture.dispose();let M=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,g=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],$=0;M===!0&&($=1),x===!0&&($=2),g===!0&&($=3);let S=h.attributes.position.count*$,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let V=new Float32Array(S*A*4*v),J=new _o(V,S,A,v);J.type=Ni,J.needsUpdate=!0;let re=$*4;for(let H=0;H<v;H++){let se=R[H],pe=C[H],he=I[H],Z=S*A*4*H;for(let z=0;z<se.count;z++){let T=z*re;M===!0&&(a.fromBufferAttribute(se,z),V[Z+T+0]=a.x,V[Z+T+1]=a.y,V[Z+T+2]=a.z,V[Z+T+3]=0),x===!0&&(a.fromBufferAttribute(pe,z),V[Z+T+4]=a.x,V[Z+T+5]=a.y,V[Z+T+6]=a.z,V[Z+T+7]=0),g===!0&&(a.fromBufferAttribute(he,z),V[Z+T+8]=a.x,V[Z+T+9]=a.y,V[Z+T+10]=a.z,V[Z+T+11]=he.itemSize===4?a.w:1)}}_={count:v,texture:J,size:new De(S,A)},r.set(h,_),h.addEventListener("dispose",k)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,v=n[h.id];if(v===void 0||v.length!==d){v=[];for(let x=0;x<d;x++)v[x]=[x,0];n[h.id]=v}for(let x=0;x<d;x++){let g=v[x];g[0]=x,g[1]=f[x]}v.sort(Tv);for(let x=0;x<8;x++)x<d&&v[x][1]?(o[x][0]=v[x][0],o[x][1]=v[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Ev);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let g=o[x],R=g[0],C=g[1];R!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+x)!==_[R]&&h.setAttribute("morphTarget"+x,_[R]),p&&h.getAttribute("morphNormal"+x)!==p[R]&&h.setAttribute("morphNormal"+x,p[R]),s[x]=C,m+=C):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let M=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function wv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ao=class extends _n{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:bs,h!==bs&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=Ji),n===void 0&&h===fr&&(n=Ms),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},id=new _n,sd=new Ao(1,1);sd.compareFunction=Jf;var rd=new _o,ad=new ac,od=new To,$u=[],Ju=[],ju=new Float32Array(16),Qu=new Float32Array(9),ef=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),cn(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),cn(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;ju.set(n),i.uniformMatrix4fv(this.addr,!1,ju),cn(t,n)}}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?sd:id;t.setTexture2D(e||r,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ad,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||od,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Lv;case 35674:return Iv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Ov;case 5125:return Fv;case 36294:return Bv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function $v(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Jv(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ex(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tx(i,e){i.uniform1iv(this.addr,e)}function nx(i,e){i.uniform2iv(this.addr,e)}function ix(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function ox(i,e){i.uniform3uiv(this.addr,e)}function lx(i,e){i.uniform4uiv(this.addr,e)}function cx(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||id,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function ux(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||od,r[a])}function fx(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rd,r[a])}function dx(i){switch(i){case 5126:return Kv;case 35664:return Zv;case 35665:return $v;case 35666:return Jv;case 35674:return jv;case 35675:return Qv;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dx(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function tf(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tf(t,c===void 0?new cc(o,i,e):new hc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new uc(o),tf(t,u)),t=u}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);px(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function nf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mx=37297,gx=0;function vx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function xx(i){let e=It.getPrimaries(It.workingColorSpace),t=It.getPrimaries(i),n;switch(e===t?n="":e===mo&&t===po?n="LinearDisplayP3ToLinearSRGB":e===po&&t===mo&&(n="LinearSRGBToLinearDisplayP3"),i){case on:case jo:return[n,"LinearTransferOETF"];case Bt:case Yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vx(i.getShaderSource(e),a)}else return s}function yx(i,e){let t=xx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function _x(i,e){let t;switch(e){case Tp:t="Linear";break;case Ap:t="Reinhard";break;case wp:t="OptimizedCineon";break;case Rp:t="ACESFilmic";break;case Pp:t="AgX";break;case Cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rr).join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(rr).join(`
`)}function Sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ex(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Tx,wx)}var Ax=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function wx(i,e){let t=bt[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(Rx,Cx)}function Cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case $o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ix(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function Dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ff:e="ENVMAP_BLENDING_MULTIPLY";break;case Sp:e="ENVMAP_BLENDING_MIX";break;case Ep:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Nx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Px(t),c=Lx(t),h=Ix(t),u=Dx(t),f=Ux(t),d=t.isWebGL2?"":Mx(t),v=bx(t),_=Sx(r),p=s.createProgram(),m,M,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(rr).join(`
`),m.length>0&&(m+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(rr).join(`
`),M.length>0&&(M+=`
`)):(m=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),M=[d,lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?bt.tonemapping_pars_fragment:"",t.toneMapping!==bi?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=fc(a),a=rf(a,t),a=af(a,t),o=fc(o),o=rf(o,t),o=af(o,t),a=of(a),o=of(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let g=x+m+a,R=x+M+o,C=nf(s,s.VERTEX_SHADER,g),I=nf(s,s.FRAGMENT_SHADER,R);s.attachShader(p,C),s.attachShader(p,I),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function $(J){if(i.debug.checkShaderErrors){let re=s.getProgramInfoLog(p).trim(),k=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(I).trim(),se=!0,pe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,I);else{let he=sf(s,C,"vertex"),Z=sf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+he+`
`+Z)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(k===""||H==="")&&(pe=!1);pe&&(J.diagnostics={runnable:se,programLog:re,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:M}})}s.deleteShader(C),s.deleteShader(I),S=new cr(s,p),A=Ex(s,p)}let S;this.getUniforms=function(){return S===void 0&&$(this),S};let A;this.getAttributes=function(){return A===void 0&&$(this),A};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(p,mx)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=I,this}var kx=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pc(e),t.set(e,n)),n}},pc=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function zx(i,e,t,n,s,r,a){let o=new Mo,l=new dc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function p(S,A,V,J,re){let k=J.fog,H=re.geometry,se=S.isMeshStandardMaterial?J.environment:null,pe=(S.isMeshStandardMaterial?t:e).get(S.envMap||se),he=pe&&pe.mapping===$o?pe.image.height:null,Z=v[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,T=z!==void 0?z.length:0,Y=0;H.morphAttributes.position!==void 0&&(Y=1),H.morphAttributes.normal!==void 0&&(Y=2),H.morphAttributes.color!==void 0&&(Y=3);let F,G,te,ge;if(Z){let st=yi[Z];F=st.vertexShader,G=st.fragmentShader}else F=S.vertexShader,G=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),ge=l.getFragmentShaderID(S);let j=i.getRenderTarget(),B=re.isInstancedMesh===!0,xe=re.isBatchedMesh===!0,Ce=!!S.map,be=!!S.matcap,q=!!pe,ae=!!S.aoMap,Ae=!!S.lightMap,Se=!!S.bumpMap,ce=!!S.normalMap,Pe=!!S.displacementMap,ke=!!S.emissiveMap,P=!!S.metalnessMap,E=!!S.roughnessMap,ne=S.anisotropy>0,Ee=S.clearcoat>0,_e=S.iridescence>0,Q=S.sheen>0,Fe=S.transmission>0,Le=ne&&!!S.anisotropyMap,Ve=Ee&&!!S.clearcoatMap,We=Ee&&!!S.clearcoatNormalMap,Ze=Ee&&!!S.clearcoatRoughnessMap,we=_e&&!!S.iridescenceMap,lt=_e&&!!S.iridescenceThicknessMap,Xe=Q&&!!S.sheenColorMap,et=Q&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Be=!!S.specularColorMap,tt=!!S.specularIntensityMap,dt=Fe&&!!S.transmissionMap,Et=Fe&&!!S.thicknessMap,nt=!!S.gradientMap,Ue=!!S.alphaMap,W=S.alphaTest>0,He=!!S.alphaHash,ze=!!S.extensions,O=!!H.attributes.uv1,fe=!!H.attributes.uv2,Re=!!H.attributes.uv3,Je=bi;return S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Je=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:F,fragmentShader:G,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:xe,instancing:B,instancingColor:B&&re.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:on,map:Ce,matcap:be,envMap:q,envMapMode:q&&pe.mapping,envMapCubeUVHeight:he,aoMap:ae,lightMap:Ae,bumpMap:Se,normalMap:ce,displacementMap:f&&Pe,emissiveMap:ke,normalMapObjectSpace:ce&&S.normalMapType===Vp,normalMapTangentSpace:ce&&S.normalMapType===$f,metalnessMap:P,roughnessMap:E,anisotropy:ne,anisotropyMap:Le,clearcoat:Ee,clearcoatMap:Ve,clearcoatNormalMap:We,clearcoatRoughnessMap:Ze,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:lt,sheen:Q,sheenColorMap:Xe,sheenRoughnessMap:et,specularMap:$e,specularColorMap:Be,specularIntensityMap:tt,transmission:Fe,transmissionMap:dt,thicknessMap:Et,gradientMap:nt,opaque:S.transparent===!1&&S.blending===or,alphaMap:Ue,alphaTest:W,alphaHash:He,combine:S.combine,mapUv:Ce&&_(S.map.channel),aoMapUv:ae&&_(S.aoMap.channel),lightMapUv:Ae&&_(S.lightMap.channel),bumpMapUv:Se&&_(S.bumpMap.channel),normalMapUv:ce&&_(S.normalMap.channel),displacementMapUv:Pe&&_(S.displacementMap.channel),emissiveMapUv:ke&&_(S.emissiveMap.channel),metalnessMapUv:P&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:Le&&_(S.anisotropyMap.channel),clearcoatMapUv:Ve&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:et&&_(S.sheenRoughnessMap.channel),specularMapUv:$e&&_(S.specularMap.channel),specularColorMapUv:Be&&_(S.specularColorMap.channel),specularIntensityMapUv:tt&&_(S.specularIntensityMap.channel),transmissionMapUv:dt&&_(S.transmissionMap.channel),thicknessMapUv:Et&&_(S.thicknessMap.channel),alphaMapUv:Ue&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ce||ne),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:O,vertexUv2s:fe,vertexUv3s:Re,pointsUvs:re.isPoints===!0&&!!H.attributes.uv&&(Ce||Ue),fog:!!k,useFog:S.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:re.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:Y,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&It.getTransfer(S.map.colorSpace)===Xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zt,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:ze&&S.extensions.derivatives===!0,extensionFragDepth:ze&&S.extensions.fragDepth===!0,extensionDrawBuffers:ze&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:ze&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ze&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let V in S.defines)A.push(V),A.push(S.defines[V]);return S.isRawShaderMaterial===!1&&(M(A,S),x(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function M(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function x(S,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),S.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function g(S){let A=v[S.type],V;if(A){let J=yi[A];V=Ar.clone(J.uniforms)}else V=S.uniforms;return V}function R(S,A){let V;for(let J=0,re=c.length;J<re;J++){let k=c[J];if(k.cacheKey===A){V=k,++V.usedTimes;break}}return V===void 0&&(V=new Nx(i,A,S,r),c.push(V)),V}function C(S){if(--S.usedTimes===0){let A=c.indexOf(S);c[A]=c[c.length-1],c.pop(),S.destroy()}}function I(S){l.remove(S)}function $(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:c,dispose:$}}function Ox(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,v,_,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:_,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function o(u,f,d,v,_,p){let m=a(u,f,d,v,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,v,_,p){let m=a(u,f,d,v,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||Fx),n.length>1&&n.sort(f||cf),s.length>1&&s.sort(f||cf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hf,i.set(n,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vx=0;function Wx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xx(i,e){let t=new Hx,n=Gx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new U);let r=new U,a=new ft,o=new ft;function l(h,u){let f=0,d=0,v=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let _=0,p=0,m=0,M=0,x=0,g=0,R=0,C=0,I=0,$=0,S=0;h.sort(Wx);let A=u===!0?Math.PI:1;for(let J=0,re=h.length;J<re;J++){let k=h[J],H=k.color,se=k.intensity,pe=k.distance,he=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=H.r*se*A,d+=H.g*se*A,v+=H.b*se*A;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(k.sh.coefficients[Z],se);S++}else if(k.isDirectionalLight){let Z=t.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity*A),k.castShadow){let z=k.shadow,T=n.get(k);T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,s.directionalShadow[_]=T,s.directionalShadowMap[_]=he,s.directionalShadowMatrix[_]=k.shadow.matrix,g++}s.directional[_]=Z,_++}else if(k.isSpotLight){let Z=t.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(H).multiplyScalar(se*A),Z.distance=pe,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,s.spot[m]=Z;let z=k.shadow;if(k.map&&(s.spotLightMap[I]=k.map,I++,z.updateMatrices(k),k.castShadow&&$++),s.spotLightMatrix[m]=z.matrix,k.castShadow){let T=n.get(k);T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,s.spotShadow[m]=T,s.spotShadowMap[m]=he,C++}m++}else if(k.isRectAreaLight){let Z=t.get(k);Z.color.copy(H).multiplyScalar(se),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),s.rectArea[M]=Z,M++}else if(k.isPointLight){let Z=t.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity*A),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){let z=k.shadow,T=n.get(k);T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,T.shadowCameraNear=z.camera.near,T.shadowCameraFar=z.camera.far,s.pointShadow[p]=T,s.pointShadowMap[p]=he,s.pointShadowMatrix[p]=k.shadow.matrix,R++}s.point[p]=Z,p++}else if(k.isHemisphereLight){let Z=t.get(k);Z.skyColor.copy(k.color).multiplyScalar(se*A),Z.groundColor.copy(k.groundColor).multiplyScalar(se*A),s.hemi[x]=Z,x++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=v;let V=s.hash;(V.directionalLength!==_||V.pointLength!==p||V.spotLength!==m||V.rectAreaLength!==M||V.hemiLength!==x||V.numDirectionalShadows!==g||V.numPointShadows!==R||V.numSpotShadows!==C||V.numSpotMaps!==I||V.numLightProbes!==S)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=g,s.directionalShadowMap.length=g,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=g,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=C+I-$,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=$,s.numLightProbes=S,V.directionalLength=_,V.pointLength=p,V.spotLength=m,V.rectAreaLength=M,V.hemiLength=x,V.numDirectionalShadows=g,V.numPointShadows=R,V.numSpotShadows=C,V.numSpotMaps=I,V.numLightProbes=S,s.version=Vx++)}function c(h,u){let f=0,d=0,v=0,_=0,p=0,m=u.matrixWorldInverse;for(let M=0,x=h.length;M<x;M++){let g=h[M];if(g.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),f++}else if(g.isSpotLight){let R=s.spot[v];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(g.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(g.width*.5,0,0),R.halfHeight.set(0,g.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let R=s.point[d];R.position.setFromMatrixPosition(g.matrixWorld),R.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(g.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function uf(i,e){let t=new Xx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qx(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new uf(i,e),t.set(r,[l])):a>=o.length?(l=new uf(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var mc=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function Zx(i,e,t){let n=new aa,s=new De,r=new De,a=new Ht,o=new mc({depthPacking:Gp}),l=new gc,c={},h=t.maxTextureSize,u={[Si]:mn,[mn]:Si,[Zt]:Zt},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Yx,fragmentShader:Kx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new wt;v.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let m=this.type;this.render=function(C,I,$){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),A=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Mi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let re=m!==Di&&this.type===Di,k=m===Di&&this.type!==Di;for(let H=0,se=C.length;H<se;H++){let pe=C[H],he=pe.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;s.copy(he.mapSize);let Z=he.getFrameExtents();if(s.multiply(Z),r.copy(he.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,he.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,he.mapSize.y=r.y)),he.map===null||re===!0||k===!0){let T=this.type!==Di?{minFilter:an,magFilter:an}:{};he.map!==null&&he.map.dispose(),he.map=new gn(s.x,s.y,T),he.map.texture.name=pe.name+".shadowMap",he.camera.updateProjectionMatrix()}i.setRenderTarget(he.map),i.clear();let z=he.getViewportCount();for(let T=0;T<z;T++){let Y=he.getViewport(T);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),J.viewport(a),he.updateMatrices(pe,T),n=he.getFrustum(),g(I,$,he.camera,pe,this.type)}he.isPointLightShadow!==!0&&this.type===Di&&M(he,$),he.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,A,V)};function M(C,I){let $=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,$,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,$,d,_,null)}function x(C,I,$,S){let A=null,V=$.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)A=V;else if(A=$.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let J=A.uuid,re=I.uuid,k=c[J];k===void 0&&(k={},c[J]=k);let H=k[re];H===void 0&&(H=A.clone(),k[re]=H,I.addEventListener("dispose",R)),A=H}if(A.visible=I.visible,A.wireframe=I.wireframe,S===Di?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:u[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,$.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let J=i.properties.get(A);J.light=$}return A}function g(C,I,$,S,A){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===Di)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld);let re=e.update(C),k=C.material;if(Array.isArray(k)){let H=re.groups;for(let se=0,pe=H.length;se<pe;se++){let he=H[se],Z=k[he.materialIndex];if(Z&&Z.visible){let z=x(C,Z,S,A);C.onBeforeShadow(i,C,I,$,re,z,he),i.renderBufferDirect($,null,re,z,C,he),C.onAfterShadow(i,C,I,$,re,z,he)}}}else if(k.visible){let H=x(C,k,S,A);C.onBeforeShadow(i,C,I,$,re,H,null),i.renderBufferDirect($,null,re,H,C,null),C.onAfterShadow(i,C,I,$,re,H,null)}}let J=C.children;for(let re=0,k=J.length;re<k;re++)g(J[re],I,$,S,A)}function R(C){C.target.removeEventListener("dispose",R);for(let $ in c){let S=c[$],A=C.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function $x(i,e,t){let n=t.isWebGL2;function s(){let W=!1,He=new Ht,ze=null,O=new Ht(0,0,0,0);return{setMask:function(fe){ze!==fe&&!W&&(i.colorMask(fe,fe,fe,fe),ze=fe)},setLocked:function(fe){W=fe},setClear:function(fe,Re,Je,Ye,st){st===!0&&(fe*=Ye,Re*=Ye,Je*=Ye),He.set(fe,Re,Je,Ye),O.equals(He)===!1&&(i.clearColor(fe,Re,Je,Ye),O.copy(He))},reset:function(){W=!1,ze=null,O.set(-1,0,0,0)}}}function r(){let W=!1,He=null,ze=null,O=null;return{setTest:function(fe){fe?xe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(fe){He!==fe&&!W&&(i.depthMask(fe),He=fe)},setFunc:function(fe){if(ze!==fe){switch(fe){case gp:i.depthFunc(i.NEVER);break;case vp:i.depthFunc(i.ALWAYS);break;case xp:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case yp:i.depthFunc(i.EQUAL);break;case _p:i.depthFunc(i.GEQUAL);break;case Mp:i.depthFunc(i.GREATER);break;case bp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=fe}},setLocked:function(fe){W=fe},setClear:function(fe){O!==fe&&(i.clearDepth(fe),O=fe)},reset:function(){W=!1,He=null,ze=null,O=null}}}function a(){let W=!1,He=null,ze=null,O=null,fe=null,Re=null,Je=null,Ye=null,st=null;return{setTest:function(Mt){W||(Mt?xe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Mt){He!==Mt&&!W&&(i.stencilMask(Mt),He=Mt)},setFunc:function(Mt,Pt,Jt){(ze!==Mt||O!==Pt||fe!==Jt)&&(i.stencilFunc(Mt,Pt,Jt),ze=Mt,O=Pt,fe=Jt)},setOp:function(Mt,Pt,Jt){(Re!==Mt||Je!==Pt||Ye!==Jt)&&(i.stencilOp(Mt,Pt,Jt),Re=Mt,Je=Pt,Ye=Jt)},setLocked:function(Mt){W=Mt},setClear:function(Mt){st!==Mt&&(i.clearStencil(Mt),st=Mt)},reset:function(){W=!1,He=null,ze=null,O=null,fe=null,Re=null,Je=null,Ye=null,st=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},v=new WeakMap,_=[],p=null,m=!1,M=null,x=null,g=null,R=null,C=null,I=null,$=null,S=new qe(0,0,0),A=0,V=!1,J=null,re=null,k=null,H=null,se=null,pe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),he=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),he=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),he=Z>=2);let T=null,Y={},F=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),te=new Ht().fromArray(F),ge=new Ht().fromArray(G);function j(W,He,ze,O){let fe=new Uint8Array(4),Re=i.createTexture();i.bindTexture(W,Re),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ze;Je++)n&&(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)?i.texImage3D(He,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(He+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Re}let B={};B[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(B[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xe(i.DEPTH_TEST),l.setFunc(ho),ke(!1),P(Xh),xe(i.CULL_FACE),ce(Mi);function xe(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function Ce(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function be(W,He){return d[W]!==He?(i.bindFramebuffer(W,He),d[W]=He,n&&(W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=He),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=He)),!0):!1}function q(W,He){let ze=_,O=!1;if(W)if(ze=v.get(He),ze===void 0&&(ze=[],v.set(He,ze)),W.isWebGLMultipleRenderTargets){let fe=W.texture;if(ze.length!==fe.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=fe.length;Re<Je;Re++)ze[Re]=i.COLOR_ATTACHMENT0+Re;ze.length=fe.length,O=!0}}else ze[0]!==i.COLOR_ATTACHMENT0&&(ze[0]=i.COLOR_ATTACHMENT0,O=!0);else ze[0]!==i.BACK&&(ze[0]=i.BACK,O=!0);O&&(t.isWebGL2?i.drawBuffers(ze):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ze))}function ae(W){return p!==W?(i.useProgram(W),p=W,!0):!1}let Ae={[xs]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};if(n)Ae[Kh]=i.MIN,Ae[Zh]=i.MAX;else{let W=e.get("EXT_blend_minmax");W!==null&&(Ae[Kh]=W.MIN_EXT,Ae[Zh]=W.MAX_EXT)}let Se={[sp]:i.ZERO,[Wc]:i.ONE,[rp]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(W,He,ze,O,fe,Re,Je,Ye,st,Mt){if(W===Mi){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),W!==Vc){if(W!==M||Mt!==V){if((x!==xs||C!==xs)&&(i.blendEquation(i.FUNC_ADD),x=xs,C=xs),Mt)switch(W){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}g=null,R=null,I=null,$=null,S.set(0,0,0),A=0,M=W,V=Mt}return}fe=fe||He,Re=Re||ze,Je=Je||O,(He!==x||fe!==C)&&(i.blendEquationSeparate(Ae[He],Ae[fe]),x=He,C=fe),(ze!==g||O!==R||Re!==I||Je!==$)&&(i.blendFuncSeparate(Se[ze],Se[O],Se[Re],Se[Je]),g=ze,R=O,I=Re,$=Je),(Ye.equals(S)===!1||st!==A)&&(i.blendColor(Ye.r,Ye.g,Ye.b,st),S.copy(Ye),A=st),M=W,V=!1}function Pe(W,He){W.side===Zt?Ce(i.CULL_FACE):xe(i.CULL_FACE);let ze=W.side===mn;He&&(ze=!ze),ke(ze),W.blending===or&&W.transparent===!1?ce(Mi):ce(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),l.setFunc(W.depthFunc),l.setTest(W.depthTest),l.setMask(W.depthWrite),o.setMask(W.colorWrite);let O=W.stencilWrite;c.setTest(O),O&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ne(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(W){J!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),J=W)}function P(W){W!==ep?(xe(i.CULL_FACE),W!==re&&(W===Xh?i.cullFace(i.BACK):W===tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),re=W}function E(W){W!==k&&(he&&i.lineWidth(W),k=W)}function ne(W,He,ze){W?(xe(i.POLYGON_OFFSET_FILL),(H!==He||se!==ze)&&(i.polygonOffset(He,ze),H=He,se=ze)):Ce(i.POLYGON_OFFSET_FILL)}function Ee(W){W?xe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function _e(W){W===void 0&&(W=i.TEXTURE0+pe-1),T!==W&&(i.activeTexture(W),T=W)}function Q(W,He,ze){ze===void 0&&(T===null?ze=i.TEXTURE0+pe-1:ze=T);let O=Y[ze];O===void 0&&(O={type:void 0,texture:void 0},Y[ze]=O),(O.type!==W||O.texture!==He)&&(T!==ze&&(i.activeTexture(ze),T=ze),i.bindTexture(W,He||B[W]),O.type=W,O.texture=He)}function Fe(){let W=Y[T];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function We(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(W){te.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),te.copy(W))}function dt(W){ge.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ge.copy(W))}function Et(W,He){let ze=u.get(He);ze===void 0&&(ze=new WeakMap,u.set(He,ze));let O=ze.get(W);O===void 0&&(O=i.getUniformBlockIndex(He,W.name),ze.set(W,O))}function nt(W,He){let O=u.get(He).get(W);h.get(He)!==O&&(i.uniformBlockBinding(He,O,W.__bindingPointIndex),h.set(He,O))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},T=null,Y={},d={},v=new WeakMap,_=[],p=null,m=!1,M=null,x=null,g=null,R=null,C=null,I=null,$=null,S=new qe(0,0,0),A=0,V=!1,J=null,re=null,k=null,H=null,se=null,te.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:xe,disable:Ce,bindFramebuffer:be,drawBuffers:q,useProgram:ae,setBlending:ce,setMaterial:Pe,setFlipSided:ke,setCullFace:P,setLineWidth:E,setPolygonOffset:ne,setScissorTest:Ee,activeTexture:_e,bindTexture:Q,unbindTexture:Fe,compressedTexImage2D:Le,compressedTexImage3D:Ve,texImage2D:$e,texImage3D:Be,updateUBOMapping:Et,uniformBlockBinding:nt,texStorage2D:Xe,texStorage3D:et,texSubImage2D:We,texSubImage3D:Ze,compressedTexSubImage2D:we,compressedTexSubImage3D:lt,scissor:tt,viewport:dt,reset:Ue}}function Jx(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,E){return d?new OffscreenCanvas(P,E):ra("canvas")}function _(P,E,ne,Ee){let _e=1;if((P.width>Ee||P.height>Ee)&&(_e=Ee/Math.max(P.width,P.height)),_e<1||E===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let Q=E?vo:Math.floor,Fe=Q(_e*P.width),Le=Q(_e*P.height);u===void 0&&(u=v(Fe,Le));let Ve=ne?v(Fe,Le):u;return Ve.width=Fe,Ve.height=Le,Ve.getContext("2d").drawImage(P,0,0,Fe,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Fe+"x"+Le+")."),Ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function p(P){return sc(P.width)&&sc(P.height)}function m(P){return o?!1:P.wrapS!==Bn||P.wrapT!==Bn||P.minFilter!==an&&P.minFilter!==yn}function M(P,E){return P.generateMipmaps&&E&&P.minFilter!==an&&P.minFilter!==yn}function x(P){i.generateMipmap(P)}function g(P,E,ne,Ee,_e=!1){if(o===!1)return E;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===i.RED&&(ne===i.FLOAT&&(Q=i.R32F),ne===i.HALF_FLOAT&&(Q=i.R16F),ne===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(Q=i.R8UI),ne===i.UNSIGNED_SHORT&&(Q=i.R16UI),ne===i.UNSIGNED_INT&&(Q=i.R32UI),ne===i.BYTE&&(Q=i.R8I),ne===i.SHORT&&(Q=i.R16I),ne===i.INT&&(Q=i.R32I)),E===i.RG&&(ne===i.FLOAT&&(Q=i.RG32F),ne===i.HALF_FLOAT&&(Q=i.RG16F),ne===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RGBA){let Fe=_e?fo:It.getTransfer(Ee);ne===i.FLOAT&&(Q=i.RGBA32F),ne===i.HALF_FLOAT&&(Q=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(Q=Fe===Xt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function R(P,E,ne){return M(P,ne)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){return P===an||P===uo||P===Zr?i.NEAREST:i.LINEAR}function I(P){let E=P.target;E.removeEventListener("dispose",I),S(E),E.isVideoTexture&&h.delete(E)}function $(P){let E=P.target;E.removeEventListener("dispose",$),V(E)}function S(P){let E=n.get(P);if(E.__webglInit===void 0)return;let ne=P.source,Ee=f.get(ne);if(Ee){let _e=Ee[E.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&A(P),Object.keys(Ee).length===0&&f.delete(ne)}n.remove(P)}function A(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let ne=P.source,Ee=f.get(ne);delete Ee[E.__cacheKey],a.memory.textures--}function V(P){let E=P.texture,ne=n.get(P),Ee=n.get(E);if(Ee.__webglTexture!==void 0&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(ne.__webglFramebuffer[_e]))for(let Q=0;Q<ne.__webglFramebuffer[_e].length;Q++)i.deleteFramebuffer(ne.__webglFramebuffer[_e][Q]);else i.deleteFramebuffer(ne.__webglFramebuffer[_e]);ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer[_e])}else{if(Array.isArray(ne.__webglFramebuffer))for(let _e=0;_e<ne.__webglFramebuffer.length;_e++)i.deleteFramebuffer(ne.__webglFramebuffer[_e]);else i.deleteFramebuffer(ne.__webglFramebuffer);if(ne.__webglDepthbuffer&&i.deleteRenderbuffer(ne.__webglDepthbuffer),ne.__webglMultisampledFramebuffer&&i.deleteFramebuffer(ne.__webglMultisampledFramebuffer),ne.__webglColorRenderbuffer)for(let _e=0;_e<ne.__webglColorRenderbuffer.length;_e++)ne.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(ne.__webglColorRenderbuffer[_e]);ne.__webglDepthRenderbuffer&&i.deleteRenderbuffer(ne.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let _e=0,Q=E.length;_e<Q;_e++){let Fe=n.get(E[_e]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(E[_e])}n.remove(E),n.remove(P)}let J=0;function re(){J=0}function k(){let P=J;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),J+=1,P}function H(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function se(P,E){let ne=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){let Ee=P.image;if(Ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(ne,P,E);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+E)}function pe(P,E){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){te(ne,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+E)}function he(P,E){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){te(ne,P,E);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+E)}function Z(P,E){let ne=n.get(P);if(P.version>0&&ne.__version!==P.version){ge(ne,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+E)}let z={[zi]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},T={[an]:i.NEAREST,[uo]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Xc]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},Y={[Wp]:i.NEVER,[$p]:i.ALWAYS,[Xp]:i.LESS,[Jf]:i.LEQUAL,[qp]:i.EQUAL,[Zp]:i.GEQUAL,[Yp]:i.GREATER,[Kp]:i.NOTEQUAL};function F(P,E,ne){if(ne?(i.texParameteri(P,i.TEXTURE_WRAP_S,z[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,z[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,z[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,T[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,T[E.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==Bn||E.wrapT!==Bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,C(E.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,C(E.minFilter)),E.minFilter!==an&&E.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Y[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Ee=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===an||E.minFilter!==Zr&&E.minFilter!==es||E.type===Ni&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===Nn&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(P,Ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function G(P,E){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I));let Ee=E.source,_e=f.get(Ee);_e===void 0&&(_e={},f.set(Ee,_e));let Q=H(E);if(Q!==P.__cacheKey){_e[Q]===void 0&&(_e[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),_e[Q].usedTimes++;let Fe=_e[P.__cacheKey];Fe!==void 0&&(_e[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&A(E)),P.__cacheKey=Q,P.__webglTexture=_e[Q].texture}return ne}function te(P,E,ne){let Ee=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Ee=i.TEXTURE_3D);let _e=G(P,E),Q=E.source;t.bindTexture(Ee,P.__webglTexture,i.TEXTURE0+ne);let Fe=n.get(Q);if(Q.version!==Fe.__version||_e===!0){t.activeTexture(i.TEXTURE0+ne);let Le=It.getPrimaries(It.workingColorSpace),Ve=E.colorSpace===Un?null:It.getPrimaries(E.colorSpace),We=E.colorSpace===Un||Le===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Ze=m(E)&&p(E.image)===!1,we=_(E.image,Ze,!1,s.maxTextureSize);we=ke(E,we);let lt=p(we)||o,Xe=r.convert(E.format,E.colorSpace),et=r.convert(E.type),$e=g(E.internalFormat,Xe,et,E.colorSpace,E.isVideoTexture);F(Ee,E,lt);let Be,tt=E.mipmaps,dt=o&&E.isVideoTexture!==!0&&$e!==Yf,Et=Fe.__version===void 0||_e===!0,nt=R(E,we,lt);if(E.isDepthTexture)$e=i.DEPTH_COMPONENT,o?E.type===Ni?$e=i.DEPTH_COMPONENT32F:E.type===Ji?$e=i.DEPTH_COMPONENT24:E.type===Ms?$e=i.DEPTH24_STENCIL8:$e=i.DEPTH_COMPONENT16:E.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===bs&&$e===i.DEPTH_COMPONENT&&E.type!==qc&&E.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Ji,et=r.convert(E.type)),E.format===fr&&$e===i.DEPTH_COMPONENT&&($e=i.DEPTH_STENCIL,E.type!==Ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ms,et=r.convert(E.type))),Et&&(dt?t.texStorage2D(i.TEXTURE_2D,1,$e,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,$e,we.width,we.height,0,Xe,et,null));else if(E.isDataTexture)if(tt.length>0&&lt){dt&&Et&&t.texStorage2D(i.TEXTURE_2D,nt,$e,tt[0].width,tt[0].height);for(let Ue=0,W=tt.length;Ue<W;Ue++)Be=tt[Ue],dt?t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Be.width,Be.height,Xe,et,Be.data):t.texImage2D(i.TEXTURE_2D,Ue,$e,Be.width,Be.height,0,Xe,et,Be.data);E.generateMipmaps=!1}else dt?(Et&&t.texStorage2D(i.TEXTURE_2D,nt,$e,we.width,we.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,we.width,we.height,Xe,et,we.data)):t.texImage2D(i.TEXTURE_2D,0,$e,we.width,we.height,0,Xe,et,we.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,$e,tt[0].width,tt[0].height,we.depth);for(let Ue=0,W=tt.length;Ue<W;Ue++)Be=tt[Ue],E.format!==Kn?Xe!==null?dt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Be.width,Be.height,we.depth,Xe,Be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ue,$e,Be.width,Be.height,we.depth,0,Be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Be.width,Be.height,we.depth,Xe,et,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ue,$e,Be.width,Be.height,we.depth,0,Xe,et,Be.data)}else{dt&&Et&&t.texStorage2D(i.TEXTURE_2D,nt,$e,tt[0].width,tt[0].height);for(let Ue=0,W=tt.length;Ue<W;Ue++)Be=tt[Ue],E.format!==Kn?Xe!==null?dt?t.compressedTexSubImage2D(i.TEXTURE_2D,Ue,0,0,Be.width,Be.height,Xe,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,Ue,$e,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Be.width,Be.height,Xe,et,Be.data):t.texImage2D(i.TEXTURE_2D,Ue,$e,Be.width,Be.height,0,Xe,et,Be.data)}else if(E.isDataArrayTexture)dt?(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,$e,we.width,we.height,we.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Xe,et,we.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,we.width,we.height,we.depth,0,Xe,et,we.data);else if(E.isData3DTexture)dt?(Et&&t.texStorage3D(i.TEXTURE_3D,nt,$e,we.width,we.height,we.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Xe,et,we.data)):t.texImage3D(i.TEXTURE_3D,0,$e,we.width,we.height,we.depth,0,Xe,et,we.data);else if(E.isFramebufferTexture){if(Et)if(dt)t.texStorage2D(i.TEXTURE_2D,nt,$e,we.width,we.height);else{let Ue=we.width,W=we.height;for(let He=0;He<nt;He++)t.texImage2D(i.TEXTURE_2D,He,$e,Ue,W,0,Xe,et,null),Ue>>=1,W>>=1}}else if(tt.length>0&&lt){dt&&Et&&t.texStorage2D(i.TEXTURE_2D,nt,$e,tt[0].width,tt[0].height);for(let Ue=0,W=tt.length;Ue<W;Ue++)Be=tt[Ue],dt?t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Xe,et,Be):t.texImage2D(i.TEXTURE_2D,Ue,$e,Xe,et,Be);E.generateMipmaps=!1}else dt?(Et&&t.texStorage2D(i.TEXTURE_2D,nt,$e,we.width,we.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,et,we)):t.texImage2D(i.TEXTURE_2D,0,$e,Xe,et,we);M(E,lt)&&x(Ee),Fe.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ge(P,E,ne){if(E.image.length!==6)return;let Ee=G(P,E),_e=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ne);let Q=n.get(_e);if(_e.version!==Q.__version||Ee===!0){t.activeTexture(i.TEXTURE0+ne);let Fe=It.getPrimaries(It.workingColorSpace),Le=E.colorSpace===Un?null:It.getPrimaries(E.colorSpace),Ve=E.colorSpace===Un||Fe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let We=E.isCompressedTexture||E.image[0].isCompressedTexture,Ze=E.image[0]&&E.image[0].isDataTexture,we=[];for(let Ue=0;Ue<6;Ue++)!We&&!Ze?we[Ue]=_(E.image[Ue],!1,!0,s.maxCubemapSize):we[Ue]=Ze?E.image[Ue].image:E.image[Ue],we[Ue]=ke(E,we[Ue]);let lt=we[0],Xe=p(lt)||o,et=r.convert(E.format,E.colorSpace),$e=r.convert(E.type),Be=g(E.internalFormat,et,$e,E.colorSpace),tt=o&&E.isVideoTexture!==!0,dt=Q.__version===void 0||Ee===!0,Et=R(E,lt,Xe);F(i.TEXTURE_CUBE_MAP,E,Xe);let nt;if(We){tt&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Be,lt.width,lt.height);for(let Ue=0;Ue<6;Ue++){nt=we[Ue].mipmaps;for(let W=0;W<nt.length;W++){let He=nt[W];E.format!==Kn?et!==null?tt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W,0,0,He.width,He.height,et,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W,Be,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W,0,0,He.width,He.height,et,$e,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W,Be,He.width,He.height,0,et,$e,He.data)}}}else{nt=E.mipmaps,tt&&dt&&(nt.length>0&&Et++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Be,we[0].width,we[0].height));for(let Ue=0;Ue<6;Ue++)if(Ze){tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,we[Ue].width,we[Ue].height,et,$e,we[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,we[Ue].width,we[Ue].height,0,et,$e,we[Ue].data);for(let W=0;W<nt.length;W++){let ze=nt[W].image[Ue].image;tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W+1,0,0,ze.width,ze.height,et,$e,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W+1,Be,ze.width,ze.height,0,et,$e,ze.data)}}else{tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,et,$e,we[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,et,$e,we[Ue]);for(let W=0;W<nt.length;W++){let He=nt[W];tt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W+1,0,0,et,$e,He.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,W+1,Be,et,$e,He.image[Ue])}}}M(E,Xe)&&x(i.TEXTURE_CUBE_MAP),Q.__version=_e.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function j(P,E,ne,Ee,_e,Q){let Fe=r.convert(ne.format,ne.colorSpace),Le=r.convert(ne.type),Ve=g(ne.internalFormat,Fe,Le,ne.colorSpace);if(!n.get(E).__hasExternalTextures){let Ze=Math.max(1,E.width>>Q),we=Math.max(1,E.height>>Q);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Q,Ve,Ze,we,E.depth,0,Fe,Le,null):t.texImage2D(_e,Q,Ve,Ze,we,0,Fe,Le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ce(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,_e,n.get(ne).__webglTexture,0,Se(E)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,_e,n.get(ne).__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function B(P,E,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer&&!E.stencilBuffer){let Ee=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(ne||ce(E)){let _e=E.depthTexture;_e&&_e.isDepthTexture&&(_e.type===Ni?Ee=i.DEPTH_COMPONENT32F:_e.type===Ji&&(Ee=i.DEPTH_COMPONENT24));let Q=Se(E);ce(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,Ee,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Ee,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,Ee,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(E.depthBuffer&&E.stencilBuffer){let Ee=Se(E);ne&&ce(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,i.DEPTH24_STENCIL8,E.width,E.height):ce(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let Ee=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let _e=0;_e<Ee.length;_e++){let Q=Ee[_e],Fe=r.convert(Q.format,Q.colorSpace),Le=r.convert(Q.type),Ve=g(Q.internalFormat,Fe,Le,Q.colorSpace),We=Se(E);ne&&ce(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ve,E.width,E.height):ce(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Ve,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),se(E.depthTexture,0);let Ee=n.get(E.depthTexture).__webglTexture,_e=Se(E);if(E.depthTexture.format===bs)ce(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(E.depthTexture.format===fr)ce(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Ce(P){let E=n.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");xe(E.__webglFramebuffer,P)}else if(ne){E.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Ee]),E.__webglDepthbuffer[Ee]=i.createRenderbuffer(),B(E.__webglDepthbuffer[Ee],P,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),B(E.__webglDepthbuffer,P,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,E,ne){let Ee=n.get(P);E!==void 0&&j(Ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Ce(P)}function q(P){let E=P.texture,ne=n.get(P),Ee=n.get(E);P.addEventListener("dispose",$),P.isWebGLMultipleRenderTargets!==!0&&(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=E.version,a.memory.textures++);let _e=P.isWebGLCubeRenderTarget===!0,Q=P.isWebGLMultipleRenderTargets===!0,Fe=p(P)||o;if(_e){ne.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(o&&E.mipmaps&&E.mipmaps.length>0){ne.__webglFramebuffer[Le]=[];for(let Ve=0;Ve<E.mipmaps.length;Ve++)ne.__webglFramebuffer[Le][Ve]=i.createFramebuffer()}else ne.__webglFramebuffer[Le]=i.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Le=0;Le<E.mipmaps.length;Le++)ne.__webglFramebuffer[Le]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let Le=P.texture;for(let Ve=0,We=Le.length;Ve<We;Ve++){let Ze=n.get(Le[Ve]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&ce(P)===!1){let Le=Q?E:[E];ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ve=0;Ve<Le.length;Ve++){let We=Le[Ve];ne.__webglColorRenderbuffer[Ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ve]);let Ze=r.convert(We.format,We.colorSpace),we=r.convert(We.type),lt=g(We.internalFormat,Ze,we,We.colorSpace,P.isXRRenderTarget===!0),Xe=Se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),B(ne.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),F(i.TEXTURE_CUBE_MAP,E,Fe);for(let Le=0;Le<6;Le++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ve=0;Ve<E.mipmaps.length;Ve++)j(ne.__webglFramebuffer[Le][Ve],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ve);else j(ne.__webglFramebuffer[Le],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);M(E,Fe)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let Le=P.texture;for(let Ve=0,We=Le.length;Ve<We;Ve++){let Ze=Le[Ve],we=n.get(Ze);t.bindTexture(i.TEXTURE_2D,we.__webglTexture),F(i.TEXTURE_2D,Ze,Fe),j(ne.__webglFramebuffer,P,Ze,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,0),M(Ze,Fe)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let Le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?Le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Le,Ee.__webglTexture),F(Le,E,Fe),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ve=0;Ve<E.mipmaps.length;Ve++)j(ne.__webglFramebuffer[Ve],P,E,i.COLOR_ATTACHMENT0,Le,Ve);else j(ne.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Le,0);M(E,Fe)&&x(Le),t.unbindTexture()}P.depthBuffer&&Ce(P)}function ae(P){let E=p(P)||o,ne=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let Ee=0,_e=ne.length;Ee<_e;Ee++){let Q=ne[Ee];if(M(Q,E)){let Fe=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Le=n.get(Q).__webglTexture;t.bindTexture(Fe,Le),x(Fe),t.unbindTexture()}}}function Ae(P){if(o&&P.samples>0&&ce(P)===!1){let E=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],ne=P.width,Ee=P.height,_e=i.COLOR_BUFFER_BIT,Q=[],Fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(P),Ve=P.isWebGLMultipleRenderTargets===!0;if(Ve)for(let We=0;We<E.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let We=0;We<E.length;We++){Q.push(i.COLOR_ATTACHMENT0+We),P.depthBuffer&&Q.push(Fe);let Ze=Le.__ignoreDepthValues!==void 0?Le.__ignoreDepthValues:!1;if(Ze===!1&&(P.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),Ve&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[We]),Ze===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Fe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Fe])),Ve){let we=n.get(E[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,ne,Ee,0,0,ne,Ee,_e,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ve)for(let We=0;We<E.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,Le.__webglColorRenderbuffer[We]);let Ze=n.get(E[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}}function Se(P){return Math.min(s.maxSamples,P.samples)}function ce(P){let E=n.get(P);return o&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pe(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ke(P,E){let ne=P.colorSpace,Ee=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===ic||ne!==on&&ne!==Un&&(It.getTransfer(ne)===Xt?o===!1?e.has("EXT_sRGB")===!0&&Ee===Kn?(P.format=ic,P.minFilter=yn,P.generateMipmaps=!1):E=xo.sRGBToLinear(E):(Ee!==Kn||_e!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),E}this.allocateTextureUnit=k,this.resetTextureUnits=re,this.setTexture2D=se,this.setTexture2DArray=pe,this.setTexture3D=he,this.setTextureCube=Z,this.rebindTextures=be,this.setupRenderTarget=q,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ce}function jx(i,e,t){let n=t.isWebGL2;function s(r,a=Un){let o,l=It.getTransfer(a);if(r===Qi)return i.UNSIGNED_BYTE;if(r===Gf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Vf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ip)return i.BYTE;if(r===Dp)return i.SHORT;if(r===qc)return i.UNSIGNED_SHORT;if(r===Hf)return i.INT;if(r===Ji)return i.UNSIGNED_INT;if(r===Ni)return i.FLOAT;if(r===Nn)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Up)return i.ALPHA;if(r===Kn)return i.RGBA;if(r===Np)return i.LUMINANCE;if(r===kp)return i.LUMINANCE_ALPHA;if(r===bs)return i.DEPTH_COMPONENT;if(r===fr)return i.DEPTH_STENCIL;if(r===ic)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===zp)return i.RED;if(r===Wf)return i.RED_INTEGER;if(r===Op)return i.RG;if(r===Xf)return i.RG_INTEGER;if(r===qf)return i.RGBA_INTEGER;if(r===gl||r===vl||r===xl||r===yl)if(l===Xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===gl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===gl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jh||r===jh||r===Qh||r===eu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Jh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===jh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Qh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===eu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===tu||r===nu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===tu)return l===Xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===nu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===iu||r===su||r===ru||r===au||r===ou||r===lu||r===cu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu||r===gu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===iu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===su)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ru)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===au)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ou)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===cu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===hu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===du)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===pu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gu)return l===Xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_l||r===vu||r===xu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===_l)return l===Xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fp||r===yu||r===_u||r===Mu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===_l)return o.COMPRESSED_RED_RGTC1_EXT;if(r===yu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_u)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ms?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var vc=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xc=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,_=t.getContextAttributes(),p=null,m=null,M=[],x=[],g=new De,R=null,C=new Nt;C.layers.enable(1),C.viewport=new Ht;let I=new Nt;I.layers.enable(2),I.viewport=new Ht;let $=[C,I],S=new vc;S.layers.enable(1),S.layers.enable(2);let A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let G=M[F];return G===void 0&&(G=new Qr,M[F]=G),G.getTargetRaySpace()},this.getControllerGrip=function(F){let G=M[F];return G===void 0&&(G=new Qr,M[F]=G),G.getGripSpace()},this.getHand=function(F){let G=M[F];return G===void 0&&(G=new Qr,M[F]=G),G.getHandSpace()};function J(F){let G=x.indexOf(F.inputSource);if(G===-1)return;let te=M[G];te!==void 0&&(te.update(F.inputSource,F.frame,c||a),te.dispatchEvent({type:F.type,data:F.inputSource}))}function re(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",k);for(let F=0;F<M.length;F++){let G=x[F];G!==null&&(x[F]=null,M[F].disconnect(G))}A=null,V=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(g.width,g.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",re),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(g),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let G={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new gn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let G=null,te=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=_.stencil?fr:bs,te=_.stencil?Ms:Ji);let j={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new gn(f.textureWidth,f.textureHeight,{format:Kn,type:Qi,depthTexture:new Ao(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let B=e.properties.get(m);B.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(F){for(let G=0;G<F.removed.length;G++){let te=F.removed[G],ge=x.indexOf(te);ge>=0&&(x[ge]=null,M[ge].disconnect(te))}for(let G=0;G<F.added.length;G++){let te=F.added[G],ge=x.indexOf(te);if(ge===-1){for(let B=0;B<M.length;B++)if(B>=x.length){x.push(te),ge=B;break}else if(x[B]===null){x[B]=te,ge=B;break}if(ge===-1)break}let j=M[ge];j&&j.connect(te)}}let H=new U,se=new U;function pe(F,G,te){H.setFromMatrixPosition(G.matrixWorld),se.setFromMatrixPosition(te.matrixWorld);let ge=H.distanceTo(se),j=G.projectionMatrix.elements,B=te.projectionMatrix.elements,xe=j[14]/(j[10]-1),Ce=j[14]/(j[10]+1),be=(j[9]+1)/j[5],q=(j[9]-1)/j[5],ae=(j[8]-1)/j[0],Ae=(B[8]+1)/B[0],Se=xe*ae,ce=xe*Ae,Pe=ge/(-ae+Ae),ke=Pe*-ae;G.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ke),F.translateZ(Pe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let P=xe+Pe,E=Ce+Pe,ne=Se-ke,Ee=ce+(ge-ke),_e=be*Ce/E*P,Q=q*Ce/E*P;F.projectionMatrix.makePerspective(ne,Ee,_e,Q,P,E),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function he(F,G){G===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(G.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;S.near=I.near=C.near=F.near,S.far=I.far=C.far=F.far,(A!==S.near||V!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,V=S.far);let G=F.parent,te=S.cameras;he(S,G);for(let ge=0;ge<te.length;ge++)he(te[ge],G);te.length===2?pe(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),Z(F,S,G)};function Z(F,G,te){te===null?F.matrix.copy(G.matrixWorld):(F.matrix.copy(te.matrixWorld),F.matrix.invert(),F.matrix.multiply(G.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=pr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)};let z=null;function T(F,G){if(h=G.getViewerPose(c||a),v=G,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ge=!1;te.length!==S.cameras.length&&(S.cameras.length=0,ge=!0);for(let j=0;j<te.length;j++){let B=te[j],xe=null;if(d!==null)xe=d.getViewport(B);else{let be=u.getViewSubImage(f,B);xe=be.viewport,j===0&&(e.setRenderTargetTextures(m,be.colorTexture,f.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(m))}let Ce=$[j];Ce===void 0&&(Ce=new Nt,Ce.layers.enable(j),Ce.viewport=new Ht,$[j]=Ce),Ce.matrix.fromArray(B.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(B.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(xe.x,xe.y,xe.width,xe.height),j===0&&(S.matrix.copy(Ce.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ge===!0&&S.cameras.push(Ce)}}for(let te=0;te<M.length;te++){let ge=x[te],j=M[te];ge!==null&&j!==void 0&&j.update(ge,G,c||a)}z&&z(F,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),v=null}let Y=new nd;Y.setAnimationLoop(T),this.setAnimationLoop=function(F){z=F},this.dispose=function(){}}};function ey(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,td(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,x,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*x,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=x*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,x){let g=x.program;n.uniformBlockBinding(M,g)}function c(M,x){let g=s[M.id];g===void 0&&(v(M),g=h(M),s[M.id]=g,M.addEventListener("dispose",p));let R=x.program;n.updateUBOMapping(M,R);let C=e.render.frame;r[M.id]!==C&&(f(M),r[M.id]=C)}function h(M){let x=u();M.__bindingPointIndex=x;let g=i.createBuffer(),R=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,g),g}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let x=s[M.id],g=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,I=g.length;C<I;C++){let $=Array.isArray(g[C])?g[C]:[g[C]];for(let S=0,A=$.length;S<A;S++){let V=$[S];if(d(V,C,S,R)===!0){let J=V.__offset,re=Array.isArray(V.value)?V.value:[V.value],k=0;for(let H=0;H<re.length;H++){let se=re[H],pe=_(se);typeof se=="number"||typeof se=="boolean"?(V.__data[0]=se,i.bufferSubData(i.UNIFORM_BUFFER,J+k,V.__data)):se.isMatrix3?(V.__data[0]=se.elements[0],V.__data[1]=se.elements[1],V.__data[2]=se.elements[2],V.__data[3]=0,V.__data[4]=se.elements[3],V.__data[5]=se.elements[4],V.__data[6]=se.elements[5],V.__data[7]=0,V.__data[8]=se.elements[6],V.__data[9]=se.elements[7],V.__data[10]=se.elements[8],V.__data[11]=0):(se.toArray(V.__data,k),k+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,x,g,R){let C=M.value,I=x+"_"+g;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let $=R[I];if(typeof C=="number"||typeof C=="boolean"){if($!==C)return R[I]=C,!0}else if($.equals(C)===!1)return $.copy(C),!0}return!1}function v(M){let x=M.uniforms,g=0,R=16;for(let I=0,$=x.length;I<$;I++){let S=Array.isArray(x[I])?x[I]:[x[I]];for(let A=0,V=S.length;A<V;A++){let J=S[A],re=Array.isArray(J.value)?J.value:[J.value];for(let k=0,H=re.length;k<H;k++){let se=re[k],pe=_(se),he=g%R;he!==0&&R-he<pe.boundary&&(g+=R-he),J.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=g,g+=pe.storage}}}let C=g%R;return C>0&&(g+=R-C),M.__size=g,M.__cache={},this}function _(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){let x=M.target;x.removeEventListener("dispose",p);let g=a.indexOf(x.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var oa=class{constructor(e={}){let{canvas:t=um(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),v=new Int32Array(4),_=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this._useLegacyLights=!1,this.toneMapping=bi,this.toneMappingExposure=1;let x=this,g=!1,R=0,C=0,I=null,$=-1,S=null,A=new Ht,V=new Ht,J=null,re=new qe(0),k=0,H=t.width,se=t.height,pe=1,he=null,Z=null,z=new Ht(0,0,H,se),T=new Ht(0,0,H,se),Y=!1,F=new aa,G=!1,te=!1,ge=null,j=new ft,B=new De,xe=new U,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function be(){return I===null?pe:1}let q=n;function ae(L,ee){for(let le=0;le<L.length;le++){let ue=L[le],oe=t.getContext(ue,ee);if(oe!==null)return oe}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hc}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",He,!1),q===null){let ee=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&ee.shift(),q=ae(ee,L),q===null)throw ae(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ae,Se,ce,Pe,ke,P,E,ne,Ee,_e,Q,Fe,Le,Ve,We,Ze,we,lt,Xe,et,$e,Be,tt,dt;function Et(){Ae=new _v(q),Se=new pv(q,Ae,e),Ae.init(Se),Be=new jx(q,Ae,Se),ce=new $x(q,Ae,Se),Pe=new Sv(q),ke=new Ox,P=new Jx(q,Ae,ce,ke,Se,Be,Pe),E=new gv(x),ne=new yv(x),Ee=new Lm(q,Se),tt=new fv(q,Ae,Ee,Se),_e=new Mv(q,Ee,Pe,tt),Q=new wv(q,_e,Ee,Pe),Xe=new Av(q,Se,P),Ze=new mv(ke),Fe=new zx(x,E,ne,Ae,Se,tt,Ze),Le=new ey(x,ke),Ve=new Bx,We=new qx(Ae,Se),lt=new uv(x,E,ne,ce,Q,f,l),we=new Zx(x,Q,Se),dt=new ty(q,Pe,Se,ce),et=new dv(q,Ae,Pe,Se),$e=new bv(q,Ae,Pe,Se),Pe.programs=Fe.programs,x.capabilities=Se,x.extensions=Ae,x.properties=ke,x.renderLists=Ve,x.shadowMap=we,x.state=ce,x.info=Pe}Et();let nt=new xc(x,q);this.xr=nt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(L){L!==void 0&&(pe=L,this.setSize(H,se,!1))},this.getSize=function(L){return L.set(H,se)},this.setSize=function(L,ee,le=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=L,se=ee,t.width=Math.floor(L*pe),t.height=Math.floor(ee*pe),le===!0&&(t.style.width=L+"px",t.style.height=ee+"px"),this.setViewport(0,0,L,ee)},this.getDrawingBufferSize=function(L){return L.set(H*pe,se*pe).floor()},this.setDrawingBufferSize=function(L,ee,le){H=L,se=ee,pe=le,t.width=Math.floor(L*le),t.height=Math.floor(ee*le),this.setViewport(0,0,L,ee)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,ee,le,ue){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,ee,le,ue),ce.viewport(A.copy(z).multiplyScalar(pe).floor())},this.getScissor=function(L){return L.copy(T)},this.setScissor=function(L,ee,le,ue){L.isVector4?T.set(L.x,L.y,L.z,L.w):T.set(L,ee,le,ue),ce.scissor(V.copy(T).multiplyScalar(pe).floor())},this.getScissorTest=function(){return Y},this.setScissorTest=function(L){ce.setScissorTest(Y=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){Z=L},this.getClearColor=function(L){return L.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(L=!0,ee=!0,le=!0){let ue=0;if(L){let oe=!1;if(I!==null){let Ke=I.texture.format;oe=Ke===qf||Ke===Xf||Ke===Wf}if(oe){let Ke=I.texture.type,Qe=Ke===Qi||Ke===Ji||Ke===qc||Ke===Ms||Ke===Gf||Ke===Vf,it=lt.getClearColor(),ht=lt.getClearAlpha(),pt=it.r,ct=it.g,ut=it.b;Qe?(d[0]=pt,d[1]=ct,d[2]=ut,d[3]=ht,q.clearBufferuiv(q.COLOR,0,d)):(v[0]=pt,v[1]=ct,v[2]=ut,v[3]=ht,q.clearBufferiv(q.COLOR,0,v))}else ue|=q.COLOR_BUFFER_BIT}ee&&(ue|=q.DEPTH_BUFFER_BIT),le&&(ue|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",He,!1),Ve.dispose(),We.dispose(),ke.dispose(),E.dispose(),ne.dispose(),Q.dispose(),tt.dispose(),dt.dispose(),Fe.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",st),nt.removeEventListener("sessionend",Mt),ge&&(ge.dispose(),ge=null),Pt.stop()};function Ue(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;let L=Pe.autoReset,ee=we.enabled,le=we.autoUpdate,ue=we.needsUpdate,oe=we.type;Et(),Pe.autoReset=L,we.enabled=ee,we.autoUpdate=le,we.needsUpdate=ue,we.type=oe}function He(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ze(L){let ee=L.target;ee.removeEventListener("dispose",ze),O(ee)}function O(L){fe(L),ke.remove(L)}function fe(L){let ee=ke.get(L).programs;ee!==void 0&&(ee.forEach(function(le){Fe.releaseProgram(le)}),L.isShaderMaterial&&Fe.releaseShaderCache(L))}this.renderBufferDirect=function(L,ee,le,ue,oe,Ke){ee===null&&(ee=Ce);let Qe=oe.isMesh&&oe.matrixWorld.determinant()<0,it=Te(L,ee,le,ue,oe);ce.setMaterial(ue,Qe);let ht=le.index,pt=1;if(ue.wireframe===!0){if(ht=_e.getWireframeAttribute(le),ht===void 0)return;pt=2}let ct=le.drawRange,ut=le.attributes.position,Ot=ct.start*pt,En=(ct.start+ct.count)*pt;Ke!==null&&(Ot=Math.max(Ot,Ke.start*pt),En=Math.min(En,(Ke.start+Ke.count)*pt)),ht!==null?(Ot=Math.max(Ot,0),En=Math.min(En,ht.count)):ut!=null&&(Ot=Math.max(Ot,0),En=Math.min(En,ut.count));let Yt=En-Ot;if(Yt<0||Yt===1/0)return;tt.setup(oe,ue,it,le,ht);let zn,Ft=et;if(ht!==null&&(zn=Ee.get(ht),Ft=$e,Ft.setIndex(zn)),oe.isMesh)ue.wireframe===!0?(ce.setLineWidth(ue.wireframeLinewidth*be()),Ft.setMode(q.LINES)):Ft.setMode(q.TRIANGLES);else if(oe.isLine){let mt=ue.linewidth;mt===void 0&&(mt=1),ce.setLineWidth(mt*be()),oe.isLineSegments?Ft.setMode(q.LINES):oe.isLineLoop?Ft.setMode(q.LINE_LOOP):Ft.setMode(q.LINE_STRIP)}else oe.isPoints?Ft.setMode(q.POINTS):oe.isSprite&&Ft.setMode(q.TRIANGLES);if(oe.isBatchedMesh)Ft.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else if(oe.isInstancedMesh)Ft.renderInstances(Ot,Yt,oe.count);else if(le.isInstancedBufferGeometry){let mt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,zr=Math.min(le.instanceCount,mt);Ft.renderInstances(Ot,Yt,zr)}else Ft.render(Ot,Yt)};function Re(L,ee,le){L.transparent===!0&&L.side===Zt&&L.forceSinglePass===!1?(L.side=mn,L.needsUpdate=!0,rn(L,ee,le),L.side=Si,L.needsUpdate=!0,rn(L,ee,le),L.side=Zt):rn(L,ee,le)}this.compile=function(L,ee,le=null){le===null&&(le=L),p=We.get(le),p.init(),M.push(p),le.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ee.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),L!==le&&L.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ee.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights(x._useLegacyLights);let ue=new Set;return L.traverse(function(oe){let Ke=oe.material;if(Ke)if(Array.isArray(Ke))for(let Qe=0;Qe<Ke.length;Qe++){let it=Ke[Qe];Re(it,le,oe),ue.add(it)}else Re(Ke,le,oe),ue.add(Ke)}),M.pop(),p=null,ue},this.compileAsync=function(L,ee,le=null){let ue=this.compile(L,ee,le);return new Promise(oe=>{function Ke(){if(ue.forEach(function(Qe){ke.get(Qe).currentProgram.isReady()&&ue.delete(Qe)}),ue.size===0){oe(L);return}setTimeout(Ke,10)}Ae.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)})};let Je=null;function Ye(L){Je&&Je(L)}function st(){Pt.stop()}function Mt(){Pt.start()}let Pt=new nd;Pt.setAnimationLoop(Ye),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(L){Je=L,nt.setAnimationLoop(L),L===null?Pt.stop():Pt.start()},nt.addEventListener("sessionstart",st),nt.addEventListener("sessionend",Mt),this.render=function(L,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(ee),ee=nt.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,ee,I),p=We.get(L,M.length),p.init(),M.push(p),j.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),F.setFromProjectionMatrix(j),te=this.localClippingEnabled,G=Ze.init(this.clippingPlanes,te),_=Ve.get(L,m.length),_.init(),m.push(_),Jt(L,ee,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(he,Z),this.info.render.frame++,G===!0&&Ze.beginShadows();let le=p.state.shadowsArray;if(we.render(le,L,ee),G===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),lt.render(_,L),p.setupLights(x._useLegacyLights),ee.isArrayCamera){let ue=ee.cameras;for(let oe=0,Ke=ue.length;oe<Ke;oe++){let Qe=ue[oe];Tt(_,L,Qe,Qe.viewport)}}else Tt(_,L,ee);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(x,L,ee),tt.resetDefaultState(),$=-1,S=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Jt(L,ee,le,ue){if(L.visible===!1)return;if(L.layers.test(ee.layers)){if(L.isGroup)le=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ee);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||F.intersectsSprite(L)){ue&&xe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(j);let Qe=Q.update(L),it=L.material;it.visible&&_.push(L,Qe,it,le,xe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||F.intersectsObject(L))){let Qe=Q.update(L),it=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xe.copy(L.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),xe.copy(Qe.boundingSphere.center)),xe.applyMatrix4(L.matrixWorld).applyMatrix4(j)),Array.isArray(it)){let ht=Qe.groups;for(let pt=0,ct=ht.length;pt<ct;pt++){let ut=ht[pt],Ot=it[ut.materialIndex];Ot&&Ot.visible&&_.push(L,Qe,Ot,le,xe.z,ut)}}else it.visible&&_.push(L,Qe,it,le,xe.z,null)}}let Ke=L.children;for(let Qe=0,it=Ke.length;Qe<it;Qe++)Jt(Ke[Qe],ee,le,ue)}function Tt(L,ee,le,ue){let oe=L.opaque,Ke=L.transmissive,Qe=L.transparent;p.setupLightsView(le),G===!0&&Ze.setGlobalState(x.clippingPlanes,le),Ke.length>0&&vn(oe,Ke,ee,le),ue&&ce.viewport(A.copy(ue)),oe.length>0&&kn(oe,ee,le),Ke.length>0&&kn(Ke,ee,le),Qe.length>0&&kn(Qe,ee,le),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function vn(L,ee,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;let Ke=Se.isWebGL2;ge===null&&(ge=new gn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")?Nn:Qi,minFilter:es,samples:Ke?4:0})),x.getDrawingBufferSize(B),Ke?ge.setSize(B.x,B.y):ge.setSize(vo(B.x),vo(B.y));let Qe=x.getRenderTarget();x.setRenderTarget(ge),x.getClearColor(re),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear();let it=x.toneMapping;x.toneMapping=bi,kn(L,le,ue),P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge);let ht=!1;for(let pt=0,ct=ee.length;pt<ct;pt++){let ut=ee[pt],Ot=ut.object,En=ut.geometry,Yt=ut.material,zn=ut.group;if(Yt.side===Zt&&Ot.layers.test(ue.layers)){let Ft=Yt.side;Yt.side=mn,Yt.needsUpdate=!0,si(Ot,le,ue,En,Yt,zn),Yt.side=Ft,Yt.needsUpdate=!0,ht=!0}}ht===!0&&(P.updateMultisampleRenderTarget(ge),P.updateRenderTargetMipmap(ge)),x.setRenderTarget(Qe),x.setClearColor(re,k),x.toneMapping=it}function kn(L,ee,le){let ue=ee.isScene===!0?ee.overrideMaterial:null;for(let oe=0,Ke=L.length;oe<Ke;oe++){let Qe=L[oe],it=Qe.object,ht=Qe.geometry,pt=ue===null?Qe.material:ue,ct=Qe.group;it.layers.test(le.layers)&&si(it,ee,le,ht,pt,ct)}}function si(L,ee,le,ue,oe,Ke){L.onBeforeRender(x,ee,le,ue,oe,Ke),L.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),oe.onBeforeRender(x,ee,le,ue,L,Ke),oe.transparent===!0&&oe.side===Zt&&oe.forceSinglePass===!1?(oe.side=mn,oe.needsUpdate=!0,x.renderBufferDirect(le,ee,ue,oe,L,Ke),oe.side=Si,oe.needsUpdate=!0,x.renderBufferDirect(le,ee,ue,oe,L,Ke),oe.side=Zt):x.renderBufferDirect(le,ee,ue,oe,L,Ke),L.onAfterRender(x,ee,le,ue,oe,Ke)}function rn(L,ee,le){ee.isScene!==!0&&(ee=Ce);let ue=ke.get(L),oe=p.state.lights,Ke=p.state.shadowsArray,Qe=oe.state.version,it=Fe.getParameters(L,oe.state,Ke,ee,le),ht=Fe.getProgramCacheKey(it),pt=ue.programs;ue.environment=L.isMeshStandardMaterial?ee.environment:null,ue.fog=ee.fog,ue.envMap=(L.isMeshStandardMaterial?ne:E).get(L.envMap||ue.environment),pt===void 0&&(L.addEventListener("dispose",ze),pt=new Map,ue.programs=pt);let ct=pt.get(ht);if(ct!==void 0){if(ue.currentProgram===ct&&ue.lightsStateVersion===Qe)return xn(L,it),ct}else it.uniforms=Fe.getUniforms(L),L.onBuild(le,it,x),L.onBeforeCompile(it,x),ct=Fe.acquireProgram(it,ht),pt.set(ht,ct),ue.uniforms=it.uniforms;let ut=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ut.clippingPlanes=Ze.uniform),xn(L,it),ue.needsLights=fn(L),ue.lightsStateVersion=Qe,ue.needsLights&&(ut.ambientLightColor.value=oe.state.ambient,ut.lightProbe.value=oe.state.probe,ut.directionalLights.value=oe.state.directional,ut.directionalLightShadows.value=oe.state.directionalShadow,ut.spotLights.value=oe.state.spot,ut.spotLightShadows.value=oe.state.spotShadow,ut.rectAreaLights.value=oe.state.rectArea,ut.ltc_1.value=oe.state.rectAreaLTC1,ut.ltc_2.value=oe.state.rectAreaLTC2,ut.pointLights.value=oe.state.point,ut.pointLightShadows.value=oe.state.pointShadow,ut.hemisphereLights.value=oe.state.hemi,ut.directionalShadowMap.value=oe.state.directionalShadowMap,ut.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ut.spotShadowMap.value=oe.state.spotShadowMap,ut.spotLightMatrix.value=oe.state.spotLightMatrix,ut.spotLightMap.value=oe.state.spotLightMap,ut.pointShadowMap.value=oe.state.pointShadowMap,ut.pointShadowMatrix.value=oe.state.pointShadowMatrix),ue.currentProgram=ct,ue.uniformsList=null,ct}function Lt(L){if(L.uniformsList===null){let ee=L.currentProgram.getUniforms();L.uniformsList=cr.seqWithValue(ee.seq,L.uniforms)}return L.uniformsList}function xn(L,ee){let le=ke.get(L);le.outputColorSpace=ee.outputColorSpace,le.batching=ee.batching,le.instancing=ee.instancing,le.instancingColor=ee.instancingColor,le.skinning=ee.skinning,le.morphTargets=ee.morphTargets,le.morphNormals=ee.morphNormals,le.morphColors=ee.morphColors,le.morphTargetsCount=ee.morphTargetsCount,le.numClippingPlanes=ee.numClippingPlanes,le.numIntersection=ee.numClipIntersection,le.vertexAlphas=ee.vertexAlphas,le.vertexTangents=ee.vertexTangents,le.toneMapping=ee.toneMapping}function Te(L,ee,le,ue,oe){ee.isScene!==!0&&(ee=Ce),P.resetTextureUnits();let Ke=ee.fog,Qe=ue.isMeshStandardMaterial?ee.environment:null,it=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:on,ht=(ue.isMeshStandardMaterial?ne:E).get(ue.envMap||Qe),pt=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ct=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),ut=!!le.morphAttributes.position,Ot=!!le.morphAttributes.normal,En=!!le.morphAttributes.color,Yt=bi;ue.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Yt=x.toneMapping);let zn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Ft=zn!==void 0?zn.length:0,mt=ke.get(ue),zr=p.state.lights;if(G===!0&&(te===!0||L!==S)){let Cn=L===S&&ue.id===$;Ze.setState(ue,L,Cn)}let Ut=!1;ue.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==zr.state.version||mt.outputColorSpace!==it||oe.isBatchedMesh&&mt.batching===!1||!oe.isBatchedMesh&&mt.batching===!0||oe.isInstancedMesh&&mt.instancing===!1||!oe.isInstancedMesh&&mt.instancing===!0||oe.isSkinnedMesh&&mt.skinning===!1||!oe.isSkinnedMesh&&mt.skinning===!0||oe.isInstancedMesh&&mt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&mt.instancingColor===!1&&oe.instanceColor!==null||mt.envMap!==ht||ue.fog===!0&&mt.fog!==Ke||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Ze.numPlanes||mt.numIntersection!==Ze.numIntersection)||mt.vertexAlphas!==pt||mt.vertexTangents!==ct||mt.morphTargets!==ut||mt.morphNormals!==Ot||mt.morphColors!==En||mt.toneMapping!==Yt||Se.isWebGL2===!0&&mt.morphTargetsCount!==Ft)&&(Ut=!0):(Ut=!0,mt.__version=ue.version);let Ti=mt.currentProgram;Ut===!0&&(Ti=rn(ue,ee,oe));let Wi=!1,Xi=!1,Ds=!1,tn=Ti.getUniforms(),Ai=mt.uniforms;if(ce.useProgram(Ti.program)&&(Wi=!0,Xi=!0,Ds=!0),ue.id!==$&&($=ue.id,Xi=!0),Wi||S!==L){tn.setValue(q,"projectionMatrix",L.projectionMatrix),tn.setValue(q,"viewMatrix",L.matrixWorldInverse);let Cn=tn.map.cameraPosition;Cn!==void 0&&Cn.setValue(q,xe.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&tn.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&tn.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Xi=!0,Ds=!0)}if(oe.isSkinnedMesh){tn.setOptional(q,oe,"bindMatrix"),tn.setOptional(q,oe,"bindMatrixInverse");let Cn=oe.skeleton;Cn&&(Se.floatVertexTextures?(Cn.boneTexture===null&&Cn.computeBoneTexture(),tn.setValue(q,"boneTexture",Cn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}oe.isBatchedMesh&&(tn.setOptional(q,oe,"batchingTexture"),tn.setValue(q,"batchingTexture",oe._matricesTexture,P));let Us=le.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0&&Se.isWebGL2===!0)&&Xe.update(oe,le,Ti),(Xi||mt.receiveShadow!==oe.receiveShadow)&&(mt.receiveShadow=oe.receiveShadow,tn.setValue(q,"receiveShadow",oe.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Ai.envMap.value=ht,Ai.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),Xi&&(tn.setValue(q,"toneMappingExposure",x.toneMappingExposure),mt.needsLights&&Gt(Ai,Ds),Ke&&ue.fog===!0&&Le.refreshFogUniforms(Ai,Ke),Le.refreshMaterialUniforms(Ai,ue,pe,se,ge),cr.upload(q,Lt(mt),Ai,P)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(cr.upload(q,Lt(mt),Ai,P),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&tn.setValue(q,"center",oe.center),tn.setValue(q,"modelViewMatrix",oe.modelViewMatrix),tn.setValue(q,"normalMatrix",oe.normalMatrix),tn.setValue(q,"modelMatrix",oe.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Cn=ue.uniformsGroups;for(let us=0,Ns=Cn.length;us<Ns;us++)if(Se.isWebGL2){let ks=Cn[us];dt.update(ks,Ti),dt.bind(ks,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function Gt(L,ee){L.ambientLightColor.needsUpdate=ee,L.lightProbe.needsUpdate=ee,L.directionalLights.needsUpdate=ee,L.directionalLightShadows.needsUpdate=ee,L.pointLights.needsUpdate=ee,L.pointLightShadows.needsUpdate=ee,L.spotLights.needsUpdate=ee,L.spotLightShadows.needsUpdate=ee,L.rectAreaLights.needsUpdate=ee,L.hemisphereLights.needsUpdate=ee}function fn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,ee,le){ke.get(L.texture).__webglTexture=ee,ke.get(L.depthTexture).__webglTexture=le;let ue=ke.get(L);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=le===void 0,ue.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,ee){let le=ke.get(L);le.__webglFramebuffer=ee,le.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(L,ee=0,le=0){I=L,R=ee,C=le;let ue=!0,oe=null,Ke=!1,Qe=!1;if(L){let ht=ke.get(L);ht.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(q.FRAMEBUFFER,null),ue=!1):ht.__webglFramebuffer===void 0?P.setupRenderTarget(L):ht.__hasExternalTextures&&P.rebindTextures(L,ke.get(L.texture).__webglTexture,ke.get(L.depthTexture).__webglTexture);let pt=L.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(Qe=!0);let ct=ke.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ct[ee])?oe=ct[ee][le]:oe=ct[ee],Ke=!0):Se.isWebGL2&&L.samples>0&&P.useMultisampledRTT(L)===!1?oe=ke.get(L).__webglMultisampledFramebuffer:Array.isArray(ct)?oe=ct[le]:oe=ct,A.copy(L.viewport),V.copy(L.scissor),J=L.scissorTest}else A.copy(z).multiplyScalar(pe).floor(),V.copy(T).multiplyScalar(pe).floor(),J=Y;if(ce.bindFramebuffer(q.FRAMEBUFFER,oe)&&Se.drawBuffers&&ue&&ce.drawBuffers(L,oe),ce.viewport(A),ce.scissor(V),ce.setScissorTest(J),Ke){let ht=ke.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ht.__webglTexture,le)}else if(Qe){let ht=ke.get(L.texture),pt=ee||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,ht.__webglTexture,le||0,pt)}$=-1},this.readRenderTargetPixels=function(L,ee,le,ue,oe,Ke,Qe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qe!==void 0&&(it=it[Qe]),it){ce.bindFramebuffer(q.FRAMEBUFFER,it);try{let ht=L.texture,pt=ht.format,ct=ht.type;if(pt!==Kn&&Be.convert(pt)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ut=ct===Nn&&(Ae.has("EXT_color_buffer_half_float")||Se.isWebGL2&&Ae.has("EXT_color_buffer_float"));if(ct!==Qi&&Be.convert(ct)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ct===Ni&&(Se.isWebGL2||Ae.has("OES_texture_float")||Ae.has("WEBGL_color_buffer_float")))&&!ut){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=L.width-ue&&le>=0&&le<=L.height-oe&&q.readPixels(ee,le,ue,oe,Be.convert(pt),Be.convert(ct),Ke)}finally{let ht=I!==null?ke.get(I).__webglFramebuffer:null;ce.bindFramebuffer(q.FRAMEBUFFER,ht)}}},this.copyFramebufferToTexture=function(L,ee,le=0){let ue=Math.pow(2,-le),oe=Math.floor(ee.image.width*ue),Ke=Math.floor(ee.image.height*ue);P.setTexture2D(ee,0),q.copyTexSubImage2D(q.TEXTURE_2D,le,0,0,L.x,L.y,oe,Ke),ce.unbindTexture()},this.copyTextureToTexture=function(L,ee,le,ue=0){let oe=ee.image.width,Ke=ee.image.height,Qe=Be.convert(le.format),it=Be.convert(le.type);P.setTexture2D(le,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,le.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,le.unpackAlignment),ee.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ue,L.x,L.y,oe,Ke,Qe,it,ee.image.data):ee.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ue,L.x,L.y,ee.mipmaps[0].width,ee.mipmaps[0].height,Qe,ee.mipmaps[0].data):q.texSubImage2D(q.TEXTURE_2D,ue,L.x,L.y,Qe,it,ee.image),ue===0&&le.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(L,ee,le,ue,oe=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ke=L.max.x-L.min.x+1,Qe=L.max.y-L.min.y+1,it=L.max.z-L.min.z+1,ht=Be.convert(ue.format),pt=Be.convert(ue.type),ct;if(ue.isData3DTexture)P.setTexture3D(ue,0),ct=q.TEXTURE_3D;else if(ue.isDataArrayTexture||ue.isCompressedArrayTexture)P.setTexture2DArray(ue,0),ct=q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ue.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,ue.unpackAlignment);let ut=q.getParameter(q.UNPACK_ROW_LENGTH),Ot=q.getParameter(q.UNPACK_IMAGE_HEIGHT),En=q.getParameter(q.UNPACK_SKIP_PIXELS),Yt=q.getParameter(q.UNPACK_SKIP_ROWS),zn=q.getParameter(q.UNPACK_SKIP_IMAGES),Ft=le.isCompressedTexture?le.mipmaps[oe]:le.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,Ft.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ft.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,L.min.x),q.pixelStorei(q.UNPACK_SKIP_ROWS,L.min.y),q.pixelStorei(q.UNPACK_SKIP_IMAGES,L.min.z),le.isDataTexture||le.isData3DTexture?q.texSubImage3D(ct,oe,ee.x,ee.y,ee.z,Ke,Qe,it,ht,pt,Ft.data):le.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(ct,oe,ee.x,ee.y,ee.z,Ke,Qe,it,ht,Ft.data)):q.texSubImage3D(ct,oe,ee.x,ee.y,ee.z,Ke,Qe,it,ht,pt,Ft),q.pixelStorei(q.UNPACK_ROW_LENGTH,ut),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ot),q.pixelStorei(q.UNPACK_SKIP_PIXELS,En),q.pixelStorei(q.UNPACK_SKIP_ROWS,Yt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,zn),oe===0&&ue.generateMipmaps&&q.generateMipmap(ct),ce.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),ce.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,ce.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Yc?"display-p3":"srgb",t.unpackColorSpace=It.workingColorSpace===jo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Bt?Ss:Zf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ss?Bt:on}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},yc=class extends oa{};yc.prototype.isWebGL1Renderer=!0;var wo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rn=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new U,Ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),s=zt(s,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},la=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,Vr=new U,er=new U,tr=new U,nr=new De,Wr=new De,ld=new ft,ja=new U,Xr=new U,Qa=new U,ff=new De,Wl=new De,df=new De,Ro=class extends Wt{constructor(e=new la){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yr(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Ts(n,3,0,!1)),Qs.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;eo(ja.set(-.5,-.5,0),tr,a,er,s,r),eo(Xr.set(.5,-.5,0),tr,a,er,s,r),eo(Qa.set(.5,.5,0),tr,a,er,s,r),ff.set(0,0),Wl.set(1,0),df.set(1,1);let o=e.ray.intersectTriangle(ja,Xr,Qa,!1,Vr);if(o===null&&(eo(Xr.set(-.5,.5,0),tr,a,er,s,r),Wl.set(0,1),o=e.ray.intersectTriangle(ja,Qa,Xr,!1,Vr),o===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:_s.getInterpolation(Vr,ja,Xr,Qa,ff,Wl,df,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function eo(i,e,t,n,s,r){nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*nr.x-s*nr.y,Wr.y=s*nr.x+r*nr.y):Wr.copy(nr),i.copy(e),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(ld)}var pf=new U,mf=new Ht,gf=new Ht,ny=new U,vf=new ft,to=new U,Xl=new Gn,xf=new ft,ql=new mr,Co=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(s),e.ray.intersectsSphere(Xl)!==!1&&(xf.copy(s).invert(),ql.copy(e.ray).applyMatrix4(xf),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ql)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mf.fromBufferAttribute(s.attributes.skinIndex,e),gf.fromBufferAttribute(s.attributes.skinWeight,e),pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gf.getComponent(r);if(a!==0){let o=mf.getComponent(r);vf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ny.copy(pf).applyMatrix4(vf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},ca=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_c=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=an,h=an,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new ft,iy=new ft,Po=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:iy;yf.multiplyMatrices(o,t[r]),yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _c(t,e,e,Kn,Ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ca),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},$n=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new ft,_f=new ft,no=[],Mf=new In,sy=new ft,qr=new je,Yr=new Gn,ci=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Mf.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Yr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),_f.multiplyMatrices(n,ir),qr.matrixWorld=_f,qr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,t.push(l)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var As=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bf=new U,Sf=new U,Ef=new ft,Yl=new mr,io=new Gn,_r=class extends Wt{constructor(e=new wt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bf.fromBufferAttribute(t,s-1),Sf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bf.distanceTo(Sf);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;Ef.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new U,h=new U,u=new U,f=new U,d=this.isLineSegments?2:1,v=n.index,p=n.attributes.position;if(v!==null){let m=Math.max(0,a.start),M=Math.min(v.count,a.start+a.count);for(let x=m,g=M-1;x<g;x+=d){let R=v.getX(x),C=v.getX(x+1);if(c.fromBufferAttribute(p,R),h.fromBufferAttribute(p,C),Yl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let $=e.ray.origin.distanceTo(f);$<e.near||$>e.far||t.push({distance:$,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),M=Math.min(p.count,a.start+a.count);for(let x=m,g=M-1;x<g;x+=d){if(c.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),Yl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(f);C<e.near||C>e.far||t.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Tf=new U,Af=new U,Mr=class extends _r{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tf.fromBufferAttribute(t,s),Af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(Af);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends _r{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ha=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wf=new ft,Mc=new mr,so=new Gn,ro=new U,Oi=class extends Wt{constructor(e=new wt,t=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;wf.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(wf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,_=d;v<_;v++){let p=c.getX(v);ro.fromBufferAttribute(u,p),Rf(ro,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,_=d;v<_;v++)ro.fromBufferAttribute(u,v),Rf(ro,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rf(i,e,t,n,s,r,a){let o=Mc.distanceSqToPoint(i);if(o<t){let l=new U;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var br=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new De:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],a=[],o=new U,l=new ft;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ua=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new De,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bc=class extends ua{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ao=new U,Kl=new $c,Zl=new $c,$l=new $c,fa=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),c=ao);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),Kl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,_,p),Zl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,_,p),$l.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,_,p)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Zl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),$l.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Kl.calc(l),Zl.calc(l),$l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ry(i,e){let t=1-i;return t*t*e}function ay(i,e){return 2*(1-i)*i*e}function oy(i,e){return i*i*e}function ea(i,e,t,n){return ry(i,e)+ay(i,t)+oy(i,n)}function ly(i,e){let t=1-i;return t*t*t*e}function cy(i,e){let t=1-i;return 3*t*t*i*e}function hy(i,e){return 3*(1-i)*i*i*e}function uy(i,e){return i*i*i*e}function ta(i,e,t,n,s){return ly(i,e)+cy(i,t)+hy(i,n)+uy(i,s)}var Io=class extends Jn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,s.x,r.x,a.x,o.x),ta(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends Jn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(e,s.x,r.x,a.x,o.x),ta(e,s.y,r.y,a.y,o.y),ta(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends Jn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Jn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Jn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,s.x,r.x,a.x),ea(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Jn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,s.x,r.x,a.x),ea(e,s.y,r.y,a.y),ea(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Cf(o,l.x,c.x,h.x,u.x),Cf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:fa,CubicBezierCurve:Io,CubicBezierCurve3:Sc,EllipseCurve:ua,LineCurve:Do,LineCurve3:Ec,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:No,SplineCurve:ko}),Ac=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Tc[s.type]().fromJSON(s))}return this}},zo=class extends Ac{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Do(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Uo(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Io(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ua(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Sr=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new De;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,_=[],p=n/2,m=0;M(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function M(){let g=new U,R=new U,C=0,I=(t-e)/n;for(let $=0;$<=r;$++){let S=[],A=$/r,V=A*(t-e)+e;for(let J=0;J<=s;J++){let re=J/s,k=re*l+o,H=Math.sin(k),se=Math.cos(k);R.x=V*H,R.y=-A*n+p,R.z=V*se,u.push(R.x,R.y,R.z),g.set(H,I,se).normalize(),f.push(g.x,g.y,g.z),d.push(re,1-A),S.push(v++)}_.push(S)}for(let $=0;$<s;$++)for(let S=0;S<r;S++){let A=_[S][$],V=_[S+1][$],J=_[S+1][$+1],re=_[S][$+1];h.push(A,V,re),h.push(V,J,re),C+=6}c.addGroup(m,C,0),m+=C}function x(g){let R=v,C=new De,I=new U,$=0,S=g===!0?e:t,A=g===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),v++;let V=v;for(let J=0;J<=s;J++){let k=J/s*l+o,H=Math.cos(k),se=Math.sin(k);I.x=S*se,I.y=p*A,I.z=S*H,u.push(I.x,I.y,I.z),f.push(0,A,0),C.x=H*.5+.5,C.y=se*.5*A+.5,d.push(C.x,C.y),v++}for(let J=0;J<s;J++){let re=R+J,k=V+J;g===!0?h.push(k,k+1,re):h.push(k+1,k,re),$+=3}c.addGroup(m,$,g===!0?1:2),m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class i extends en{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wc=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let x=new U,g=new U,R=new U;for(let C=0;C<t.length;C+=3)d(t[C+0],x),d(t[C+1],g),d(t[C+2],R),l(x,g,R,M)}function l(M,x,g,R){let C=R+1,I=[];for(let $=0;$<=C;$++){I[$]=[];let S=M.clone().lerp(g,$/C),A=x.clone().lerp(g,$/C),V=C-$;for(let J=0;J<=V;J++)J===0&&$===C?I[$][J]=S:I[$][J]=S.clone().lerp(A,J/V)}for(let $=0;$<C;$++)for(let S=0;S<2*(C-$)-1;S++){let A=Math.floor(S/2);S%2===0?(f(I[$][A+1]),f(I[$+1][A]),f(I[$][A])):(f(I[$][A+1]),f(I[$+1][A+1]),f(I[$+1][A]))}}function c(M){let x=new U;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(M),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function h(){let M=new U;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];let g=p(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;a.push(g,1-R)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){let x=a[M+0],g=a[M+2],R=a[M+4],C=Math.max(x,g,R),I=Math.min(x,g,R);C>.9&&I<.1&&(x<.2&&(a[M+0]+=1),g<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,x){let g=M*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function v(){let M=new U,x=new U,g=new U,R=new U,C=new De,I=new De,$=new De;for(let S=0,A=0;S<r.length;S+=9,A+=6){M.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),C.set(a[A+0],a[A+1]),I.set(a[A+2],a[A+3]),$.set(a[A+4],a[A+5]),R.copy(M).add(x).add(g).divideScalar(3);let V=p(R);_(C,A+0,M,V),_(I,A+2,x,V),_($,A+4,g,V)}}function _(M,x,g,R){R<0&&M.x===1&&(a[x]=M.x-1),g.x===0&&g.z===0&&(a[x]=R/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var pa=class extends zo{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zo().fromJSON(s))}return this}},fy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=vy(i,e,r,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let v=t;v<s;v+=t)u=i[v],f=i[v+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return ma(r,a,t,o,l,d,0),a}};function cd(i,e,t,n,s){let r,a;if(s===Ry(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Pf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Pf(r,i[r],i[r+1],a);return a&&el(a,a.next)&&(va(a),a=a.next),a}function ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(el(t,t.next)||Kt(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(i,e,t,n,s,r,a){if(!i)return;!a&&r&&by(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?py(i,n,s,r):dy(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),va(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=my(ws(i),e,t),ma(i,e,t,n,s,r,2)):a===2&&gy(i,e,t,n,s,r):ma(ws(i),e,t,n,s,r,1);break}}}function dy(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&ar(s,o,r,l,a,c,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function py(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Rc(d,v,e,t,n),M=Rc(_,p,e,t,n),x=i.prevZ,g=i.nextZ;for(;x&&x.z>=m&&g&&g.z<=M;){if(x.x>=d&&x.x<=_&&x.y>=v&&x.y<=p&&x!==s&&x!==a&&ar(o,h,l,u,c,f,x.x,x.y)&&Kt(x.prev,x,x.next)>=0||(x=x.prevZ,g.x>=d&&g.x<=_&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&ar(o,h,l,u,c,f,g.x,g.y)&&Kt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=v&&x.y<=p&&x!==s&&x!==a&&ar(o,h,l,u,c,f,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;g&&g.z<=M;){if(g.x>=d&&g.x<=_&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&ar(o,h,l,u,c,f,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function my(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!el(s,r)&&hd(s,n,n.next,r)&&ga(s,r)&&ga(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),va(n),va(n.next),n=i=r),n=n.next}while(n!==i);return ws(n)}function gy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ty(a,o)){let l=ud(a,o);a=ws(a,a.next),l=ws(l,l.next),ma(a,e,t,n,s,r,0),ma(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function vy(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=cd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ey(c));for(s.sort(xy),r=0;r<s.length;r++)t=yy(s[r],t);return t}function xy(i,e){return i.x-e.x}function yy(i,e){let t=_y(i,e);if(!t)return e;let n=ud(t,i);return ws(n,n.next),ws(t,t.next)}function _y(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ar(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),ga(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&My(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function My(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function by(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sy(s)}function Sy(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ey(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ar(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ty(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ay(i,e)&&(ga(i,e)&&ga(e,i)&&wy(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||el(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function el(i,e){return i.x===e.x&&i.y===e.y}function hd(i,e,t,n){let s=lo(Kt(i,e,t)),r=lo(Kt(i,e,n)),a=lo(Kt(t,n,i)),o=lo(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&oo(i,t,e)||r===0&&oo(i,n,e)||a===0&&oo(t,i,n)||o===0&&oo(t,e,n))}function oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lo(i){return i>0?1:i<0?-1:0}function Ay(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ga(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function wy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ud(i,e){let t=new Cc(i.i,i.x,i.y),n=new Cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pf(i,e,t,n){let s=new Cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ry(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var na=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lf(e),If(n,e);let a=e.length;t.forEach(Lf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,If(n,t[l]);let o=fy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function If(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oo=class i extends wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fo=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new U,v=new De;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,h.push(v.x,v.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let M=m+p,x=M,g=M+n+1,R=M+n+2,C=M+1;o.push(x,g,C),o.push(g,R,C)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bo=class i extends wt{constructor(e=new pa([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,v=f.holes;na.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=v.length;p<m;p++){let M=v[p];na.isClockWise(M)===!0&&(v[p]=M.reverse())}let _=na.triangulateShape(d,v);for(let p=0,m=v.length;p<m;p++){let M=v[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=_.length;p<m;p++){let M=_[p],x=M[0]+u,g=M[1]+u,R=M[2]+u;n.push(x,g,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Cy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Er=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],v=[],_=[],p=[];for(let m=0;m<=n;m++){let M=[],x=m/n,g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+x*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(C+g,1-x),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let x=h[m][M+1],g=h[m][M],R=h[m+1][M],C=h[m+1][M+1];(m!==0||a>0)&&d.push(x,g,C),(m!==n-1||l<Math.PI)&&d.push(g,R,C)}this.setIndex(d),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ho=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let _=v/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let _=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,m=(s+1)*(d-1)+v,M=(s+1)*d+v;a.push(_,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Go=class i extends wt{constructor(e=new No(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new De,h=new U,u=[],f=[],d=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function _(){for(let x=0;x<t;x++)p(x);p(r===!1?t:0),M(),m()}function p(x){h=e.getPointAt(x/t,h);let g=a.normals[x],R=a.binormals[x];for(let C=0;C<=s;C++){let I=C/s*Math.PI*2,$=Math.sin(I),S=-Math.cos(I);l.x=S*g.x+$*R.x,l.y=S*g.y+$*R.y,l.z=S*g.z+$*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=t;x++)for(let g=1;g<=s;g++){let R=(s+1)*(x-1)+(g-1),C=(s+1)*x+(g-1),I=(s+1)*x+g,$=(s+1)*(x-1)+g;v.push(R,C,$),v.push(C,I,$)}}function M(){for(let x=0;x<=t;x++)for(let g=0;g<=s;g++)c.x=x/t,c.y=g/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Vo=class extends Dn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var hn=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$f,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends hn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Py(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ly(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function fd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:r=e,o=2*t-n;break;case Eu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:a=e,l=2*n-t;break;case Eu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,m=-f*p+2*f*_-f*v,M=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*v+1,x=(-1-d)*p+(1.5+d)*_+.5*v,g=d*p-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[c+R]+x*a[l+R]+g*a[u+R];return r}},Lc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ic=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Py(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[f+v]||_!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Es;var ss=class extends Qn{};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=dr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Qn{};Wo.prototype.ValueTypeName="color";var Fi=class extends Qn{};Fi.prototype.ValueTypeName="number";var Dc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ei=class extends Qn{InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.DefaultInterpolation=Es;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Qn{};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=dr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Qn{};Bi.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t=-1,n,s=Bp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Dy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Ly(l);l=Df(l,1,h),c=Df(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,v,_){if(d.length!==0){let p=[],m=[];fd(d,p,m,v),p.length!==0&&_.push(new u(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let _=0;_<f[v].morphTargets.length;_++)d[f[v].morphTargets[_]]=-1;for(let _ in d){let p=[],m=[];for(let M=0;M!==f[v].morphTargets.length;++M){let x=f[v];p.push(x.time),m.push(x.morphTarget===_?1:0)}s.push(new Fi(".morphTargetInfluence["+_+"]",p,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Bi,d+".position",f,"pos",s),n(Ei,d+".quaternion",f,"rot",s),n(Bi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Iy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Wo;case"quaternion":return Ei;case"bool":case"boolean":return ss;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Dy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Iy(i.type);if(i.times===void 0){let t=[],n=[];fd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Uc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null}}},Uy=new Uc,Hi=class{constructor(e){this.manager=e!==void 0?e:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Nc=class extends Error{constructor(e,t){super(e),this.response=t}},xa=class extends Hi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ii[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,v=d!==0,_=0,p=new ReadableStream({start(m){M();function M(){u.read().then(({done:x,value:g})=>{if(x)m.close();else{_+=g.byteLength;let R=new ProgressEvent("progress",{lengthComputable:v,loaded:_,total:d});for(let C=0,I=h.length;C<I;C++){let $=h[C];$.onProgress&&$.onProgress(R)}m.enqueue(g),M()}})}}});return new Response(p)}else throw new Nc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(v=>d.decode(v))}}}).then(c=>{ji.add(e,c);let h=Ii[e];delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var kc=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ra("img");function l(){h(),ji.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var qo=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new kc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Tr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ei=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jl=new ft,Uf=new U,Nf=new U,ya=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zc=class extends ya{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rs=class extends Tr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},kf=new ft,Kr=new U,jl=new U,Oc=class extends ya{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kr),jl.copy(n.position),jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jl),n.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf)}},ti=class extends Tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fc=class extends ya{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$t=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var as=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yo=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ko=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ji.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ji.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(e,l),r.manager.itemStart(e)}};var Zo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=zf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function zf(){return(typeof performance>"u"?Date:performance).now()}var Jc="\\[\\]\\.:\\/",Ny=new RegExp("["+Jc+"]","g"),jc="[^"+Jc+"]",ky="[^"+Jc.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",jc),Oy=/(WCOD+)?/.source.replace("WCOD",ky),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Hy=new RegExp("^"+zy+Oy+Fy+By+"$"),Gy=["material","materials","bones","map"],Bc=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(e){let t=Hy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Bc;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);var tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vy=new ns(-1,1,1,-1,0,1),Qc=class extends wt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},Wy=new Qc,Rr=class{constructor(e){this._mesh=new je(Wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cr=class extends ui{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ar.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Rr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ma=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nl=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var il=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cr(tl),this.copyPass.material.blending=Mi,this.clock=new Zo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ma!==void 0&&(a instanceof Ma?n=!0:a instanceof nl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sl=class extends ui{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var dd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pr=class i extends ui{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new gn(r,a,{type:Nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new gn(r,a,{type:Nn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=dd;this.highPassUniforms=Ar.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=tl;this.copyUniforms=Ar.clone(h.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qe,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new Rr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Pr.BlurDirectionX=new De(1,0);Pr.BlurDirectionY=new De(0,1);var Rt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),me=(i,e,t)=>i+(e-i)*t,ie=(i,e,t)=>Rt((i-e)/(t-e)),Me=i=>i*i*(3-2*i);var os=i=>1-Math.pow(1-i,3),rl=(i,e,t,n=.18)=>Math.min(Me(ie(i,e,e+n)),1-Me(ie(i,t-n,t)));function Mn(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function sn(i,e){if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=Me(ie(i,e[t-1][0],e[t][0])),s=e[t-1][1],r=e[t][1];return Array.isArray(s)?s.map((a,o)=>me(a,r[o],n)):me(s,r,n)}return e[e.length-1][1]}function bn(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new br(r);return n&&(a.colorSpace=Bt),s&&(a.wrapS=a.wrapT=zi),a.anisotropy=8,a}var ba={uH:{value:800}};function fi(i,{soft:e=1,fog:t=0}={}){let n=new wt,s=i.length,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new qe;i.forEach((u,f)=>{r.set(u.p,f*3),l.set(u.c||"#ffd9a0").multiplyScalar(u.i||1),a.set([l.r,l.g,l.b],f*3),o[f]=u.s||1}),n.setAttribute("position",new kt(r,3)),n.setAttribute("color",new kt(a,3)),n.setAttribute("size",new kt(o,1));let c=new yt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uH:ba.uH,uSoft:{value:e},uFog:{value:t},uI:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}",fragmentShader:"varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}"}),h=new Oi(n,c);return h.frustumCulled=!1,h}var Lr=(i,e,t=1,n=-.05)=>{let s=Mn(t),r=[];for(;r.length<i;){let a=me(n,1,s()),o=s()*6.283,l=Math.sqrt(1-a*a);r.push({p:[Math.cos(o)*l*e,a*e,Math.sin(o)*l*e],s:e*(.0022+.003*s()*s()),i:.25+.75*s()*s(),c:s()<.2?"#ffd9b0":s()<.3?"#b9cdff":"#ffffff"})}return r};function Ir(i){let e=new Set;i.traverse(t=>{if(!t.isMesh||e.has(t.geometry))return;let n=t.geometry,s=n.userData;if(e.add(n),!s.s)return;let r=(a,o)=>{let l=n.attributes[a];if(!l)return;let c=l.array,h=l.itemSize,u=new Float32Array(c.length);for(let f=0;f<c.length;f++)u[f]=o(c[f],f%h);n.setAttribute(a,new kt(u,h))};r("position",a=>a*s.s),r("normal",a=>a/127),s.uv&&r("uv",(a,o)=>s.uv[o]+a/65535*s.uv[2+o]),n.boundingSphere=n.boundingBox=null,n.computeBoundingSphere()})}function eh(i,e){if(e===Kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_a||e===Jo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_a)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var hs=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);a=as.resolveURL(c,this.path)}else a=as.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xd){try{a[Ct.KHR_BINARY_GLTF]=new Mh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Rh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ct.KHR_MATERIALS_UNLIT:a[u]=new rh;break;case Ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new bh(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:a[u]=new Sh;break;case Ct.KHR_MESH_QUANTIZATION:a[u]=new Eh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Xy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sh=class{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new qe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $t(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ti(h),c.distance=u;break;case"spot":c=new Rs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,cs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},rh=class{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},oh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(o,o)}return Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],on)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Bt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(o[0],o[1],o[2],on),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(o[0],o[1],o[2],on),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Bt)),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},vh=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xh=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},yh=class{constructor(e){this.name=Ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},_h=class{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let v of u){let _=new ft,p=new U,m=new jt,M=new U(1,1,1),x=new ci(v.geometry,v.material,f);for(let g=0;g<f;g++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,g),l.SCALE&&M.fromBufferAttribute(l.SCALE,g),x.setMatrixAt(g,_.compose(p,m,M));for(let g in l)if(g==="_COLOR_0"){let R=l[g];x.instanceColor=new $n(R.array,R.itemSize,R.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&v.geometry.setAttribute(g,l[g]);Wt.prototype.copy.call(x,v),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},xd="glTF",Sa=12,pd={JSON:1313821514,BIN:5130562},Mh=class{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Sa,r=new DataView(e,Sa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===pd.JSON){let c=new Uint8Array(e,Sa+a,o);this.content=n.decode(c)}else if(l===pd.BIN){let c=Sa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Ah[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ah[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Dr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let v in d.attributes){let _=d.attributes[v],p=l[v];p!==void 0&&(_.normalized=p)}u(d)},o,c,on,f)})})}},Sh=class{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Eh=class{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}},al=class extends is{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,v=e*c,_=v-c,p=-2*d+3*f,m=d-f,M=1-p,x=m-f+u;for(let g=0;g!==o;g++){let R=a[_+g+o],C=a[_+g+l]*h,I=a[v+g+o],$=a[v+g]*h;r[g]=M*R+x*C+p*I+m*$}return r}},qy=new jt,Th=class extends al{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qy.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},md={9728:an,9729:yn,9984:uo,9985:Xc,9986:Zr,9987:es},gd={33071:Bn,33648:sa,10497:zi},th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yy={CUBICSPLINE:void 0,LINEAR:Es,STEP:dr},nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ky(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new hn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),i.DefaultMaterial}function Cs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $y(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e,t=i.extensions&&i.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ih(t.attributes):e=i.indices+":"+ih(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ih(i.targets[n]);return e}function ih(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Qy=new ft,Rh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new qo(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Cs(r,o,s),cs(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(as.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=th[s.type],o=Dr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new kt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=th[s.type],c=Dr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,_,p;if(d&&d!==u){let m=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,x=t.cache.get(M);x||(_=new c(o,m*d,s.count*d/h),x=new yr(_,d/h),t.cache.add(M,x)),p=new Ts(x,l,f%d/h,v)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),p=new kt(_,l,v);if(s.sparse!==void 0){let m=th.SCALAR,M=Dr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,R=new M(a[1],x,s.sparse.count*m),C=new c(a[2],g,s.sparse.count*l);o!==null&&(p=new kt(p.array.slice(),p.itemSize,p.normalized));for(let I=0,$=R.length;I<$;I++){let S=R[I];if(p.setX(S,C[I*l]),l>=2&&p.setY(S,C[I*l+1]),l>=3&&p.setZ(S,C[I*l+2]),l>=4&&p.setW(S,C[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=md[f.magFilter]||yn,h.minFilter=md[f.minFilter]||es,h.wrapS=gd[f.wrapS]||zi,h.wrapT=gd[f.wrapT]||zi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(_){let p=new _n(_);p.needsUpdate=!0,f(p)}),t.load(as.resolveURL(u,r.path),v,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||jy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ha,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new As,Dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return hn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ct.KHR_MATERIALS_UNLIT]){let u=s[Ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],on),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let h=r.alphaMode||nh.OPAQUE;if(h===nh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===nh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Dt){let u=r.emissiveFactor;o.emissive=new qe().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&a!==Dt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),cs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Cs(s,u,r),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return vd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Jy(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=vd(new wt,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ky(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,v=h.length;d<v;d++){let _=h[d],p=a[d],m,M=c[d];if(p.mode===ni.TRIANGLES||p.mode===ni.TRIANGLE_STRIP||p.mode===ni.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Co(_,M):new je(_,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ni.TRIANGLE_STRIP?m.geometry=eh(m.geometry,Jo):p.mode===ni.TRIANGLE_FAN&&(m.geometry=eh(m.geometry,_a));else if(p.mode===ni.LINES)m=new Mr(_,M);else if(p.mode===ni.LINE_STRIP)m=new _r(_,M);else if(p.mode===ni.LINE_LOOP)m=new Lo(_,M);else if(p.mode===ni.POINTS)m=new Oi(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&$y(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),cs(m,r),p.extensions&&Cs(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,v=u.length;d<v;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Cs(s,u[0],r),u[0];let f=new St;r.extensions&&Cs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,v=u.length;d<v;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(jf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new ft;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],v=s.samplers[d.sampler],_=d.target,p=_.node,m=s.parameters!==void 0?s.parameters[v.input]:v.input,M=s.parameters!==void 0?s.parameters[v.output]:v.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",M)),c.push(v),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],v=u[2],_=u[3],p=u[4],m=[];for(let M=0,x=f.length;M<x;M++){let g=f[M],R=d[M],C=v[M],I=_[M],$=p[M];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let S=n._createAnimationTracks(g,R,C,I,$);if(S)for(let A=0;A<S.length;A++)m.push(S[A])}return new Xo(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Qy)});for(let d=0,v=u.length;d<v;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ca:c.length>1?h=new St:c.length===1?h=c[0]:h=new Wt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),cs(h,r),r.extensions&&Cs(n,h,r),r.matrix!==void 0){let u=new ft;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new St;n.name&&(r.name=s.createUniqueName(n.name)),cs(r,n),n.extensions&&Cs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Dn||f instanceof _n)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ls[r.path]){case ls.weights:c=Fi;break;case ls.rotation:c=Ei;break;case ls.position:case ls.scale:c=Bi;break;default:switch(n.itemSize){case 1:c=Fi;break;case 2:case 3:default:c=Bi;break}break}let h=s.interpolation!==void 0?Yy[s.interpolation]:Es,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let v=new c(l[f]+"."+ls[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ei?Th:al;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function e1(i,e,t){let n=e.attributes,s=new In;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=wh(Dr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let _=wh(Dr[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function vd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Ah[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return It.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),cs(i,e),e1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zy(i,e.targets,t):i})}var Ta=4e3,Ch=5200,di=(i,e)=>[(5-i)*200,(e+1)*200],Ea=(i,e)=>[2e3+(5+i)*200,(e+1)*200],t1=(i,e)=>[(i+1)*200,3200+(3.6-e)*200],n1=(i,e)=>[(15-i)*200,4200+(3.6-e)*200];function Ph(i,e,t,n,s="#fff",r="#d3132b"){i.fillStyle=s,i.beginPath(),i.arc(e-n*.35,t,n,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.1,t,n*.8,0,7),i.fill(),i.fillStyle=s,i.beginPath();for(let a=0;a<5;a++){let o=Math.PI+a*4*Math.PI/5;i.lineTo(e+n*.82+Math.cos(o)*n*.5,t+Math.sin(o)*n*.5)}i.fill()}function Ps(i,[e,t],n){for(let[s,r]of[[1,"#b3182b"],[.68,"#e9e6e0"],[.36,"#b3182b"]])i.fillStyle=r,i.beginPath(),i.arc(e,t,n*s,0,7),i.fill()}function i1(i,e){let t=Mn(16),n=(f,d)=>{i.beginPath(),d.forEach((v,_)=>i[_?"lineTo":"moveTo"](...f(...v))),i.closePath()},s=(f,d,v=2.2,_=.55)=>{i.strokeStyle=e?`rgba(0,0,0,${Math.min(1,_*1.6)})`:`rgba(18,22,26,${_})`,i.lineWidth=e?v*1.5:v,i.beginPath(),d.forEach((p,m)=>i[m?"lineTo":"moveTo"](...f(...p))),i.stroke(),i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(20,24,28,.30)";for(let p=1;p<d.length;p++){let m=f(...d[p-1]),M=f(...d[p]),x=M[0]-m[0],g=M[1]-m[1],R=Math.hypot(x,g);if(!(R<60))for(let C=8;C<R;C+=13){let I=m[0]+x*C/R-g/R*7,$=m[1]+g*C/R+x/R*7;i.fillRect(I-1,$-1,2.2,2.2)}}},r=(f,d,v,_,p,m,M)=>s(f,[[d,v],[_,v],[_,p],[d,p],[d,v]],m,M),a=[di,Ea],o=[t1,n1],l=f=>{f(1),f(-1)};if(e)i.fillStyle="#808080",i.fillRect(0,0,Ta,Ch);else{let f="#8e989f",d="#737d85",v="#4f585f";i.fillStyle=d,i.fillRect(0,0,2e3,3200),i.fillStyle=f,i.fillRect(2e3,0,2e3,3200),i.fillStyle=d,i.fillRect(0,3200,Ta,2e3),i.fillStyle=v,n(di,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12],[-1.1,12],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]),i.fill();for(let _ of o)i.fillStyle=v,n(_,[[4.6,3.6],[4.9,.3],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]),i.fill(),i.fillStyle=f,n(_,[[-1,-.3],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]),i.fill();i.fillStyle="rgba(70,76,82,.55)";for(let _ of a)n(_,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]),i.fill();for(let _ of o)n(_,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]),i.fill();for(let _=0;_<2600;_++){let p=t()*Ta,m=t()*Ch,M=20+t()*120,x=i.createRadialGradient(p,m,0,p,m,M),g=t()<.5?"255,255,255":"0,0,0";x.addColorStop(0,`rgba(${g},${.012+.03*t()})`),x.addColorStop(1,`rgba(${g},0)`),i.fillStyle=x,i.fillRect(p-M,m-M,2*M,2*M)}for(let _=0;_<900;_++){let p=t()<.7,m=t()*Ta,M=p?t()*3e3:3200+t()*2e3,x=40+t()*260,g=.03+.07*t(),R=p?i.createLinearGradient(0,M,0,M+x):i.createLinearGradient(m,0,m+(M<4200?x:-x),0);R.addColorStop(0,`rgba(20,20,20,${g})`),R.addColorStop(1,"rgba(20,20,20,0)"),i.fillStyle=R,p?i.fillRect(m,M,2+t()*9,x):i.fillRect(M<4200?m:m-x,M,x,2+t()*6)}for(let _ of a){let[p,m]=_(0,12.1),M=i.createLinearGradient(0,m,0,m+420);M.addColorStop(0,"rgba(25,22,20,0)"),M.addColorStop(1,"rgba(25,22,20,.55)"),i.fillStyle=M,i.fillRect(p-230,m,460,460)}}let c=f=>10.12-(4.72-f)*.839,h=f=>11.12+(4.72-f)*.015;for(let f of a)l(d=>{s(f,[[d*1.15,c(1.15)+.5],[d*4.7,c(4.7)+.16]],3.4,.8),s(f,[[d*1.3,h(1.3)-.78],[d*3.55,h(3.55)-.46],[d*3.55,h(3.55)]],3.6,.85),s(f,[[d*1.3,h(1.3)-.78],[d*1.3,h(1.3)]],3.6,.85);for(let v of[1.9,2.5,3.1,3.75,4.35])s(f,[[d*v,c(v)+.3],[d*v,h(v)-.6]],1.8,.4);for(let v of[.36,.56])s(f,[[d*1.2,c(1.2)+3.9*v],[d*4.65,c(4.65)+1*v]],1.8,.38);r(f,d*2.05,9.3,d*2.4,9.75,2,.45),r(f,d*2.65,9.9,d*3,10.2,2,.45),s(f,[[d*1.12,12.7],[d*2.7,13.75]],1.8,.4),s(f,[[d*1.1,13.6],[d*2.72,14.05]],1.8,.4),s(f,[[d*1.9,12.75],[d*1.9,14.2]],1.6,.35),s(f,[[d*.62,4.4],[d*.8,7.2],[d*.88,11.6]],2,.5),s(f,[[d*.45,11.9],[d*1.05,11.9]],2.6,.6),s(f,[[d*.52,12.6],[d*1.05,12.6],[d*1.05,14]],3,.7)});for(let f of[1.95,2.6,5.4,6.2,7.1,8,8.9,9.8,10.7,11.6,12.5,13.15]){let d=f<3?.55:.9;for(let v of a)s(v,[[-d,f],[d,f]],f==1.95?3.4:2.1,f==1.95?.8:.5);for(let v of o)s(v,[[f,1],[f,-1.4]],f==1.95?3.4:2.1,f==1.95?.8:.5)}for(let f of[-.28,.28])s(di,[[f,6.1],[f,12.4]],2,.45),s(Ea,[[f,5.2],[f,12.8]],2,.45);for(let[f,d,v,_]of[[-.2,6.5,.2,7],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])r(di,f,d,v,_,2,.5);for(let[f,d,v,_]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])r(Ea,f,d,v,_,2,.5);r(di,-.11,8.9,.11,9.35,3,.8);for(let f of o){s(f,[[2,.02],[5.6,.02]],2,.45),s(f,[[2,-.3],[4.6,-.38]],2,.4),s(f,[[6,-.55],[12.5,-.35]],2,.4);for(let[d,v,_,p]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7,-.8,7.8,-1]])r(f,d,v,_,p,2,.5);s(f,[[12.15,1],[13,2.98]],3.6,.85),s(f,[[10.5,1.2],[13.4,1.2]],2,.5),s(f,[[11.35,2.1],[13.5,2.1]],1.8,.4),s(f,[[12.1,2.72],[13.6,2.72]],2.4,.55),s(f,[[10.6,1.15],[12.6,2.95]],1.8,.4)}if(e)return;let u=(f,d,v,_,p,m="#1d2226",M="center",x=0)=>{i.save(),i.translate(...f(d,v)),i.rotate(x),i.fillStyle=m,i.font=`700 ${p}px "Arial Narrow",Arial,sans-serif`,i.textAlign=M,i.textBaseline="middle",i.fillText(_,0,0),i.restore()};for(let f of o){let[d,v]=f(12.62,2.42),_=170,p=112;i.save(),i.translate(d,v),i.fillStyle="#c8102e",i.fillRect(-_/2,-p/2,_,p),Ph(i,-8,0,30,"#fff","#c8102e"),i.restore(),u(f,12.05,1.62,"93-0669",62,"#23292e"),u(f,11.75,1.36,"T\xDCRK HAVA KUVVETLER\u0130",24,"#23292e"),Ps(i,f(8.6,-.28),52),u(f,6.1,-.98,"669",64,"#2a3035"),u(f,3.1,.2,"KURTARMA \u25B8",20,"#d8b13a"),u(f,6.6,-.62,"D\u0130KKAT \xB7 HAVA ALI\u011EI",17,"#a52a2a"),i.fillStyle="#a3262c";let[m,M]=f(5.62,-1.4);i.fillRect(m-5,M,10,130)}Ps(i,di(3.35,10.15),88),Ps(i,di(-3.35,10.15),88),Ps(i,Ea(3.35,10.15),88),Ps(i,Ea(-3.35,10.15),88),i.strokeStyle="rgba(220,215,200,.5)",i.lineWidth=4,i.strokeRect(di(.16,0)[0],di(0,8.82)[1],64,122),u(di,2.2,9.15,"BASMAYIN",18,"#23292e"),u(di,-2.2,9.15,"BASMAYIN",18,"#23292e")}function yd(i,e){let t=document.createElement("canvas");t.width=Ta*i,t.height=Ch*i;let n=t.getContext("2d");n.scale(i,i),i1(n,e);let s=new br(t);return s.flipY=!1,s.anisotropy=8,e||(s.colorSpace=Bt),s}var Aa;async function _d(i,e){Aa=(await new hs().loadAsync("assets/f16.glb",a=>a.total&&e?.(a.loaded/a.total))).scene,Ir(Aa);let n=yd(i?.5:.75,!1),s=yd(.5,!0),r=new Set;Aa.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0;let o=a.material;r.has(o)||(r.add(o),o.name==="Body"&&(o.color.set("#fff"),o.map=n,o.bumpMap=s,o.bumpScale=1.2,o.roughness=.46,o.metalness=.3),o.name==="Glass"&&(o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);
#include <opaque_fragment>`)},o.transparent=!0,o.depthWrite=!1,o.side=Zt,o.envMapIntensity=2.2),(o.name==="Nozzle"||o.name==="NozzleIn")&&(o.side=Zt))}),Aa.traverse(a=>{a.isMesh&&a.material.name==="Glass"&&(a.castShadow=!1,a.renderOrder=3)})}var Lh=()=>new yt({transparent:!0,depthWrite:!1,side:Zt,blending:Hn,uniforms:{uT:{value:0},uP:{value:0}},vertexShader:"varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=.55+.45*cos(l*34.-.6);vec3 c=mix(vec3(1.,.55,.22),vec3(.35,.35,1.),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.32,.08),smoothstep(.3,1.,l));
    float a=f*pow(1.-l,1.5)*(.6+dia*1.5*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});function ii({gear:i=!0,tanks:e=!0,bombs:t=!0,flame:n=!1}={}){let s=Aa.clone(!0),r={};s.traverse(o=>{o.name&&(r[o.name]??=o)}),r.Gear.visible=i,r.Tanks.visible=e,r.Bombs.visible=t;let a=new St;if(a.add(s),a.n=r,n){let o=r.Burner.material.clone();r.Burner.material=o,o.emissive.set("#ff5a14");let l=(f,d,v)=>{let _=new en(f,d,v,32,24,!0);return _.translate(0,-v/2,0),_},c=new je(l(.4,.1,6.5),Lh()),h=new je(l(.26,.03,4.2),c.material);for(let f of[c,h])f.rotation.x=Math.PI/2,f.position.z=-6.7,f.renderOrder=5,a.add(f);let u=new ti("#ff8a3c",0,60,1.7);u.position.set(0,.3,-9.5),a.add(u),a.burn=(f,d)=>{c.material.uniforms.uP.value=f,c.material.uniforms.uT.value=d,c.visible=h.visible=f>.01,o.emissiveIntensity=.4+f*5,u.intensity=f*95*(1+.06*Math.sin(d*60))},a.burn(0,0)}return a.show=o=>{for(let l of a.children)l.isLight?o||(l.intensity=0):l.visible=o&&(!l.material?.uniforms?.uP||l.material.uniforms.uP.value>.01)},a}function Md(i){let e=new Rn;e.background=new qe("#05070d"),e.fog=new wo("#080b13",.0021),e.environmentIntensity=.1;let t=Mn(4),n=23,s=new St;s.scale.z=-1,e.add(s);let r=bn(i?1536:2304,i?2048:3072,(T,Y,F)=>{let G=Y/1536;T.scale(G,G),Y/=G,F/=G,T.fillStyle="#8b8b88",T.fillRect(0,0,Y,F);for(let te=0;te<22e3;te++){let ge=t()<.5?0:255;T.fillStyle=`rgba(${ge},${ge},${ge},${.02+.04*t()})`;let j=.5+t()*t()*9;T.fillRect(t()*Y,t()*F,j,j)}for(let te=0;te<10;te++)for(let ge=0;ge<8;ge++)T.fillStyle=`rgba(${t()<.5?"20,20,24":"230,230,225"},${.02+.06*t()})`,T.fillRect(ge*Y/8,te*F/10,Y/8,F/10);T.strokeStyle="rgba(25,25,28,.7)",T.lineWidth=2.5;for(let te=1;te<8;te++)T.beginPath(),T.moveTo(te*Y/8,0),T.lineTo(te*Y/8,F),T.stroke();for(let te=0;te<10;te++)T.beginPath(),T.moveTo(0,te*F/10),T.lineTo(Y,te*F/10),T.stroke();for(let te=0;te<26;te++){let ge=t()*Y,j=t()*F,B=t()*6.28;T.strokeStyle="rgba(15,15,17,.8)",T.lineWidth=1+t()*2,T.beginPath(),T.moveTo(ge,j);for(let xe=0;xe<22;xe++)B+=(t()-.5)*1.1,ge+=Math.cos(B)*13,j+=Math.sin(B)*13,T.lineTo(ge,j);T.stroke()}for(let te=0;te<70;te++){let ge=Y/2+(t()-.5)*Y*.3,j=T.createLinearGradient(0,0,0,F);j.addColorStop(0,"rgba(10,10,12,.0)"),j.addColorStop(.5,`rgba(10,10,12,${.1*t()})`),j.addColorStop(1,"rgba(10,10,12,0)"),T.fillStyle=j,T.fillRect(ge,0,4+t()*16,F)}T.fillStyle="rgba(232,232,226,.92)",T.fillRect(Y*.035,0,Y*.022,F),T.fillRect(Y*.943,0,Y*.022,F),T.fillRect(Y/2-10,0,20,F*.55)},{repeat:!0});r.repeat.set(1,40);let a=bn(1024,1024,(T,Y,F)=>{T.fillStyle="#3b3d3a",T.fillRect(0,0,Y,F);for(let G=0;G<26e3;G++){let te=t()*90|0;T.fillStyle=`rgba(${te},${te+4},${te},.35)`,T.fillRect(t()*Y,t()*F,1+t()*3,1+t()*6)}},{repeat:!0});a.repeat.set(90,130);let o=(T,Y,F,G,te,ge=700)=>{let j=new je(new Qt(T,Y),F);return j.rotation.x=-Math.PI/2,j.position.set(G,te,ge),j.receiveShadow=!0,s.add(j),j},l=T=>new hn(T);o(1800,2600,l({map:a,roughness:1}),0,-.06),o(n*2,2400,l({map:r,bumpMap:r,bumpScale:1.5,roughness:.72}),0,0);let c=r.clone();c.repeat.set(3,10),o(120,620,l({map:c,roughness:.8,color:"#a9a9a9"}),-118,-.03,60);let h=l({map:a,color:"#8f9294",roughness:1});o(9,2400,h,n+4.5,-.02),o(9,2400,h,-n-4.5,-.02);let u=l({color:"#d9d9d4",roughness:.7});for(let T=0;T<12;T++){let Y=T<6?-20+T*3:5+(T-6)*3;o(1.7,34,u,Y,.015,330)}let f=[];for(let T=-480;T<1500;T+=30)for(let Y of[-n-1.4,n+1.4])f.push({p:[Y,.42,T],s:T>900?2.2:1.5,c:T>900?"#ffb13d":"#fff0cf",i:1.4});for(let T=-21;T<=21;T+=3)f.push({p:[T,.5,1500],s:5,c:"#ff2d1f",i:2});for(let T=-480;T<1500;T+=45)f.push({p:[-60,.4,T],s:1,c:"#3f74ff",i:1.6});let d=new ci(new en(.1,.16,.36,8),l({color:"#222"}),140),v=new ft,_=0;for(let T=-480;T<1500&&_<140;T+=30)for(let Y of[-n-1.4,n+1.4])d.setMatrixAt(_++,v.makeTranslation(Y,.18,T));d.count=_,s.add(d);let p=l({color:"#14171b",roughness:.75,metalness:.3}),m=l({color:"#22262c",roughness:.6,metalness:.5}),M=(T,Y,F,G,te,ge,j=p)=>{let B=new je(new wn(T,Y,F),j);return B.position.set(G,te,ge),s.add(B),B};for(let T of[-150,-85,-20,45,110,190,270]){M(.35,19,.35,-64,9.5,T),M(3,.5,.6,-64,19,T);for(let Y of[-1,1])f.push({p:[-63.6,19,T+Y*.9],s:8,c:"#ffb54d",i:1.5})}let x=bn(512,64,(T,Y,F)=>{T.fillStyle="#000",T.fillRect(0,0,Y,F);for(let G=0;G<3;G++)for(let te=0;te<32;te++)t()<.72&&(T.fillStyle=t()<.8?"#ffae45":"#ffe2ac",T.globalAlpha=.4+.6*t(),T.fillRect(te*16+3,G*21+5,10,11))});for(let[T,Y]of[[-120,46],[-60,46],[10,54],[86,46]]){M(34,8,Y,-132,4,T);let F=new je(new en(17.2,17.2,Y+1,28,1,!1,0,Math.PI),m);F.rotation.set(Math.PI/2,0,Math.PI/2,"YXZ"),F.rotation.set(-Math.PI/2,0,0),F.geometry.rotateY(-Math.PI/2),F.scale.z=.42,F.position.set(-132,8,T),s.add(F),f.push({p:[-114.6,7,T],s:5,c:"#ffd9a0",i:1})}let g=M(16,11,78,-128,5.5,178);g.material=[0,1,2,3,4,5].map(T=>T==0?new Dt({map:x}):p);for(let T of[250,266,290]){let Y=new je(new en(5,5,12,20),l({color:"#8b97a8",roughness:.5}));Y.position.set(-110,6,T),s.add(Y),f.push({p:[-104,11,T],s:2,c:"#cfe0ff",i:1})}let R=new St,C=(T,Y,F)=>{let G=new je(T,Y);G.position.y=F,R.add(G)};C(new en(2.6,3.4,27,12),p,13.5),C(new en(5.2,3.4,2,12),m,28),C(new en(5.6,4.9,3.4,12),new Dt({color:"#5a4526"}),30.6),C(new en(5.9,5.9,.6,12),m,32.6),C(new en(.1,.1,7,6),p,36),R.position.set(-100,0,134),s.add(R),f.push({p:[-100,39.6,134],s:7,c:"#ff2a1a",i:1.6},{p:[-95,30.6,134],s:9,c:"#ffd08a",i:.7});let I=new As({color:"#7d8ea8"}),$=[];for(let T=0;T<9;T++){let Y=3.2*(1-T/11),F=3.2*(1-(T+1)/11),G=T*3.4,te=[[-1,-1],[1,-1],[1,1],[-1,1]];te.forEach((ge,j)=>{let B=te[(j+1)%4];$.push(ge[0]*Y,G,ge[1]*Y,ge[0]*F,G+3.4,ge[1]*F,ge[0]*Y,G,ge[1]*Y,B[0]*F,G+3.4,B[1]*F,ge[0]*Y,G,ge[1]*Y,B[0]*Y,G,B[1]*Y)})}let S=new wt;S.setAttribute("position",new ot($,3));let A=new Mr(S,I);A.position.set(-88,0,420),s.add(A),f.push({p:[-88,32,420],s:9,c:"#ff3524",i:1.6});for(let T=0;T<2;T++){let Y=new pa;Y.moveTo(-1600,-5);for(let te=-1600;te<=1600;te+=40)Y.lineTo(te,14+T*16+22*Math.abs(Math.sin(te*.004+T*2))+9*Math.sin(te*.013+T)+t()*5);Y.lineTo(1600,-5);let F=new Bo(Y),G=new Dt({color:T?"#0b101a":"#070a11",fog:!1,side:2});for(let[te,ge,j]of[[-620-T*60,400,Math.PI/2],[0,1900+T*80,Math.PI]]){let B=new je(F,G);B.position.set(te,0,ge),B.rotation.y=j,s.add(B)}}let V=fi(f,{fog:.0016});s.add(V);let J=fi(Lr(900,2600,7,.02));e.add(J),e.add(new ei("#5b76a8","#0b0c10",.5));let re=new $t("#9db8ea",1.15);re.castShadow=!0,re.shadow.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(re.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:120}),re.shadow.bias=-6e-4,re.shadow.normalBias=.04,e.add(re,re.target);let k=[];for(let T=0;T<3;T++){let Y=new Rs("#ffd9a6",3e3,150,.82,.95,1.6);e.add(Y,Y.target),k.push(Y)}let H=ii({flame:!0});e.add(H);let se=new Rs("#ffe2b0",260,90,.3,.8,1.5);se.position.set(0,-1.3,2.4),se.target.position.set(0,-3.2,26),H.add(se,se.target);let pe=fi([{p:[0,-1.45,2.25],s:1.5,c:"#ffe6bd",i:1.8},{p:[4.8,0,-2.5],s:.45,c:"#ff2a1a",i:1.4},{p:[-4.8,0,-2.5],s:.45,c:"#22ff66",i:1.4},{p:[0,2.98,-6.2],s:.4,c:"#ffffff",i:1}]);H.add(pe);let he=new $t("#ffdcae",.55);he.position.set(30,14,10),e.add(he);let Z=new Nt(34,1,.1,6e3),z=new U;return{scene:e,camera:Z,update(T,Y,F){let G=T<2?me(-230,0,os(ie(T,.8,2.05))):sn(T,[[2,0],[2.9,9]])+900*Math.pow(ie(T,2.85,4.5),2.5),te=ie(T,3.55,4.5),ge=1.92+150*Math.pow(te,2.3),j=Me(ie(T,3.4,3.75))*.2+Me(ie(T,3.75,4.3))*.2;H.position.set(0,ge-Math.sin(j)*1.2*(1-te),-G),H.rotation.set(-j,Math.PI,0,"YXZ");let B=Me(ie(T,2.85,3.1));H.burn(B,Y),H.n.Gear.scale.y=1-Me(ie(T,3.95,4.25)),H.n.Gear.visible=T<4.25;let xe=B*(1-te)*.05,Ce=ce=>Math.sin(Y*ce)*Math.sin(Y*ce*1.7+1),be=sn(T,[[.8,[31,3.2,22]],[2,[17.5,2.7,13.5]],[2.9,[15.5,2.2,17]],[3.35,[13,2,26]],[3.9,[17,3,250]],[4.5,[24,16,520]]]),q=F<1?1.45:1;Z.position.set(be[0]*q+Ce(31)*xe,be[1]+Ce(37)*xe,-be[2]);let ae=F<1?0:1,Ae=sn(T,[[.8,-4],[2,3.2*ae],[2.9,3*ae],[3.4,0]]),Se=sn(T,[[.8,-16],[2,-4.6*ae],[2.9,-3.6*ae],[3.3,0]]);z.set(Ae*.2,ge-.1+sn(T,[[2,F<1?-1.6:.35],[3.2,.6],[4.2,0]]),-G-Se),Z.lookAt(z),Z.fov=(F<1?50:34)+sn(T,[[2.9,0],[3.6,9],[4.5,4]]),re.position.set(26,38,-G+22),re.target.position.set(0,0,-G),k.forEach((ce,Pe)=>{let ke=(Math.round(G/65)+Pe-1)*65;ce.position.set(-60,21,-ke),ce.target.position.set(-4,0,-ke-4),ce.intensity=3e3*(1-ie(Math.abs(ke-G),50,98))*(1-ie(G,280,420))})}}}var s1=i=>{let e=[0,3,-4,2,6,-3,1,5,-5,3,-2,4,0],t=19,n=i/t+6+60,s=Math.floor(n),r=n-s;return me(e[s%13],e[(s+1)%13],r)+.35*Math.sin(i*1.3)+.16*Math.sin(i*2.9)};function bd(i){let e=new Rn;e.background=new qe("#040508"),e.environmentIntensity=.22;let t=Mn(77),n={value:0},s={value:0},r=340,a=fi(Lr(1100,3e3,3,-1));e.add(a);let o=[new St,new St];e.add(...o);let l=15,c=bn(i?2048:4096,i?2048:4096,(ae,Ae)=>{let Se=Ae/260;ae.scale(Se,Se),ae.translate(130,130),ae.fillStyle="#101216",ae.fillRect(-130,-130,260,260);for(let ce=0;ce<5e3;ce++)ae.fillStyle=`rgba(${t()<.5?"0,0,0":"120,125,135"},.05)`,ae.fillRect(t()*260-130,t()*260-130,t()*2,t()*2);ae.fillStyle="#191c22";for(let ce of[-1,1])for(let Pe of[-1,1])ae.fillRect(ce>0?l:-130,Pe>0?l:-130,130-l,130-l);ae.strokeStyle="rgba(150,155,165,.5)",ae.lineWidth=.25;for(let ce of[-1,1])for(let Pe of[-1,1])ae.strokeRect(ce>0?l:-130,Pe>0?l:-130,130-l,130-l);ae.fillStyle="rgba(190,195,205,.55)";for(let ce=l+7;ce<130;ce+=6)for(let Pe of[-1,1])for(let ke of[-7,7])ae.fillRect(Pe*ce-1.3,ke-.12,2.6,.24),ae.fillRect(ke-.12,Pe*ce-1.3,.24,2.6);ae.fillStyle="rgba(225,175,60,.6)";for(let ce of[-1,1])for(let Pe of[-.35,.35])ae.fillRect(ce>0?l+5:-130,Pe-.1,125-l,.2),ae.fillRect(Pe-.1,ce>0?l+5:-130,.2,125-l);ae.fillStyle="rgba(200,204,212,.62)";for(let ce=-l+1.5;ce<l-1;ce+=2)for(let Pe of[-1,1])ae.fillRect(ce,Pe*(l+2.5)-1.6,1,3.2),ae.fillRect(Pe*(l+2.5)-1.6,ce,3.2,1)}),h=new yt({side:2,uniforms:{map:{value:c},uVis:n,uHot:{value:0}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform sampler2D map;uniform float uVis,uHot;void main(){vec2 u=w.xz/260.+.5;vec3 c=texture2D(map,vec2(u.x,1.-u.y)).rgb;float lamp=0.;vec2 q=abs(w.xz);vec2 c1=vec2(mod(q.x-18.,32.)-0.,0.);
      float d=min(abs(q.y-17.),abs(q.x-17.));lamp=exp(-d*.10);c*=vec3(.75,.85,1.1)*.8+vec3(1.,.62,.2)*lamp*1.3;float r=length(w.xz);c+=vec3(1.,.32,.06)*uHot*exp(-r*.035)*.7;c=mix(c,vec3(.05,.05,.055),smoothstep(120.,130.,max(q.x,q.y)));gl_FragColor=vec4(c*uVis*exp(-r*.004),1.);}`}),u=bn(2048,256,(ae,Ae,Se)=>{let ce=["#5b5f69","#33363d","#8a6a4c","#c08a58","#7d4a32","#a8643e","#d9a873","#6e3d2a","#93553a","#3b2a26","#241b1c"];ce.forEach((Pe,ke)=>{ae.fillStyle=Pe,ae.beginPath(),ae.moveTo(0,Se);for(let P=0;P<=Ae;P+=16)ae.lineTo(P,ke*Se/ce.length+(ke?7*Math.sin(P*.018+ke)+5*Math.sin(P*.05+ke*3):0));ae.lineTo(Ae,Se),ae.fill()});for(let Pe=0;Pe<9e3;Pe++)ae.fillStyle=`rgba(${t()<.5?"0,0,0":"255,220,180"},${.05+.12*t()})`,ae.fillRect(t()*Ae,t()*Se,1+t()*7,1+t()*2);for(let Pe=0;Pe<260;Pe++)ae.fillStyle=`rgba(20,14,12,${.2+.4*t()})`,ae.beginPath(),ae.ellipse(t()*Ae,t()*Se,2+t()*6,1+t()*3,t(),0,7),ae.fill()},{repeat:!0}),f=new yt({side:2,uniforms:{map:{value:u},uHot:h.uniforms.uHot,uT:s,uG:{value:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform sampler2D map;uniform float uHot,uT,uG;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float d=vU.y;vec3 c=texture2D(map,vec2(vU.x,1.-d)).rgb;c*=mix(1.05,.28,d)*(.55+uHot*1.2);
      float v=abs(n(vU*vec2(150.,7.))-.5)+.35*abs(n(vU*vec2(330.,15.))-.5);float lava=smoothstep(.055,.0,v)*smoothstep(.5,.95,d)+1.6*smoothstep(.95,.98,d);
      c+=vec3(1.,.09,.035)*lava*(1.5+.35*sin(uT*2.+vU.x*70.));c+=vec3(1.,.3,.05)*uHot*smoothstep(.2,1.,d)*.5;gl_FragColor=vec4(c*uG,1.);}`});o.forEach((ae,Ae)=>{let Se=Ae?1:-1,ce=700,Pe=[],ke=[],P=[],E=[],ne=[],Ee=8;for(let Le=0;Le<=ce;Le++){let Ve=me(-r,r,Le/ce),We=s1(Ve);if(Pe.push(Ve,0,We,Ve,0,Se*r),Le<ce){let Ze=Le*2;ke.push(Ze,Ze+1,Ze+2,Ze+1,Ze+3,Ze+2)}for(let Ze=0;Ze<=Ee;Ze++){let we=Ze/Ee;if(P.push(Ve,-we*26,We-Se*we*(2.4+1.3*Math.sin(Ve*.16+Ze*.5)+.22*Math.sin(Ve*1.7+Ze))),E.push(Ve/90,we),Le<ce&&Ze<Ee){let lt=Le*(Ee+1)+Ze,Xe=lt+Ee+1;ne.push(lt,Xe,lt+1,lt+1,Xe,Xe+1)}}}let _e=new wt;_e.setAttribute("position",new ot(Pe,3)),_e.setIndex(ke),ae.add(new je(_e,h));let Q=new wt;Q.setAttribute("position",new ot(P,3)),Q.setAttribute("uv",new ot(E,2)),Q.setIndex(ne);let Fe=new je(Q,f);ae.add(Fe),ae.wall=Fe});let d=new yt({uniforms:{uVis:n,uHot:h.uniforms.uHot},vertexShader:"attribute float seed;varying vec3 w,n;varying float vS,vH;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;vS=seed;vH=(instanceMatrix*vec4(0.,.5,0.,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:`varying vec3 w,n;varying float vS,vH;uniform float uVis,uHot;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 c=vec3(.012,.014,.02);if(n.y<.5){float u=abs(n.x)>.5?w.z:w.x;vec2 g=vec2(u/1.9,w.y/3.2);vec2 f=fract(g),i=floor(g);float r=h(vec3(i,vS+n.x*3.+n.z*7.));
        float on=step(.30,r)*step(.10,h(vec3(i.y,vS,n.x)));float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.74);
        vec3 wc=mix(vec3(1.,.27,.025),vec3(1.,.46,.09),h(vec3(i.yx,vS)));if(w.y>3.4&&w.y<vH-1.5)c+=wc*m*on*(.35+.75*r);
        if(w.y<3.2){c+=vec3(1.,.80,.5)*step(.5,h(vec3(floor(u/8.),vS,n.x)))*step(.6,w.y)*1.3;}}
        else{c=vec3(.018,.02,.027);}
        float d=length(w.xz);c+=vec3(1.,.3,.06)*uHot*exp(-d*.03)*(n.y<.5?.5:.12);gl_FragColor=vec4(c*uVis,1.);}`}),v=[[],[]],_=(ae,Ae,Se,ce)=>{let Pe=2;for(let ke=0;ke<Pe;ke++)for(let P=0;P<Pe;P++){if(t()<.12&&ke+P>0)continue;let E=20+t()*5,ne=20+t()*5,Ee=(t()<.25?46:16)+t()*38;v[ce>0?1:0].push([Se*(ae+13+ke*27),ce*(Ae+13+P*27),E,ne,Ee])}};for(let ae=0;ae<4;ae++)for(let Ae=0;Ae<3;Ae++)for(let Se of[-1,1])for(let ce of[-1,1])_(21+ae*84,21+Ae*84,Se,ce);let p=new wn(1,1,1);p.translate(0,.5,0);let m=new ft;v.forEach((ae,Ae)=>{let Se=p.clone(),ce=new ci(Se,d,ae.length);Se.setAttribute("seed",new $n(new Float32Array(ae.map(()=>t()*50)),1)),ae.forEach((Pe,ke)=>ce.setMatrixAt(ke,m.makeScale(Pe[2],Pe[4],Pe[3]).setPosition(Pe[0],0,Pe[1]))),ce.frustumCulled=!1,o[Ae].add(ce)});let M=[[],[]],x=[];for(let ae=18;ae<230;ae+=26)for(let Ae of[-1,1])for(let Se of[-1,1])M[Se>0?1:0].push({p:[Ae*ae,8,Se*17.5],s:6.2,c:"#ffc233",i:.95}),ae>20&&M[Se>0?1:0].push({p:[Ae*17.5,8,Se*ae],s:6.2,c:"#ffc233",i:.95});let g=M.map((ae,Ae)=>{let Se=fi(ae,{soft:1.5});return o[Ae].add(Se),Se});for(let ae=0;ae<36;ae++)x.push({v:6+t()*7,o:t()*400,l:t()<.5?1:-1,ax:t()<.6});let R=[0,1].map(ae=>{let Ae=fi(Array.from({length:x.length*2},(Se,ce)=>({p:[0,-999,0],s:2.2,c:ce%2?"#ff2a18":"#fff1d6",i:1.1})));return o[ae].add(Ae),Ae});e.add(new ei("#6d8ac0","#1b1714",.35));let C=new $t("#b8cdf5",3.2);C.position.set(3,9,5),e.add(C);let I=new $t("#e9dcc8",1.5);I.position.set(9,-5,8),e.add(I);let $=620,S=ii({gear:!1,flame:!0});e.add(S);let A=fi([{p:[4.8,0,-2.5],s:.6,c:"#ff2a1a",i:1.6},{p:[-4.8,0,-2.5],s:.6,c:"#22ff66",i:1.6},{p:[0,2.98,-6.2],s:.5,c:"#ffffff",i:1.2}]);S.add(A);let V=S.n.JDAM_L,J=new St,re=V.clone(!0);re.position.set(-3.02,.56,2.25),J.add(re),e.add(J);let k=new ti("#cfe0ff",18,14,2);e.add(k);let H=new je(new Qt(1,1),new yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn,uniforms:{uA:{value:0},uT:s},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uA,uT;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.;a*=.5;}return s;}
      void main(){float r=length(v);float q=b(v*2.6+b(v*3.+uA*2.)*1.6-uA);float d=smoothstep(1.,.05,r+q*.75-.15);float heat=d*(1.-uA*.75);vec3 c=mix(vec3(.5,.06,.01),vec3(1.,.45,.06),smoothstep(.15,.5,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.6,1.,heat));gl_FragColor=vec4(c*heat*2.*(1.-smoothstep(.55,1.,uA)),1.);}`}));H.rotation.x=-Math.PI/2,H.position.y=8,H.renderOrder=8,e.add(H);let se=(ae,Ae)=>{let Se=new je(new Fo(1-Ae,1,128),new Dt({color:ae,transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn}));return Se.rotation.x=-Math.PI/2,Se.position.y=30,Se.renderOrder=9,e.add(Se),Se},pe=se("#ffa52e",.07),he=se("#e8dcc2",.13),Z=i?120:260,z=new ci(new wn(1,1,1),new hn({color:"#7a5a40",roughness:.9,emissive:"#ff6a1a",emissiveIntensity:.5}),Z),T=Array.from({length:Z},()=>({a:t()*6.28,v:14+t()*60,u:40+t()*105,s:.3+t()*1.3,r:t()*9,k:.4+t()}));z.frustumCulled=!1,e.add(z);let Y=bn(512,512,(ae,Ae)=>{for(let Se=0;Se<90;Se++){let ce=t()*6.28,Pe=t()*150,ke=Ae/2+Math.cos(ce)*Pe,P=Ae/2+Math.sin(ce)*Pe*.7,E=30+t()*80,ne=ae.createRadialGradient(ke,P,0,ke,P,E);ne.addColorStop(0,"rgba(150,170,205,.10)"),ne.addColorStop(1,"rgba(150,170,205,0)"),ae.fillStyle=ne,ae.fillRect(0,0,Ae,Ae)}}),F=Array.from({length:16},(ae,Ae)=>{let Se=new Ro(new la({map:Y,transparent:!0,depthWrite:!1,opacity:.5,rotation:t()*6}));return Se.scale.setScalar(130+t()*130),Se.position.set((t()-.5)*240,330+t()*130,(t()-.5)*200),e.add(Se),Se}),G=new Nt(42,1,.1,8e3),te=new jt,ge=new jt,j=new Wt,B=new ft,xe=new U(0,1,0),Ce=new U,be=new U,q=new gr;return ge.setFromEuler(q.set(-Math.PI/2,0,0)),{scene:e,camera:G,update(ae,Ae,Se){s.value=Ae;let ce=5.45,Pe=7.75,ke=me(-70,46,ie(ae,4.55,ce))+620*Math.pow(ie(ae,ce,6.7),1.5);S.position.set(0,$+Math.sin(Ae*.8)*.12+90*Math.pow(ie(ae,ce,6.7),2),ke),S.rotation.set(-.05-.3*ie(ae,ce+.1,6.4),0,.1*Math.sin(Ae*.5)+.5*Me(ie(ae,ce+.1,6.2)),"YXZ"),S.burn(.25+.75*Me(ie(ae,ce+.05,ce+.4)),Ae),S.show(ae<6.8);let P=ie(ae,ce,Pe),E=Math.pow(P,1.25);S.n.JDAM_L.visible=ae<ce,J.visible=ae>=ce&&ae<Pe,k.intensity=J.visible?18:0,be.set(me(3.02,0,Me(ie(P,0,.3))),me($-.56,2,E),me(43.75,0,Me(ie(P,0,.55)))),J.position.copy(be),J.rotation.set(Me(ie(P,0,.33))*Math.PI/2,0,0),J.rotateZ(P*9),J.updateMatrix(),k.position.set(1.5,1.5,-3).applyMatrix4(J.matrix);let ne=Se<1?1.7:1,Ee=Me(ie(ae,ce-.05,ce+.55)),_e=me(13*ne,0,Me(ie(ae,ce,ce+.75))),Q=Math.max(be.y+me(-7,13*ne,Ee)*1,132*(Se<1?1.15:1)),Fe=sn(ae,[[4.55,[13,-6,26]],[ce,[12,-3.6,8]]]),Le=ae<ce?Ce.set(Fe[0]*ne,$+Fe[1]*ne,ke+Fe[2]):Ce.set(me(12*ne,0,Me(ie(ae,ce,6.1))),me($-3.6*ne,Q,Me(ie(ae,ce,6.05))),me(54,be.z*.96,Me(ie(ae,ce,6.1))));G.position.copy(Le),j.position.copy(Le);let Ve=ae<ce?S.position:be;B.lookAt(Le,ae<ce?new U(0,$-.4,ke-.5):be,xe),te.setFromRotationMatrix(B),G.quaternion.slerpQuaternions(te,ge,Me(ie(ae,ce+.12,6.1)));let We=ie(ae,Pe,Pe+.95),Ze=os(ie(ae,Pe+.1,Pe+.9)),we=(1-We)*(We>0?1:0)*1.6;G.position.x+=Math.sin(Ae*71)*we,G.position.z+=Math.sin(Ae*83+1)*we,G.rotation.z+=.02*Math.sin(Ae*.2);let lt=(Se<1?49:i?42:33)*Ze;return o[0].position.z=-lt,o[1].position.z=lt,o.forEach(Xe=>Xe.wall.visible=Ze>0),n.value=Me(ie(ae,5.95,6.7))*me(1,.5,Ze),h.uniforms.uHot.value=We>0?Math.pow(1-We,1.3)*2+.12:0,f.uniforms.uG.value=Me(ie(Ze,0,.3)),g.forEach(Xe=>Xe.material.uniforms.uI.value=Me(ie(ae,6.1,6.9))*me(1,0,ie(Ze,.1,.5))),R.forEach((Xe,et)=>{let $e=Xe.geometry.attributes.position;Xe.material.uniforms.uI.value=n.value*(1-ie(Ze,0,.3)),x.forEach((Be,tt)=>{let dt=((Be.o+Ae*Be.v)%400-200)*Be.l,Et=Be.l*(Be.ax?3.6:-3.6),nt=Math.abs(dt)<200;for(let Ue=0;Ue<2;Ue++){let W=dt+(Ue?-2.3:2.3)*Be.l,He=Be.ax?W:Et,ze=Be.ax?Et:W;$e.setXYZ(tt*2+Ue,He,nt&&ze>0==(et==1)?.8:-999,ze)}}),$e.needsUpdate=!0}),H.visible=We>0&&We<1,H.material.uniforms.uA.value=We,H.scale.setScalar(30+95*os(We)),[[pe,0,62],[he,.06,104]].forEach(([Xe,et,$e])=>{let Be=ie(We,et,.75+et);Xe.visible=Be>0&&Be<1,Xe.scale.setScalar(Math.max(.01,$e*os(Be))),Xe.material.opacity=.75*(1-Be)}),z.visible=We>0&&We<1,z.visible&&(T.forEach((Xe,et)=>{let $e=We*1.5;j.position.set(Math.cos(Xe.a)*Xe.v*$e,Xe.u*$e-38*$e*$e,Math.sin(Xe.a)*Xe.v*$e*.8),j.rotation.set(Xe.r+$e*9*Xe.k,Xe.r*2+$e*7,0),j.scale.set(Xe.s*1.5,Xe.s*.6,Xe.s).multiplyScalar(1-ie(We,.75,1)),j.updateMatrix(),z.setMatrixAt(et,j.matrix)}),z.instanceMatrix.needsUpdate=!0),F.forEach(Xe=>{Xe.material.opacity=.09*Me(ie(ae,5.6,6))*Rt(Math.abs(G.position.y-Xe.position.y)/30)*Rt(ae<7.2?1:0)}),a.material.uniforms.uI.value=1-Me(ie(ae,6,6.6)),G.fov=Se<1?56:42,We>0&&We<.12?1-We/.12:0}}}function Sd(i){let e=new Rn;e.background=new qe("#1b2029");let t=Mn(9),n=B=>new hn(B),s=new St;e.add(s);let r=(B,xe,Ce,be,q,ae,Ae,Se=!0,ce=s)=>{let Pe=new je(new wn(B,xe,Ce),Ae);return Pe.position.set(be,q,ae),Pe.castShadow=Se,Pe.receiveShadow=!0,ce.add(Pe),Pe},a=(B,xe,Ce,be,q,ae,Ae,Se=s,ce=20)=>{let Pe=new je(new en(B,xe,Ce,ce),Ae);return Pe.position.set(be,q,ae),Pe.castShadow=Pe.receiveShadow=!0,Se.add(Pe),Pe},o=n({color:"#e2a90c",roughness:.42,metalness:.2}),l=n({color:"#343c49",roughness:.55,metalness:.55}),c=n({color:"#16181b",roughness:.7}),h=n({color:"#c01f1c",roughness:.35}),u=n({color:"#d9d9d4",roughness:.5}),f=n({color:"#e4561a",roughness:.6}),d=n({color:"#7b828b",roughness:.5,metalness:.4}),v=bn(1024,512,(B,xe,Ce)=>{for(let be=0;be<64;be++){let q=B.createLinearGradient(be*16,0,be*16+16,0);q.addColorStop(0,"#5d6675"),q.addColorStop(.3,"#aab2be"),q.addColorStop(.6,"#98a1ae"),q.addColorStop(1,"#4d5563"),B.fillStyle=q,B.fillRect(be*16,0,16,Ce)}for(let be=0;be<500;be++)B.fillStyle=`rgba(30,30,35,${.02+.05*t()})`,B.fillRect(t()*xe,t()*Ce,2+t()*8,30+t()*160);B.fillStyle="rgba(20,24,30,.5)",B.fillRect(0,Ce*.5,xe,3)},{repeat:!0});v.repeat.set(7,2);let _=n({map:v,bumpMap:v,bumpScale:4,roughness:.5,metalness:.35});r(110,20,.4,0,10,-17,_,!1),r(.4,20,60,40,10,10,_,!1);for(let B=-44;B<=40;B+=8.2)r(.5,20,.7,B,10,-16.4,l),r(.9,.5,1,B,.25,-16.3,o,!1);for(let B of[5.2,13.6])r(110,.28,.3,0,B,-16.5,B<6?o:l,!1);r(110,.16,.2,0,5.7,-16.5,o,!1);for(let B=-40;B<=40;B+=8.2)r(.3,.4,60,B,18.5,8,l,!1);for(let B=-14;B<30;B+=6)r(110,.25,.25,0,17.8,B,l,!1);let p=new St;p.name="crane",s.add(p),r(60,1,.6,8,11.6,-8,o,!0,p),r(60,1,.6,8,11.6,-5.4,o,!0,p),r(3,1.1,3.4,15,12.3,-6.7,c,!0,p),r(.7,.9,30,28,12.5,2,o,!0,p),a(.04,.04,3.4,15,9.9,-6.7,c,p,6),a(.22,.14,.6,15,8,-6.7,o,p);for(let B=-24;B<30;B+=9)r(5.4,.12,.5,B,16.6,-3,new Dt({color:"#fff3d8"}),!1);let m=bn(2048,512,(B,xe)=>{B.textBaseline="middle",B.fillStyle="rgba(226,230,236,.80)",B.font="700 170px Arial,sans-serif",B.fillText("5. ANA JET \xDCSS\xDC \xB7 MERZ\u0130FON",20,170,xe-40),B.fillStyle="rgba(226,169,12,.85)",B.font="700 92px Arial,sans-serif",B.fillText("BAKIM HANGARI 04  \xB7  G\u0130R\u0130\u015E \u0130ZNE TAB\u0130D\u0130R",24,350,xe-60)}),M=new je(new Qt(30,7.5),n({map:m,transparent:!0,roughness:.7}));M.position.set(-9,9.6,-15.98),s.add(M);let x=bn(2048,2048,(B,xe,Ce)=>{B.fillStyle="#8d8a82",B.fillRect(0,0,xe,Ce);for(let be=0;be<9e3;be++){let q=t()<.5?0:255;B.fillStyle=`rgba(${q},${q},${q},.03)`,B.fillRect(t()*xe,t()*Ce,2+t()*12,2+t()*12)}B.strokeStyle="rgba(40,38,35,.6)",B.lineWidth=2;for(let be=0;be<=8;be++)B.beginPath(),B.moveTo(be*xe/8,0),B.lineTo(be*xe/8,Ce),B.moveTo(0,be*Ce/8),B.lineTo(xe,be*Ce/8),B.stroke();for(let be=0;be<40;be++){B.strokeStyle=`rgba(20,18,16,${.05+.1*t()})`,B.lineWidth=5+t()*8,B.beginPath();let q=t()*6;B.arc(t()*xe,t()*Ce,60+t()*260,q,q+1),B.stroke()}}),g=new je(new Qt(90,60),n({map:x,roughness:.3,metalness:.08,transparent:!0,opacity:.8}));g.rotation.x=-Math.PI/2,g.position.set(0,0,12),g.receiveShadow=!0,g.renderOrder=-1,e.add(g);let R=(B,xe,Ce,be,q)=>{let ae=new je(new Qt(B,xe),q);ae.rotation.x=-Math.PI/2,ae.position.set(Ce,.012,be),ae.receiveShadow=!0,e.add(ae)},C=n({color:"#d9a310",roughness:.45});R(60,.14,4,-8.5,C),R(60,.14,4,9.5,C),R(40,.12,4,0,C),R(1.6,1.1,-7.4,4.6,n({color:"#8d1f1d",roughness:.6}));let I=new St;e.add(I);let $=(...B)=>r(...B,!0,I),S=(B,xe,Ce,be)=>{for(let q of xe)for(let ae of Ce)a(be,be,.22,q,be,ae,c,B).rotation.x=Math.PI/2},A=new St;A.position.set(11.8,0,6),A.rotation.y=2.5,I.add(A),r(2.5,1,1.4,0,.95,0,o,!0,A),r(1.1,.35,1.2,-.5,1.6,0,o,!0,A),r(.8,.5,.02,.5,1.05,.71,c,!0,A);for(let B=0;B<4;B++)r(.06,.35,.02,-.9+B*.16,1,.71,c,!0,A);S(A,[-.85,.85],[-.62,.62],.28),a(.04,.04,1.6,1.9,.55,0,c,A,8).rotation.z=1.2;let V=(B,xe,Ce)=>{$(1.5,1.05,.7,B,.68,xe,Ce);for(let be=0;be<4;be++)$(1.4,.02,.02,B,.35+be*.22,xe+.36,c);$(1.6,.06,.8,B,1.23,xe,d)};V(-2.5,-13.6,h),V(-.6,-13.6,h),V(8.4,-14,o);let J=new St;J.position.set(2.6,0,-11.8),I.add(J),r(3.4,.7,1.7,0,.75,0,u,!0,J),r(1.3,.7,1.5,-.5,1.4,0,u,!0,J),r(1.32,.45,1.35,-.5,1.45,0,c,!0,J),S(J,[-1.1,1.1],[-.8,.8],.36);for(let B of[13.5,-6,20])a(.2,.2,.9,B,.6,-15.4,h,I),a(.06,.06,.3,B,1.2,-15.4,c,I,8);for(let[B,xe]of[[-9.2,8.2],[-6.4,-5.5],[10.2,9.2],[-10.6,-2.5]])a(.03,.2,.62,B,.35,xe,f,I),a(.115,.15,.13,B,.38,xe,u,I),$(.5,.05,.5,B,.025,xe,f);let re=new St;re.position.set(17.2,0,-6.5),I.add(re);for(let B of[-.8,.8])for(let xe of[-.7,.7])a(.05,.05,3.2,B,1.6,xe,o,re,8);r(1.8,.1,1.6,0,2.3,0,d,!0,re);for(let B of[2.8,3.2])for(let xe of[-.7,.7])a(.04,.04,1.6,0,B,xe,o,re,8).rotation.z=Math.PI/2;for(let B=0;B<7;B++)r(.5,.06,1.2,-1-B*.2,2.1-B*.32,0,o,!0,re);let k=new fa([[10.8,.9,5.6],[9.6,.1,5.2],[7.6,.05,4.6],[5.6,.05,3],[3.4,.06,1.8],[2.6,.7,.7]].map(B=>new U(...B))),H=new je(new Go(k,60,.045,8),c);H.castShadow=!0,I.add(H);let se=ii();se.position.set(1.8,1.92,0),se.rotation.y=Math.PI/2,e.add(se);for(let B of[.62,-.12])for(let xe of[-1.18,1.18])$(.16,.14,.35,B,.07,xe,o);let pe=B=>(B.traverse(xe=>{xe.isMesh&&(xe.castShadow=xe.receiveShadow=!1)}),B),he=new St;he.scale.y=-1,he.add(pe(se.clone(!0))),i||he.add(pe(s.clone(!0)),pe(I.clone(!0))),e.add(he);let Z=he.getObjectByName("crane");e.add(new ei("#a9bedd","#4b4236",.55));let z=new $t("#ffdfa6",4.6);z.position.set(17,21,17),z.target.position.set(1,0,-1),z.castShadow=!0;let T=i?1024:3072;z.shadow.mapSize.set(T,T),Object.assign(z.shadow.camera,{left:-30,right:30,top:22,bottom:-22,near:1,far:75}),z.shadow.bias=-4e-4,z.shadow.normalBias=.03,e.add(z,z.target);let Y=(B,xe,Ce)=>{let be=new je(new Qt(B,xe),new Dt({side:2,colorWrite:!1,depthWrite:!1}));be.castShadow=!0,be.position.copy(z.position).lerp(z.target.position,.22),be.lookAt(z.position),be.translateX(Ce),e.add(be)};Y(30,60,-23.5),Y(1.1,60,2.2),Y(1.1,60,13);let F=new ti("#9fc0ff",60,50,1.5);F.position.set(-10,7,10),e.add(F);let G=!1,te=new Nt(36,1,.1,200),ge=new U,j={};return he.children[0].traverse(B=>{B.name&&(j[B.name]??=B)}),{scene:e,camera:te,setLoad(B,xe){se.n[B].visible=j[B].visible=xe,z.shadow.needsUpdate=!0},update(B,xe,Ce){let be=Ce<1,q=sn(B,be?[[9.8,[17,5,27.5]],[12.1,[12.4,3.7,25]]]:[[9.8,[4.2,3,17.5]],[12.1,[.6,2.3,14.5]]]);te.position.set(q[0]+Math.sin(xe*.3)*.08,q[1]+Math.sin(xe*.23)*.05,q[2]);let ae=sn(B,be?[[9.8,[2,-1.5,0]],[12.1,[1.6,-1.2,0]]]:[[9.8,[-2.2,2.4,-2]],[12.1,[-2,2.2,-2]]]);te.lookAt(ge.set(...ae)),te.fov=be?50:40,G||(G=!0,z.shadow.autoUpdate=!1,z.shadow.needsUpdate=!0),p.position.x=me(3,-3,(B-9.8)/2.2),Z&&(Z.position.x=p.position.x)}}}var r1=[[2.6,.1,-1.2],[0,1.15,3.1],[0,-.95,2.9],[0,.3,-6.4]];function Ed(){let i=new Rn;i.background=new qe("#0b0b0d");let e=ii({gear:!1,flame:!0}),t=new St;t.add(e),i.add(t);let n=new $t("#fff0d8",2.1),s=new $t("#ffc88c",1.5),r=new $t("#86a5d8",.9);i.add(n,s,r),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:70}),n.shadow.normalBias=.03,n.shadow.bias=-4e-4;let a=new Nt(30,1,.1,600),o=new U,l=c=>{e.n.Tanks.visible=e.n.Bombs.visible=c};return{scene:i,camera:a,jet:e,intro(c,h){n.position.set(8,14,18),s.position.set(-14,3,-8),r.position.set(-8,-6,10),l(!0),t.position.set(me(-5,1.6,Me(c)),me(4,1.9,c)+Math.sin(c*5)*.6,me(-210,36,Math.pow(c,.82)*.55+Math.pow(c,4)*.45)),t.rotation.set(.03,0,me(-.34,.16,Me(c))),e.rotation.set(0,0,0),e.burn(.5,c*3),a.position.set(0,0,30),a.lookAt(0,.8,0),a.fov=h<1?44:30},update(c,h,u){let f=u<1;if(l(!1),c<15){n.position.set(6,20,-9),s.position.set(-16,7,7),r.position.set(4,-10,9);let d=sn(c-12,[[.55,0],[.9,1],[1.3,1],[1.65,2],[2.05,2],[2.4,3]]),v=sn(d,[[0,0],[1,-.5],[2,-2.35],[3,-.35]]),_=sn(d,[[0,0],[1,.12],[2,.18],[3,-.5]]);t.rotation.set(0,Math.PI/2+_,0),t.position.set(0,0,0),e.rotation.set(0,0,v+.02*Math.sin(h*.6)),e.burn(Me(ie(d,2.4,3))*.9,h);let p=sn(d,[[0,34],[1,29],[2,29],[3,31]])*(f?1.75:1),m=1-os(ie(c,11.9,12.45)),M=f?0:-4.6,x=f?5.4:0;a.up.set(0,0,-1),a.position.set(M,p+m*26,x),a.lookAt(M,0,x),a.up.set(0,1,0),a.fov=f?38:30}else{n.position.set(5,16,12),s.position.set(-12,5,-10),r.position.set(0,-8,8);let d=Me(ie(c,15,16.1));t.rotation.set(0,Math.PI/2,0),e.rotation.set(0,0,-.06+.04*Math.sin(h*.5)),e.burn(.55,h),t.position.set(me(-24,f?2:9.2,d)+Math.sin(h*.4)*.12,(f?6.6:5.4)+Math.sin(h*.7)*.08,0);let v=ie(c,16.9,17.9);e.burn(.55+.45*Me(ie(v,0,.4)),h),t.position.x+=70*v*v*v,t.position.y+=5*v*v,e.rotation.x=-.25*Me(v),a.position.set(0,.4,f?52:32),a.lookAt(0,f?0:.2,0),a.fov=30}},facing(c){return c===3?!0:(o.set(0,c===2?-1:1,0).transformDirection(e.matrixWorld),o.y>.25)},project(c,h,u){return o.set(...r1[c]),e.localToWorld(o),o.project(a),[(o.x*.5+.5)*h,(-o.y*.5+.5)*u]}}}var Td=-28*Math.PI/180,Ih=.145,Dh=.15,Uh=[];for(let i=0;i<8;i++){let e=Math.PI/2*i/7;Uh.push([Ih-.045+.045*Math.cos(e),Dh-.045+.045*Math.sin(e)])}var a1=[...Uh,...Uh.slice().reverse().map(([i,e])=>[-i,e]),[-Ih+.02,-Dh],[Ih-.02,-Dh]].map(([i,e])=>new U(i,-.012+e*Math.cos(Td),.6+e*Math.sin(Td)));function Ad(i,e,t,n){let s=new St;s.visible=!1,i.add(s);let r=new U,a=n?.625:1,o=(Z,z)=>{let T=bn(Z*a|0,z*a|0,()=>{});return T.image.getContext("2d").scale(a,a),T.flipY=!1,T.colorSpace=Un,T.generateMipmaps=!1,T.minFilter=yn,{t:T,g:T.image.getContext("2d"),w:Z,h:z}},l=o(512,512),c=o(512,512),h=o(512,108),u={},f=1,d=-1,v=!1,_=new hs().loadAsync("assets/cockpit.glb").then(Z=>{Ir(Z.scene),Z.scene.traverse(z=>{if(z.name&&(u[z.name]??=z),!z.isMesh)return;let T=z.material,Y=T.name;T.envMap=e,T.envMapIntensity=.35,z.frustumCulled=!1;let F={C_MfdL:l,C_MfdR:c,C_Ded:h}[Y];F&&(z.material=new Dt({map:F.t,side:2}),z.material.onBeforeCompile=G=>{G.fragmentShader=G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));`)}),(Y==="C_Glass"||Y==="C_GlassEdge")&&(T.depthWrite=!1,T.side=2,z.renderOrder=6,T.envMapIntensity=.5,T.roughness=Y==="C_Glass"?.12:.55)}),s.add(Z.scene),v=!0}).catch(Z=>console.error("Kokpit y\xFCklenemedi",Z)),p=[[-.4,.46,-.17,.4],[0,.47,-.17,.4],[.35,.455,-.185,.36],[.65,.42,-.205,.265],[.95,.345,-.235,.12],[1.25,.235,-.28,-.08],[1.5,.1,-.33,-.3]],m=Z=>{let z=0;for(;z<5&&p[z+1][0]<Z;)z++;let T=(Z-p[z][0])/(p[z+1][0]-p[z][0]);return[1,2,3].map(Y=>{let F=p[Math.max(0,z-1)][Y],G=p[z][Y],te=p[z+1][Y],ge=p[Math.min(6,z+2)][Y];return Y<3?G+(te-G)*T:.5*(2*G+(te-F)*T+(2*F-5*G+4*te-ge)*T*T+(3*G-F-3*te+ge)*T*T*T)})},M=[],x=[],g=56,R=56;for(let Z=0;Z<=g;Z++){let z=-.4+1.9*Z/g,[T,Y,F]=m(z),G=Y+.036;for(let te=0;te<=R;te++){let ge=(te/R-.5)*Math.PI;if(M.push((T+.006)*Math.sin(ge)*(1+.05*Math.cos(ge)),G+(F-G)*Math.cos(ge),z),Z<g&&te<R){let j=Z*(R+1)+te;x.push(j,j+1,j+R+1,j+1,j+R+2,j+R+1)}}}let C=new wt;C.setAttribute("position",new ot(M,3)),C.setIndex(x),C.computeVertexNormals();let I=new U(-.42,.2,.88).normalize(),$=new jt,S={sun:{value:new U},up:{value:new U}},A=new je(C,new yt({side:Zt,transparent:!0,depthWrite:!1,blending:Vc,blendSrc:Wc,blendDst:ia,uniforms:S,vertexShader:"varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p,n;uniform vec3 sun,up;float h(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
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
      gl_FragColor=vec4(r+vec3(.055,.038,.016)*al,al);}`}));A.frustumCulled=!1,A.renderOrder=5,s.add(A);let V=(Z,z)=>{let T=Z.g;return T.globalAlpha=1,T.fillStyle="#020504",T.fillRect(0,0,Z.w,Z.h),T.strokeStyle=T.fillStyle=z,T.lineWidth=3,T.font='700 25px "JetBrains Mono",monospace',T.textBaseline="middle",T.textAlign="center",T},J=(Z,...z)=>{Z.beginPath();for(let T=0;T<z.length;T+=2)Z[T?"lineTo":"moveTo"](z[T],z[T+1]);Z.stroke()},re="#5dff8c",k="#62e6ff",H="#ffb53d";function se(Z,z){let T=V(l,re),Y=Z.st;T.fillText("CRM",92,26),T.fillText("RWS",175,26),T.fillText("NORM",265,26),T.fillText("OVRD",355,26),T.fillText("CNTL",440,26),T.fillText("SWAP",75,488),T.fillText("FCR",170,488),T.fillText("HSD",345,488),T.fillText("DCLT",440,488),T.textAlign="left",T.fillText("2,5",16,110),T.fillText("KM",16,138),T.fillText("A",16,230),T.fillText("4B",16,290);let F=70,G=62,te=384,ge=384;T.globalAlpha=.4,T.strokeRect(F,G,te,ge);for(let B=1;B<4;B++)J(T,F+te*B/4,G+ge-14,F+te*B/4,G+ge),J(T,F,G+ge*B/4,F+14,G+ge*B/4);T.globalAlpha=1;let j=F+te/2+te/2*Math.sin(z*1.9);T.globalAlpha=.75,J(T,j,G,j,G+ge),T.globalAlpha=1,T.save(),T.translate(F+te/2,G+ge/2),T.rotate(-Y.roll),T.translate(0,Rt(Y.pitch*57.3*4,-120,120)),J(T,-105,14,-105,0,-32,0),J(T,32,0,105,0,105,14),T.restore(),Z.gates.forEach((B,xe)=>{if(xe<Y.next)return;let Ce=B.x-Z.pos.x,be=B.z-Z.pos.z,q=Math.hypot(Ce,be),ae=Math.atan2(Ce,be)-Y.yaw;if(ae=Math.atan2(Math.sin(ae),Math.cos(ae)),q>2500||Math.abs(ae)>1.05)return;let Ae=F+te/2-ae/1.05*te/2,Se=G+ge-q/2500*ge;xe===Y.next&&(T.strokeStyle=T.fillStyle=H,T.beginPath(),T.arc(Ae,Se,15,0,7),T.stroke(),J(T,Ae,Se-15,Ae,Se-34),T.textAlign="center",T.fillText(Math.round(B.y/10),Ae,Se+32),T.strokeStyle=T.fillStyle=re),T.fillRect(Ae-7,Se-7,14,14)}),l.t.needsUpdate=!0}function pe(Z){let z=V(c,k),T=Z.st,Y=.155,F=256,G=330;z.fillText("DEP",92,26),z.fillText("DCPL",180,26),z.fillText("NORM",285,26),z.fillText("CNTL",430,26),z.fillText("SWAP",75,488),z.fillText("FCR",170,488),z.fillText("HSD",345,488),z.fillText("DCLT",440,488),z.save(),z.beginPath(),z.rect(0,46,512,420),z.clip(),z.globalAlpha=.35;for(let xe of[95,190,285])z.beginPath(),z.arc(F,G,xe,0,7),z.stroke();z.globalAlpha=1;let te=Math.cos(T.yaw),ge=Math.sin(T.yaw),j=(xe,Ce)=>{let be=xe-Z.pos.x,q=Ce-Z.pos.z;return[F-(be*te-q*ge)*Y,G-(be*ge+q*te)*Y]},B=Math.floor((Z.pos.z-900)/60)*60;for(let[xe,Ce,be]of[[0,"#1d4f86",20],[95,"#2f7d52",3],[-95,"#2f7d52",3]]){z.strokeStyle=Ce,z.lineWidth=be,z.beginPath();for(let q=0;q<52;q++){let ae=B+q*60;z[q?"lineTo":"moveTo"](...j(t(ae)+xe,ae))}z.stroke()}z.lineWidth=3,Z.gates.forEach((xe,Ce)=>{let[be,q]=j(xe.x,xe.z);z.strokeStyle=z.fillStyle=Ce===T.next?H:xe.st>0?re:xe.st<0?"#ff4a33":"#dfe8ea",Ce===T.next&&(z.setLineDash([9,8]),J(z,F,G,be,q),z.setLineDash([])),z.beginPath(),z.arc(be,q,9,0,7),Ce<T.next?z.fill():z.stroke(),z.fillText(Ce+1,be+24,q)}),z.restore(),z.strokeStyle=k,z.lineWidth=4,J(z,F,G-22,F,G+20),J(z,F-18,G,F+18,G),J(z,F-9,G+17,F+9,G+17),c.t.needsUpdate=!0}function he(Z){let z=V(h,re),T=Z.st;z.font='700 36px "JetBrains Mono",monospace',z.textAlign="left",z.fillText(`KAPI ${String(Math.min(T.next+1,Z.n)).padStart(2,"0")}/${Z.n}`,18,32),z.fillText("S\xDCRE "+T.time.toFixed(1).replace(".",","),18,78),z.textAlign="right",z.fillText((T.spd/340).toFixed(2).replace(".",",")+" M",494,32),z.fillText(T.hit+" TAMAM",494,78),h.t.needsUpdate=!0}return{G:s,load:_,get ready(){return v},update(Z,z,T){let Y=Z.st;$.copy(s.quaternion).invert(),S.sun.value.copy(I).applyQuaternion($),S.up.value.set(0,1,0).applyQuaternion($),d<0?(se(Z,z),pe(Z),he(Z),d=0):(f+=T)>(n?.07:.035)&&(f=0,[()=>se(Z,z),()=>pe(Z),()=>he(Z)][d=(d+1)%3]()),u.Stick&&u.Stick.rotation.set(-Y.sy*.13,0,Y.sx*.13),u.Throttle&&(u.Throttle.position.z=(u.Throttle.userData.z??=u.Throttle.position.z)-.02+Y.thr*.04+(Y.ab?.02:0))},glass(Z,z,T){return a1.map(Y=>(r.copy(Y).applyMatrix4(s.matrixWorld).project(Z),[(r.x+1)*z/2,(1-r.y)*T/2]))}}}var ll=14,Ld=520,ol=-500,v_=ll*Ld+500,wd=36,pi=i=>230*Math.sin(i*.0011)+120*Math.sin(i*.0026+1),o1=(i,e,t)=>{let n=Rt((t-i)/(e-i));return n*n*(3-2*n)};function Rd(i,e){let t=Math.abs(i-pi(e)),n=o1(60,430,t),s=1-Math.abs(Math.sin(i*.0061+1.3*Math.sin(e*.0037))),r=1-Math.abs(Math.sin(e*.0083+1.1*Math.sin(i*.0049)+2));return n*(95+190*s*r+120*s+26*Math.sin(i*.021+e*.013)+11*Math.sin(i*.047-e*.039))+1.6*Math.sin(i*.05)*Math.sin(e*.043)-2}var Cd=`float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y;float c=230.*sin(z*.0011)+120.*sin(z*.0026+1.);float w=ss(60.,430.,abs(x-c));
 float r=1.-abs(sin(x*.0061+1.3*sin(z*.0037))),q=1.-abs(sin(z*.0083+1.1*sin(x*.0049)+2.));
 return w*(95.+190.*r*q+120.*r+26.*sin(x*.021+z*.013)+11.*sin(x*.047-z*.039))+1.6*sin(x*.05)*sin(z*.043)-2.;}`,Nh=new U(-.42,.2,.88).normalize(),Pd="vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.40,.17),vec3(.30,.22,.34),smoothstep(0.,.22,h));c=mix(c,vec3(.035,.06,.15),smoothstep(.12,.75,h));float m=max(dot(d,s),0.);return c+vec3(1.,.5,.18)*pow(m,9.)*.55+vec3(1.,.75,.4)*pow(m,90.)*.8;}";function Id(i,e){let t=new Rn,n=new Nt(58,1,.06,9e3),s=new je(new Er(7e3,32,20),new yt({side:mn,depthWrite:!1,uniforms:{s:{value:Nh}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 s;${Pd}void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c+=vec3(8.,5.5,3.)*smoothstep(.9993,.9997,dot(n,s));gl_FragColor=vec4(c,1.);}`}));t.add(s);let r=i?30:22,a=i?110:170,o=i?140:230,l=new Qt(a*r,o*r,a,o);l.rotateX(-Math.PI/2);let c=new yt({uniforms:{off:{value:new De},s:{value:Nh},eye:{value:new U},t:{value:0}},vertexShader:`uniform vec2 off;varying vec3 w;${Cd}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 s,eye;uniform float t;${Cd}${Pd}
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      void main(){vec2 p=w.xz;float e=5.,h=H(p);vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float dist=length(eye-w),nr=exp(-dist*.0045),nm=exp(-dist*.0014);vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr);g=clamp((g-.5)*1.7+.5,0.,1.);n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.5*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.75*nr+vec3(n2(q*4.+3.)-.5,0.,n2(q*4.+7.)-.5)*.5*nr);vec3 v=normalize(eye-w);vec3 c;
      if(h<.0){vec3 wn=normalize(vec3((n2(p*.07+t*.5)-.5)*.04+(n2(p*vec2(.5,1.1)+t*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-t*2.)-.5)*.12*nr,1.,(n2(p*.07-t*.4+4.)-.5)*.04+(n2(p*vec2(.9,.6)-t*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.01,.02,.03),sky(r,s),f);c+=vec3(3.,1.6,.7)*pow(max(dot(r,s),0.),260.);}
      else{vec3 rock=mix(vec3(.20,.13,.10),vec3(.34,.24,.18),g),grass=mix(vec3(.065,.075,.035),vec3(.12,.11,.05),g),snow=vec3(.75,.78,.85);
      c=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(150.,240.,h+g*50.)));c*=.82+.18*smoothstep(.3,.6,fract(h*.045+g*.35));c=mix(c,snow,smoothstep(255.,330.,h+g*55.)*smoothstep(.45,.75,n.y));
      float l=max(dot(n,s),0.);c=c*(vec3(2.5,1.35,.72)*l+vec3(.20,.24,.40)*(.55+.45*n.y)+vec3(.26,.13,.07)*max(-n.z,0.)*.5);}
      vec3 hz=sky(normalize(vec3(-v.x,.03,-v.z)),s);c=mix(c,hz*.92,1.-exp(-pow(dist*.00036,1.5)));gl_FragColor=vec4(c,1.);}`}),h=new je(l,c);h.frustumCulled=!1,t.add(h),t.add(new ei("#7f8fc0","#5a3a26",.9));let u=new $t("#ffb070",3.4);u.position.copy(Nh),t.add(u);let f=new $t("#8fa6dd",.9);f.position.set(.4,.6,-1),t.add(f);let d=ii({gear:!1,tanks:!1,bombs:!1,flame:!0}),v=d;v.rotation.order="YXZ",t.add(v);let _={F16:{v0:190,mn:130,mx:255,ab:85,d:21},KAAN:{v0:200,mn:140,mx:270,ab:95,d:25,goz:[0,1.62,5.4]},HURJET:{v0:175,mn:120,mx:230,ab:70,d:18,goz:[0,1.32,2.8]},HURKUS:{v0:110,mn:75,mx:150,ab:0,d:16,goz:[0,1.48,.6]},KIZILELMA:{v0:170,mn:120,mx:230,ab:0,d:20,goz:[0,-.8,5.5],iha:1},AKINCI:{v0:95,mn:65,mx:125,ab:0,d:28,goz:[0,-1.35,2.9],iha:1},TB2:{v0:72,mn:50,mx:95,ab:0,d:17,goz:[0,-.7,1.95],iha:1},ANKA3:{v0:150,mn:110,mx:200,ab:0,d:17,goz:[0,-.55,2.75],iha:1},AKSUNGUR:{v0:85,mn:60,mx:110,ab:0,d:32,goz:[0,-1.1,4.15],iha:1}},p=_.F16,m=new Ho(wd,1.1,8,56),M=[];for(let j=0;j<ll;j++){let B=(j+1)*Ld,xe=62+34*Math.sin(j*1.9)+(j%4===3?45:0),Ce=pi(B)+28*Math.sin(j*2.6),be=new je(m,new Dt({color:"#ff9d2e",transparent:!0}));be.position.set(Ce,xe,B),be.rotation.y=Math.atan2(pi(B+20)-pi(B-20),40),t.add(be),M.push({m:be,x:Ce,y:xe,z:B,st:0})}let x={F16:[4.3,1.05],KAAN:[4,1.05],HURJET:[3.7,1],HURKUS:[2.8,.85],KIZILELMA:[3.2,.9],AKINCI:[1.1,.42],TB2:[1.4,.55],ANKA3:[2.4,.7],AKSUNGUR:[1,.4]};for(let j in _)[_[j].rr,_[j].pr]=x[j];let g={on:!1,mode:"hazir",view:0,ix:0,iy:0,iz:0,sx:0,sy:0,sz:0,spd:190,thr:.45,ab:!1,time:0,hit:0,next:0,yaw:0,pitch:0,roll:0,g:1,gk:0,count:0,shake:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""},R=new U,C=new U,I=new U,$=new U,S=new U,A=new jt,V=new jt,J=new U,re=new U,k=new U(0,1,0),H=new U(1,0,0),se=new U(0,1,0),pe=new U(0,0,1),he=(j,B)=>A.multiply(V.setFromAxisAngle(j,B)),Z=(j,B)=>A.premultiply(V.setFromAxisAngle(j,B)),z=()=>{C.copy(pe).applyQuaternion(A),J.copy(se).applyQuaternion(A),re.set(-1,0,0).applyQuaternion(A),g.pitch=Math.asin(Rt(C.y,-1,1)),g.yaw=Math.atan2(C.x,C.z),g.roll=Math.atan2(-re.y,J.y)},T=j=>{A.setFromAxisAngle(se,j),z()},Y=()=>Rt((p.v0-p.mn*.55)/(p.mx-p.mn*.55)),F=()=>{Object.assign(g,{mode:"sayim",count:3,spd:p.v0,thr:Y(),ab:!1,time:0,hit:0,next:0,g:1,gk:0,sx:0,sy:0,sz:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:""}),R.set(pi(ol),80,ol),T(Math.atan2(pi(ol+50)-pi(ol),50)),M.forEach(j=>{j.st=0,j.m.material.color.set("#ff9d2e"),j.m.material.opacity=1}),I.set(R.x,R.y+6,R.z-30),k.set(0,1,0)},G=Ad(t,e,pi,i),te={scene:t,camera:n,st:g,pos:R,gates:M,reset:F,n:ll,cockpit:G,toggleView(){g.view^=1},tip:()=>p,ucak(j,B){t.remove(v),v=B||d,p=_[j],v.rotation.order="YXZ",t.add(v)},figur(j){g.mode!=="ucus"||g.fig||g.vrille||(g.fig={k:j,a:0,y:Math.sign(g.sx)||1})},update(j,B,xe){c.uniforms.t.value=B,g.ab=g.ab&&p.ab>0,g.mode==="sayim"&&(g.count-=j,g.count<=0&&(g.mode="ucus"));let Ce=g.mode==="ucus",be=Ce||g.mode==="sayim",q=Pe=>1-Math.exp(-j*Pe);g.sx+=((Ce?g.ix:0)-g.sx)*q(8),g.sy+=((Ce?g.iy:0)-g.sy)*q(7),g.sz+=((Ce?g.iz:0)-g.sz)*q(5);let ae=me(p.mn*.55,p.mx,g.thr)+(g.ab?p.ab:0);if(be){z();let Pe=p.mn*.7,ke=Rt((g.spd-Pe*.8)/(p.v0-Pe*.8),.12,1.25);g.stall+=((g.spd<Pe?1:0)-g.stall)*q(3);let P=g.sx*p.rr*ke,E=g.sy*p.pr*ke,ne=g.sz*.45*ke;if(g.fig){let Q=g.fig;if(Q.k==="tonoz"){let Fe=Math.PI*2/1.15;P=Q.y*Fe,E=.08,Q.a+=Fe*j}else{let Fe=p.pr*Math.max(ke,.75)*1.05;E=Fe,P*=.2,Q.a+=Fe*j}Q.a>=Math.PI*2&&(g.fig=null,g.figur++)}else Math.abs(g.sx)<.06&&Math.abs(g.roll)<1.4&&!g.vrille&&(P-=g.roll*1.1*ke);if(g.vrille){g.vt+=j;let Q=Math.abs(g.sx)<.25&&Math.abs(g.sy)<.35&&Math.abs(g.sz)<.3&&(g.thr>.6||g.ab);g.vrille=Q?Math.max(0,g.vrille-j*.55):Math.min(1,g.vrille+j*.3),Z(se,g.vd*2.6*(.4+.6*g.vrille)*j);let Fe=-1.05,Le=S.crossVectors(C,se);Le.lengthSq()>1e-4&&Z(Le.normalize(),(Fe-g.pitch)*1.8*j),he(pe,(g.vd*.5-g.roll)*1.2*j),g.spd+=(48-g.spd)*q(.8)*g.vrille,R.y-=j*(26+40*g.vrille),g.vrille<=0&&(g.vrille=0,g.spd=Math.max(g.spd,p.mn*.9))}else if(he(H,-E*j),he(pe,P*j),he(se,-ne*j),z(),Z(se,-Math.sin(g.roll)*Math.cos(g.pitch)*.62*Math.min(1,ke)*j),g.stall>.05){let Q=S.copy(re).normalize();A.premultiply(V.setFromAxisAngle(Q,g.stall*1.2*Math.cos(g.pitch)*j*(J.y>0?-1:1))),g.stall>.6&&Ce&&!g.fig&&(Math.abs(g.sx)>.5||Math.abs(g.sz)>.5||Math.abs(g.roll)>1.2)&&(g.vrille=.6,g.vt=0,g.vd=Math.sign(g.sx||g.sz||g.roll))}A.normalize(),z(),g.spd+=(ae-g.spd)*q(ae>g.spd?.7:.4)-9.81*C.y*.85*j-Math.abs(E)*g.spd*.05*j,g.spd=Math.max(g.spd,22);let Ee=1+E*g.spd/9.81*.42*Math.min(1,ke)+(g.vrille?-.6:0);g.g+=(Rt(Ee,-3,10.5)-g.g)*q(4),g.gk=Rt(g.gk+(g.g>7.6?(g.g-7.6)*.22:g.g<-1.8?(-1.8-g.g)*.3:-.55)*j,0,1);let _e=R.z;if(g.vrille?R.addScaledVector(C,g.spd*j*.35):R.addScaledVector(C,g.spd*j*(g.mode==="sayim"?.35:1)),R.y>900&&(R.y=900),g.uyari=g.vrille?"V\u0130TE \xB7 KUMANDAYI BIRAK, GAZ A\xC7":g.stall>.4?"STALL \xB7 HIZ D\xDC\u015E\xDCK":g.gk>.25?"Y\xDCKSEK G":"",Ce){g.time+=j;let Q=M[g.next];if(Q&&_e<Q.z&&R.z>=Q.z){let Fe=Math.hypot(R.x-Q.x,R.y-Q.y)<wd+3;Q.st=Fe?1:-1,Fe&&g.hit++,Q.m.material.color.set(Fe?"#4dff8e":"#ff3322"),g.next++}g.next>=ll?(g.mode="bitti",te.onEnd?.(!0)):R.y-1.2<Math.max(Rd(R.x,R.z),0)&&(g.mode="carpti",g.shake=1,te.onEnd?.(!1))}}else g.mode==="bitti"&&(R.addScaledVector(C,g.spd*j),R.y+=30*j,g.gk=Math.max(0,g.gk-j));v.position.copy(R),v.quaternion.copy(A),v.burn(g.ab?1:.12+.2*g.thr,B),M.forEach((Pe,ke)=>{let P=ke===g.next?1+.035*Math.sin(B*6):1;Pe.m.scale.setScalar(P),Pe.m.material.opacity=Pe.st?.5:ke===g.next?1:.4,Pe.m.visible=ke>=g.next-1&&ke<g.next+4}),v.updateMatrixWorld(!0),g.shake*=Math.exp(-j*2.5);let Ae=(g.ab?.06:.015)+g.shake*3+g.stall*.08+g.vrille*.12+Math.max(0,g.g-6)*.012,Se=G.G.visible=!!(g.view&&G.ready&&g.mode!=="carpti"&&v===d),ce=!!(g.view&&v!==d&&g.mode!=="carpti");if(v.show(!Se&&!(ce&&p.iha)&&g.mode!=="carpti"),v.kontrol?.(-g.sx*.35,g.sy*.3),v.ic?.(ce),Se)G.G.position.copy(R),G.G.quaternion.copy(v.quaternion),G.G.updateMatrixWorld(!0),G.update(te,B,j),n.position.copy(S.set(-g.sx*.018,-(g.g-1)*.0022+Math.sin(B*61)*Ae*.012,0).applyMatrix4(G.G.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI-g.sx*.07),n.rotateX(-.135),n.rotateZ(g.sx*.03),n.fov=60;else if(ce)n.position.copy(S.set(...p.goz).applyMatrix4(v.matrixWorld)),n.quaternion.copy(v.quaternion),n.rotateY(Math.PI),n.rotateX(p.iha?-.06:-.03),n.fov=p.iha?48:64;else if(g.mode==="carpti")n.position.y+=j*9,n.up.set(0,1,0),n.lookAt(R);else{k.lerp(g.vrille?se:J,q(g.fig?1.2:2.6)).normalize(),$.copy(R).addScaledVector(C,-(p.d+g.spd*.02)).addScaledVector(k,5.2),I.lerp($,q(7));let Pe=I.distanceTo(R),ke=p.d*2+2;Pe>ke&&I.sub(R).multiplyScalar(ke/Pe).add(R),I.y=Math.max(I.y,Math.max(Rd(I.x,I.z),0)+3),n.position.copy(I),n.position.x+=Math.sin(B*53)*Ae,n.position.y+=Math.sin(B*47)*Ae,n.up.copy(k),$.copy(R).addScaledVector(C,40),n.lookAt($),n.fov=56+(g.spd-p.v0)*.06*190/p.v0}xe<1&&(n.fov+=Se?24:16),h.material.uniforms.off.value.set(Math.round(R.x/r)*r,Math.round((R.z+o*r*.36)/r)*r),c.uniforms.eye.value.copy(n.position),s.position.copy(n.position)}};te.bore=()=>S.copy(ge()).project(n);let ge=()=>new U().copy(R).addScaledVector(C,3e3);return te.debug=j=>{F(),R.set(pi(j),75,j),T(Math.atan2(pi(j+50)-pi(j),50)),he(pe,.5),z(),g.next=M.findIndex(B=>B.z>j),g.mode="ucus",g.ix=g.sx=.4,g.ab=!0,g.spd=300,I.copy(R).add(new U(-Math.sin(g.yaw)*24,6,-Math.cos(g.yaw)*24))},F(),g.mode="hazir",te}function Dd(i,e,t,n,s){let r=n.st,a=e<700,o=s?"#f2fff5":n.cockpit.G.visible?"#58ff8a":"#7dffa0",l=Math.min(1.15,Math.max(.72,e/1300)),c=e/2,h=t/2,u=c,f=h,d=null,v=0,_=0;if(i.clearRect(0,0,e,t),r.mode==="carpti"||r.mode==="hazir")return;let p=n.cockpit.G.visible,m=t/2/Math.tan(n.camera.fov*Math.PI/360)*Math.tan(Math.PI/180);if(i.save(),p){d=n.cockpit.glass(n.camera,e,t);let V=d.map(k=>k[0]),J=d.map(k=>k[1]);v=(Math.max(...V)-Math.min(...V))/2,_=(Math.max(...J)-Math.min(...J))/2,i.beginPath(),d.forEach((k,H)=>i[H?"lineTo":"moveTo"](...k)),i.closePath(),i.clip();let re=n.bore();c=(re.x+1)*e/2,h=(1-re.y)*t/2,l=v/(a?188:215),u=(Math.max(...V)+Math.min(...V))/2,f=(Math.max(...J)+Math.min(...J))/2+_*.08}i.strokeStyle=i.fillStyle=o,i.lineWidth=p?1.9:1.6,i.shadowColor="rgba(0,24,10,1)",i.shadowBlur=p?7:4,i.font=`700 ${(p?15:13)*l}px "JetBrains Mono",monospace`,i.textBaseline="middle";let M=(...V)=>{i.beginPath();for(let J=0;J<V.length;J+=2)i[J?"lineTo":"moveTo"](V[J],V[J+1]);i.stroke()},x=p?v*.5:a?e*.34:270*l,g=p?_*.56:190*l;i.save(),i.beginPath(),i.rect(c-x*.75,h-g,x*1.5,g*2),i.clip(),i.translate(c,h),i.rotate(-r.roll);let R=p?m:8.2*l,C=r.pitch*57.3;for(let V=-40;V<=40;V+=5){let J=(C-V)*R;if(p&&V&&V%10||Math.abs(J)>g*1.2)continue;let re=V?62*l:x*.7,k=34*l;if(i.setLineDash(V<0?[7,5]:[]),M(-re-k,J,-k,J),M(k,J,re+k,J),i.setLineDash([]),V){let H=V>0?6:-6;M(-re-k,J,-re-k,J+H),M(re+k,J,re+k,J+H),i.textAlign="left",i.fillText(Math.abs(V),re+k+6,J)}}i.restore(),i.beginPath(),i.arc(c,h,7*l,0,7),i.stroke(),M(c-18*l,h,c-7*l,h),M(c+7*l,h,c+18*l,h),M(c,h-7*l,c,h-14*l);let I=(V,J,re,k,H,se)=>{i.save(),i.beginPath(),i.rect(V-90,h-g*.8,180,g*1.6),i.clip();let pe=Math.floor(J/re)*re;i.textAlign=H<0?"right":"left";for(let z=-6;z<=6;z++){let T=pe+z*re,Y=h+(J-T)/re*k;if(T<0||Math.abs(Y-h)<14*l)continue;let F=T/re%2===0;M(V,Y,V+H*(F?12:7),Y),F&&i.fillText(Math.round(T),V+H*17,Y)}i.restore(),i.textAlign=H<0?"right":"left";let he=V+H*8,Z=58*l;i.strokeRect(H<0?he-Z:he,h-12*l,Z,24*l),i.fillText(Math.round(J),V+H*16,h+1),i.textAlign="center",i.fillText(se,V+H*(p?18:34)*l,h+g*.8+14)};c=u,h=f,I(c-x,r.spd*3.6,50,34*l,-1,"KM/S"),I(c+x,n.pos.y,50,34*l,1,"METRE");let $=(-r.yaw*57.3%360+360)%360,S=h-g-22*l;i.textAlign="center";for(let V=-30;V<=30;V+=5){let J=Math.round($/5)*5+V,re=c+(J-$)*5.2*l;M(re,S,re,S-(J%10?5:9)),J%10===0&&Math.abs(re-c)>33*l&&i.fillText(String((J%360+360)%360/10|0).padStart(2,"0"),re,S-18*l)}if(i.strokeRect(c-20*l,S-30*l,40*l,20*l),i.fillText(String(Math.round($)%360).padStart(3,"0"),c,S-19*l),i.textAlign="left",i.fillText(r.g.toFixed(1)+" G",c-x-74*l,h-g*.8-8),i.fillText(r.ab?"ART YAKICI":"GAZ %"+Math.round(r.thr*100),c-x-74*l,h+g*.8+36),p){let V=n.bore();c=(V.x+1)*e/2,h=(1-V.y)*t/2}let A=n.gates[r.next];if(A){let V=A.m.position.clone(),J=V.distanceTo(n.pos);V.applyMatrix4(n.camera.matrixWorldInverse);let re=V.z<0;V.applyMatrix4(n.camera.projectionMatrix);let k=V.x*e/2+e/2-c,H=-V.y*t/2+t/2-h;re||(k=-k,H=-H);let se=p?v*.8:e*.4,pe=p?_*.7:t*.36,he=!re||Math.abs(k)>se||Math.abs(H)>pe;if(he){let T=Math.max(Math.abs(k)/se,Math.abs(H)/pe,.001);k/=T,H/=T}i.strokeStyle=i.fillStyle="#ffc04a",i.shadowColor="rgba(40,20,0,.9)";let Z=c+k,z=h+H;he?(i.save(),i.translate(Z,z),i.rotate(Math.atan2(H,k)),i.beginPath(),i.moveTo(14,0),i.lineTo(-8,9),i.lineTo(-8,-9),i.fill(),i.restore()):i.strokeRect(Z-13*l,z-13*l,26*l,26*l),i.textAlign="center",i.fillText(Math.round(J)+" m",Z,z+27*l)}i.restore(),i.shadowBlur=0}var gi=["KAAN","HURJET","HURKUS","KIZILELMA","AKINCI","TB2","ANKA3","AKSUNGUR"],at={g0:2.8,gl:1.6};at.g1=at.g0+at.gl*4;at.muh=at.g1;at.ozl=at.muh+2.8;at.son=at.ozl+1.3;at.END=at.son+.9;var _t=(i,e,t)=>new U(i,e,t),mi=i=>new qe(i),l1={KAAN:{c:"#69737b",c2:"#535c64",hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,"KAAN",.62,"#cfd6da"],[16.6,1.25,"TUSA\u015E",.34,"#2a3035"]],ro:[4.7,14,.62],zik:1},HURJET:{c:"#b9bfc3",c2:"#8d969c",serit:["#b3182b",-.02,.1],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2],fs:.9,yan:[[8.2,-.42,"H\xDCRJET",.42,"#20262b"],[11.6,1.25,"TUSA\u015E",.28,"#20262b"]],ro:[3.1,8.5,.42]},HURKUS:{c:"#dcdedd",c2:"#c3c7c8",serit:["#b3182b",-.12,.16],burun:["#b3182b",1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,"H\xDCRKU\u015E",.3,"#20262b"]],ro:[3.6,4.75,.36]},KIZILELMA:{c:"#565d63",c2:"#444a50",hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,"KIZILELMA",.36,"#d9dee0"]],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},AKINCI:{c:"#c9ced1",c2:"#aab2b7",hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,"BAYRAKTAR AKINCI",.3,"#20262b"]],ro:[5.2,4.7,.34]},TB2:{c:"#cdd2d4",c2:"#b2b9bd",hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2,.06,"BAYRAKTAR TB2",.17,"#20262b"]],ro:[4.6,2.72,.17]},ANKA3:{c:"#4c545b",c2:"#3d444a",hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},AKSUNGUR:{c:"#d5d8d8",c2:"#b9bfc1",hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,"AKSUNGUR",.3,"#20262b"],[11.7,1.02,"TUSA\u015E",.2,"#20262b"]],ro:[7.6,4.95,.3]}};function c1(i,[e,t,n,s],r){let a=l1[i],o=Math.max(e,t)+1,l=t+1+2*n,c=r/o,h=Mn(i.length*31+i.charCodeAt(0));return bn(r,Math.round(l*c),u=>{u.scale(c,c);let f=(m,M)=>[e/2+.5-m,M+.5],d=(m,M)=>[m+.5,t+1+s-M],v=(m,M)=>[t+.5-m,t+1+n+s-M];u.fillStyle=a.c,u.fillRect(0,0,o,l);let _=(m,M,x=.018,g=.5)=>{u.strokeStyle=`rgba(16,20,24,${g})`,u.lineWidth=Math.max(x,1.15/c),u.beginPath(),M.forEach((R,C)=>u[C?"lineTo":"moveTo"](...m(...R))),u.stroke()};for(let m=0;m<150;m++){let M=h()*o,x=h()*(t+1),g=.02+.05*h();u.fillStyle=h()<.5?`rgba(255,255,255,${g})`:`rgba(0,0,0,${g})`,u.fillRect(M,x,.3+h()*1.2,.3+h()*1)}for(let m=0;m<900;m++){let M=h()*o,x=h()*l,g=.1+h()*.8,R=u.createRadialGradient(M,x,0,M,x,g),C=h()<.5?"255,255,255":"0,0,0";R.addColorStop(0,`rgba(${C},${.015+.035*h()})`),R.addColorStop(1,`rgba(${C},0)`),u.fillStyle=R,u.fillRect(M-g,x-g,2*g,2*g)}for(let m=0;m<420;m++){let M=h()<.6,x=h()*o,g=M?h()*t:t+1+h()*2*n,R=.2+h()*1.3,C=.04+.1*h(),I=M?0:g<t+1+n?R:-R,$=u.createLinearGradient(x,g,x+I,M?g+R:g);$.addColorStop(0,`rgba(24,22,20,${C})`),$.addColorStop(1,"rgba(24,22,20,0)"),u.fillStyle=$,M?u.fillRect(x,g,.012+h()*.04,R):u.fillRect(Math.min(x,x+I),g,R,.012+h()*.035)}let p=u.createLinearGradient(e/2-.9,0,e/2+1.9,0);if(p.addColorStop(0,a.c2+"00"),p.addColorStop(.5,a.c2),p.addColorStop(1,a.c2+"00"),u.fillStyle=p,u.fillRect(e/2-.9,1.5,2.8,t),a.burun){u.fillStyle=a.burun[0],u.fillRect(0,0,o,.5+a.burun[1]);for(let m of[d,v]){let M=m(-1,s),x=m(a.burun[1],s-n);u.fillRect(Math.min(M[0],x[0]),M[1],Math.abs(M[0]-x[0]),n)}}if(a.serit)for(let m of[d,v])u.fillStyle=a.serit[0],u.beginPath(),[[.2,a.serit[1]],[t*.6,a.serit[1]+a.serit[2]],[t,a.serit[1]+1.1],[t,a.serit[1]+.85],[t*.6,a.serit[1]-a.serit[2]*.8],[.2,a.serit[1]-a.serit[2]*.7]].forEach((M,x)=>u[x?"lineTo":"moveTo"](...m(...M))),u.fill();for(let m of a.hat)for(let M of[1,-1])_(f,m.map(([x,g])=>[x*M,g]),.022,.55);for(let m of a.enine){let M=a.zik?.14:0,x=[];for(let g=-.8;g<=.8;g+=.2)x.push([g,m+(Math.round(g*5)&1?M:0)]);_(f,x);for(let g of[d,v]){let R=[];for(let C=-1.1;C<=.8;C+=.2)R.push([m+(Math.round(C*5)&1?M*.7:0),C]);_(g,R,.018,.42)}}for(let m=0;m<16;m++){let M=(h()-.5)*e*.75,x=t*(.25+.6*h()),g=.12+h()*.2;_(f,[[M,x],[M+g,x],[M+g,x+g*1.3],[M,x+g*1.3],[M,x]],.012,.3)}for(let m of[d,v]){if(a.fin){let[M,x]=m(...a.fin),g=a.fs,R=g*.66;u.save(),u.translate(M,x),u.fillStyle="#c8102e",u.fillRect(-g/2,-R/2,g,R),Ph(u,-g*.05,0,g*.18,"#fff","#c8102e"),u.restore()}for(let[M,x,g,R,C]of a.yan)u.save(),u.translate(...m(M,x)),u.fillStyle=C,u.font='700 100px "Arial Narrow",Arial,sans-serif',u.scale(R/100,R/100),u.textAlign="center",u.textBaseline="middle",u.fillText(g,0,0),u.restore();if(a.elma){let[M,x]=m(a.elma[0],a.elma[1]),g=a.elma[2];u.fillStyle="#c8202e",u.beginPath(),u.arc(M-g*.28,x,g*.62,0,7),u.arc(M+g*.28,x,g*.62,0,7),u.fill(),u.strokeStyle="#c8202e",u.lineWidth=g*.16,u.beginPath(),u.moveTo(M,x-g*.4),u.lineTo(M+g*.18,x-g*1.05),u.stroke()}}for(let m of[1,-1])Ps(u,f(m*a.ro[0],a.ro[1]),a.ro[2])})}var Ls="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}",kh="uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}";function Ud(i){let e=new Rn,t=new Nt(32,1,.1,3e4),n={uTop:{value:mi("#123")},uHor:{value:mi("#456")},uSun:{value:_t(0,1,0)},uSunC:{value:mi("#fff")},uT:{value:0},uCir:{value:0}},s=new je(new Er(2e4,40,24),new yt({side:mn,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uCir;${Ls}${kh}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-9,e.add(s);let r=fi(Lr(i?500:1100,15e3,5,-.02));e.add(r);let a={...n,uK:{value:0},uOff:{value:new De},uA:{value:mi("#000")},uB:{value:mi("#fff")},uEye:{value:_t(0,0,0)},uFog:{value:4e-4},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0},uHalka:{value:_t(0,0,0)},uDz:{value:0}},o=new Sr(18e3,64);o.rotateX(-Math.PI/2);let l=new je(o,new yt({uniforms:a,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater,uDz;uniform vec3 uHalka;${Ls}${kh}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,l.renderOrder=-8,e.add(l);let c=new St;e.add(c),[[5200,520,.62,0],[3600,330,.4,40]].forEach(([b,y,w,N])=>{let D=[],K=[],de=Mn(9+N),ye=Array.from({length:7},()=>de()*6.28);for(let Oe=0;Oe<=360;Oe++){let rt=Oe/360*Math.PI*2,vt=0;for(let gt=0;gt<7;gt++)vt+=Math.sin(rt*(3+gt*gt*1|0)+ye[gt])/(1+gt*.8);let xt=y*(.45+.24*vt);D.push(Math.cos(rt)*b,-60,Math.sin(rt)*b,Math.cos(rt)*b,Math.max(10,xt),Math.sin(rt)*b),Oe<360&&K.push(Oe*2,Oe*2+1,Oe*2+2,Oe*2+1,Oe*2+3,Oe*2+2)}let ve=new wt;ve.setAttribute("position",new ot(D,3)),ve.setIndex(K);let Ne=new je(ve,new yt({side:2,uniforms:{...n,uA:a.uA,f:{value:w}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${Ls}${kh}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));Ne.renderOrder=-7,c.add(Ne)});let h=new $t("#fff",3),u=new ei("#9ab","#543",.6),f=new $t("#9bd",.6),d=new ti("#ff8a3c",0,70,1.7);e.add(h,h.target,u,f,d),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160}),h.shadow.bias=-5e-4,h.shadow.normalBias=.03;let v=new je(new Qt(60,60),new Vo({opacity:.55}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,e.add(v);let _={},p={},m=new Set,M=[],x=[],g={scene:e,camera:t,ready:!1,fade:0,mode:0,hud:"",sah:"",kilit:0,uzak:0},R=b=>b.replace(/\.?\d{3}$/,""),C=_t(1,0,0),I=new jt,$=b=>{let y={g:new St,n:{},prop:[],disc:[],r:b};return b.traverse(w=>{let N=R(w.name);y.n[N]??=w,/^Prop[LR]?$/.test(N)&&y.prop.push(w),/Disc/.test(w.name)&&w.isMesh&&y.disc.push(w),w.userData.p0=w.position.clone(),w.userData.q0=w.quaternion.clone(),w.userData.v0=w.visible}),y.g.add(b),y.g.visible=!1,y},S=b=>b.r.traverse(y=>{let w=y.userData;w.p0&&(y.position.copy(w.p0),y.quaternion.copy(w.q0),y.visible=w.v0)}),A={KAAN:[[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7],HURJET:[[[0,0,-6.1]],.35,5],KIZILELMA:[[[0,.02,-6.4]],.38,5.5]},V=b=>{let y=A[b.r.name];if(y){b.fm=Lh(),b.alev=[];for(let[w,N,X]of y[0])for(let[D,K]of[[1,1],[.62,.66]]){let de=new en(y[1]*D,y[1]*.22*D,y[2]*K,28,20,!0);de.translate(0,-y[2]*K/2,0);let ye=new je(de,b.fm);ye.rotation.x=Math.PI/2,ye.position.set(w,N,X),ye.renderOrder=5,b.g.add(ye),b.alev.push(ye)}}},J=b=>{let y=$(_[b].r.clone(!0)),w=[];y.r.traverse(X=>w.push(X));let N=0;return _[b].r.traverse(X=>{let D=w[N++].userData;D.p0=X.userData.p0.clone(),D.q0=X.userData.q0.clone(),D.v0=X.userData.v0}),S(y),V(y),g.prep(gi.indexOf(b)),y},re=b=>(p[b]||(p[b]=J(b),e.add(p[b].g)),p[b].g.visible=!0,pe(p[b],1),p[b]);g.load=new hs().loadAsync("assets/filo.glb").then(b=>{let y=b.scene;Ir(y),y.traverse(w=>{if(!w.isMesh)return;let N=w.material;w.castShadow=w.receiveShadow=!0,m.add(N),N.userData.e===void 0&&(N.userData.e=1),N.name==="Glass"&&(w.castShadow=!1,w.renderOrder=3,N.transparent=!0,N.opacity=.45,N.depthWrite=!1,N.side=Zt,N.userData.e=2.4),N.name==="Disc"&&(w.castShadow=w.receiveShadow=!1,w.renderOrder=4,N.transparent=!0,N.depthWrite=!1,N.side=Zt,N.opacity=.13),/^Nozzle/.test(N.name)&&(N.side=Zt),(N.name==="Dark"||N.name==="Cockpit"||N.name==="Tub")&&(N.side=Zt),/^Nav|Beacon|Form/.test(N.name)&&(w.castShadow=!1)});for(let w of m)w.name==="Beacon"&&M.push(w),w.name==="Form"&&x.push(w);return[...y.children].forEach(w=>{let N=_[w.name]=$(w);e.add(N.g),V(N)}),k(),g.ready=!0,g}),g.prep=b=>{let y=gi[b],w=_[y];w.tex||(w.tex=c1(y,w.r.userData.a,i?1024:2048),w.tex.flipY=!1,w.r.traverse(N=>{N.isMesh&&/^Body/.test(N.material.name)&&(N.material.map=w.tex,N.material.color.set("#fff"),N.material.roughness=.5,N.material.metalness=.22,N.material.needsUpdate=!0)}))};function k(){let b=bn(512,i?2048:3696,(y,w,N)=>{let X=w/32,D=Mn(3);y.scale(X,N/231),y.fillStyle="#33373b",y.fillRect(0,0,32,231);for(let K=0;K<2600;K++)y.fillStyle=`rgba(${D()<.5?"0,0,0":"170,175,180"},${.03+.06*D()})`,y.fillRect(D()*32,D()*231,.2+D()*2,.2+D()*3);y.fillStyle="rgba(235,235,225,.85)",y.fillRect(1.2,0,.18,231),y.fillRect(17,44,.18,180);for(let K=2;K<215;K+=6)y.fillRect(7.85,K,.3,3.6);y.strokeStyle="rgba(235,235,225,.8)",y.lineWidth=.22;for(let K of[66,92,118,144,170,196])y.beginPath(),y.ellipse(8,K,4.2,4.2,0,0,7),y.stroke(),y.font="700 3px Arial",y.fillText(String((K-40)/26|0),11.6,K+5);y.save(),y.translate(22.5,18),y.rotate(Math.PI),y.font='700 7px "Arial Narrow",Arial',y.textAlign="center",y.fillText("L400",0,0),y.restore()});b.flipY=!1,_.ANADOLU.r.traverse(y=>{y.isMesh&&y.material.name==="ShipDeck"&&(y.material.map=b,y.material.color.set("#fff"),y.material.needsUpdate=!0)}),_.ANADOLU.g.position.y=20}g.ucak=b=>{let y=J(b);y.g.visible=!0,y.g.rotation.order="YXZ";let w=y.g,N=!0;return w.burn=(X,D)=>{y.fm&&(y.fm.uniforms.uP.value=X,y.fm.uniforms.uT.value=D,y.alev.forEach(K=>K.visible=N&&X>.01)),y.prop.forEach((K,de)=>K.rotation.z=(de?-1:1)*D*30),y.disc.forEach(K=>K.visible=N)},w.show=X=>{N=X,y.r.visible=X,y.alev&&y.alev.forEach(D=>D.visible=X&&D.visible)},w.kontrol=(X,D)=>se(y,X,0,D,X*.4),w.ic=X=>{y.n.Canopy&&(y.n.Canopy.visible=!X)},pe(y,1,b==="AKINCI"||b==="AKSUNGUR"),w};let H=(b,y)=>{b&&b.quaternion.copy(b.userData.q0).multiply(I.setFromAxisAngle(C,y))},se=(b,y,w,N,X)=>{let D=b.n;if(D.AilL)H(D.AilL,y),H(D.AilR,-y);else if(D.ElevL&&!D.StabL&&b.r.name==="ANKA3"){H(D.ElevL,N+y),H(D.ElevR,N-y);return}H(D.FlapL,-w),H(D.FlapR,-w);for(let K of["StabL","StabR","ElevL","ElevR","Elev"])H(D[K],N);H(D.CanardL,-N*.8),H(D.CanardR,-N*.8);for(let K of["Rud","RudL","RudR"])H(D[K],X)},pe=(b,y,w=!1)=>{let N=b.n;H(N.GearN0,-y*1.6);for(let[X,D]of[["GearM0",1],["GearM1",-1]]){let K=N[X];K&&(w?H(K,-y*1.6):(K.quaternion.copy(K.userData.q0),K.rotateZ(-D*y*1.5)))}for(let X of["GearN0","GearM0","GearM1"])N[X]&&(N[X].visible=y<.98)},he=(b,y)=>H(b.n.Canopy,y*(b.r.name==="HURKUS"?1.25:-.62)),Z=(b,y)=>{b.n.DoorL.rotation.z=y*1.75,b.n.DoorR.rotation.z=-y*1.75},z=(b,y,w)=>{b.prop.forEach((N,X)=>N.rotation.z=(X?-1:1)*w*y),b.disc.forEach(N=>{N.visible=y>8,N.material.opacity=.13})},T=(b,y,w)=>{b.aci=(b.aci||0)+w*y*34,b.prop.forEach((N,X)=>N.rotation.z=(X?-1:1)*b.aci),b.disc.forEach(N=>{N.visible=y>.35,N.material.opacity=.13*Math.min(1,y)})},Y=(b,y,w)=>{let N=b.fm.uniforms;N.uP.value=y,N.uT.value=w,b.alev.forEach(X=>X.visible=y>.01);for(let X of["Burner","BurnerL"])b.n[X]&&(b.n[X].material.emissive.set("#ff5a14"),b.n[X].material.emissiveIntensity=.3+y*5)},F=(b,y)=>{let w=b.g.rotation;b.rz!==void 0&&y>0?(b.vr=me(b.vr,(w.z-b.rz)/y,.12),b.vp=me(b.vp,(w.x-b.rx)/y,.12)):b.vr=b.vp=0,b.rz=w.z,b.rx=w.x,se(b,Rt(-b.vr*.55,-.38,.38)+(b.ail||0),b.flap||0,Rt(-b.vp*1.1,-.32,.32)+(b.el||0),(b.rud||0)+Rt(b.vr*.12,-.15,.15))},G=_t(0,0,0),te=_t(0,0,0),ge=_t(0,0,0),j=_t(0,0,0),B=new ft,xe=_t(0,0,0),Ce=()=>innerHeight*(t.userData.pr||1)*.5/Math.tan(t.fov*Math.PI/360),be=(b,y)=>y.set(58*Math.cos(b),26*Math.sin(2*b),9*Math.sin(b)),q=(b,y)=>y.set(-58*Math.sin(b),52*Math.cos(2*b),9*Math.cos(b)).normalize(),ae=b=>{q(b,G);let y=Math.cos(b);return te.set(-G.y,G.x,0).multiplyScalar(y*1.6).add(ge.set(0,0,Math.pow(Math.abs(Math.sin(b)),2)*.95+.05)).addScaledVector(G,-te.dot(G)).normalize(),xe.crossVectors(te,G).normalize(),B.makeBasis(xe,te,G)},Ae=b=>{ae(b),be(b,j)},Se=70,ce=b=>{let y=Math.cos(b),w=Math.sin(b);j.set(0,Se*(1-y),Se*w),G.set(0,w,y),te.set(0,y,-w),xe.crossVectors(te,G),B.makeBasis(xe,te,G)},Pe=new yt({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}",fragmentShader:"varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}"}),ke=(b,y)=>{let w=[],N=[],X=[],D=Mn(4);for(let ye=0;ye<3;ye++)for(let ve=0;ve<y;ve++){let Ne=ve/y*Math.PI*2;b(Ne),j.addScaledVector(xe,[2.6,0,-2.6][ye]).addScaledVector(G,-7),w.push(j.x+(D()-.5)*.5,j.y+(D()-.5)*.5,j.z+(D()-.5)*.5),N.push(...ye===1?[.93,.94,.96]:[.8,.035,.06]),X.push(Ne,D())}let K=new wt;K.setAttribute("position",new ot(w,3)),K.setAttribute("color",new ot(N,3)),K.setAttribute("a",new ot(X,2));let de=new Oi(K,Pe.clone());return de.frustumCulled=!1,de.renderOrder=2,de.visible=!1,e.add(de),de},P=ke(Ae,i?700:1500),E=ke(ce,i?500:1e3),ne=(b,y)=>{b.visible=!0,b.material.uniforms.uA.value=y%(Math.PI*2)+Math.PI*2,b.material.uniforms.uH.value=Ce()},Ee=new je(new Sr(60,60,Math.PI/2-.95,1.9),new yt({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:n.uT,uI:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}"}));Ee.rotation.x=Math.PI/2,e.add(Ee);let _e=new je(new Qt(260,260),new yt({transparent:!0,depthWrite:!1,side:2,blending:Hn,uniforms:{uT:n.uT,uI:{value:0}},vertexShader:"varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));_e.rotation.x=-Math.PI/2,_e.position.y=-1.1,e.add(_e);let Q=new St;e.add(Q);let Fe=new hn({color:"#b9bcb8",roughness:.8,emissive:"#8a8a86",emissiveIntensity:.8}),Le=new St;Q.add(Le),[[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(b=>{let y=new je(new wn(b[0],b[1],b[2]),Fe);y.position.set(b[3],b[4],b[5]),y.castShadow=y.receiveShadow=!0,Le.add(y)});let Ve=Mn(12),We=new ci(new Oo(1,1),new hn({color:"#3b4426",roughness:1}),i?160:320);for(let b=0;b<We.count;b++){let y=Ve()*6.28,w=66+Ve()*150,N=.7+Ve()*1.9;We.setMatrixAt(b,B.makeScale(N*1.2,N,N*1.2).setPosition(Math.cos(y)*w,N*.5,Math.sin(y)*w))}We.castShadow=!0,We.frustumCulled=!1,Q.add(We);let Ze=new yt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},uSu:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float k,uSu;${Ls}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6)*(1.-uSu);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);c=mix(c,vec3(.86,.9,.94)*(.7+.25*f),uSu);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}),we=[0,1,2].map(()=>{let b=new je(new Qt(1,1),Ze.clone());return b.renderOrder=6,b.visible=!1,e.add(b),b}),lt=(b,y,w,N,X=0)=>{let D=we[b];if(D.visible=w>0&&w<1,!D.visible)return;let K=D.material.uniforms;K.k.value=w,K.uSu.value=X;let de=me(N*.22,N,Math.sqrt(w));D.scale.set(de,de,1),D.position.copy(y),D.position.y+=de*.36},Xe=240,et=new wt;{let b=new Float32Array(Xe*3),y=new Float32Array(Xe),w=new Float32Array(Xe*3),N=Mn(77);for(let X=0;X<Xe;X++)y[X]=X/(Xe-1),w[X*3]=N(),w[X*3+1]=N(),w[X*3+2]=N();et.setAttribute("position",new kt(b,3)),et.setAttribute("u",new kt(y,1)),et.setAttribute("r",new kt(w,3))}let $e=new yt({transparent:!0,depthWrite:!1,uniforms:{A:{value:_t(0,0,0)},B:{value:_t(0,0,1)},uC:{value:mi("#fff")},uW:{value:1},uS:{value:2},uAl:{value:.5},uH:{value:800}},vertexShader:"attribute float u;attribute vec3 r;uniform vec3 A,B;uniform float uW,uS,uH;varying float v;void main(){float o=1.-u;vec3 q=mix(A,B,u)+(r-.5)*uS*(.12+o*o*1.8)+vec3(0.,o*o*uS*.25,0.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;v=u;gl_PointSize=clamp(uW*(.6+o*2.4)*uH/-m.z,1.,260.);}",fragmentShader:"uniform vec3 uC;uniform float uAl;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*uAl*smoothstep(0.,.35,v)*(.4+.6*v);if(a<.004)discard;gl_FragColor=vec4(uC*(1.05-.2*gl_PointCoord.y),a);}"}),Be=[0,1,2,3].map(()=>{let b=new Oi(et,$e.clone());return b.frustumCulled=!1,b.visible=!1,b.renderOrder=2,e.add(b),b}),tt=(b,y,w,N="#fff",X=1,D=2,K=.5)=>{let de=Be[b];de.visible=K>.005;let ye=de.material.uniforms;ye.A.value.copy(y),ye.B.value.copy(w),ye.uC.value.set(N),ye.uW.value=X,ye.uS.value=D,ye.uAl.value=K,ye.uH.value=Ce()},dt=new je(new en(1.1,3.7,7.5,56,8,!0).rotateX(Math.PI/2),new yt({transparent:!0,depthWrite:!1,side:2,uniforms:{uK:{value:0},uT:n.uT},vertexShader:"varying vec2 q;varying vec3 n,vv;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 q;varying vec3 n,vv;uniform float uK,uT;${Ls}void main(){float f=fb(vec2(q.x*16.,q.y*3.-uT*7.));float e=pow(1.-abs(dot(n,vv)),1.4);float a=uK*smoothstep(0.,.3,q.y)*smoothstep(1.,.55,q.y)*(.3+.7*f)*(.35+e);gl_FragColor=vec4(vec3(.96,.97,1.),a*.8);}`}));dt.renderOrder=4,dt.visible=!1,e.add(dt);let Et=new St;{let b=new hn({color:"#8d959b",roughness:.6}),y=new hn({color:"#2d3237",roughness:.7}),w=(X,D,K,de,ye,ve,Ne=b)=>{let Oe=new je(new wn(X,D,K),Ne);Oe.position.set(de,ye,ve),Oe.castShadow=!0,Et.add(Oe)};w(5,2.4,20,0,.5,-1),w(3.6,2.2,6,0,2.8,-3),w(3.8,.35,6.4,0,4,-3,y),w(.25,4.5,.25,0,6,-3.6,y),w(2.4,.2,.2,0,7.6,-3.6,y);let N=new je(new da(3.5,6,4).rotateY(Math.PI/4).rotateX(Math.PI/2),b);N.scale.set(.72,.48,1),N.position.set(0,.6,12),Et.add(N)}e.add(Et),Et.visible=!1;let nt=new St;{nt.add(new je(new en(.12,.12,.9,12),new hn({color:"#c9c19a",roughness:.6})));let b=new je(new da(1.4,.8,16,1,!0),new hn({color:"#e8742c",roughness:.8,side:2}));b.position.y=3.4,nt.add(b),nt.add(new je(new en(.01,1.2,3,8,1,!0),new Dt({color:"#ddd",wireframe:!0})).translateY(1.6))}e.add(nt),nt.visible=!1;let Ue={KAAN:{t:"#12275c",h:"#d08a68",s:[.8,.13,.5],sc:"#ffc394",i:4.2,z:2,a:"#2a3566",b:"#f3ab8c",y:-420,f:9e-5,st:.5,e:.95,hm:1.5,cir:.3},HURJET:{t:"#0f4c9e",h:"#8fc0e6",s:[.45,.62,.64],sc:"#fff4dc",i:4,z:3,a:"#4d5b2d",b:"#a89a5e",y:-320,f:22e-5,st:0,e:.8,hm:1.3,cir:.55,dag:1},HURKUS:{t:"#3d6ca8",h:"#f3c08a",s:[.8,.2,.42],sc:"#ffd29a",i:4.2,z:3,a:"#39451f",b:"#8d8a4a",y:0,f:3e-4,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},KIZILELMA:{t:"#2a4a78",h:"#e8a878",s:[.74,.22,.5],sc:"#ffc896",i:4.6,z:1,a:"#04222f",b:"#e9ddd0",y:0,f:22e-5,st:0,e:.9,hm:1.4,cir:.7,gemi:1},AKINCI:{t:"#061a44",h:"#7fb2de",s:[.55,.45,-.55],sc:"#fff2dc",i:4.2,z:2,a:"#5f7da6",b:"#f4f3ee",y:-900,f:9e-5,st:.25,e:.7,hm:1.1,cir:0},TB2:{t:"#4a7fb5",h:"#d8c9a8",s:[-.5,.5,.5],sc:"#ffeac4",i:3.8,z:3,a:"#5a5a30",b:"#b59f68",y:-700,f:22e-5,st:0,e:.7,hm:1.2,cir:.5},ANKA3:{t:"#03060d",h:"#16263d",s:[.5,.55,-.6],sc:"#8fb0e8",i:2.8,z:2,a:"#04070f",b:"#1c2a42",y:-500,f:18e-5,st:1,e:.6,hm:.9,cir:0},AKSUNGUR:{t:"#205a9c",h:"#b8d4e6",s:[0,1,0],sc:"#fff",i:3,z:1,a:"#052a3c",b:"#e8eef0",y:-260,f:2e-4,st:0,e:.6,hm:1,cir:.5}},W={t:"#1d3566",h:"#e9a173",s:[.75,.1,-.62],sc:"#ffb37a",i:3.6,z:3,a:"#3a4220",b:"#8a7f4a",y:0,f:3e-4,st:.12,e:.7,hm:.9,cir:.5,pist:1,dag:1},He={t:"#2f68ac",h:"#bcd6ec",s:[.5,.6,.5],sc:"#fff3df",i:4,z:3,a:"#45522a",b:"#9c925a",y:0,f:3e-4,st:0,e:.75,hm:1.25,cir:.5,pist:1,dag:1},ze={t:"#22305e",h:"#f08a4e",s:[-.8,.08,.5],sc:"#ff9a58",i:3,z:3,a:"#2f3a1c",b:"#7d6f40",y:0,f:35e-5,st:.25,e:.6,hm:.8,cir:.6,pist:1,dag:1},O={t:"#1e5a9e",h:"#b7d3ea",s:[.4,.7,.5],sc:"#fff6e8",i:4,z:1,a:"#063247",b:"#eef3f5",y:-260,f:2e-4,st:0,e:.8,hm:1.2,cir:.5},fe={t:"#02050f",h:"#10203d",s:[-.4,.35,.6],sc:"#a9c0ff",i:1.5,z:2,a:"#0b1426",b:"#41557a",y:-800,f:12e-5,st:1,e:.35,hm:.55,cir:0},Re=[[-.35,"#02040c","#0a1426","#7f9fd8",.9,1],[-.08,"#0b1636","#3a2c48","#ff8a5a",1,.7],[.04,"#24407a","#f08a4e","#ff9a58",2.6,.15],[.22,"#2f68ac","#f0c79a","#ffd9a8",3.8,0],[.6,"#1a56a6","#a9cde8","#fff4e2",4.2,0]],Je="",Ye=0,st=0,Mt=0,Pt=0,Jt=0,Tt=mi(),vn=mi(),kn=_t(0,0,0),si=(b,y)=>{let w={...Ue[b],...y};n.uTop.value.set(w.t),n.uHor.value.set(w.h),n.uSunC.value.set(w.sc),h.color.set(w.sc),h.intensity=w.i,kn.set(...w.s).normalize(),n.uCir.value=w.cir,a.uK.value=w.z,a.uA.value.set(w.a),a.uB.value.set(w.b),a.uFog.value=w.f,l.position.y=w.y,r.material.uniforms.uI.value=w.st,r.visible=w.st>0,u.intensity=w.hm,u.color.set(w.t).lerp(mi("#fff"),.35),u.groundColor.set(w.b).multiplyScalar(.55),f.intensity=.55,f.position.set(-w.s[0],.35,-w.s[2]),f.color.set(w.h),a.uPist.value=w.pist||0,a.uGemi.value=w.gemi||0,a.uAtis.value=0,a.uKrater.value=0,a.uHalka.value.set(0,0,0),a.uDz.value=0,c.visible=!!w.dag,c.position.y=w.y,v.visible=!!w.pist,v.position.y=.02,Pt=w.st>.6,s.visible=l.visible=!0,e.background=null,ct.visible=ut.visible=it.visible=!1,Qe.visible=!0,v.material.opacity=.55;for(let X of[...gi,"ANADOLU"])_[X].g.visible=X===b||X==="ANADOLU"&&!!w.gemi;for(let X in p)p[X].g.visible=!1;for(let X of[P,E,Ee,_e,Q,dt,Et,nt,...we,...Be])X.visible=!1;d.intensity=0,d.color.set("#ff8a3c");for(let X of m)X.envMapIntensity=X.userData.e*w.e;Ye=st=0,Jt=0;let N=_[b];S(N),N.uu=N.rz=void 0,N.ail=N.flap=N.el=N.rud=0,N.g.position.set(0,0,0),N.g.rotation.set(0,0,0,"YXZ"),b!=="TB2"&&pe(N,1,b==="AKINCI"||b==="AKSUNGUR"),N.alev&&Y(N,0,0)},rn=(b,y,w,N,X,D,K)=>{t.up.set(0,1,0),t.position.set(b,Math.max(y,l.position.y+.7),w),t.lookAt(N,X,D),t.fov=K},Lt=(b,y,w,N=0,X=0,D=0,K=32)=>rn(N+Math.sin(b)*Math.cos(y)*w,X+Math.sin(y)*w,D+Math.cos(b)*Math.cos(y)*w,N,X,D,K),xn=(b,y,w)=>Math.sin(Math.PI*ie(b,y,w)),Te=(b,y)=>sn(b,y),Gt=(b,y,w,N,X)=>{let D=ie(y,X.k0,X.k1),K=X.vr*(Math.pow(D,1.15)+Math.max(0,y-X.k1)*.8);st+=N*K+Math.max(0,y-(b.uu??y))*X.L*(y>X.k0?1:0),b.uu=y;let de=Math.pow(ie(y,X.k1,1),1.5)*X.h,ye=Me(ie(y,X.k1-.07,X.k1+.03))*X.b*(1-.35*ie(y,.85,1));return b.g.position.set(0,X.y+de+(de<.05&&D>0?Math.sin(w*31)*.006:0)+Math.sin(ye)*X.mg*(1-ie(de,0,3)),0),b.g.rotation.set(-ye,0,.03*Math.sin(w*.8)*ie(de,2,20),"YXZ"),pe(b,Me(ie(y,X.k1+.1,X.k1+.25)),X.geri),b.flap=(X.fl??.3)*(1-Me(ie(y,X.k1+.2,X.k1+.35))),{v:K,h:de}},fn=(b,y,w,N,X)=>{let D=X.td,K=ie(y,0,D),de=X.H*Math.pow(1-K,1.4),ye=y<D?X.va:X.va*(1-Me(ie(y,D,D+.36)));st+=N*ye+Math.max(0,y-(b.uu??y))*X.L*(ye/X.va),b.uu=y;let ve=y<D?me(.02,X.b,Me(ie(y,D-.14,D))):X.b*(1-Me(ie(y,D+.03,D+.13)));b.g.position.set(0,X.y+de+Math.sin(ve)*X.mg*(1-ie(de,0,3)),0),b.g.rotation.set(-ve,0,.05*Math.sin(w*.9)*(1-K),"YXZ"),pe(b,1-Me(ie(y,0,.12)),X.geri),b.flap=.45*(1-Me(ie(y,.88,1))),d.color.set("#fff3dc"),d.position.set(0,X.y+de-.6,X.on),d.intensity=y<D+.25?70:0;let Ne=.5*xn(y,D-.005,D+.14);for(let[Oe,rt]of[[0,X.gx],[1,-X.gx]])tt(Oe,ge.set(rt,.4,-X.mg-9),j.set(rt,.3,-X.mg),"#cfcfcf",1.1,1.6,Ne);return{v:ye,h:de,yer:y>=D}},L=b=>Math.round(b*3.6)+" km/sa",ee=(b,y,w,N,X)=>{let D=y>.4&&y<.86;if(g.mode=D?3:0,g.kilit=D?.35+.65*Me(ie(y,.46,.54)):0,b.g.visible=!D,Q.visible=D,g.uzak=Math.max(1-Math.abs(y-.4)/.025,1-Math.abs(y-.86)/.025,0),l.position.y=D?0:-700,a.uAtis.value=D?1:0,a.uFog.value=D?12e-5:22e-5,!D)return st+=X*36,z(b,30,w),b.g.position.set(0,Math.sin(w*.6)*.12,0),b.g.rotation.set(-.03,0,-.12+.05*Math.sin(w*.4),"YXZ"),b.n.Goz.rotation.y=.4*Math.sin(w*.7),y<.5?Lt(Te(y,[[0,1],[.25,.2],[.4,.12]]),Te(y,[[0,.22],[.25,-.08],[.4,-.16]]),Te(y,[[0,13.5],[.25,9],[.36,3.4],[.4,1]])*(y<.34?N:1),0,Te(y,[[0,.1],[.3,-.1],[.38,-.46]]),Te(y,[[0,0],[.28,.6],[.38,1.95]]),34):Lt(2.6+.2*ie(y,.86,1),.2,12.5*N,0,.1,0,34),y<.3?"Burnun alt\u0131ndaki kamera d\xF6n\xFCyor":"Kamera g\xF6r\xFCnt\xFCs\xFCne ge\xE7iliyor";Ye=st=0;let K=.06*w+y*1.2,de=ie(y,.64,.84),ye=de>0;return Lt(K,.62,430,0,1.5,0,me(13,7,Me(ie(y,.42,.56)))*(N>1?1.5:1)),t.position.x+=Math.sin(w*2.3)*.25,t.position.y+=Math.sin(w*3.1)*.2,Le.visible=!ye,a.uKrater.value=Me(ie(de,0,.25)),lt(0,ge.set(0,0,0),de,62),g.parla=ye?Math.max(0,1-de/.09):0,ye?"\u0130sabet":y>.54?"Lazerle i\u015Faretlendi":"Hedef aran\u0131yor"},le={KAAN:[["Kalk\u0131\u015F",W,(b,y,w,N,X)=>{he(b,1-Me(ie(y,.02,.14)));let D=Me(ie(y,.14,.22)),K=Me(ie(y,.24,.3));Y(b,D*.22+K*.78,w);let de=Gt(b,y,w,X,{y:2.3,vr:82,k0:.26,k1:.6,h:70,b:.19,mg:4.4,L:650});return d.position.set(0,b.g.position.y,-13),d.intensity=D*60+K*120,Lt(Te(y,[[0,.72],[.22,1.3],[.5,2.2],[.75,2.75],[1,3]]),Te(y,[[0,.05],[.5,.05],[1,.1]]),Te(y,[[0,16],[.22,21],[.6,27],[1,36]])*N,0,b.g.position.y-.4,0,34),y<.14?"Kanopi kapan\u0131yor":y<.25?"\u0130ki motor \xE7al\u0131\u015F\u0131yor":de.h<.5?"Art yak\u0131c\u0131yla kalk\u0131\u015F ko\u015Fusu, "+L(de.v):"Tak\u0131mlar g\xF6vdeye \xE7ekiliyor"}],["Kol u\xE7u\u015Fu",{t:"#0e3d86",h:"#9cc4e8",s:[.35,.7,.6],sc:"#fff6e6",i:4.2,z:2,a:"#7d98c0",b:"#f6f6f2",y:-700,f:8e-5,st:0,e:.9,hm:1.3,cir:.4},(b,y,w,N,X)=>{let D=re("KAAN");st+=X*230,Y(b,.3,w),Y(D,.3,w);let K=Te(y,[[.45,0],[.58,-.9],[.84,-.9],[.97,0]]),de=Me(ie(y,.04,.4)),ye=me(-46,-15,de),ve=me(-13,-2.6,de),Ne=me(-70,-14,de),Oe=Math.cos(K),rt=Math.sin(K);return Ye+=X*K*80,b.g.position.set(0,Math.sin(w*.6)*.2,0),b.g.rotation.set(-.03,0,K,"YXZ"),D.g.position.set(ye*Oe-ve*rt,ye*rt+ve*Oe+Math.sin(w*.6+1)*.25,Ne),D.g.rotation.set(-.03,0,K+.08*Math.sin(w*.9)*(1-de),"YXZ"),F(D,X),Lt(Te(y,[[0,2.75],[.4,2.4],[.65,1.9],[1,1.3]]),Te(y,[[0,.16],[.5,.26],[1,.12]]),Te(y,[[0,52],[.4,46],[1,56]])*N,-7,Te(y,[[.4,-1],[.6,4],[.9,4],[1,0]]),-8,34),y<.4?"Kanat adam\u0131 sa\u011Fdan yakla\u015F\u0131yor":y<.5?"\u0130kili kol d\xFCzeni":"Birlikte sola d\xF6n\xFC\u015F"}],["Silah yuvas\u0131",{},(b,y,w,N,X)=>{st+=X*260;let D=y,K=Te(D,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),de=Me(ie(D,.38,.48))*(1-Me(ie(D,.7,.78))),ye=Math.pow(ie(D,.84,1),2.2);b.g.position.set(0,Math.sin(w*.7)*.15,ye*190),b.g.rotation.set(-.04-.16*Me(ie(D,.84,.95)),0,K+Math.sin(w*.5)*.04,"YXZ"),Z(b,de);let ve=ie(D,.52,.7);return[["Gok",0],["Gok2",.18]].forEach(([Ne,Oe])=>{let rt=b.n[Ne],vt=rt.userData.p0,xt=Rt((ve-Oe)/(1-Oe));rt.position.y=vt.y-3.2*Me(ie(xt,0,.35))-xt*1.5,rt.position.z=vt.z+Math.pow(ie(xt,.28,1),2)*130}),Y(b,.28+.72*Me(ie(D,.8,.9)),w),d.position.set(0,0,-13+ye*190),d.intensity=40+120*ie(D,.8,.9),Lt(Te(D,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(w*.15)*.03,Te(D,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),Te(D,[[0,30],[.45,25],[.7,27],[1,34]])*N,0,0,0,32),D<.38?"Ters u\xE7u\u015Fa d\xF6n\xFCyor":D<.74?"G\xF6vde i\xE7i silah yuvas\u0131 "+(de>.5?"a\xE7\u0131k, f\xFCzeler b\u0131rak\u0131ld\u0131":"a\xE7\u0131l\u0131yor"):"Art yak\u0131c\u0131 devrede"}],["Ses h\u0131z\u0131",{t:"#020b26",h:"#4f7fbf",s:[-.5,.25,.8],sc:"#ffe8c8",i:4,z:2,a:"#40567e",b:"#c9d6e8",y:-1500,f:5e-5,st:.6,e:.8,hm:1,cir:0},(b,y,w,N,X)=>{st+=X*560;let D=Te(y,[[0,.9],[.15,.97],[.33,1.02],[.45,1.12],[.92,1.8]]),K=Me(ie(D,.955,.99))*(1-Me(ie(D,1.03,1.1)));Y(b,1,w),d.position.set(0,0,-13),d.intensity=160,b.g.position.set(0,Math.sin(w*.9)*.1,0),b.g.rotation.set(-.02,0,Math.PI*2*Me(ie(y,.62,.8)),"YXZ"),dt.visible=K>.01,dt.material.uniforms.uK.value=K,dt.position.set(0,0,1.2),dt.rotation.copy(b.g.rotation),Lt(Te(y,[[0,.45],[.3,1.1],[.5,1.9],[.75,2.6],[1,2.95]]),Te(y,[[0,.05],[.4,.12],[1,.17]]),Te(y,[[0,30],[.3,17],[.5,18],[1,34]])*N,0,0,0,32);let de=K*.12;return t.position.x+=Math.sin(w*47)*de,t.position.y+=Math.sin(w*53)*de,g.parla=xn(y,.3,.38)*.5,"Mach "+D.toFixed(2).replace(".",",")+(K>.3?", ses duvar\u0131nda buhar konisi":D>1.03?", sesten h\u0131zl\u0131":"")}]],HURJET:[["\u0130ki ki\u015Filik kokpit",{},(b,y,w,N,X)=>{st+=X*140,b.g.position.set(0,Math.sin(w*.7)*.08,0),b.g.rotation.set(-.02,0,.04*Math.sin(w*.4),"YXZ"),Y(b,.3,w);let D=[[0,[3.4,.5,11],[0,.2,6]],[.33,[2.3,1.5,5.6],[0,.9,3.3]],[.66,[-2,1.9,1.3],[0,.95,2.1]],[1,[-6,3.4,-9],[0,.6,1]]],K=ye=>Te(y,D.map(ve=>[ve[0],ve[1][ye]])),de=ye=>Te(y,D.map(ve=>[ve[0],ve[2][ye]]));return rn(K(0)*N,K(1)*(N>1?1.2:1),K(2)*(N>1?1.25:1),de(0),de(1),de(2),40),y<.4?"\xD6nde \xF6\u011Frenci pilot":y<.72?"Arkada e\u011Fitmen, daha y\xFCksekte oturur":"Tek motor, art yak\u0131c\u0131l\u0131"}],["Dumanla sekiz",{},(b,y,w,N,X)=>{st+=X*20;let D=w*.62+y*5+.4;ae(D),b.g.quaternion.setFromRotationMatrix(B),be(D,b.g.position),ne(P,D),Y(b,.35,w),d.position.copy(b.g.position).addScaledVector(G,-8),d.intensity=12;let K=Me(ie(y,.3,.62))*(1-.12*Me(ie(y,.8,1))),de=b.g.position,ye=me(34,N>1?265:168,K);return Jt=K,rn(me(de.x+10,0,K)+Math.sin(w*.1)*2,me(de.y-5,-22,K),me(de.z+ye,ye,K),me(de.x,0,K),me(de.y,2,K),me(de.z,0,K),me(34,42,K)),K<.5?"K\u0131rm\u0131z\u0131 beyaz duman a\xE7\u0131ld\u0131":"G\xF6ky\xFCz\xFCne sekiz \xE7iziyor"}],["Takla",{t:"#1c4f9a",h:"#f2c79a",s:[.85,.25,.35],sc:"#ffdcb0",i:4,y:-260},(b,y,w,N,X)=>{let D=w*.5+y*4.2;return ce(D),b.g.quaternion.setFromRotationMatrix(B),b.g.position.copy(j),ne(E,D),Y(b,.55,w),d.position.copy(j).addScaledVector(G,-8),d.intensity=20,rn(me(250,190,y)*N,me(40,95,y),me(150,-60,y),0,Se,0,40),"K\u0131rm\u0131z\u0131 beyaz takla, \xE7ap\u0131 "+Se*2+" metre"}],["Al\xE7ak ge\xE7i\u015F",He,(b,y,w,N,X)=>{let D,K,de=0,ye=0,ve=130;if(y<.4)D=-520+y/.4*520,K=16;else if(y<.56){let Oe=(y-.4)/.16*Math.PI/2;D=ve*Math.sin(Oe),K=16+ve*(1-Math.cos(Oe)),de=Oe}else D=ve,K=16+ve+(y-.56)*650,de=Math.PI/2,ye=Me(ie(y,.62,.94))*Math.PI*4;b.g.position.set(0,K,D),b.g.rotation.set(-de,0,ye,"YXZ"),Y(b,y>.38?1:.35,w),d.position.copy(b.g.position).add(ge.set(0,0,-7).applyQuaternion(b.g.quaternion)),d.intensity=y>.38?130:30;let Ne=b.g.position;return rn(38*N,2.2+Math.max(0,Ne.y-120)*.9,48,Ne.x,Ne.y,Ne.z,me(42,26,Me(ie(y,.5,1)))),y<.4?"Pistin 16 metre \xFCst\xFCnden ge\xE7i\u015F":y<.56?"Art yak\u0131c\u0131, dikine \xE7eki\u015F":"Dikine t\u0131rman\u0131rken tonoz"}]],HURKUS:[["Motor ve kalk\u0131\u015F",{},(b,y,w,N,X)=>{let D=y,K=ie(D,.24,.56),de=Me(ie(D,.07,.2)),ye=62*Math.pow(K,1.2);st+=X*ye+Math.max(0,D-(b.uu??D))*900*K,b.uu=D;let ve=Math.pow(ie(D,.56,1),1.5)*46,Ne=Me(ie(D,.5,.6))*(.17-.05*ie(D,.8,1));return he(b,1-Me(ie(D,0,.08))),b.g.position.set(0,1.78+ve+(K>0&&ve<.01?Math.sin(w*31)*.008:0),0),b.g.rotation.set(-Ne,0,.03*Math.sin(w*.8)*ie(ve,2,20)-.22*Me(ie(D,.82,1)),"YXZ"),ve<.4&&(b.g.position.y+=Math.sin(Ne)*.35),pe(b,Me(ie(D,.68,.84))),b.flap=.25*(1-Me(ie(D,.72,.86))),T(b,de,X),Lt(Te(D,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),Te(D,[[0,.05],[.5,.06],[.75,0],[1,-.02]]),Te(D,[[0,11.5],[.3,16],[.56,17],[1,21]])*N,0,1.5+ve*.985,0,36),D<.08?"Kanopi kapan\u0131yor":D<.24?de<.95?"Motor \xE7al\u0131\u015F\u0131yor":"Kalk\u0131\u015Fa haz\u0131r":ve<.3?"H\u0131z "+L(ye):"\u0130rtifa "+Math.round(ve)+" m"}],["Akrobasi",{y:-300,pist:0,s:[.7,.3,.5]},(b,y,w,N,X)=>{st+=X*75,T(b,1,X);let D=Math.PI*2*Me(ie(y,.08,.34)),K=ie(y,.42,.92)*Math.PI*2,de=40;b.g.position.set(0,de*(1-Math.cos(K))+Math.sin(w*.7)*.2,de*Math.sin(K)),b.g.rotation.set(-K,0,D,"YXZ");let ye=Me(ie(y,.34,.46)),ve=b.g.position;return Lt(me(Te(y,[[0,2.5],[.34,2]]),1.57,ye),me(.12,.08,ye),me(22,96,ye)*N,0,me(ve.y,de,ye),me(ve.z,0,ye),me(34,42,ye)),y<.36?"Tonoz: kanat\xE7\u0131klar tam a\xE7\u0131k":"Takla"}],["Roket at\u0131\u015F\u0131",{y:0,pist:0,s:[.6,.55,.45]},(b,y,w,N,X)=>{Q.visible=!0,Le.visible=y<.6,a.uAtis.value=1,a.uKrater.value=Me(ie(y,.6,.7)),T(b,1,X);let D=Math.min(y,.55)*700,K=b.g.position;K.set(0,170-.311*D,-520+.95*D);let de=-.32;if(y>.55){let Ne=y-.55;K.z+=Ne*300,K.y+=Ne*Ne*900,de=me(-.32,.35,Me(ie(y,.55,.75)))}b.g.rotation.set(-de,0,0,"YXZ");let ye=ie(y,.42,.6);if(y>.42){b.n.CiritL.visible=b.n.CiritR.visible=!1;let Ne=j.set(0,170-.311*294,-520+.95*294);for(let[Oe,rt]of[[0,2.2],[1,-2.2]]){let vt=ge.set(rt*(1-ye),me(Ne.y-1,1,ye),me(Ne.z,0,ye));tt(Oe,_t(rt,Ne.y-1,Ne.z),vt,"#e7e3dc",1,2.4,.55*(1-Me(ie(y,.8,1))))}d.position.set(0,me(Ne.y,1,ye),me(Ne.z,0,ye)),d.intensity=ye<1?60:0}lt(0,ge.set(0,0,0),ie(y,.6,.86),70),lt(1,j.set(7,0,4),ie(y,.62,.9),48),g.parla=xn(y,.6,.64)*.6;let ve=Me(ie(y,.45,.58));return rn(me(K.x-16*N,150*N,ve),me(K.y+5,26,ve),me(K.z-20*N,-70,ve),me(K.x,0,ve),me(K.y-2,8,ve),me(K.z+12,-20,ve),me(38,40,ve)),y<.42?"Hedefe dal\u0131\u015F":y<.6?"C\u0130R\u0130T roketleri ate\u015Flendi":"\u0130sabet"}],["\u0130ni\u015F",ze,(b,y,w,N,X)=>{let D=fn(b,y,w,X,{y:1.78,va:42,H:30,td:.5,b:.12,mg:.35,L:500,on:4,gx:1.5});return T(b,1-.6*ie(y,.6,1),X),he(b,Me(ie(y,.88,1))),Lt(Te(y,[[0,.3],[.5,.85],[1,1.7]]),Te(y,[[0,.03],[.5,.06],[1,.12]]),Te(y,[[0,26],[.5,17],[1,13]])*N,0,1.5+D.h*.95,0,36),D.yer?D.v>2?"Tekerlekler pistte, "+L(D.v):"Kanopi a\xE7\u0131l\u0131yor":"Flaplar ve tak\u0131mlar a\xE7\u0131k, "+Math.round(D.h)+" m"}]],KIZILELMA:[["Gemiden kalk\u0131\u015F",{},(b,y,w,N,X)=>{let D=y,K=ie(D,.14,.56),de=152*(1-Math.pow(K,1.9)),ye=ie(D,.56,1),ve=-de,Ne=20+1.95,Oe=0,rt=de+1;if(rt<44){let xt=1-rt/44;Ne+=5.2*xt*xt,Oe=Math.atan(10.4*xt/44)}ye>0&&(ve=ye*210+ye*ye*260,Ne+=ye*48-11*Math.sin(Math.min(1,ye*3)*Math.PI)*.12,Oe=me(.235,.12,Me(ye))),b.g.position.set(8,Ne,ve),b.g.rotation.set(-Oe,0,-.35*Me(ie(ye,.35,.8)),"YXZ"),pe(b,Me(ie(ye,.12,.42)),!0),b.flap=.3*(1-ye);let vt=.12+.88*Me(ie(D,.08,.2));if(Y(b,vt,w),d.position.set(8,Ne+.4,ve-9.5),d.intensity=vt*80,D<.36){let xt=Me(ie(D,0,.36));rn(8+me(13,-5,xt)*N,Ne+me(1.4,3.4,xt)*N,ve+me(17,-21,xt)*N,8,Ne+.3,ve+me(0,9,xt),38)}else{let xt=Me(ie(D,.36,.62)),gt=Me(ie(D,.55,.7)),Xn=me(8-5*N,44,xt),Or=me(Ne+3.4*N,31,xt),ri=me(ve-21*N,34,xt),fs=1+.45*ie(D,.8,1);rn(me(Xn,8+19*N*fs,gt),me(Or,Ne+4,gt),me(ri,ve+17*N*fs,gt),8,me(Ne,Ne+.3,gt),ve+me(9*(1-xt),0,gt),me(38,36,xt))}return ye>0?"U\xE7u\u015F g\xFCvertesinden ayr\u0131ld\u0131":K>0?"Kalk\u0131\u015F ko\u015Fusu, "+Math.round(de)+" m kald\u0131":"TCG Anadolu g\xFCvertesi (temsili)"}],["KAAN ile kol u\xE7u\u015Fu",{z:1,a:"#073a52",b:"#eef3f5",y:-220,gemi:0,s:[.5,.6,.55],sc:"#fff2e0",t:"#1d5aa0",h:"#b9d4ea"},(b,y,w,N,X)=>{let D=re("KAAN");st+=X*210,Y(b,.25,w),Y(D,.3,w);let K=Me(ie(y,.05,.45));return b.g.position.set(me(-34,-17,K),me(-9,-1.5,K)+Math.sin(w*.7)*.2,me(-60,-11,K)),b.g.rotation.set(-.03,0,.25*Math.sin(Math.PI*ie(y,.1,.45)),"YXZ"),D.g.position.set(0,Math.sin(w*.6)*.2,0),D.g.rotation.set(-.03,0,.03*Math.sin(w*.5),"YXZ"),F(D,X),Lt(Te(y,[[0,2.8],[.45,2.6],[.75,3.5],[1,4.1]]),Te(y,[[0,.2],[.5,.3],[1,.14]]),Te(y,[[0,58],[.5,46],[1,44]])*N,-8,0,-5,34),y<.45?"Pilotlu KAAN\u2019\u0131n kanad\u0131na giriyor":"\u0130nsanl\u0131 ve insans\u0131z birlikte (temsili)"}],["Deniz \xFCst\xFCnde al\xE7ak u\xE7u\u015F",{z:1,a:"#04222f",b:"#e9ddd0",y:-12,gemi:0,s:[.7,.12,.55]},(b,y,w,N,X)=>(st+=X*300,Y(b,.6,w),b.g.position.set(0,Math.sin(w*1.3)*.15,0),b.g.rotation.set(-.02,0,.05*Math.sin(w*.6),"YXZ"),tt(0,_t(0,-10.6,-80),_t(0,-10.9,-7),"#e6edf2",2.4,7,.38),tt(1,_t(3,-10.9,-60),_t(1.2,-11.1,-9),"#dfe7ee",1.4,4,.25),Lt(Te(y,[[0,.55],[.5,1.5],[1,2.6]]),Te(y,[[0,-.02],[.5,.03],[1,.08]]),Te(y,[[0,22],[.5,15],[1,26]])*N,0,-1,0,34),"Dalgalar\u0131n 12 metre \xFCst\xFCnde")],["Keskin d\xF6n\xFC\u015F",{z:2,a:"#2a3566",b:"#f3ab8c",y:-600,gemi:0,st:.3},(b,y,w,N,X)=>{st+=X*240;let D=Te(y,[[.15,0],[.3,-1.35],[.8,-1.35],[.95,0]]),K=Me(ie(y,.28,.38))*(1-Me(ie(y,.78,.9)));Ye+=X*K*120,b.g.position.set(0,Math.sin(w*.8)*.15,0),b.g.rotation.set(-.06-K*.12,0,D,"YXZ"),b.el=K*.28,Y(b,.4+K*.6,w),b.g.updateMatrixWorld();for(let[de,ye]of[[0,1],[1,-1]]){let ve=b.g.localToWorld(j.set(5*ye,0,-4.4));tt(de,ge.copy(ve).add(te.set(0,0,-55)),ve,"#fff",.7,.8,.45*K)}return Lt(Te(y,[[0,2.9],[.3,2.6],[.7,2.1],[1,1.6]]),Te(y,[[0,.15],[.4,.35],[1,.2]]),Te(y,[[0,30],[.5,26],[1,32]])*N,0,0,0,34),K>.5?"Keskin d\xF6n\xFC\u015F, kanat u\xE7lar\u0131nda buhar":"Kanard y\xFCzeyleri burnu \xE7eviriyor"}]],AKINCI:[["Kalk\u0131\u015F",W,(b,y,w,N,X)=>{let D=Me(ie(y,0,.2));T(b,D,X);let K=Gt(b,y,w,X,{y:1.9,vr:55,k0:.2,k1:.62,h:40,b:.12,mg:2.4,L:420,geri:!0});return b.n.Goz.rotation.y=.5*Math.sin(w*.5),Lt(Te(y,[[0,.55],[.3,1.1],[.6,1.9],[1,2.6]]),Te(y,[[0,.08],[.6,.06],[1,.1]]),Te(y,[[0,24],[.4,28],[1,38]])*N,0,b.g.position.y,0,36),y<.2?"Pervaneler d\xF6n\xFCyor":K.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(K.v):"Tak\u0131mlar motor g\xF6vdelerine \xE7ekiliyor"}],["Rekor irtifa",{},(b,y,w,N,X)=>{let D=y;return st+=X*70,z(b,26,w),b.g.position.set(0,Math.sin(w*.5)*.25,0),b.g.rotation.set(-.035,0,.1*Math.sin(w*.22)+Te(D,[[.3,0],[.5,-.16],[.75,0]]),"YXZ"),b.n.Goz.rotation.y=1.3*Math.sin(w*.5),Ee.visible=!0,Ee.position.set(0,.1,5.2),Ee.material.uniforms.uI.value=Me(ie(D,.36,.5)),Lt(Te(D,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(w*.2),Te(D,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),Te(D,[[0,22],[.4,25],[.65,40],[1,26]])*N,0,.4,Te(D,[[.3,0],[.62,9],[1,0]]),32),(D>.36&&D<.8?"Radar \xF6n\xFCn\xFC tar\u0131yor \xB7 ":"")+"\u0130rtifa "+Math.round(me(9e3,13752,Me(ie(D,.05,.8)))).toLocaleString("tr-TR")+" m"+(D>.8?" (rekor)":"")}],["F\xFCze at\u0131\u015F\u0131",{y:-900},(b,y,w,N,X)=>{st+=X*70,z(b,26,w),b.g.position.set(0,Math.sin(w*.5)*.2,0),b.g.rotation.set(-.03,0,.05*Math.sin(w*.3),"YXZ"),b.g.updateMatrixWorld();let D=b.n.Yuk0L,K=D.userData.p0,de=ie(y,.22,.4),ye=ie(y,.38,1);D.position.set(K.x,K.y-4.5*de*de-ye*8,K.z+Math.pow(ye,1.7)*1100);let ve=D.getWorldPosition(_t(0,0,0));if(ye>0){let Oe=D.parent.localToWorld(_t(K.x,K.y-4.5,K.z));tt(0,Oe,ve,"#e9e6e0",1.3,3,.5),d.position.copy(ve),d.intensity=70}let Ne=Me(ie(y,.38,.62));return Lt(me(Te(y,[[0,2.2],[.3,1.4]]),3.02,Ne),Te(y,[[0,.12],[.35,.04],[1,.1]]),me(Te(y,[[0,28],[.3,18]]),46,Ne)*N,me(0,ve.x,Ne),me(0,ve.y,Ne),me(0,ve.z,Ne),34),y<.22?"Kanat alt\u0131nda uzun menzilli f\xFCze":y<.4?"F\xFCze b\u0131rak\u0131ld\u0131":"Motoru ate\u015Flendi (temsili)"}],["Gece devriyesi",fe,(b,y,w,N,X)=>(st+=X*70,z(b,26,w),b.g.position.set(0,Math.sin(w*.5)*.2,0),b.g.rotation.set(-.03,0,.06*Math.sin(w*.25),"YXZ"),b.n.Goz.rotation.y=Math.sin(w*.3),Lt(me(-.6,-2.5,Me(y))+.02*Math.sin(w*.2),Te(y,[[0,.1],[.5,.22],[1,.08]]),Te(y,[[0,30],[.5,24],[1,32]])*N,0,.4,0,32),"U\xE7u\u015Fun "+Math.round(me(14,24,y))+". saati, \xE7akar \u0131\u015F\u0131klar yan\u0131yor")]],TB2:[["Kalk\u0131\u015F",He,(b,y,w,N,X)=>{let D=Me(ie(y,0,.16));T(b,D,X);let K=Gt(b,y,w,X,{y:.98,vr:34,k0:.16,k1:.55,h:30,b:.1,mg:.55,L:300,fl:.3});return Lt(Te(y,[[0,.9],[.3,1.4],[.6,2.2],[1,2.7]]),Te(y,[[0,.1],[.6,.08],[1,.14]]),Te(y,[[0,11],[.4,14],[1,22]])*N,0,b.g.position.y,0,36),y<.16?"\u0130tici pervane d\xF6n\xFCyor":K.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(K.v):"Yer kontrol istasyonundan y\xF6netiliyor"}],["Devriye",{},(b,y,w,N,X)=>ee(b,y*.4,w,N,X)],["Kamera g\xF6r\xFCnt\xFCs\xFC",{},(b,y,w,N,X)=>ee(b,.4+y*.46,w,N,X)],["\u0130ni\u015F",ze,(b,y,w,N,X)=>{T(b,1-.7*ie(y,.6,1),X);let D=fn(b,y,w,X,{y:.98,va:30,H:24,td:.52,b:.1,mg:.55,L:300,on:1.5,gx:.55});return Lt(Te(y,[[0,.35],[.5,1],[1,2.1]]),Te(y,[[0,.05],[.5,.08],[1,.16]]),Te(y,[[0,15],[.5,11],[1,10]])*N,0,.7+D.h*.95,0,36),D.yer?"Pistte, "+L(D.v):"Otomatik ini\u015F, "+Math.round(D.h)+" m"}]],ANKA3:[["U\xE7an kanat",{t:"#123f86",h:"#a7c8e8",s:[.3,.8,.4],sc:"#fff4e4",i:4.2,z:2,a:"#6d88b2",b:"#f2f2ee",y:-650,f:1e-4,st:0,e:.85,hm:1.3,cir:.4},(b,y,w,N,X)=>(st+=X*120,b.g.position.set(0,Math.sin(w*.6)*.1,0),b.g.rotation.set(-.02,0,.3*Math.sin(y*Math.PI*2),"YXZ"),Z(b,0),Lt(me(-.4,2.7,Me(y)),Te(y,[[0,.45],[.5,1],[1,.35]]),Te(y,[[0,20],[.5,24],[1,19]])*N,0,0,0,34),y<.5?"Dikey kuyruk yok, y\xF6n\xFC arka kenardaki y\xFCzeyler verir":"Hava giri\u015Fi s\u0131rtta, a\u015Fa\u011F\u0131dan g\xF6r\xFCnmez")],["Radar dalgalar\u0131",{},(b,y,w,N,X)=>{let D=y;return st+=X*120,b.g.position.set(0,Math.sin(w*.6)*.1,0),b.g.rotation.set(-.02,0,.07*Math.sin(w*.35),"YXZ"),Z(b,0),_e.visible=!0,_e.material.uniforms.uI.value=Me(ie(D,.22,.38))*(1-Me(ie(D,.86,.97))),Lt(Te(D,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),Te(D,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),Te(D,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*N,0,0,Te(D,[[.3,0],[.6,7],[.85,5],[1,0]]),34),D<.25?"Gece, kuyruksuz g\xF6vde":"Radar dalgalar\u0131 yana sa\xE7\u0131l\u0131yor"}],["Al\xE7ak irtifa",{t:"#24407a",h:"#f0a060",s:[.8,.12,-.4],sc:"#ffb070",i:3.4,z:3,a:"#3a3a22",b:"#8c7a50",y:-55,f:4e-4,st:.1,e:.6,hm:.8,cir:.5,dag:1},(b,y,w,N,X)=>{st+=X*230;let D=.55*Math.sin(w*.9+y*6);return Ye+=X*D*80,b.g.position.set(0,Math.sin(w*.9)*1.2,0),b.g.rotation.set(-.02,0,D,"YXZ"),Lt(Te(y,[[0,2.8],[.5,2.3],[1,.5]]),Te(y,[[0,.06],[.5,.16],[1,.05]]),Te(y,[[0,22],[.5,18],[1,26]])*N,0,0,0,36),"Yere 55 metre: radar\u0131n alt\u0131nda"}],["\u0130\xE7 yuvadan bomba",{t:"#24497f",h:"#e9b98c",s:[.5,.4,.6],sc:"#ffd9b0",i:3.8,z:3,a:"#4a5030",b:"#a3956a",y:-420,f:25e-5,st:0,e:.7,hm:1.1,cir:.5,dag:1},(b,y,w,N,X)=>{let D=b.g.position;D.set(0,Math.sin(w*.6)*.1,y*500),b.g.rotation.set(-.02,0,0,"YXZ"),Z(b,Me(ie(y,.08,.18))*(1-Me(ie(y,.42,.52))));let K=b.n.Bomb,de=K.userData.p0,ye=ie(y,.2,.72);K.position.set(de.x,de.y-420*ye*ye,de.z-ye*40),K.rotation.x=ye*.5,b.g.updateMatrixWorld();let ve=K.getWorldPosition(_t(0,0,0)),Ne=_t(0,-420,.72*500+de.z-40);lt(0,Ne,ie(y,.72,.97),150),lt(1,_t(10,-420,Ne.z+8),ie(y,.74,.99),100),g.parla=xn(y,.72,.76)*.5;let Oe=Me(ie(y,.3,.62)),rt=y<.72?ve:Ne;return rn(me(D.x+16*N,60*N,Oe),me(D.y+3,D.y-80,Oe),me(D.z-6,D.z-60,Oe),me(D.x,rt.x,Oe),me(D.y,rt.y,Oe),me(D.z,rt.z,Oe),me(34,30,Oe)),y<.2?"G\xF6vde i\xE7i yuva a\xE7\u0131l\u0131yor":y<.72?"Bomba d\xFC\u015F\xFCyor":"Hedef vuruldu"}]],AKSUNGUR:[["Kalk\u0131\u015F",W,(b,y,w,N,X)=>{let D=Me(ie(y,0,.2));T(b,D,X);let K=Gt(b,y,w,X,{y:1.8,vr:48,k0:.2,k1:.62,h:40,b:.1,mg:3.1,L:420,geri:!0});return b.n.Goz.rotation.y=.4*Math.sin(w*.5),Lt(Te(y,[[0,.6],[.3,1.1],[.6,1.9],[1,2.6]]),Te(y,[[0,.1],[.6,.07],[1,.12]]),Te(y,[[0,26],[.4,30],[1,40]])*N,0,b.g.position.y,0,36),y<.2?"\u0130ki dizel motor \xE7al\u0131\u015F\u0131yor":K.h<.5?"Kalk\u0131\u015F ko\u015Fusu, "+L(K.v):"Tak\u0131mlar kiri\u015Flere \xE7ekiliyor"}],["50 saat",{},(b,y,w,N,X)=>{let D=y;st+=X*55,z(b,26,w);let K=Rt(D*1.12-.05)*50,de=(K+8)%24,ye=(de-6)/12*Math.PI,ve=Math.sin(ye)*.95;b.g.position.set(0,Math.sin(w*.5)*.2,0),b.g.rotation.set(-.03,0,.08*Math.sin(w*.25),"YXZ"),b.n.Goz.rotation.y=Math.sin(w*.4);let Ne=1;for(;Ne<Re.length-1&&ve>Re[Ne][0];)Ne++;let Oe=Re[Ne-1],rt=Re[Ne],vt=Rt((ve-Oe[0])/(rt[0]-Oe[0]));n.uTop.value.set(Oe[1]).lerp(Tt.set(rt[1]),vt),n.uHor.value.set(Oe[2]).lerp(Tt.set(rt[2]),vt),vn.set(Oe[3]).lerp(Tt.set(rt[3]),vt);let xt=ve<-.05;Pt=xt,kn.set(Math.cos(ye)*.8*(xt?-1:1),xt?.5:Math.max(ve,.03),.55).normalize(),n.uSunC.value.copy(vn).multiplyScalar(xt?.25:1),h.color.copy(vn),h.intensity=me(Oe[4],rt[4],vt),r.visible=!0,r.material.uniforms.uI.value=me(Oe[5],rt[5],vt),u.color.copy(n.uTop.value).lerp(Tt.set("#fff"),.2),u.intensity=me(.45,1.1,Rt(ve+.4));for(let gt of m)gt.envMapIntensity=gt.userData.e*me(.22,.65,Rt(ve*2+.5));return a.uA.value.set("#052a3c").multiplyScalar(me(.15,1,Rt(ve*2+.5))),a.uB.value.set("#e8eef0").multiplyScalar(me(.1,1,Rt(ve*2+.5))),Lt(me(.75,-.65,Me(D))+.02*Math.sin(w*.2),Te(D,[[0,.1],[.5,.24],[1,.06]]),Te(D,[[0,29],[.5,32],[1,26]])*N,0,.5,-.5,32),"U\xE7u\u015Fun "+Math.round(K)+". saati, yerel saat "+String(Math.floor(de)).padStart(2,"0")+".00"}],["Denizalt\u0131 arama",{...O,y:-300,s:[.3,.5,-.7],t:"#3d5a7a",h:"#c4ccd2",sc:"#f2f0ea",i:3},(b,y,w,N,X)=>{z(b,26,w);let D=b.g.position;D.set(0,Math.sin(w*.5)*.2,y*700-150),b.g.rotation.set(-.03,0,.05*Math.sin(w*.3),"YXZ"),b.g.updateMatrixWorld();let K=b.n.SonoL,de=_t(K.userData.p0.x,-1,.15*700-150+K.userData.p0.z),ye=ie(y,.15,.55);K.visible=y<.15,nt.visible=y>=.15&&ye<1;let ve=nt.position.set(de.x,de.y-299*(1-Math.pow(1-ye,1.7)),de.z+18*ye);nt.children[1].visible=ye>.08;let Ne=Math.max(0,(y-.55)*42);lt(0,_t(ve.x,-300,ve.z),ie(y,.55,.66),16,1),a.uHalka.value.set(ve.x,ve.z,y>.55?Ne:0),a.uDz.value=Me(ie(y,.72,.92));let Oe=Me(ie(y,.12,.3)),rt=Me(ie(y,.5,.7)),vt=_t(me(D.x,ve.x,Oe),me(D.y,ve.y,Oe),me(D.z,ve.z,Oe));return rt>0&&(vt.y=me(vt.y,-300,rt),vt.x+=20*rt,vt.z-=20*rt),rn(vt.x+me(me(24,-14,Oe),60,rt)*N,vt.y+me(me(6,8,Oe),150,rt),vt.z+me(me(-26,22,Oe),-160,rt)*N,vt.x,vt.y,vt.z,me(36,42,rt)),y<.15?"Sonar \u015Famand\u0131ras\u0131 b\u0131rak\u0131l\u0131yor":y<.55?"Para\u015F\xFCtle denize iniyor":y<.72?"Sonar suyun alt\u0131n\u0131 dinliyor":"Denizalt\u0131 izi bulundu (temsili)"}],["Hedef tekne",{...O,s:[.6,.35,.6],t:"#1d4f8e",h:"#e7c6a0",sc:"#ffe2bc"},(b,y,w,N,X)=>{z(b,26,w);let D=b.g.position;D.set(0,Math.sin(w*.5)*.2,y*400-180),b.g.rotation.set(-.03,0,.04*Math.sin(w*.3),"YXZ"),b.g.updateMatrixWorld();let K=_t(30,-260,520-y*60);Et.visible=y<.57,Et.position.copy(K),Et.rotation.y=Math.PI,tt(1,_t(K.x,-259.5,K.z+70),_t(K.x,-259.6,K.z+12),"#eef3f5",1.6,5,.3*(y<.57?1:0));let de=b.n.Mam0L,ye=de.userData.p0,ve=ie(y,.25,.56),Ne=de.parent.localToWorld(_t(ye.x,ye.y,ye.z));y>=.25&&(de.visible=!1);let Oe=_t(0,0,0);if(y>.25){let gt=_t(ye.x*1,-.6,-80+ye.z);Oe.set(me(gt.x,K.x,ve),me(gt.y,K.y+2,Math.pow(ve,1.4)),me(gt.z,K.z,ve)),tt(0,gt,Oe,"#e7e3dc",1,2.2,.5*(1-Me(ie(y,.75,1)))),ve<1&&(d.position.copy(Oe),d.intensity=60)}lt(0,K,ie(y,.56,.86),60),lt(1,_t(K.x+6,-260,K.z-4),ie(y,.57,.9),55,1),g.parla=xn(y,.56,.6)*.5;let rt=Me(ie(y,.22,.4)),vt=Me(ie(y,.5,.62)),xt=y<.25?D:Oe.y?Oe:K;if(y<.25)Lt(2.3,.12,36*N,D.x,D.y,D.z,34);else{let gt=Me(ie(y,.25,.32)),Xn=j.copy(Oe).lerp(K,.82);rn(me(D.x+30,K.x+90*N,gt),me(D.y+10,K.y+28,gt),me(D.z-40,K.z+80,gt),me(D.x,Xn.x,gt),me(D.y,Xn.y,gt),me(D.z,Xn.z,gt),me(34,46,gt))}return y<.25?"Hedef tekne tespit edildi":y<.56?"Ak\u0131ll\u0131 m\xFChimmat yolda":"\u0130sabet"}]]},ue=i?40:72,oe=new Yo().copy(new Qt(1,1));oe.instanceCount=ue;{let b=new Float32Array(ue*4),y=new Float32Array(ue),w=Mn(31);for(let N=0;N<ue;N++)b[N*4]=(w()-.5)*1800,b[N*4+1]=-90+w()*230,b[N*4+2]=(w()-.5)*3600,b[N*4+3]=60+w()*130,y[N]=w();oe.setAttribute("o",new $n(b,4)),oe.setAttribute("r",new $n(y,1))}let Ke={uSh:{value:_t(0,0,0)},uL:{value:1},uSunC:n.uSunC,uHor:n.uHor,uTop:n.uTop,uT:n.uT},Qe=new je(oe,new yt({transparent:!0,depthWrite:!1,uniforms:Ke,vertexShader:`attribute vec4 o;attribute float r;uniform vec3 uSh;varying vec2 v;varying float a,sd;
      void main(){vec3 c=o.xyz;c.x=mod(c.x-uSh.x+900.,1800.)-900.;c.z=mod(c.z-uSh.z+1800.,3600.)-1800.;c.y+=uSh.y;float s=o.w;
      vec4 m=modelViewMatrix*vec4(c,1.);m.xy+=position.xy*s*vec2(1.7,1.);v=uv;sd=r;float d=-m.z;
      a=smoothstep(s*.25,s*1.2,d)*smoothstep(1800.,1100.,abs(c.z))*smoothstep(900.,600.,abs(c.x))*smoothstep(s*.45+18.,s*.8+40.,length(c));gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 v;varying float a,sd;uniform vec3 uSunC,uHor,uTop;uniform float uL,uT;${Ls}
      void main(){vec2 q=v*2.-1.;float n=fb(q*1.6+sd*17.+vec2(uT*.01,0.))*.62+fb(q*4.2+sd*5.)*.38;float d=length(q*vec2(1.,1.25)-vec2(0.,.1));
      float al=smoothstep(1.,.3,d+(n-.5)*1.05)*a*.8;if(al<.01)discard;float lit=clamp(.45+q.y*.5+(n-.5)*.7,0.,1.);
      vec3 c=mix(uHor*.62+uTop*.1,uSunC*1.05+uTop*.06,lit)*uL;gl_FragColor=vec4(c,al);}`}));Qe.frustumCulled=!1,Qe.renderOrder=1,Qe.visible=!1,e.add(Qe);let it=ii({gear:!0,tanks:!1,bombs:!1,flame:!0});it.visible=!1,e.add(it);let ht=mi("#0b0b0d"),pt={uEye:{value:_t(0,0,0)},uCx:{value:new De},uL:{value:1},uBg:{value:ht},uYan:{value:1}},ct=new je(new Sr(160,96).rotateX(-Math.PI/2),new yt({uniforms:pt,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec3 uEye,uBg;uniform vec2 uCx;uniform float uL,uYan;${Ls}
      void main(){vec2 p=w.xz,d=p-uCx;float r=length(d);vec3 v=normalize(uEye-w);
      vec3 b=vec3(.10,.104,.112)*(.62+.38*n2(p*.3))*(.9+.1*n2(p*2.7))*(.94+.06*n2(p*13.));
      vec2 g=abs(fract(p/6.)-.5)*6.;float fw=.02+length(uEye-w)*.0016;b*=1.-.38*smoothstep(fw+.03,.0,min(g.x,g.y));
      float tr=abs(length(d)-15.);b=mix(b,vec3(.30,.24,.12),smoothstep(.09+fw,.02,tr)*.9);b*=1.+.18*step(r,15.);
      float pool=exp(-r*r/(2.*20.*20.))+.25*exp(-r*r/(2.*55.*55.));
      vec3 R=reflect(-v,vec3(0.,1.,0.));vec2 q=p+R.xz*(18./max(R.y,.06))-uCx;float s=0.;
      for(int i=-1;i<=1;i++){float x=q.x-float(i)*7.5;s+=smoothstep(1.7,.35,abs(x))*smoothstep(28.,21.,abs(q.y));}
      float fr=.05+.55*pow(1.-max(v.y,0.),4.);float bl=.55+.45*n2(p*1.3);
      vec3 c=b*(.12+1.25*pool)*uL+vec3(1.,.94,.84)*s*fr*bl*uL*uYan;
      gl_FragColor=vec4(mix(c,uBg,smoothstep(38.,130.,r)),1.);}`}));ct.renderOrder=-8,ct.visible=!1,e.add(ct);let ut=new St;for(let b of[-7.5,0,7.5]){let y=new je(new wn(1.1,.2,46),new Dt({color:mi("#fff1dc").multiplyScalar(6)}));y.position.set(b,18,0),ut.add(y)}ut.visible=!1,e.add(ut);let Ot=["F16",...gi],En=44,Yt=b=>b==="F16"?it:_[b]?.g,zn={},Ft=b=>{let y=Yt(b);if(b!=="F16"){let w=_[b];S(w),w.ail=w.flap=w.el=w.rud=0,b!=="TB2"&&pe(w,0,b==="AKINCI"||b==="AKSUNGUR"),w.alev&&Y(w,0,0),w.disc.forEach(N=>N.visible=!1)}else it.burn(0,0);y.position.set(0,0,0),y.rotation.set(0,0,0,"YXZ"),y.updateMatrixWorld(!0)},mt=b=>{if(zn[b])return zn[b];Ft(b);let y=Yt(b),w=new In;y.traverse(D=>{D.isMesh&&D.visible&&!D.material.uniforms&&w.expandByObject(D,!1)});let N=b==="F16"?[9.96,15.06]:_[b].r.userData.a,X=Math.max(N[0],N[1])*.5;return zn[b]={y:-w.min.y,R:X,c:_t(0,(w.max.y+w.min.y)/2,(w.min.z+w.max.z)/2)}},zr="",Ut=_t(0,0,0),Ti=_t(0,0,0),Wi=_t(0,0,0),Xi=b=>{if(Je!=="vit"+b){Je="vit"+b,zr=b;for(let y of[...gi,"ANADOLU"])_[y]&&(_[y].g.visible=!1);for(let y in p)p[y].g.visible=!1;for(let y of[P,E,Ee,_e,Q,dt,Et,nt,Qe,...we,...Be])y.visible=!1;s.visible=l.visible=c.visible=r.visible=!1,e.background=ht,ct.visible=!0,ut.visible=!1,it.visible=!1,g.mode=g.kilit=g.uzak=g.parla=0,Jt=0,Ye=st=0,v.visible=!0,v.position.y=.015,v.material.opacity=.7,h.color.set("#fff1de"),u.color.set("#9aa6b8"),u.groundColor.set("#2a2622"),f.color.set("#9cb8ff"),d.color.set("#ffd9a8"),d.intensity=0;for(let y of m)y.envMapIntensity=y.userData.e*1.05;if(b&&b!=="*"){let y=Yt(b);y&&(Ft(b),y.visible=!0)}}},Ds=(b,y,w,N)=>{h.intensity=3.4*y,f.intensity=2.2*w,u.intensity=.32*Math.max(y,.15),pt.uL.value=N,pt.uYan.value=N,h.target.position.copy(b),h.position.copy(b).add(Ut.set(9,20,15)),f.position.set(b.x-12,b.y+7,b.z-16),v.position.x=b.x,v.position.z=b.z,pt.uCx.value.set(b.x,b.z),ct.position.set(b.x,0,b.z),ut.position.set(b.x,0,b.z),pt.uEye.value.copy(t.position)},tn=(b,y)=>b<y?0:b<y+.03?1:b<y+.06?.12:b<y+.1?.9:b<y+.13?.3:1,Ai=(b,y,w)=>{!b||!w||se(b,.32*w*Math.sin(y*2.1),.35*w*(.5+.5*Math.sin(y*.8)),.26*w*Math.sin(y*1.6+1),.3*w*Math.sin(y*1.2+2))},Us=b=>{let y=b%1.3<.07||(b+.22)%1.3<.06?Pt?9:5:.15;for(let w of M)w.emissiveIntensity=y;for(let w of x)w.emissiveIntensity=Pt?1.8:.15},Cn=(b,y,w,N,X,D,K,de)=>{t.up.set(0,1,0),t.position.set(b.x+Math.sin(y)*Math.cos(w)*N,Math.max(.45,b.y+Math.sin(w)*N),b.z+Math.cos(y)*Math.cos(w)*N),t.lookAt(b),t.fov=X,t.setViewOffset(de,1,-D*de,K,de,1)},us={};g.secim=(b,y,w,N)=>{Xi("*");let X=Math.round(b),D=w<1;Ot.forEach((vt,xt)=>{let gt=Yt(vt);if(!gt)return;if(!(Math.abs(xt-b)<1.25)){gt.visible=!1;return}let Or=mt(vt);if(gt.visible=!0,us[vt]=(us[vt]??0)+(xt===X?N*.2:0),gt.position.set(xt*En,Or.y,0),gt.rotation.set(0,.5+us[vt],0,"YXZ"),vt==="F16")it.burn(0,y);else{let ri=_[vt];ri.prop.length&&T(ri,0,N),ri.n.Goz&&(ri.n.Goz.rotation.y=.5*Math.sin(y*.6+xt))}});let K=Rt(Math.floor(b),0,Ot.length-1),de=Math.min(K+1,Ot.length-1),ye=b-K,ve=vt=>Yt(vt)?mt(vt):{R:7.5,c:_t(0,0,0),y:2},Ne=ve(Ot[K]),Oe=ve(Ot[de]),rt=me(Ne.R,Oe.R,ye);return Wi.set(b*En,me(Ne.c.y+Ne.y,Oe.c.y+Oe.y,ye)*.85,0),Cn(Wi,.62+.06*Math.sin(y*.17),.12+.02*Math.sin(y*.23),rt*(D?3.9:2.6)+3,D?40:30,D?0:.13,D?.2:.16,w),Ds(Wi,1,1,1),Us(y),Pt=0,0};let Ns={},ks={},Zd=(b,y)=>{if(Ns[b])return Ns[b];Ft(b);let w=_[b],N=mt(b);return w.g.updateMatrixWorld(!0),Ns[b]=y.map(D=>{let K;if(Array.isArray(D[3]))K=_t(...D[3]);else{let Ne=w.n[D[3]],Oe=new In;Ne.traverse(rt=>{rt.isMesh&&Oe.expandByObject(rt,!1)}),K=Oe.isEmpty()?Ne.getWorldPosition(_t(0,0,0)):Oe.getCenter(_t(0,0,0))}let de=K.clone().sub(N.c),ye=Math.atan2(de.x,de.z);Math.abs(de.x)<N.R*.3&&(ye+=de.z>0?.75:-.75);let ve=de.y<-.4?-.12:de.y>.4?.42:.16;return{L:K,az:ye,el:ve,T:N.c.clone().lerp(K,.5)}})},$d=(b,y)=>{if(ks[b])return ks[b];let w=mt(b),N=w.c,X=Zd(b,y),D=[[0,[.85,.12,3.3,30,0,N.x,N.y,N.z]],[.9,[1,.14,3.4,30,0,N.x,N.y,N.z]],[1.55,[-1.3,.14,3.25,30,.17,N.x,N.y,N.z]],[2.3,[-1.6,.1,3.1,30,.17,N.x,N.y,N.z]],[2.8,[-2.75,.05,1.15,42,0,N.x,N.y,N.z-w.R*.3]]],K=-2.75,de=Ne=>{for(;Ne-K>Math.PI;)Ne-=Math.PI*2;for(;Ne-K<-Math.PI;)Ne+=Math.PI*2;return K=Ne,Ne},ye=at.muh;D.push([ye,[de(X[0].az),X[0].el,2.3,30,.15,...X[0].T.toArray()]]),X.forEach((Ne,Oe)=>{let rt=de(Ne.az);D.push([ye+.35+Oe*.7,[rt,Ne.el,1.75,30,.15,...Ne.T.toArray()]],[ye+.6+Oe*.7,[rt+.08,Ne.el,1.7,30,.15,...Ne.T.toArray()]])});let ve=de(-1.55);return D.push([at.ozl+.25,[ve,.09,3.3,30,.2,N.x,N.y,N.z]],[at.ozl+1.1,[ve+.15,.11,3.2,30,.2,N.x,N.y,N.z]],[at.son+.25,[de(.6),.04,2.9,32,0,N.x,N.y*.9,N.z]],[at.END,[de(.8),.08,2.8,32,0,N.x,N.y*.9,N.z]]),ks[b]=D},m1=-1;return g.site=(b,y,w,N,X,D)=>{let K=Rt(w-Mt,0,.1),de=N<1,ye=0;for(let qn=0;qn<=4;qn++)ye=Math.max(ye,1-Me(ie(Math.abs(y-(at.g0+qn*at.gl)),.03,.28)));if(g.bulut=ye,g.hs=-1,g.ofs=de?0:.05,y>=at.g0&&y<at.g1){g.yer="gorev";let qn=Math.min(3,Math.floor((y-at.g0)/at.gl)),jd=(y-at.g0)/at.gl-qn,Qd=g.kare(gi.indexOf(b),(qn+jd)/4,w,N);return g.fade=g.uzak,Qd}Mt=w,g.yer="vitrin",g.fade=0,Xi(b);let ve=_[b],Ne=mt(b),Oe=ve.g,rt=gi.indexOf(b);g.prep(rt);let vt=$d(b,D),xt=sn(y,vt),gt=Wi.set(xt[5],xt[6],xt[7]);Oe.position.set(0,Ne.y,0),Oe.rotation.set(0,0,0,"YXZ"),Oe.updateMatrixWorld(!0),gt.y+=Ne.y;let Xn=y<at.g0?Me(ie(y,2.35,2.8)):0,Or=de?0:xt[4];Cn(gt,xt[0]+.02*Math.sin(w*.21),xt[1]+.012*Math.sin(w*.27),xt[2]*Ne.R*(de?1.55:1),xt[3]+(de?12:0),Or,de?y<at.muh?.14:.2:-.02-.1*(1-Me(ie(y,.5,1.3))),N),Xn>0&&(t.position.y+=Xn*Ne.R*.5,t.fov+=Xn*14);let ri=y<.6?X:9;Ds(gt,tn(ri,.12),tn(ri,.34),tn(ri,.5));let fs=Me(ie(y,at.son-.1,at.son+.5)),Jd=y<1.2?Me(ie(ri,.6,.9))*(1-ie(y,.7,1.2)):fs;if(ve.ail=ve.flap=ve.el=ve.rud=0,se(ve,0,0,0,0),Ai(ve,w,Jd),ve.n.Canopy&&he(ve,1-fs),ve.alev){let qn=Math.max(fs*.3,Xn*.9);Y(ve,qn,w)}ve.prop.length&&T(ve,Math.max(fs,Xn),K),ve.n.Goz&&(ve.n.Goz.rotation.y=.6*Math.sin(w*.5));let Wh=D.findIndex(qn=>qn[3]==="DoorL");if(ve.n.DoorL&&Wh>=0){let qn=1-Math.abs(y-(at.muh+.45+Wh*.7))/.55;Z(ve,Me(Rt(qn*1.8)))}return y>=at.muh-.1&&y<at.ozl&&(g.hs=Rt(Math.round((y-at.muh-.45)/.7),0,3)),Us(w),Pt=0,0},g.nokta=(b,y,w,N)=>{let X=Ns[b]?.[y];if(!X)return[-99,-99,!1];let D=_[b].g;Ut.copy(X.L),D.localToWorld(Ut);let K=Ti.copy(t.position);D.worldToLocal(K);let de=mt(b),ye=K.sub(de.c).normalize().dot(Wi.copy(X.L).sub(de.c).normalize())>-.1;return Ut.project(t),[(Ut.x*.5+.5)*w,(-Ut.y*.5+.5)*N,ye]},g.bolum=4,g.kare=(b,y,w,N)=>{let X=Rt(w-Mt,0,.1);Mt=w;let D=gi[b],K=_[D],de=le[D];g.prep(b);let ye=y*de.length,ve=Math.min(de.length-1,Math.floor(ye)),Ne=ye-ve;Je!==D+ve&&(si(D,de[ve][1]),Je=D+ve,g.mode=g.kilit=g.uzak=g.parla=0),g.sah=`${ve+1}/${de.length} \xB7 ${de[ve][0]}`,g.hud=de[ve][2](K,Ne,w,N<1?1.75:1,X),F(K,X);let Oe=K.g.position;n.uT.value=w,n.uSun.value.copy(kn),a.uOff.value.set(Ye,st),a.uEye.value.copy(t.position),s.position.copy(t.position),r.position.copy(t.position),l.position.x=t.position.x,l.position.z=t.position.z;let rt=D==="TB2"&&Q.visible&&!K.g.visible;h.target.position.copy(rt?ge.set(0,0,0):Oe),h.position.copy(h.target.position).addScaledVector(kn,70),v.position.x=Oe.x,v.position.z=Oe.z,c.position.x=t.position.x,c.position.z=t.position.z;for(let gt of we)gt.visible&&gt.quaternion.copy(t.quaternion);let vt=w%1.3<.07||(w+.22)%1.3<.06?Pt?9:5:.15;for(let gt of M)gt.emissiveIntensity=vt;for(let gt of x)gt.emissiveIntensity=Pt?1.8:.15;Qe.visible=!g.mode&&Je!=="",Ke.uSh.value.set(Ye,Math.max(0,l.position.y+210),st),Ke.uL.value=Pt?.22:Math.min(1,h.intensity/3.5);let xt=N<1;return t.setViewOffset(N,1,xt?0:-(g.ofs??.15)*N*(1-.35*Jt),xt?.17:-.02,N,1),g.fade=Math.max(1-Me(ie(Ne,0,.07)),Me(ie(Ne,.93,1)),g.uzak),g.parla||0},g.yenile=()=>{Je=""},g}var zh=[{t:"GBU-31",n:"GBU-31 JDAM",k:"HASSAS G\xDCD\xDCM K\u0130TL\u0130 BOMBA",d:"Standart 925 kg s\u0131n\u0131f\u0131 Mk 84 g\xF6vdesine tak\u0131lan kuyruk kiti, serbest d\xFC\u015Fen bombay\u0131 g\xFCd\xFCml\xFC m\xFChimmata \xE7evirir. B\u0131rak\u0131ld\u0131ktan sonra koordinata kendi y\xF6nelir; gece, bulut ve toz etkilemez.",s:[["Kapasite","2 adet"],["A\u011F\u0131rl\u0131k","\u2248 925 kg"],["G\xFCd\xFCm","GPS / INS"],["Menzil","\u2248 28 km"]]},{t:"AIM-120",n:"AIM-120 AMRAAM",k:"G\xD6R\xDC\u015E \xD6TES\u0130 HAVA-HAVA F\xDCZES\u0130",d:"Kendi radar\u0131n\u0131 ta\u015F\u0131r. Son a\u015Famada hedefi kendisi izledi\u011Fi i\xE7in pilot at\u0131\u015Ftan sonra d\xF6n\xFCp uzakla\u015Fabilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 160 kg"],["G\xFCd\xFCm","Aktif radar"],["H\u0131z","\u2248 Mach 4"]]},{t:"AIM-9X",n:"AIM-9X Sidewinder",k:"KISA MENZ\u0130L, ISI G\xDCD\xDCML\xDC",d:"Yak\u0131n hava muharebesi i\xE7in. K\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFCleyici ba\u015Fl\u0131\u011F\u0131 kaska ba\u011Fl\u0131 ni\u015Fang\xE2hla \xE7al\u0131\u015F\u0131r; pilot ba\u015F\u0131n\u0131 \xE7evirip bakt\u0131\u011F\u0131 hedefe kilitlenebilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 85 kg"],["G\xFCd\xFCm","K\u0131z\u0131l\xF6tesi"],["Uzunluk","3,02 m"]]},{t:"M61A1",n:"M61A1 Vulcan",k:"G\xD6VDE \u0130\xC7\u0130 20 MM TOP",d:"Kokpitin hemen arkas\u0131nda, sol tarafa g\xF6m\xFCl\xFC alt\u0131 namlulu d\xF6ner top. Namlular s\u0131rayla ate\u015Flendi\u011Fi i\xE7in y\xFCksek at\u0131\u015F h\u0131z\u0131nda bile a\u015F\u0131r\u0131 \u0131s\u0131nmaz.",s:[["Mermi","511 adet"],["At\u0131\u015F h\u0131z\u0131","6.000 / dk"],["Kalibre","20 mm"],["Namlu","6, d\xF6ner"]]}],cl=[{t:"S-01",n:"G\xF6vdeyle kayna\u015Fan kanat",b:"40\xB0 ok a\xE7\u0131s\u0131",d:"Kanat g\xF6vdeye keskin bir k\xF6\u015Feyle de\u011Fil, yumu\u015Fak bir ge\xE7i\u015Fle ba\u011Flan\u0131r. \xD6ne uzanan strake\u2019ler y\xFCksek h\xFCcum a\xE7\u0131s\u0131nda girdap \xFCretir, bu girdaplar kanat \xFCst\xFCndeki ak\u0131\u015F\u0131 tutar. Sonu\xE7: dar d\xF6n\xFC\u015Fte fazladan ta\u015F\u0131ma."},{t:"S-02",n:"Kabarc\u0131k kanopi",b:"360\xB0 g\xF6r\xFC\u015F",d:"Pilotun \xF6n\xFCn\xFC kesen bir \xE7er\xE7eve yok. Koltuk 30\xB0 geriye yat\u0131k, kumanda kolu sa\u011F yan konsolda. \u0130kisi birlikte pilotun 9 g alt\u0131nda bilincini ve kontrol\xFCn\xFC korumas\u0131na yard\u0131m eder."},{t:"S-03",n:"Kar\u0131n alt\u0131 hava al\u0131\u011F\u0131",b:"Sabit geometri",d:"Al\u0131k g\xF6vdenin alt\u0131nda oldu\u011Fu i\xE7in burun yukar\u0131 kalkt\u0131\u011F\u0131nda bile motor d\xFCzg\xFCn hava al\u0131r. Hareketli par\xE7as\u0131 olmad\u0131\u011F\u0131 i\xE7in hafiftir ve bak\u0131m\u0131 kolayd\u0131r."},{t:"S-04",n:"Tek motor, art yak\u0131c\u0131",b:"131 kN itki",d:"F110-GE-129 turbofan, hafif y\xFCkl\xFC bir F-16\u2019y\u0131 kendi a\u011F\u0131rl\u0131\u011F\u0131ndan fazla itkiyle iter. A\xE7\u0131l\u0131p kapanan l\xFCle, art yak\u0131c\u0131 devreye girince geni\u015Fler."}],hl=[{t:"KAAN",k:"Pilotlu \xB7 5. nesil sava\u015F u\xE7a\u011F\u0131",d:"TUSA\u015E\u2019\u0131n geli\u015Ftirdi\u011Fi \xE7ift motorlu sava\u015F u\xE7a\u011F\u0131. F\xFCzelerini g\xF6vde i\xE7inde ta\u015F\u0131r; kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in radarda daha az iz b\u0131rak\u0131r.",s:[["\u0130lk u\xE7u\u015F","\u015Eubat 2024"],["Azami h\u0131z","Mach 1,8"],["Uzunluk","\u2248 21 m"]]},{t:"H\xDCRJET",k:"Pilotlu \xB7 Jet e\u011Fitim u\xE7a\u011F\u0131",d:"Pilot adaylar\u0131n\u0131 F-16 ve KAAN\u2019a haz\u0131rlamak i\xE7in tasarlanan, sesten h\u0131zl\u0131 ve iki ki\u015Filik jet. Hafif taarruz g\xF6revi de yapabilir.",s:[["\u0130lk u\xE7u\u015F","Nisan 2023"],["Azami h\u0131z","Mach 1,4"],["Uzunluk","13,6 m"]]},{t:"H\xDCRKU\u015E",k:"Pilotlu \xB7 Temel e\u011Fitim u\xE7a\u011F\u0131",d:"1.600 beygirlik turboprop motorlu, iki ki\u015Filik e\u011Fitim u\xE7a\u011F\u0131. Ad\u0131n\u0131, kendi u\xE7a\u011F\u0131n\u0131 yapan havac\u0131 Vecihi H\xFCrku\u015F\u2019tan al\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2013"],["Azami h\u0131z","574 km/sa"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"]]},{t:"KIZILELMA",k:"\u0130nsans\u0131z \xB7 Jet motorlu sava\u015F u\xE7a\u011F\u0131",d:"Baykar\u2019\u0131n jet motorlu insans\u0131z sava\u015F u\xE7a\u011F\u0131. TCG Anadolu gibi k\u0131sa pistli gemilerden kalk\u0131p inebilecek \u015Fekilde tasarland\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2022"],["Kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8,5 ton"],["Uzunluk","14,7 m"]]},{t:"AKINCI",k:"\u0130nsans\u0131z \xB7 Taarruzi \u0130HA (T\u0130HA)",d:"\xC7ift turboprop motorlu, y\xFCksek irtifada u\xE7an b\xFCy\xFCk bir S\u0130HA. Testte 45.118 feet\u2019e, yani yakla\u015F\u0131k 13.750 metreye \xE7\u0131kt\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2019"],["Havada kal\u0131\u015F","24 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"]]},{t:"BAYRAKTAR TB2",k:"\u0130nsans\u0131z \xB7 Silahl\u0131 \u0130HA (S\u0130HA)",d:"T\xFCrkiye\u2019nin en tan\u0131nan S\u0130HA\u2019s\u0131. Burnunun alt\u0131ndaki kamera hedefi bulur ve lazerle i\u015Faretler, d\xF6rt ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2014"],["Rekor u\xE7u\u015F","27 sa 3 dk"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"]]},{t:"ANKA-3",k:"\u0130nsans\u0131z \xB7 U\xE7an kanat",d:"TUSA\u015E\u2019\u0131n kuyru\u011Fu olmayan jet motorlu insans\u0131z u\xE7a\u011F\u0131. D\xFCz g\xF6vdesi radar dalgalar\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana sa\xE7ar.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2023"],["Havada kal\u0131\u015F","10 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"]]},{t:"AKSUNGUR",k:"\u0130nsans\u0131z \xB7 Deniz karakol ve S\u0130HA",d:"\u0130ki dizel motoruyla g\xFCnlerce havada kalabilen TUSA\u015E S\u0130HA\u2019s\u0131. Denizalt\u0131 arama \u015Famand\u0131ras\u0131 da ta\u015F\u0131yabilir.",s:[["\u0130lk u\xE7u\u015F","Mart 2019"],["Havada kal\u0131\u015F","50 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"]]}],Nd={t:"F-16 VIPER",k:"Pilotlu \xB7 4. nesil sava\u015F u\xE7a\u011F\u0131",s:[["\u0130lk u\xE7u\u015F","1974"],["Azami h\u0131z","Mach 2"],["\xDCretilen","4.600+"]]},Ur={KAAN:{alt:"T\xFCrkiye\u2019nin be\u015Finci nesil sava\u015F u\xE7a\u011F\u0131",bas:"Radarda g\xF6lge kadar iz.",o:[["G\xF6vde i\xE7i silah yuvas\u0131","Kapaklar sadece at\u0131\u015Fta a\xE7\u0131l\u0131r","F\xFCzeler g\xF6vdenin alt\u0131ndaki kapaklar\u0131n arkas\u0131nda ta\u015F\u0131n\u0131r. Kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in u\xE7ak radara \xE7ok daha k\xFC\xE7\xFCk g\xF6r\xFCn\xFCr.","DoorL"],["Tek par\xE7a kanopi","Geni\u015F ekranl\u0131 kokpit","Pilotun \xF6n\xFCnde \xE7er\xE7eve yok. G\xF6stergelerin yerini geni\u015F bir dokunmatik ekran ve kaska yans\u0131yan ni\u015Fang\xE2h al\u0131r.","Canopy"],["E\u011Fik \xE7ift kuyruk","Gizlilik geometrisi","\u0130ki dikey kuyruk d\u0131\u015Fa do\u011Fru e\u011Fiktir. D\xFCz ve e\u011Fik y\xFCzeyler radar dalgas\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana yans\u0131t\u0131r.","RudL"],["\xC7ift motor","\u0130ki art yak\u0131c\u0131","Prototiplerde iki F110 turbofan kullan\u0131l\u0131yor; ileride yerli motorla u\xE7mas\u0131 planlan\u0131yor.","BurnerL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","21 \u015Eubat 2024"],["M\xFCrettebat","1 pilot"],["Motor","2 \xD7 F110 (prototip)"],["Uzunluk","\u2248 21 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 14 m"],["Azami h\u0131z","Mach 1,8 (hedef)"],["Silahlar","G\xF6vde i\xE7inde ve kanat alt\u0131nda"]]},HURJET:{alt:"Sesten h\u0131zl\u0131 jet e\u011Fitim u\xE7a\u011F\u0131",bas:"Pilotlar burada sesi ge\xE7er.",o:[["Kademeli iki koltuk","Arka koltuk daha y\xFCksekte","E\u011Fitmen arkada, \xF6\u011Frenciden y\xFCksekte oturur ve onun omzunun \xFCst\xFCnden ileriyi g\xF6r\xFCr.","Canopy"],["Tek motor","F404 turbofan","Art yak\u0131c\u0131l\u0131 tek motor u\xE7a\u011F\u0131 sesten h\u0131zl\u0131 u\xE7urur. Ayn\u0131 motor ailesi ba\u015Fka e\u011Fitim ve sava\u015F u\xE7aklar\u0131nda da kullan\u0131l\u0131yor.","Nozzle"],["Kanat ucu raylar\u0131","Silahl\u0131 e\u011Fitim","Kanat u\xE7lar\u0131ndaki raylar ve kanat alt\u0131 istasyonlarla silahl\u0131 e\u011Fitim ve hafif taarruz g\xF6revi yapabilir.","RailL"],["Yatay kuyruk","Burnu kald\u0131ran y\xFCzey","Kuyruktaki hareketli y\xFCzeyler burnu kald\u0131r\u0131p indirir; manevra e\u011Fitiminin b\xFCy\xFCk k\u0131sm\u0131 bunlarla yap\u0131l\u0131r.","StabL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","25 Nisan 2023"],["M\xFCrettebat","2 (\xF6\u011Frenci, e\u011Fitmen)"],["Motor","1 \xD7 F404"],["Uzunluk","13,6 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","\u2248 9,8 m"],["Azami h\u0131z","Mach 1,4"],["Servis tavan\u0131","\u2248 13.700 m"]]},HURKUS:{alt:"TUSA\u015E\u2019\u0131n tasarlad\u0131\u011F\u0131 ilk e\u011Fitim u\xE7a\u011F\u0131",bas:"Her pilotun ilk okulu.",o:[["Turboprop motor","1.600 beygir","PT6A-68T motoru burundaki pervaneyi \xE7evirir. Pilot aday\u0131 jete ge\xE7meden \xF6nce burada u\xE7may\u0131 \xF6\u011Frenir.","Prop"],["\u0130ki ki\u015Filik kokpit","F\u0131rlatma koltuklar\u0131","\xD6\u011Frenci \xF6nde, e\u011Fitmen arkada oturur. \u0130ki koltuk da yerdeyken bile \xE7al\u0131\u015Fabilen f\u0131rlatma koltu\u011Fudur.","Canopy"],["Kanat alt\u0131 istasyonlar","H\xDCRKU\u015E-C","Silahl\u0131 C modeli kanat alt\u0131nda C\u0130R\u0130T roketi ve k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131yabilir.","MamL"],["Kuyruk","Akrobasiye dayan\u0131kl\u0131","G\xF6vde ve kuyruk, takla ve tonoz gibi akrobasi manevralar\u0131n\u0131n y\xFCklerine g\xF6re tasarland\u0131.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","29 A\u011Fustos 2013"],["M\xFCrettebat","2"],["Motor","PT6A-68T, 1.600 shp"],["Uzunluk","\u2248 11 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"],["Azami h\u0131z","574 km/sa"],["Servis tavan\u0131","\u2248 10.500 m"]]},KIZILELMA:{alt:"Gemiden kalkabilen insans\u0131z sava\u015F u\xE7a\u011F\u0131",bas:"Kokpiti yok, cesareti var.",o:[["Kanardlar","\xD6ndeki k\xFC\xE7\xFCk kanatlar","Burnun arkas\u0131ndaki kanardlar \xE7eviklik verir ve k\u0131sa mesafede kalk\u0131\u015Fa yard\u0131m eder.","CanardL"],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat\u0131 g\xF6vde i\xE7inde ta\u015F\u0131yabildi\u011Fi i\xE7in radar izi k\xFC\xE7\xFCk kal\u0131r. Gerekirse kanat alt\u0131 da kullan\u0131l\u0131r.","DoorL"],["Burun sens\xF6rleri","Pilot yok","Yer istasyonundan izlenir; kalk\u0131\u015F, ini\u015F ve rota takibini kendi yapar.","Goz"],["Tek jet motoru","E\u011Fik kuyruklar","\u0130lk modeller ses alt\u0131 h\u0131zda u\xE7ar. D\u0131\u015Fa e\u011Fik iki kuyruk radar dalgas\u0131n\u0131 yana sa\xE7ar.","Nozzle"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","14 Aral\u0131k 2022"],["M\xFCrettebat","Yok (insans\u0131z)"],["Uzunluk","14,7 m"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","10 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8.500 kg"],["Faydal\u0131 y\xFCk","1.500 kg"],["Motor","1 turbofan"]]},AKINCI:{alt:"Y\xFCksek irtifada u\xE7an taarruzi insans\u0131z hava arac\u0131",bas:"Bir g\xFCn boyunca g\xF6kte.",o:[["\xC7ift turboprop","\u0130ki motor","Her kanatta bir turboprop motor var; pervaneler u\xE7a\u011F\u0131 \xF6ne \xE7eker.","PropL"],["Burun alt\u0131 kamera","Gece ve g\xFCnd\xFCz","D\xF6nen kamera k\u0131z\u0131l\xF6tesi de g\xF6r\xFCr. G\xF6vdede radar da ta\u015F\u0131yabilir.","Goz"],["Kanat alt\u0131 istasyonlar","\u2248 1,5 ton y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 bomba ve f\xFCze ta\u015F\u0131r.","Yuk1L"],["Uydu ba\u011Flant\u0131s\u0131","G\xF6r\xFC\u015F \xF6tesi","S\u0131rttaki uydu anteni sayesinde yer istasyonundan \xE7ok uzakta kontrol edilebilir.","Sat"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","6 Aral\u0131k 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"],["Uzunluk","12,2 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.000 kg"],["\u0130rtifa rekoru","\u2248 13.750 m"],["Havada kal\u0131\u015F","\u2248 24 saat"]]},TB2:{alt:"D\xFCnyada en \xE7ok tan\u0131nan T\xFCrk S\u0130HA\u2019s\u0131",bas:"K\xFC\xE7\xFCk, sessiz, her \u015Feyi g\xF6r\xFCr.",o:[["Burun alt\u0131 kamera","Lazerle i\u015Faretler","D\xF6nen kamera g\xFCnd\xFCz ve k\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFC al\u0131r, hedefi lazerle i\u015Faretler.","Goz"],["\u0130tici pervane","Motor arkada","Motor g\xF6vdenin arkas\u0131ndad\u0131r ve pervane u\xE7a\u011F\u0131 iter. B\xF6ylece \xF6ndeki kameran\u0131n g\xF6r\xFC\u015F\xFC a\xE7\u0131k kal\u0131r.","Prop"],["D\xF6rt istasyon","Ak\u0131ll\u0131 m\xFChimmat","Kanat alt\u0131nda d\xF6rt k\xFC\xE7\xFCk ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.","Mam0L"],["\xC7ift kuyruk kiri\u015Fi","Ters V kuyruk","Kuyruk iki ince kiri\u015F \xFCzerinde durur ve ters V \u015Feklindedir.","ElevL"]],tb:[["\xDCretici","Baykar"],["\u0130lk u\xE7u\u015F","2014"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"],["Uzunluk","6,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 700 kg"],["Faydal\u0131 y\xFCk","\u2248 150 kg"],["Rekor u\xE7u\u015F","27 sa 3 dk"]]},ANKA3:{alt:"Kuyruksuz, jet motorlu insans\u0131z u\xE7an kanat",bas:"Kuyru\u011Fu yok, izi yok.",o:[["U\xE7an kanat","Dikey kuyruk yok","G\xF6vde ve kanat tek par\xE7ad\u0131r. Dikey kuyruk olmad\u0131\u011F\u0131 i\xE7in yandan bakan radar zor g\xF6r\xFCr.",[0,0,-.4]],["S\u0131rttaki hava giri\u015Fi","A\u015Fa\u011F\u0131dan g\xF6r\xFCnmez","Motorun hava giri\u015Fi s\u0131rtta oldu\u011Fu i\xE7in yerdeki radar motorun fan\u0131n\u0131 g\xF6remez.",[0,.55,1.2]],["G\xF6vde i\xE7i yuva","Gizli ta\u015F\u0131ma","M\xFChimmat g\xF6vdenin i\xE7indeki yuvada ta\u015F\u0131n\u0131r.","DoorL"],["Arka kenar y\xFCzeyleri","Y\xF6n ve yunuslama","U\xE7a\u011F\u0131n y\xF6n\xFCn\xFC kanad\u0131n arka kenar\u0131ndaki hareketli y\xFCzeyler verir.","ElevL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","28 Aral\u0131k 2023"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 6.500 kg"],["Faydal\u0131 y\xFCk","\u2248 1.200 kg"],["Havada kal\u0131\u015F","\u2248 10 saat"],["Motor","1 turbofan"]]},AKSUNGUR:{alt:"G\xFCnlerce havada kalabilen deniz karakol S\u0130HA\u2019s\u0131",bas:"\u0130ki g\xFCn boyunca denizin \xFCst\xFCnde.",o:[["\u0130ki dizel motor","Az yak\u0131t","Yak\u0131t\u0131 az harcayan iki motor sayesinde hafif y\xFCkle 50 saate kadar havada kalabilir.","PropL"],["Sonar \u015Famand\u0131ras\u0131","Denizalt\u0131 arama","G\xF6vde alt\u0131ndan b\u0131rak\u0131lan \u015Famand\u0131ralar suyun alt\u0131n\u0131 dinler.","SonoL"],["Alt\u0131 istasyon","\u2248 750 kg y\xFCk","Kanat alt\u0131nda ak\u0131ll\u0131 m\xFChimmat, g\xF6zetleme podu ya da \u015Famand\u0131ra ta\u015F\u0131r.","Mam1L"],["24 metre kanat","Uzun ve ince","Uzun ince kanat az s\xFCrt\xFCnme yarat\u0131r; uzun s\xFCre havada kalman\u0131n s\u0131rr\u0131 budur.","AilL"]],tb:[["\xDCretici","TUSA\u015E"],["\u0130lk u\xE7u\u015F","20 Mart 2019"],["M\xFCrettebat","Yok (insans\u0131z)"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"],["Uzunluk","\u2248 11,6 m"],["Azami kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","\u2248 3.300 kg"],["Faydal\u0131 y\xFCk","\u2248 750 kg"],["Havada kal\u0131\u015F","50 saate kadar"]]}};var Ie=i=>document.querySelector(i),ml=i=>[...document.querySelectorAll(i)],un=new URLSearchParams(location.search),Vn=un.has("p")?+un.get("p"):null,vi=matchMedia("(max-width:820px),(pointer:coarse)").matches,wa=matchMedia("(prefers-reduced-motion:reduce)").matches,Wn=["F16",...gi],kr=["F-16",...hl.map(i=>i.t.replace("BAYRAKTAR ",""))],Fd=[Nd,...hl],dl=i=>i.toLowerCase(),Bd=()=>{let i=location.hash.slice(1).toLowerCase();return Wn.find(e=>dl(e)===i)||null},qt=un.has("site")?un.get("site"):Bd(),Fh=i=>{let e=document.createElement("div");e.style.cssText="position:fixed;top:0;width:0;height:100"+i,document.body.append(e);let t=e.offsetHeight;return e.remove(),t||innerHeight},pl=17.9,Hd=pl+.9,Gd=()=>qt==="F16"?Hd:qt?at.END:0,Gi=innerHeight,ul=()=>{Gi=vi?Fh("svh"):innerHeight;let i=Gd();Ie("#track").style.height=qt?vi?(i+1)*Gi+(Fh("lvh")-Gi)+"px":(i+1)*100+"vh":"0px"};ul();"scrollRestoration"in history&&(history.scrollRestoration="manual");var Vd=(i,e,t)=>{i.innerHTML=e.map((n,s)=>`<button type="button" aria-pressed="${!s}">${n.t}</button>`).join(""),[...i.children].forEach((n,s)=>n.onclick=()=>t(s))},Ca=(i,e)=>[...i.children].forEach((t,n)=>t.setAttribute("aria-pressed",e===n));function Wd(i){let e=zh[i];Ca(Ie("#armTabs"),i),Ie("#armBody").innerHTML=`<div><h3>${e.n}</h3><p class="kick">${e.k}</p><p>${e.d}</p></div><dl>${e.s.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join("")}</dl>`}Vd(Ie("#armTabs"),zh,Wd);Wd(0);var kd=-1;function Xd(i){if(i===kd)return;kd=i;let e=cl[i];Ca(Ie("#engTabs"),i),Ie("#engBody").innerHTML=`<div class="row"><h3>${e.n}</h3><span>${e.b}</span></div><p>${e.d}</p>`,ml("#spots .spot").forEach((t,n)=>t.classList.toggle("on",n===i))}var qd=[12.45,13.1,13.85,14.6];Ie("#spots").innerHTML=cl.map(i=>`<button class="spot" type="button" aria-label="${i.n}"><i></i><b>${i.t}</b></button>`).join("");var Is=i=>scrollTo({top:i*Gi,behavior:wa?"auto":"smooth"});Vd(Ie("#engTabs"),cl,i=>Is(qd[i]));ml("#spots .spot").forEach((i,e)=>i.onclick=()=>Is(qd[e]));Xd(0);var Hh=[["Tanks","2 yak\u0131t tank\u0131",2660],["Bombs","2 JDAM",1850],["Stores","4 hava-hava f\xFCzesi",490]],fl={Tanks:1,Bombs:1,Stores:1},Yd=()=>{};Ie("#loadBtns").innerHTML=Hh.map(i=>`<button type="button" aria-pressed="true">${i[1]}</button>`).join("");function Kd(){let i=11920+Hh.reduce((t,n)=>t+(fl[n[0]]?n[2]:0),0),e=131e3/(i*9.81);Ie("#loadKg").textContent=i.toLocaleString("tr-TR")+" kg",Ie("#loadTw").textContent=e.toFixed(2).replace(".",","),Ie("#loadBar").style.transform=`scaleX(${e/1.3})`,Ie("#loadTip").textContent=e>=1?"\u0130tki a\u011F\u0131rl\u0131ktan b\xFCy\xFCk: dikey t\u0131rman\u0131rken bile h\u0131zlanabilir.":e>.85?"Dengeli y\xFCk: \xE7evik ama dikey t\u0131rman\u0131\u015Fta h\u0131z kaybeder.":"A\u011F\u0131r y\xFCk: menzil ve vuru\u015F g\xFCc\xFC var, \xE7eviklik azald\u0131."}[...Ie("#loadBtns").children].forEach((i,e)=>i.onclick=()=>{let t=Hh[e][0];fl[t]^=1,i.setAttribute("aria-pressed",!!fl[t]),Yd(t,!!fl[t]),Kd()});Kd();var h1=["Normal","Gece g\xF6r\xFC\u015F\xFC","Termal"],xi=+(un.get("m")||0),Gh=i=>{xi=i%3,Ie("#mode span").textContent=h1[xi],document.body.dataset.mode=xi};Ie("#mode").onclick=()=>Gh(xi+1);Gh(xi);var Oh={hero:Ie("#hero").innerHTML,card:Ie("#card").innerHTML,turn:Ie("#turn").innerHTML},u1=i=>`<dl class="nums">${i.map(e=>`<div><dd>${e[1]}</dd><dt>${e[0]}</dt></div>`).join("")}</dl>`,f1={F16:"\u2019y\u0131",KAAN:"\u2019\u0131",HURJET:"\u2019i",HURKUS:"\u2019u",KIZILELMA:"\u2019y\u0131",AKINCI:"\u2019y\u0131",TB2:"\u2019yi",ANKA3:"\u2019\xFC",AKSUNGUR:"\u2019u"},zd=i=>kr[Wn.indexOf(i)]+f1[i],Vi=[],Ra=[],Bh=-1;function Od(){let i=qt,e=Wn.indexOf(i);document.body.dataset.site=i?dl(i):"",document.body.classList.toggle("secimde",!i),Ie("#logoAd").textContent=i?kr[e]==="F-16"?"F-16 VIPER":kr[e]:"HANGAR",document.title=i?(i==="F16"?"F-16 Viper":Fd[e].t)+" \xB7 Hangar":"Hangar \xB7 U\xE7a\u011F\u0131n\u0131 se\xE7";for(let t of ml(".pan"))t.style.opacity=0,t.style.visibility="hidden";if(i==="F16"||!i)Ie("#hero").innerHTML=Oh.hero,Ie("#card").innerHTML=Oh.card,Ie("#turn").innerHTML=Oh.turn,Vi=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m ve bi\xE7im",2.5],[4.55,"G\xF6rev u\xE7u\u015Fu",5.2],[7.8,"M\xFChimmat",9.1],[9.95,"G\xF6rev ve m\xFCrettebat",11],[12,"M\xFChendislik",12.45],[15,"Teknik \xF6zellikler",16.4],[pl,"S\u0131ra sende",Hd]],Ra=[["#card",2,3],["#arms",8.45,9.85],["#crew",10.15,11.85],["#load2",10.15,11.85],["#eng",12.1,14.95],["#specs",15.45,17],["#turn",pl+.12,99]];else{let t=hl[e-1],n=Ur[i];Ie("#hero").innerHTML=`<p class="mono">${t.k}</p><h1>${t.t.replace("BAYRAKTAR ","")}</h1><p>${n.alt}</p>`,Ie("#card").innerHTML=`<p class="mono">01 \u2014 Tasar\u0131m</p><h2>${n.bas}</h2><p>${t.d}</p>${u1(t.s)}`,Ie("#tkEngTabs").innerHTML=n.o.map((s,r)=>`<button type="button">${String(r+1).padStart(2,"0")}</button>`).join(""),[...Ie("#tkEngTabs").children].forEach((s,r)=>s.onclick=()=>Is(at.muh+.45+r*.7)),Ie("#tkSpots").innerHTML=n.o.map((s,r)=>`<button class="spot" type="button" aria-label="${s[0]}"><i></i><b>${String(r+1).padStart(2,"0")}</b></button>`).join(""),[...Ie("#tkSpots").children].forEach((s,r)=>s.onclick=()=>Is(at.muh+.45+r*.7)),Bh=-1,Ie("#tkSpH").textContent="Rakamlarla "+t.t.replace("BAYRAKTAR ",""),Ie("#tkSpDl").innerHTML=n.tb.map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join(""),Ie("#turn").innerHTML=`<h2>S\u0131ra sende.</h2><p>${zd(i)} g\xFCn bat\u0131m\u0131nda dar bir vadide u\xE7ur: 14 kap\u0131, tonoz ve takla serbest.</p><div class="btns"><button class="goFly big" type="button">${zd(i)} u\xE7ur</button><button class="goSec" type="button">Ba\u015Fka u\xE7ak se\xE7</button><button class="goTop" type="button">Ba\u015Ftan izle</button></div>`,Vi=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m",1.75],[at.g0-.2,"G\xF6rev u\xE7u\u015Fu",at.g0+.35],[at.muh,"M\xFChendislik",at.muh+.45],[at.ozl,"\xD6zellikler",at.ozl+.6],[at.son,"S\u0131ra sende",at.END]],Ra=[["#card",1.2,2.4],["#tkGor",at.g0+.08,at.g1-.08],["#tkEng",at.muh+.15,at.ozl-.05],["#tkSpecs",at.ozl+.15,at.son-.05],["#turn",at.son+.15,99]]}Ra=Ra.map(([t,n,s])=>({el:Ie(t),a:n,b:s})),Ie("#nav").innerHTML=Vi.map(t=>`<button type="button" aria-label="${t[1]}"><span>${t[1]}</span></button>`).join(""),[...Ie("#nav").children].forEach((t,n)=>t.onclick=()=>Is(Vi[n][2]))}function d1(i){if(i===Bh)return;Bh=i;let e=Ur[qt];if(!e)return;Ca(Ie("#tkEngTabs"),i);let t=e.o[Math.max(0,i)];Ie("#tkEngBody").innerHTML=`<div class="row"><h3>${t[0]}</h3><span>${t[1]}</span></div><p>${t[2]}</p>`,[...Ie("#tkSpots").children].forEach((n,s)=>n.classList.toggle("on",s===i))}var Sn=Math.max(0,Wn.indexOf((()=>{try{return localStorage.getItem("site")}catch{}})()||"F16"));Ie("#seList").innerHTML=kr.map(i=>`<button type="button">${i}</button>`).join("");function Vh(){let i=Fd[Sn];Ca(Ie("#seList"),Sn),Ie("#seNo").textContent=`${Sn+1} / ${Wn.length}`,Ie("#seAd").textContent=i.t.replace("BAYRAKTAR ",""),Ie("#seKick").textContent=i.k,Ie("#seNums").innerHTML=i.s.map(n=>`<div><dd>${n[1]}</dd><dt>${n[0]}</dt></div>`).join(""),Ie("#seGo").textContent=kr[Sn]+" sitesini a\xE7";let e=Ie("#seList"),t=e.children[Sn];e.scrollTo({left:t.offsetLeft-e.clientWidth/2+t.clientWidth/2,behavior:"smooth"})}var Nr=i=>{Sn=(Sn+i+Wn.length)%Wn.length,Vh()};[...Ie("#seList").children].forEach((i,e)=>i.onclick=()=>{Sn=e,Vh()});Ie("#seL").onclick=()=>Nr(-1);Ie("#seR").onclick=()=>Nr(1);Vh();async function p1(){let i=new oa({canvas:Ie("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Vn!==null});i.toneMapping=bi,i.shadowMap.enabled=!0,i.shadowMap.type=Gc;let e=O=>Ie("#bar").style.transform=`scaleX(${O})`,t=()=>new Promise(O=>setTimeout(O,0));await _d(vi,O=>e(O*.6));let n=new Rn;n.background=new qe("#0b0d11");let s=(O,fe,Re,Je,Ye,st,Mt)=>{let Pt=new je(new Qt(O,fe),new Dt({color:new qe(st).multiplyScalar(Mt),side:2}));Pt.position.set(Re,Je,Ye),Pt.lookAt(0,0,0),n.add(Pt)};s(16,3,0,11,.01,"#fff1da",7),s(3,16,-11,5,3,"#ffd9a6",4),s(18,2.2,3,3,13,"#bcd0ff",2.6),s(18,2.2,-3,4,-13,"#ffcf98",3.2),s(30,30,0,-12,.01,"#2a2622",1);let r=new xr(i).fromScene(n,.03).texture,a={},o={studio:Ed,runway:Md,strike:bd,hangar:Sd,filo:Ud},l=O=>{if(!a[O]){let fe=a[O]=o[O](vi);fe.scene.environment=r,u(fe.scene)}return a[O]},c={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},h=new Set,u=O=>O.traverse(fe=>fe.material&&[].concat(fe.material).forEach(Re=>{Re.isMeshStandardMaterial&&(Re.userData.e??=Re.envMapIntensity,h.add(Re))}));un.has("dbg")&&(window.A=a);let f=qt==="F16";(f||Vn!==null)&&(l("studio"),e(.75),await t(),l("runway"),e(.9),await t()),l("filo"),!f&&qt&&await a.filo.load,(Vn!==null||un.has("bench"))&&(l("strike"),l("hangar"),await a.filo.load);let d=i.getContext(),v=d.getExtension("WEBGL_debug_renderer_info"),_=/Intel|UHD|Iris|Vega/i.test(v?d.getParameter(v.UNMASKED_RENDERER_WEBGL):""),p=new il(i,new gn(4,4,{type:Nn,samples:vi||_?2:4})),m=new sl(a.filo.scene,a.filo.camera),M=new Pr(new De(4,4),.42,.62,.9),x=M.setSize.bind(M);M.setSize=(O,fe)=>{let Re=vi||_?.6:.85;x(Math.round(O*Re),Math.round(fe*Re))};let g=new Cr({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new De},uMode:{value:0},uVin:{value:.75},uBul:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;
      vec3 aces(vec3 c){c*=1.12/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);c=clamp(c,0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      vec3 T(vec2 q){return aces(texture2D(tDiffuse,q).rgb);}
      uniform float uT,uFade,uFlash,uMode,uVin,uBul;uniform vec2 uPx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
      float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+1.),f.x),f.y);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0.);
      c=T(v);vec3 a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y));
      vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.30,lo*.92,hi*1.06); // kenar ta\u015F\u0131rmadan keskinle\u015Ftir
      if(uBul>.001){ // bulutun i\xE7inden ge\xE7i\u015F: kenarlardan kapan\u0131r, merkeze do\u011Fru akar
       vec2 q=d*vec2(uPx.y/uPx.x,1.);float r=length(q);vec2 o=q/max(r,.001);float z=log(r+.04)*1.6-uT*1.9;
       vec2 s=o*2.2+vec2(z,z*.63);float n=vn(s)*.5+vn(s*2.1+3.)*.27+vn(s*4.3+7.)*.15+vn(s*8.7)*.08;
       float m=smoothstep(.42,.74,n*.75+uBul*1.25+r*.45-.62);m=max(m,smoothstep(.82,1.,uBul));
       c=mix(c,vec3(.80,.83,.88)*(.82+.3*n)+vec3(.06,.04,.0)*(1.-r),m);}
      c*=1.-smoothstep(.25,1.05,dot(d,d)*2.2)*uVin;c+=(h(v*700.)-.5)*.014;
      if(uMode>.5){float l=dot(c,vec3(.3,.59,.11));vec2 q=d*vec2(1.,.62);
       if(uMode>2.5){l=pow(clamp(l*1.15,0.,1.),.8);l+=(h(v*500.)-.5)*.05;l*=.97+.03*sin(v.y*700.);c=vec3(l);}
       else if(uMode<1.5){l=pow(clamp(l*1.5,0.,1.),.62);l+=(h(v*500.)-.5)*.13;l*=.93+.07*sin(v.y*900.);c=mix(vec3(0.,.05,.02),vec3(.42,1.,.50),l)*(1.-smoothstep(.36,.60,length(q)));}
       else{l=pow(clamp(l*1.25,0.,1.),.72);c=mix(vec3(.02,.0,.10),vec3(.42,.0,.55),smoothstep(0.,.30,l));c=mix(c,vec3(.95,.25,.12),smoothstep(.25,.55,l));c=mix(c,vec3(1.,.78,.12),smoothstep(.5,.78,l));c=mix(c,vec3(1.,1.,.92),smoothstep(.78,1.,l));}}
      c=mix(c,vec3(1.,.86,.62),uFlash);gl_FragColor=vec4(c*(1.-uFade),1.);}`});p.addPass(m),p.addPass(M),g.material.toneMapped=!1,p.addPass(g);let R=1,C=1,I=Math.min(devicePixelRatio,2),$=Math.min(I,1)*.85,S=()=>{R=innerWidth,C=vi?Fh("lvh"):innerHeight,i.setPixelRatio(I),i.setSize(R,C,!1),p.setPixelRatio(I),p.setSize(R,C),g.uniforms.uPx.value.set(1/(R*I),1/(C*I))};S(),addEventListener("resize",()=>{if(vi&&innerWidth===R)return;let O=scrollY/Gi;ul(),S(),vi&&scrollTo({top:O*Gi,behavior:"instant"})});let A=Vn??scrollY/Gi,V=performance.now(),J=V,re="",k=Vn!==null||A>.3||wa?9:-.3,H=0,se=0,pe=0,he=-1,Z="",z=0,T=Sn,Y=0,F=null,G=!1;un.has("intro")&&(k=+un.get("intro"));let te=O=>qt!=="F16"?"filo":O<.85?"studio":O<4.55?"runway":O<9.95?"strike":O<12?"hangar":"studio",ge=(O,fe=.22,Re=.28)=>A<O?Me(ie(A,O-fe,O)):1-Me(ie(A,O,O+Re)),j=(O,fe=!0)=>{let Re=()=>{qt=O;try{O&&localStorage.setItem("site",O)}catch{}location.hash!==(O?"#"+dl(O):"")&&history.pushState(null,"",O?"#"+dl(O):location.pathname+location.search),Od(),ul(),scrollTo({top:0,behavior:"instant"}),A=0,k=wa?9:-.3,O==="F16"&&(l("studio"),l("runway")),Z="",V=performance.now()};if(!fe||wa){Re();return}F=Re};addEventListener("popstate",()=>{let O=Bd();O!==qt&&j(O)});let B=O=>{let fe=new Set;return O.traverse(Re=>Re.material&&[].concat(Re.material).forEach(Je=>{for(let Ye of["map","bumpMap"])Je[Ye]?.image&&fe.add(Je[Ye])})),fe},xe=new Set,Ce=new gn(48,32,{type:Nn,samples:vi||_?2:4}),be={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],filo:[()=>a.filo.secim(0,0,1.8,0),...gi.map(O=>()=>a.filo.site(O,1,0,1.8,9,Ur[O].o)),...Array.from({length:32},(O,fe)=>()=>a.filo.kare(fe>>2,((fe&3)+.3)/4,0,1.8)),()=>a.filo.kare(5,(2+2.65)/4,0,1.8),()=>a.filo.kare(3,3.25/4,0,1.8)]},q=(O,fe,Re,Je)=>O.update(fe,Re,Je)||0,ae=async(O,fe)=>{let Re=l(O);if(Re.load&&await Re.load,await fe(),Re.prep)for(let Ye=0;Ye<8;Ye++)Re.prep(Ye),await fe();i.setRenderTarget(p.renderTarget1);let Je=i.compileAsync(Re.scene,Re.camera);i.setRenderTarget(null),await Promise.race([Je.catch(()=>{}),new Promise(Ye=>setTimeout(Ye,1500))]);for(let Ye of B(Re.scene))xe.has(Ye)||(xe.add(Ye),i.initTexture(Ye),await fe());for(let Ye of be[O]){if(G)break;(re!==O||O==="filo"||Vn!==null||!document.body.classList.contains("ready"))&&(typeof Ye=="function"?Ye():q(Re,Ye,0,1.8),Re.camera.updateMatrixWorld(),i.setRenderTarget(Ce),i.render(Re.scene,Re.camera),i.setRenderTarget(null),O==="filo"&&Re.yenile()),await fe()}};Vn===null&&!un.has("fly")&&f&&await Promise.race([(async()=>{await ae("studio",t),await ae("runway",t)})().catch(console.warn),new Promise(O=>setTimeout(O,4e3))]),e(1);let Ae=()=>new Promise(O=>window.requestIdleCallback?requestIdleCallback(()=>O(),{timeout:400}):setTimeout(O,60));Vn===null&&setTimeout(async()=>{for(let O of f?["strike","hangar","filo"]:["filo","studio","runway","strike","hangar"])await ae(O,Ae).catch(console.warn);Ce.dispose()},2600);let Se=()=>{if(Vn===null||++z<=3)return!1;let O=Ie("#c"),fe=new Image;return fe.src=O.toDataURL("image/jpeg",.95),fe.style.cssText="position:fixed;inset:0;width:100vw;height:100vh",Ie("#load").remove(),O.replaceWith(fe),!0},ce=I,Pe={},ke=O=>{Math.abs(O-I)>.01&&(I=O,S())},P=O=>{if(!(O>.09||document.hidden)&&(H+=O,++se===20)){let fe=H/se*1e3;fe>20.5&&I>$?(++pe>1||fe>28)&&(Pe[re]=Math.max($,I*(fe>28?.78:.88)),ke(Pe[re]),pe=0):pe=0,H=se=0}},E=O=>{Pe[re]&&!Pe[O]&&(Pe[O]=Math.min(ce,Pe[re]*1.15)),re=O,H=se=pe=0,ke(Pe[O]??ce)};Yd=(O,fe)=>a.hangar?.setLoad(O,fe);let ne=Ie("#hud"),Ee=ne.getContext("2d"),_e={},Q=null,Fe=0,Le=()=>{let O=Q.st,fe=(Ye,st)=>(_e[Ye]?1:0)-(_e[st]?1:0),Re=fe("ArrowRight","ArrowLeft")+fe("KeyD","KeyA"),Je=fe("ArrowUp","ArrowDown")+fe("KeyW","KeyS");(Re||Je||Le.key)&&(O.ix=Rt(Re,-1,1),O.iy=Rt(Je,-1,1),Le.key=!!(Re||Je)),O.iz=fe("KeyE","KeyQ"),O.ab=!!(_e.ShiftLeft||_e.ShiftRight||_e.Space||Le.ab)},Ve=(()=>{try{return localStorage.getItem("ucak")||"F16"}catch{return"F16"}})(),We=()=>Ve==="F16"?"f16-en-iyi":"en-iyi-"+Ve,Ze=()=>{try{return+localStorage.getItem(We())||0}catch{return 0}},we=O=>O.toFixed(1).replace(".",",")+" sn",lt=(O,fe,Re)=>{Ie("#flyMsg h2").textContent=O,Ie("#flyMsg .say").textContent=fe,Ie("#flyGo").textContent=Re,Ie("#flyBest").textContent=Ze()?"En iyi skorun: "+we(Ze()):"",Ie("#flyMsg").hidden=!1};Ie("#flyPick").innerHTML=kr.map(O=>`<button type="button">${O}</button>`).join("");let Xe=async O=>{Ve=O;try{localStorage.setItem("ucak",O)}catch{}if(Ca(Ie("#flyPick"),Wn.indexOf(O)),O==="F16")Q.ucak("F16");else{let fe=l("filo");Ie("#flyGo").disabled=!0,await fe.load,Q.ucak(O,fe.ucak(O)),u(Q.scene),h.forEach(Re=>Re.envMapIntensity=Re.userData.e*c.flight),Ie("#flyGo").disabled=!1}document.body.classList.toggle("noab",!Q.tip().ab),Ie("#flyBest").textContent=Ze()?"En iyi skorun: "+we(Ze()):"",Q.reset(),Q.st.mode="hazir"};[...Ie("#flyPick").children].forEach((O,fe)=>O.onclick=()=>{Xe(Wn[fe]),O.blur()});let et=O=>{typeof O!="string"&&(O=qt||Wn[Sn]),Q||(Q=Id(vi,r),Q.scene.environment=r,a.flight=Q,u(Q.scene),Q.cockpit.load.then(()=>{u(Q.scene);let fe=Q.cockpit.G;fe.position.copy(Q.camera.position),fe.visible=!0,i.setRenderTarget(Ce),i.render(Q.scene,Q.camera),i.setRenderTarget(null),fe.visible=!1}),Q.onEnd=fe=>setTimeout(()=>{if(!G)return;let Re=Q.st,Je=Q.n-Re.hit,Ye=Re.time+Je*5;if(fe){let st=Ze(),Mt=!st||Ye<st;if(Mt)try{localStorage.setItem(We(),Ye)}catch{}lt(Mt?"Yeni rekor!":"Parkur bitti",`${Re.hit}/${Q.n} kap\u0131, skor ${we(Ye)}`+(Je?" (ka\xE7an her kap\u0131 +5 sn).":".")+(Re.figur?` ${Re.figur} fig\xFCr yapt\u0131n.`:""),"Tekrar u\xE7")}else lt("U\xE7a\u011F\u0131 kaybettin",Re.vrille?"U\xE7ak viteye girdi ve toparlanamad\u0131. Kumanday\u0131 b\u0131rak, burnu a\u015Fa\u011F\u0131 ver, gaz\u0131 a\xE7.":`${Re.hit} kap\u0131 ge\xE7tin. Vadide al\xE7al ama yere yakla\u015F\u0131nca burnu kald\u0131r.`,"Tekrar dene")},fe?700:1400)),G=!0,document.body.classList.add("flying"),Q.st.mode="hazir",Q.reset(),Q.st.mode="hazir",lt("Vadi parkuru",`U\xE7a\u011F\u0131n\u0131 se\xE7. ${Q.n} kap\u0131dan ge\xE7, yere \xE7arpma, en k\u0131sa s\xFCrede bitir.`,"Kalk\u0131\u015F"),Xe(O),Ie("#flyGo").focus()},$e=()=>{a.filo?.yenile?.(),G=!1,Fe=0,document.body.classList.remove("flying","dead"),Ie("#flyMsg").hidden=!0,V=performance.now()};document.addEventListener("click",O=>{let fe=O.target.closest(".goFly,.goSec,.goTop");fe&&(fe.classList.contains("goFly")?et():fe.classList.contains("goSec")?j(null):Is(0))}),Ie("#seGo").onclick=()=>j(Wn[Sn]),Ie("#seFly").onclick=()=>et(Wn[Sn]),Ie("#flyExit").onclick=$e,Ie("#flyGo").onclick=()=>{Q.reset(),Ie("#flyMsg").hidden=!0,Ie("#flyGo").blur()},Ie("#flyView").onclick=O=>{Q.toggleView(),O.currentTarget.blur()};for(let[O,fe]of[["#flyRoll","tonoz"],["#flyLoop","takla"]])Ie(O).onpointerdown=Re=>{Re.preventDefault(),Re.stopPropagation(),Q?.figur(fe)};addEventListener("keydown",O=>{if(O.code==="KeyV"&&!O.repeat&&Gh(xi+1),!G){qt||(O.code==="ArrowRight"?(Nr(1),O.preventDefault()):O.code==="ArrowLeft"?(Nr(-1),O.preventDefault()):O.code==="Enter"&&!O.target.closest("button")&&j(Wn[Sn]));return}if(O.code==="Escape")return $e();O.code==="KeyC"&&!O.repeat&&Q.toggleView(),O.code==="KeyR"&&!O.repeat&&Q.figur("tonoz"),O.code==="KeyT"&&!O.repeat&&Q.figur("takla"),_e[O.code]=!0,Ie("#flyMsg").hidden&&/Arrow|Space/.test(O.code)&&O.preventDefault()}),addEventListener("keyup",O=>_e[O.code]=!1),addEventListener("blur",()=>{for(let O in _e)_e[O]=!1});let Be=0,tt=null;addEventListener("wheel",O=>{if(qt||G)return;let fe=performance.now();fe-Be<450||Math.abs(O.deltaY)+Math.abs(O.deltaX)<8||(Be=fe,Nr((Math.abs(O.deltaX)>Math.abs(O.deltaY)?O.deltaX:O.deltaY)>0?1:-1))},{passive:!0}),addEventListener("pointerdown",O=>{tt=!qt&&!G&&!O.target.closest("button")?O.clientX:null}),addEventListener("pointerup",O=>{if(tt===null)return;let fe=O.clientX-tt;tt=null,Math.abs(fe)>45&&Nr(fe<0?1:-1)});let dt=0,Et=0,nt=Ie("#fly");nt.addEventListener("pointerdown",O=>{O.pointerType!=="mouse"&&!O.target.closest("button")&&(dt=O.clientX,Et=O.clientY)}),nt.addEventListener("pointermove",O=>{if(!Q||Le.key||O.target.closest("button"))return;let fe=Math.min(R,C),Re=Q.st,Je=Ye=>Math.sign(Ye)*Math.pow(Math.min(1,Math.abs(Ye)),1.35);O.pointerType==="mouse"?(Re.ix=Je((O.clientX-R/2)/(fe*.48)),Re.iy=Je(-(O.clientY-C/2)/(fe*.44))):(Re.ix=Je((O.clientX-dt)/(fe*.28)),Re.iy=Je(-(O.clientY-Et)/(fe*.28)))}),nt.addEventListener("pointerup",O=>{Q&&O.pointerType!=="mouse"&&!O.target.closest("button")&&(Q.st.ix=Q.st.iy=0)}),nt.addEventListener("wheel",O=>{Q.st.thr=Rt(Q.st.thr-O.deltaY*6e-4),O.preventDefault()},{passive:!1});let Ue=Ie("#flyAb");Ue.onpointerdown=O=>{Le.ab=!0,Ue.setPointerCapture(O.pointerId)},Ue.onpointerup=Ue.onpointercancel=()=>Le.ab=!1;let W=()=>{let O=Math.min(devicePixelRatio,2);(ne.width!==R*O|0||ne.height!==C*O|0)&&(ne.width=R*O|0,ne.height=C*O|0),Ee.setTransform(O,0,0,O,0,0)},He=(O,fe)=>{let Re=Q.st,Je=R/C;re!=="flight"&&(E("flight"),h.forEach(Mt=>Mt.envMapIntensity=Mt.userData.e*c.flight),m.scene=Q.scene,m.camera=Q.camera),Le(),Q.update(O,fe,Je),Q.camera.aspect=Je,Q.camera.updateProjectionMatrix(),Q.camera.updateMatrixWorld(),ba.uH.value=C*I*.5/Math.tan(Q.camera.fov*Math.PI/360);let Ye=g.uniforms,st=Re.gk||0;Ye.uT.value=fe%10,Ye.uFlash.value=0,Ye.uBul.value=0,Ye.uVin.value=.75+st*.9,Fe=Re.mode==="carpti"?Math.min(1,Fe+O/.09):Math.max(0,Fe-O/.6),Ye.uFade.value=Math.max(Fe,st*.35),document.body.classList.toggle("dead",Re.mode==="carpti"),Ye.uMode.value=xi,M.strength=.28,p.render(),W(),Dd(Ee,R,C,Q,xi>0),Ie("#flyNum").textContent=Re.mode==="sayim"?Math.ceil(Re.count):"",Ie("#flyStat").textContent=`${Re.hit}/${Q.n} kap\u0131 \xB7 ${we(Re.time)}`,Ie("#flyUyari").textContent=Re.mode==="ucus"&&Re.uyari||""},ze=()=>{let O=performance.now(),fe=Math.min(.1,(O-V)/1e3);V=O;let Re=Vn!==null?+(un.get("t")||3):(O-J)/1e3;if(G)return He(Vn!==null?.016:fe,Re),Se()?void 0:(P(fe),requestAnimationFrame(ze));F?(Y=Math.min(1,Y+fe/.3),Y>=1&&(F(),F=null)):Y=Math.max(0,Y-fe/.5);let Je=g.uniforms,Ye=R/C,st=0;if(Je.uT.value=Re%10,!qt){let Te=l("filo");re!=="filo"&&(E("filo"),h.forEach(fn=>fn.envMapIntensity=fn.userData.e*c.filo),m.scene=Te.scene,m.camera=Te.camera);let Gt=Sn-T;return T+=Gt*(1-Math.exp(-fe*5)),Math.abs(Gt)<.001&&(T=Sn),Te.camera.userData.pr=I,Te.secim(T,Re,Ye,fe),Te.camera.aspect=Ye,Te.camera.updateProjectionMatrix(),Te.camera.updateMatrixWorld(),ba.uH.value=C*I*.5/Math.tan(Te.camera.fov*Math.PI/360),k<9&&(k+=fe/2.3),Je.uFlash.value=0,Je.uMode.value=xi,Je.uBul.value=0,Je.uVin.value=.85,Je.uFade.value=Math.max(Y,1-Me(Rt(k*1.6))),M.strength=.3,p.render(),Ie("#seWait").textContent=Sn>0&&!Te.ready?"U\xE7aklar y\xFCkleniyor\u2026":"",Ie("#seGo").disabled=Sn>0&&!Te.ready,Se()?void 0:(P(fe),requestAnimationFrame(ze))}let Mt=Gd(),Pt=Vn??Rt(scrollY/Gi,0,Mt);A+=(Pt-A)*(wa?1:1-Math.exp(-fe*6)),Math.abs(Pt-A)<4e-4&&(A=Pt),k<9&&!un.has("intro")&&(k+=fe/2.3);let Jt=te(A),Tt=l(Jt),vn=qt==="F16",kn=vn?A<.85:A<1;Jt!==re&&(E(Jt),h.forEach(Te=>Te.envMapIntensity=Te.userData.e*c[Jt]),m.scene=Tt.scene,m.camera=Tt.camera),Tt.camera.userData.pr=I,vn?kn?(Tt.intro(Rt(k),Ye),Tt.jet.show(k<1)):(Tt.jet&&Tt.jet.show(!0),st=q(Tt,A,Re,Ye)):Tt.ready&&(st=Tt.site(qt,A,Re,Ye,k,Ur[qt].o)),Tt.camera.aspect=Ye,Tt.camera.updateProjectionMatrix(),Tt.camera.updateMatrixWorld(),ba.uH.value=C*I*.5/Math.tan(Tt.camera.fov*Math.PI/360);let si=!vn&&Tt.yer==="gorev";Je.uFlash.value=st*.85,Je.uMode.value=si&&Tt.mode&&!xi?Tt.mode:xi,Je.uBul.value=vn?0:Tt.bulut||0,Je.uFade.value=Math.max(Y,vn?Math.max(ge(pl,.01,.2),ge(.85,.35,.35),ge(4.55),ge(9.95),ge(12,.2,.2),ge(15,.2,.2)):Tt.ready?Tt.fade:1,!vn&&k<0?1:0),Je.uVin.value=si?.4:.75,M.strength=vn?Jt==="hangar"?.1:kn?.25:.36:si?qt==="ANKA3"||qt==="KAAN"?.36:.18:.3,p.render();let rn=kn&&k>(vn?1:.55)?1-Me(ie(A,.15,.6)):0,Lt=Ie("#hero");Lt.style.opacity=rn,Lt.style.visibility=rn>0?"visible":"hidden",Lt.classList.toggle("in",k>(vn?1.05:.6));for(let Te of Ra){let Gt=rl(A,Te.a,Te.b,.22);Te.el.style.opacity=Gt,Te.el.style.visibility=Gt>.01?"visible":"hidden",Te.el.style.setProperty("--y",(1-Gt)*(A<(Te.a+Te.b)/2?26:-26)+"px")}if(vn){Xd(A<12.75?0:A<13.45?1:A<14.2?2:3);let Te=rl(A,12.35,14.9,.2);Ie("#spots").style.opacity=Te,Ie("#spots").style.visibility=Te>.01?"visible":"hidden",Te>.01&&ml("#spots .spot").forEach((Gt,fn)=>{let[L,ee]=a.studio.project(fn,R,C);Gt.style.transform=`translate(${L}px,${ee}px)`,Gt.classList.toggle("off",!a.studio.facing(fn))}),Ie("#hedef").style.opacity=0}else{si&&(Ie("#tkSah").textContent=Tt.sah,Ie("#tkHud").textContent=Tt.hud),Ie("#hedef").style.opacity=si&&Tt.kilit||0,Ie("#hedef").classList.toggle("on",si&&(Tt.kilit||0)>.95),Tt.hs>=0&&d1(Tt.hs);let Te=rl(A,at.muh+.1,at.ozl-.05,.2),Gt=Ie("#tkSpots");Gt.style.opacity=Te,Gt.style.visibility=Te>.01?"visible":"hidden",Te>.01&&Tt.ready&&[...Gt.children].forEach((fn,L)=>{let[ee,le,ue]=Tt.nokta(qt,L,R,C);fn.style.transform=`translate(${ee}px,${le}px)`,fn.classList.toggle("off",!ue)})}let xn=0;if(Vi.forEach((Te,Gt)=>{A>=Te[0]&&(xn=Gt)}),xn+""!==Z&&(Z=xn+"",he=xn,[...Ie("#nav").children].forEach((Te,Gt)=>Te.setAttribute("aria-current",Gt===xn)),Ie("#next").textContent=xn===0?"A\u015Fa\u011F\u0131 kayd\u0131r":xn<Vi.length-1?Vi[xn+1][1]:"Ba\u015Fa d\xF6n"),Ie("#foot").style.opacity=k>1.3||A>.5?1:0,un.has("bench")){let Te=new Uint8Array(4);d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,Te);let Gt=performance.now();for(let fn=0;fn<30;fn++)vn?q(Tt,A,Re+fn/60,Ye):Tt.site(qt,A,Re+fn/60,Ye,9,Ur[qt].o),p.render(),d.readPixels(0,0,1,1,d.RGBA,d.UNSIGNED_BYTE,Te);window.BENCH=["p="+A,((performance.now()-Gt)/30).toFixed(1)+"ms",i.info.render.calls,R+"x"+C+"@"+I,d.getParameter(d.RENDERER)];return}Se()||(P(fe),requestAnimationFrame(ze))};Ie("#foot").onclick=()=>Is(he<Vi.length-1?Vi[he+1][2]:0),Ie("#logo").onclick=O=>{O.preventDefault(),qt&&j(null)},Od(),ul(),qt&&scrollTo({top:(Vn??0)*Gi,behavior:"instant"}),document.body.classList.add("ready"),V=performance.now(),!(un.has("fly")&&(et(un.get("ucak")||void 0),window.FL=Q,+un.get("fly")>0&&(Q.debug(+un.get("fly")),un.has("v")&&(Q.toggleView(),Q.cockpit.load.then(()=>{z=0,ze()})),Ie("#flyMsg").hidden=!0,un.has("v"))))&&ze()}p1().catch(i=>{console.error(i),Ie("#load").innerHTML="<p>3D sahne a\xE7\u0131lamad\u0131. Siteyi <b>BASLAT.bat</b> ile a\xE7t\u0131\u011F\u0131ndan ve taray\u0131c\u0131nda WebGL\u2019in a\xE7\u0131k oldu\u011Fundan emin ol.</p>"});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
