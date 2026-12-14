var jl="160";var fd=0,lh=1,dd=2;var ef=1,Ql=2,Zn=3,Bn=0,Ft=1,Et=2;var On=0,Ms=1,cn=2,ch=3,hh=4,ec=5,Ni=100,pd=101,md=102,uh=103,fh=104,gd=200,tc=201,xd=202,vd=203,hl=204,dr=205,_d=206,yd=207,Md=208,bd=209,Sd=210,Ed=211,Td=212,Ad=213,wd=214,Rd=0,Cd=1,Pd=2,Mo=3,Ld=4,Id=5,Dd=6,Ud=7,tf=0,Nd=1,Od=2,Fn=0,Fd=1,Bd=2,zd=3,kd=4,Hd=5,Gd=6,dh="attached",Vd="detached",nf=300,Es=301,Ts=302,ul=303,fl=304,ra=306,Qn=1e3,ln=1001,pr=1002,Ct=1003,bo=1004;var rr=1005;var zt=1006,nc=1007;var di=1008;var fi=1009,Wd=1010,Xd=1011,ic=1012,sf=1013,hi=1014,Jn=1015,nn=1016,rf=1017,of=1018,Bi=1020,qd=1021,pn=1023,Yd=1024,Kd=1025,zi=1026,As=1027,Zd=1028,af=1029,$d=1030,lf=1031,cf=1033,wa=33776,Ra=33777,Ca=33778,Pa=33779,ph=35840,mh=35841,gh=35842,xh=35843,hf=36196,vh=37492,_h=37496,yh=37808,Mh=37809,bh=37810,Sh=37811,Eh=37812,Th=37813,Ah=37814,wh=37815,Rh=37816,Ch=37817,Ph=37818,Lh=37819,Ih=37820,Dh=37821,La=36492,Uh=36494,Nh=36495,Jd=36283,Oh=36284,Fh=36285,Bh=36286;var ws=2300,Hi=2301,Ia=2302,zh=2400,kh=2401,Hh=2402,jd=2500;var uf=0,oa=1,Pr=2,ff=3e3,ki=3001,Qd=3200,ep=3201,df=0,tp=1,tn="",ft="srgb",Pt="srgb-linear",sc="display-p3",aa="display-p3-linear",So="linear",vt="srgb",Eo="rec709",To="p3";var Ji=7680;var Gh=519,np=512,ip=513,sp=514,pf=515,rp=516,op=517,ap=518,lp=519,dl=35044;var Vh="300 es",pl=1035,jn=2e3,Ao=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=1234567,or=Math.PI/180,Rs=180/Math.PI;function mn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function rc(i,e){return(i%e+e)%e}function cp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hp(i,e,t){return i!==e?(t-i)/(e-i):0}function ar(i,e,t){return(1-t)*i+t*e}function up(i,e,t,n){return ar(i,e,1-Math.exp(-t*n))}function fp(i,e=1){return e-Math.abs(rc(i,e*2)-e)}function dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gp(i,e){return i+Math.random()*(e-i)}function xp(i){return i*(.5-Math.random())}function vp(i){i!==void 0&&(Wh=i);let e=Wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(i){return i*or}function yp(i){return i*Rs}function ml(i){return(i&i-1)===0&&i!==0}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mf={DEG2RAD:or,RAD2DEG:Rs,generateUUID:mn,clamp:Ot,euclideanModulo:rc,mapLinear:cp,inverseLerp:hp,lerp:ar,damp:up,pingpong:fp,smoothstep:dp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:xp,seededRandom:vp,degToRad:_p,radToDeg:yp,isPowerOfTwo:ml,ceilPowerOfTwo:Mp,floorPowerOfTwo:wo,setQuaternionFromProperEuler:bp,normalize:ut,denormalize:Nn},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],v=s[0],d=s[3],p=s[6],_=s[1],x=s[4],y=s[7],w=s[2],T=s[5],C=s[8];return r[0]=o*v+a*_+l*w,r[3]=o*d+a*x+l*T,r[6]=o*p+a*y+l*C,r[1]=c*v+h*_+u*w,r[4]=c*d+h*x+u*T,r[7]=c*p+h*y+u*C,r[2]=f*v+m*_+g*w,r[5]=f*d+m*x+g*T,r[8]=f*p+m*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Da=new nt;function gf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=mr("canvas");return i.style.display="block",i}var Xh={};function lr(i){i in Xh||(Xh[i]=!0,console.warn(i))}var qh=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yh=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),kr={[Pt]:{transfer:So,primaries:Eo,toReference:i=>i,fromReference:i=>i},[ft]:{transfer:vt,primaries:Eo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[aa]:{transfer:So,primaries:To,toReference:i=>i.applyMatrix3(Yh),fromReference:i=>i.applyMatrix3(qh)},[sc]:{transfer:vt,primaries:To,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Yh),fromReference:i=>i.applyMatrix3(qh).convertLinearToSRGB()}},Ep=new Set([Pt,aa]),at={enabled:!0,_workingColorSpace:Pt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ep.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=kr[e].toReference,s=kr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return kr[i].primaries},getTransfer:function(i){return i===tn?So:kr[i].transfer}};function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,Ro=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ji===void 0&&(ji=mr("canvas")),ji.width=e.width,ji.height=e.height;let n=ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bs(t[n]/255)*255):t[n]=bs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tp=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=mn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ap=0,kt=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=zt,o=di,a=pn,l=fi,c=i.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=mn(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ki?ft:tn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ft?ki:ff}set encoding(e){lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ki?ft:tn}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=nf;kt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],v=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(m+1)/2,w=(p+1)/2,T=(h+f)/4,C=(u+v)/4,B=(g+d)/4;return x>y&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=C/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=B/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=B/r),this.set(n,s,r,t),this}let _=Math.sqrt((d-g)*(d-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+m+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ki?ft:tn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xl=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==m||h!==g){let d=1-a,p=l*f+c*m+h*g+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),T=Math.atan2(w,p*_);d=Math.sin(d*T)/w,a=Math.sin(a*T)/w}let y=a*_;if(l=l*d+f*y,c=c*d+m*y,h=h*d+g*y,u=u*d+v*y,d===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*m-c*f,e[t+1]=l*g+h*f+c*u-a*m,e[t+2]=c*g+h*m+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new P,Kh=new Yt,gn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Gr.subVectors(this.max,Zs),Qi.subVectors(e.a,Zs),es.subVectors(e.b,Zs),ts.subVectors(e.c,Zs),ri.subVectors(es,Qi),oi.subVectors(ts,es),Pi.subVectors(Qi,ts);let t=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Pi.z,Pi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Pi.z,0,-Pi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Pi.y,Pi.x,0];return!Fa(t,Qi,es,ts,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,Qi,es,ts,Gr))?!1:(Vr.crossVectors(ri,oi),t=[Vr.x,Vr.y,Vr.z],Fa(t,Qi,es,ts,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,Hr=new gn,Qi=new P,es=new P,ts=new P,ri=new P,oi=new P,Pi=new P,Zs=new P,Gr=new P,Vr=new P,Li=new P;function Fa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wp=new gn,$s=new P,Ba=new P,hn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Ba)),this.expandByPoint($s.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new P,za=new P,Wr=new P,ai=new P,ka=new P,Xr=new P,Ha=new P,Cs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){za.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(za);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=ai.dot(this.direction),l=-ai.dot(Wr),c=ai.lengthSq(),h=Math.abs(1-o*o),u,f,m,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(za).addScaledVector(Wr,f),m}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){ka.subVectors(t,e),Xr.subVectors(n,e),Ha.crossVectors(ka,Xr);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,e);let l=a*this.direction.dot(Xr.crossVectors(ai,Xr));if(l<0)return null;let c=a*this.direction.dot(ka.cross(ai));if(c<0||l+c>o)return null;let h=-a*ai.dot(Ha);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,m,g,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,m,g,v,d)}set(e,t,n,s,r,o,a,l,c,h,u,f,m,g,v,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=g,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,g=c*h,v=c*u;t[0]=f+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,g=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),li.crossVectors(n,on),li.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),li.crossVectors(n,on)),li.normalize(),qr.crossVectors(on,li),s[0]=li.x,s[4]=qr.x,s[8]=on.x,s[1]=li.y,s[5]=qr.y,s[9]=on.y,s[2]=li.z,s[6]=qr.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],v=n[6],d=n[10],p=n[14],_=n[3],x=n[7],y=n[11],w=n[15],T=s[0],C=s[4],B=s[8],M=s[12],S=s[1],O=s[5],z=s[9],j=s[13],U=s[2],G=s[6],Q=s[10],le=s[14],te=s[3],X=s[7],N=s[11],E=s[15];return r[0]=o*T+a*S+l*U+c*te,r[4]=o*C+a*O+l*G+c*X,r[8]=o*B+a*z+l*Q+c*N,r[12]=o*M+a*j+l*le+c*E,r[1]=h*T+u*S+f*U+m*te,r[5]=h*C+u*O+f*G+m*X,r[9]=h*B+u*z+f*Q+m*N,r[13]=h*M+u*j+f*le+m*E,r[2]=g*T+v*S+d*U+p*te,r[6]=g*C+v*O+d*G+p*X,r[10]=g*B+v*z+d*Q+p*N,r[14]=g*M+v*j+d*le+p*E,r[3]=_*T+x*S+y*U+w*te,r[7]=_*C+x*O+y*G+w*X,r[11]=_*B+x*z+y*Q+w*N,r[15]=_*M+x*j+y*le+w*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],v=e[7],d=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*m-n*l*m)+v*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+d*(+t*c*u-t*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],v=e[13],d=e[14],p=e[15],_=u*d*c-v*f*c+v*l*m-a*d*m-u*l*p+a*f*p,x=g*f*c-h*d*c-g*l*m+o*d*m+h*l*p-o*f*p,y=h*v*c-g*u*c+g*a*m-o*v*m-h*a*p+o*u*p,w=g*u*l-h*v*l-g*a*f+o*v*f+h*a*d-o*u*d,T=t*_+n*x+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=_*C,e[1]=(v*f*r-u*d*r-v*s*m+n*d*m+u*s*p-n*f*p)*C,e[2]=(a*d*r-v*l*r+v*s*c-n*d*c-a*s*p+n*l*p)*C,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*m-n*l*m)*C,e[4]=x*C,e[5]=(h*d*r-g*f*r+g*s*m-t*d*m-h*s*p+t*f*p)*C,e[6]=(g*l*r-o*d*r-g*s*c+t*d*c+o*s*p-t*l*p)*C,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*m+t*l*m)*C,e[8]=y*C,e[9]=(g*u*r-h*v*r-g*n*m+t*v*m+h*n*p-t*u*p)*C,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*m-t*a*m)*C,e[12]=w*C,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*d+t*u*d)*C,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*d-t*a*d)*C,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,g=r*u,v=o*h,d=o*u,p=a*u,_=l*c,x=l*h,y=l*u,w=n.x,T=n.y,C=n.z;return s[0]=(1-(v+p))*w,s[1]=(m+y)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(f+p))*T,s[6]=(d+_)*T,s[7]=0,s[8]=(g+x)*C,s[9]=(d-_)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);let c=1/r,h=1/o,u=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=jn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(a===jn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ao)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,m=(n+s)*h,g,v;if(a===jn)g=(o+r)*u,v=-2*u;else if(a===Ao)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new P,Tn=new Ye,Rp=new P(0,0,0),Cp=new P(1,1,1),li=new P,qr=new P,on=new P,Zh=new Ye,$h=new Yt,Ps=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pp=0,Jh=new P,is=new Yt,Xn=new Ye,Yr=new P,Js=new P,Lp=new P,Ip=new Yt,jh=new P(1,0,0),Qh=new P(0,1,0),eu=new P(0,0,1),Dp={type:"added"},Up={type:"removed"},xt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Ps,n=new Yt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new nt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(jh,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jh,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Js,Yr,this.up):Xn.lookAt(Yr,Js,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Dp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new P(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new P,qn=new P,Ga=new P,Yn=new P,ss=new P,rs=new P,tu=new P,Va=new P,Wa=new P,Xa=new P,Kr=!1,Fi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),qn.subVectors(n,t),Ga.subVectors(e,t);let o=An.dot(An),a=An.dot(qn),l=An.dot(Ga),c=qn.dot(qn),h=qn.dot(Ga),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,n,s,r,o,a,l){return Kr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Kr=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),qn.subVectors(e,t),An.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),An.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Kr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Kr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,n),rs.subVectors(r,n),Va.subVectors(e,n);let l=ss.dot(Va),c=rs.dot(Va);if(l<=0&&c<=0)return t.copy(n);Wa.subVectors(e,s);let h=ss.dot(Wa),u=rs.dot(Wa);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ss,o);Xa.subVectors(e,r);let m=ss.dot(Xa),g=rs.dot(Xa);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(rs,a);let d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return tu.subVectors(r,s),a=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(tu,a);let p=1/(d+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=rc(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qa(o,r,e+1/3),this.g=qa(o,r,e),this.b=qa(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return at.fromWorkingColorSpace(qt.copy(this),e),Math.round(Ot(qt.r*255,0,255))*65536+Math.round(Ot(qt.g*255,0,255))*256+Math.round(Ot(qt.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=ft){at.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Zr);let n=ar(ci.h,Zr.h,t),s=ar(ci.s,Zr.s,t),r=ar(ci.l,Zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ne;Ne.NAMES=xf;var Np=0,Jt=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Ms,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=dr,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==dr&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new P,$r=new Te,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}};var Io=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Op=0,dn=new Ye,Ya=new xt,os=new P,an=new gn,js=new gn,Nt=new P,rt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gf(e)?Do:Io)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(an.min,js.min),an.expandByPoint(Nt),Nt.addVectors(an.max,js.max),an.expandByPoint(Nt)):(an.expandByPoint(js.min),an.expandByPoint(js.max))}an.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Nt.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),Nt.add(os)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new P,h[S]=new P;let u=new P,f=new P,m=new P,g=new Te,v=new Te,d=new Te,p=new P,_=new P;function x(S,O,z){u.fromArray(s,S*3),f.fromArray(s,O*3),m.fromArray(s,z*3),g.fromArray(o,S*2),v.fromArray(o,O*2),d.fromArray(o,z*2),f.sub(u),m.sub(u),v.sub(g),d.sub(g);let j=1/(v.x*d.y-d.x*v.y);isFinite(j)&&(p.copy(f).multiplyScalar(d.y).addScaledVector(m,-v.y).multiplyScalar(j),_.copy(m).multiplyScalar(v.x).addScaledVector(f,-d.x).multiplyScalar(j),c[S].add(p),c[O].add(p),c[z].add(p),h[S].add(_),h[O].add(_),h[z].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let S=0,O=y.length;S<O;++S){let z=y[S],j=z.start,U=z.count;for(let G=j,Q=j+U;G<Q;G+=3)x(n[G+0],n[G+1],n[G+2])}let w=new P,T=new P,C=new P,B=new P;function M(S){C.fromArray(r,S*3),B.copy(C);let O=c[S];w.copy(O),w.sub(C.multiplyScalar(C.dot(O))).normalize(),T.crossVectors(B,O);let j=T.dot(h[S])<0?-1:1;l[S*4]=w.x,l[S*4+1]=w.y,l[S*4+2]=w.z,l[S*4+3]=j}for(let S=0,O=y.length;S<O;++S){let z=y[S],j=z.start,U=z.count;for(let G=j,Q=j+U;G<Q;G+=3)M(n[G+0]),M(n[G+1]),M(n[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[m++]}return new _t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new Ye,Ii=new Cs,Jr=new hn,iu=new P,as=new P,ls=new P,cs=new P,Ka=new P,jr=new P,Qr=new Te,eo=new Te,to=new Te,su=new P,ru=new P,ou=new P,no=new P,io=new P,ke=class extends xt{constructor(e=new rt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,e),o?jr.addScaledVector(Ka,h):jr.addScaledVector(Ka.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(Jr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Jr,iu)===null||Ii.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],p=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=_,w=x;y<w;y+=3){let T=a.getX(y),C=a.getX(y+1),B=a.getX(y+2);s=so(this,p,e,n,c,h,u,T,C,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let _=a.getX(d),x=a.getX(d+1),y=a.getX(d+2);s=so(this,o,e,n,c,h,u,_,x,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let d=f[g],p=o[d.materialIndex],_=Math.max(d.start,m.start),x=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let y=_,w=x;y<w;y+=3){let T=y,C=y+1,B=y+2;s=so(this,p,e,n,c,h,u,T,C,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=g,p=v;d<p;d+=3){let _=d,x=d+1,y=d+2;s=so(this,o,e,n,c,h,u,_,x,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Fp(i,e,t,n,s,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bn,a),l===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function so(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,as),i.getVertexPosition(l,ls),i.getVertexPosition(c,cs);let h=Fp(i,e,t,n,as,ls,cs,no);if(h){s&&(Qr.fromBufferAttribute(s,a),eo.fromBufferAttribute(s,l),to.fromBufferAttribute(s,c),h.uv=Fi.getInterpolation(no,as,ls,cs,Qr,eo,to,new Te)),r&&(Qr.fromBufferAttribute(r,a),eo.fromBufferAttribute(r,l),to.fromBufferAttribute(r,c),h.uv1=Fi.getInterpolation(no,as,ls,cs,Qr,eo,to,new Te),h.uv2=h.uv1),o&&(su.fromBufferAttribute(o,a),ru.fromBufferAttribute(o,l),ou.fromBufferAttribute(o,c),h.normal=Fi.getInterpolation(no,as,ls,cs,su,ru,ou,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Fi.getNormal(as,ls,cs,u.normal),h.face=u}return h}var sn=class i extends rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(v,d,p,_,x,y,w,T,C,B,M){let S=y/C,O=w/B,z=y/2,j=w/2,U=T/2,G=C+1,Q=B+1,le=0,te=0,X=new P;for(let N=0;N<Q;N++){let E=N*O-j;for(let Y=0;Y<G;Y++){let F=Y*S-z;X[v]=F*_,X[d]=E*x,X[p]=U,c.push(X.x,X.y,X.z),X[v]=0,X[d]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(Y/C),u.push(1-N/B),le+=1}}for(let N=0;N<B;N++)for(let E=0;E<C;E++){let Y=f+E+G*N,F=f+E+G*(N+1),q=f+(E+1)+G*(N+1),J=f+(E+1)+G*N;l.push(Y,F,J),l.push(F,q,J),te+=6}a.addGroup(m,te,M),m+=te,f+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Bp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vf(i){return i.getRenderTarget()===null?i.outputColorSpace:at.workingColorSpace}var zs={clone:Ls,merge:$t},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Uo=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ct=class extends Uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,vl=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ct(hs,us,e,t);s.layers=this.layers,this.add(s);let r=new ct(hs,us,e,t);r.layers=this.layers,this.add(r);let o=new ct(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new ct(hs,us,e,t);a.layers=this.layers,this.add(a);let l=new ct(hs,us,e,t);l.layers=this.layers,this.add(l);let c=new ct(hs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends kt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ki?ft:tn),this.texture=new No(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:On});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===di&&(t.minFilter=zt),new vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Za=new P,Hp=new P,Gp=new nt,$n=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Za.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gp.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new hn,ro=new P,gr=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],v=s[10],d=s[11],p=s[12],_=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,d-m,y-p).normalize(),n[1].setComponents(l+r,f+c,d+m,y+p).normalize(),n[2].setComponents(l+o,f+h,d+g,y+_).normalize(),n[3].setComponents(l-o,f-h,d-g,y-_).normalize(),n[4].setComponents(l-a,f-u,d-v,y-x).normalize(),t===jn)n[5].setComponents(l+a,f+u,d+v,y+x).normalize();else if(t===Ao)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _f(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vp(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let v=0,d=g.length;v<d;v++){let p=g[v];t?i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Rt=class i extends rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,m=[],g=[],v=[],d=[];for(let p=0;p<h;p++){let _=p*f-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-_,0),v.push(0,0,1),d.push(x/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let x=_+c*p,y=_+c*(p+1),w=_+1+c*(p+1),T=_+1+c*p;m.push(x,y,T),m.push(y,w,T)}this.setIndex(m),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`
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
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`struct PhysicalMaterial {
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Kp,alphatest_pars_fragment:Zp,aomap_fragment:$p,aomap_pars_fragment:Jp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:vm,emissivemap_pars_fragment:_m,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Em,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Fm,envmap_vertex:Am,fog_vertex:wm,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Lm,lightmap_fragment:Im,lightmap_pars_fragment:Dm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Nm,lights_pars_begin:Om,lights_toon_fragment:Bm,lights_toon_pars_fragment:zm,lights_phong_fragment:km,lights_phong_pars_fragment:Hm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:$m,map_fragment:Jm,map_pars_fragment:jm,map_particle_fragment:Qm,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:_0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:b0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:w0,shadowmask_pars_fragment:R0,skinbase_vertex:C0,skinning_pars_vertex:P0,skinning_vertex:L0,skinnormal_vertex:I0,specularmap_fragment:D0,specularmap_pars_fragment:U0,tonemapping_fragment:N0,tonemapping_pars_fragment:O0,transmission_fragment:F0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:k0,uv_vertex:H0,worldpos_vertex:G0,background_vert:V0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:Y0,cube_frag:K0,depth_vert:Z0,depth_frag:$0,distanceRGBA_vert:J0,distanceRGBA_frag:j0,equirect_vert:Q0,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:vg,shadow_vert:_g,shadow_frag:yg,sprite_vert:Mg,sprite_frag:bg},De={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Un={basic:{uniforms:$t([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:$t([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:$t([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:$t([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:$t([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:$t([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:$t([De.points,De.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:$t([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:$t([De.common,De.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:$t([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:$t([De.sprite,De.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:$t([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:$t([De.lights,De.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Un.physical={uniforms:$t([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var oo={r:0,b:0,g:0};function Sg(i,e,t,n,s,r,o){let a=new Ne(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(d,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?v(a,l):x&&x.isColor&&(v(x,1),_=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ra)?(h===void 0&&(h=new ke(new sn(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:Ls(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=at.getTransfer(x.colorSpace)!==vt,(u!==x||f!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,m=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ke(new Rt(2,2),new et({name:"BackgroundMaterial",uniforms:Ls(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=at.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,m=i.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function v(d,p){d.getRGB(oo,vf(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(d,p=1){a.set(d),l=p,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,v(a,l)},render:g}}function Eg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=d(null),c=l,h=!1;function u(U,G,Q,le,te){let X=!1;if(o){let N=v(le,Q,G);c!==N&&(c=N,m(c.object)),X=p(U,le,Q,te),X&&_(U,le,Q,te)}else{let N=G.wireframe===!0;(c.geometry!==le.id||c.program!==Q.id||c.wireframe!==N)&&(c.geometry=le.id,c.program=Q.id,c.wireframe=N,X=!0)}te!==null&&t.update(te,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,B(U,G,Q,le),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(te).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,G,Q){let le=Q.wireframe===!0,te=a[U.id];te===void 0&&(te={},a[U.id]=te);let X=te[G.id];X===void 0&&(X={},te[G.id]=X);let N=X[le];return N===void 0&&(N=d(f()),X[le]=N),N}function d(U){let G=[],Q=[],le=[];for(let te=0;te<s;te++)G[te]=0,Q[te]=0,le[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Q,attributeDivisors:le,object:U,attributes:{},index:null}}function p(U,G,Q,le){let te=c.attributes,X=G.attributes,N=0,E=Q.getAttributes();for(let Y in E)if(E[Y].location>=0){let q=te[Y],J=X[Y];if(J===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;N++}return c.attributesNum!==N||c.index!==le}function _(U,G,Q,le){let te={},X=G.attributes,N=0,E=Q.getAttributes();for(let Y in E)if(E[Y].location>=0){let q=X[Y];q===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(q=U.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),te[Y]=J,N++}c.attributes=te,c.attributesNum=N,c.index=le}function x(){let U=c.newAttributes;for(let G=0,Q=U.length;G<Q;G++)U[G]=0}function y(U){w(U,0)}function w(U,G){let Q=c.newAttributes,le=c.enabledAttributes,te=c.attributeDivisors;Q[U]=1,le[U]===0&&(i.enableVertexAttribArray(U),le[U]=1),te[U]!==G&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),te[U]=G)}function T(){let U=c.newAttributes,G=c.enabledAttributes;for(let Q=0,le=G.length;Q<le;Q++)G[Q]!==U[Q]&&(i.disableVertexAttribArray(Q),G[Q]=0)}function C(U,G,Q,le,te,X,N){N===!0?i.vertexAttribIPointer(U,G,Q,te,X):i.vertexAttribPointer(U,G,Q,le,te,X)}function B(U,G,Q,le){if(n.isWebGL2===!1&&(U.isInstancedMesh||le.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let te=le.attributes,X=Q.getAttributes(),N=G.defaultAttributeValues;for(let E in X){let Y=X[E];if(Y.location>=0){let F=te[E];if(F===void 0&&(E==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),E==="instanceColor"&&U.instanceColor&&(F=U.instanceColor)),F!==void 0){let q=F.normalized,J=F.itemSize,de=t.get(F);if(de===void 0)continue;let pe=de.buffer,W=de.type,fe=de.bytesPerElement,Se=n.isWebGL2===!0&&(W===i.INT||W===i.UNSIGNED_INT||F.gpuType===sf);if(F.isInterleavedBufferAttribute){let ve=F.data,k=ve.stride,ee=F.offset;if(ve.isInstancedInterleavedBuffer){for(let ge=0;ge<Y.locationSize;ge++)w(Y.location+ge,ve.meshPerAttribute);U.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ge=0;ge<Y.locationSize;ge++)y(Y.location+ge);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ge=0;ge<Y.locationSize;ge++)C(Y.location+ge,J/Y.locationSize,W,q,k*fe,(ee+J/Y.locationSize*ge)*fe,Se)}else{if(F.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)w(Y.location+ve,F.meshPerAttribute);U.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<Y.locationSize;ve++)y(Y.location+ve);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ve=0;ve<Y.locationSize;ve++)C(Y.location+ve,J/Y.locationSize,W,q,J*fe,J/Y.locationSize*ve*fe,Se)}}else if(N!==void 0){let q=N[E];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(Y.location,q);break;case 3:i.vertexAttrib3fv(Y.location,q);break;case 4:i.vertexAttrib4fv(Y.location,q);break;default:i.vertexAttrib1fv(Y.location,q)}}}}T()}function M(){z();for(let U in a){let G=a[U];for(let Q in G){let le=G[Q];for(let te in le)g(le[te].object),delete le[te];delete G[Q]}delete a[U]}}function S(U){if(a[U.id]===void 0)return;let G=a[U.id];for(let Q in G){let le=G[Q];for(let te in le)g(le[te].object),delete le[te];delete G[Q]}delete a[U.id]}function O(U){for(let G in a){let Q=a[G];if(Q[U.id]===void 0)continue;let le=Q[U.id];for(let te in le)g(le[te].object),delete le[te];delete Q[U.id]}}function z(){j(),h=!0,c!==l&&(c=l,m(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:z,resetDefaultState:j,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:y,disableUnusedAttributes:T}}function Tg(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Ag(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,y=o||e.has("OES_texture_float"),w=x&&y,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:d,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:w,maxSamples:T}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,x=_*4,y=p.clippingState||null;l.value=y,y=h(g,f,x,m);for(let w=0;w!==x;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let p=m+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let x=0,y=m;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function Rg(i){let e=new WeakMap;function t(o,a){return a===ul?o.mapping=Es:a===fl&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ul||a===fl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _l(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var mi=class extends Uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vs=4,au=[.125,.215,.35,.446,.526,.582],Oi=20,$a=new mi,lu=new Ne,Ja=null,ja=0,Qa=0,Ui=(1+Math.sqrt(5))/2,fs=1/Ui,cu=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Ui,fs),new P(0,Ui,-fs),new P(fs,0,Ui),new P(-fs,0,Ui),new P(Ui,fs,0),new P(-Ui,fs,0)],Is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ja,ja,Qa),e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ja=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:nn,format:pn,colorSpace:Pt,depthBuffer:!1},s=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(r)),this._blurMaterial=Pg(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,$a)}_sceneToCubeUV(e,t,n,s){let a=new ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lu),h.toneMapping=Fn,h.autoClear=!1;let m=new pt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new ke(new sn,m),v=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,v=!0):(m.color.copy(lu),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;ao(s,_*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ao(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,$a)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cu[(s-1)%cu.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Oi-1),v=r/g,d=isFinite(r)?1+Math.floor(h*v):Oi;d>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Oi}`);let p=[],_=0;for(let C=0;C<Oi;++C){let B=C/v,M=Math.exp(-B*B/2);p.push(M),C===0?_+=M:C<d&&(_+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[s],w=3*y*(s>x-vs?s-x+vs:0),T=4*(this._cubeSize-y);ao(t,w,T,3*y,2*y),l.setRenderTarget(t),l.render(u,$a)}};function Cg(i){let e=[],t=[],n=[],s=i,r=i-vs+1+au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-vs?l=au[o-i+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,d=2,p=1,_=new Float32Array(v*g*m),x=new Float32Array(d*g*m),y=new Float32Array(p*g*m);for(let T=0;T<m;T++){let C=T%3*2/3-1,B=T>2?0:-1,M=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];_.set(M,v*g*T),x.set(f,d*g*T);let S=[T,T,T,T,T,T];y.set(S,p*g*T)}let w=new rt;w.setAttribute("position",new _t(_,v)),w.setAttribute("uv",new _t(x,d)),w.setAttribute("faceIndex",new _t(y,p)),e.push(w),s>vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hu(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pg(i,e,t){let n=new Float32Array(Oi),s=new P(0,1,0);return new et({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function uu(){return new et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function fu(){return new et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function Lg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ul||l===fl,h=l===Es||l===Ts;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Is(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Is(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let d=0,p=v.length;d<p;d++)e.remove(v[d])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let d=0,p=v.length;d<p;d++)e.update(v[d],i.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let _=m.array;v=m.version;for(let x=0,y=_.length;x<y;x+=3){let w=_[x+0],T=_[x+1],C=_[x+2];f.push(w,T,T,C,C,w)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let w=x+0,T=x+1,C=x+2;f.push(w,T,T,C,C,w)}}else return;let d=new(gf(f)?Do:Io)(f,1);d.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,d)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ug(i,e,t,n){let s=n.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*l),t.update(g,r,1)}function u(m,g,v){if(v===0)return;let d,p;if(s)d=i,p="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,g,a,m*l,v),t.update(g,r,v)}function f(m,g,v){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<v;p++)this.render(m[p]/l,g[p]);else{d.multiDrawElementsWEBGL(r,g,0,a,m,0,v);let p=0;for(let _=0;_<v;_++)p+=g[_];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Ng(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,e){return i[0]-e[0]}function Fg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Bg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new dt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==g){let U=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],B=0;_===!0&&(B=1),x===!0&&(B=2),y===!0&&(B=3);let M=h.attributes.position.count*B,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let O=new Float32Array(M*S*4*g),z=new Po(O,M,S,g);z.type=Jn,z.needsUpdate=!0;let j=B*4;for(let G=0;G<g;G++){let Q=w[G],le=T[G],te=C[G],X=M*S*4*G;for(let N=0;N<Q.count;N++){let E=N*j;_===!0&&(o.fromBufferAttribute(Q,N),O[X+E+0]=o.x,O[X+E+1]=o.y,O[X+E+2]=o.z,O[X+E+3]=0),x===!0&&(o.fromBufferAttribute(le,N),O[X+E+4]=o.x,O[X+E+5]=o.y,O[X+E+6]=o.z,O[X+E+7]=0),y===!0&&(o.fromBufferAttribute(te,N),O[X+E+8]=o.x,O[X+E+9]=o.y,O[X+E+10]=o.z,O[X+E+11]=te.itemSize===4?o.w:1)}}v={count:g,texture:z,size:new Te(M,S)},r.set(h,v),h.addEventListener("dispose",U)}let d=0;for(let _=0;_<f.length;_++)d+=f[_];let p=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<m;x++){let y=g[x];y[0]=x,y[1]=f[x]}g.sort(Fg);for(let x=0;x<8;x++)x<m&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Og);let v=h.morphAttributes.position,d=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let y=a[x],w=y[0],T=y[1];w!==Number.MAX_SAFE_INTEGER&&T?(v&&h.getAttribute("morphTarget"+x)!==v[w]&&h.setAttribute("morphTarget"+x,v[w]),d&&h.getAttribute("morphNormal"+x)!==d[w]&&h.setAttribute("morphNormal"+x,d[w]),s[x]=T,p+=T):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),d&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let _=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function zg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Oo=class extends kt{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:zi,h!==zi&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=hi),n===void 0&&h===As&&(n=Bi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ct,this.minFilter=l!==void 0?l:Ct,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yf=new kt,Mf=new Oo(1,1);Mf.compareFunction=pf;var bf=new Po,Sf=new xl,Ef=new No,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function la(i,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),It(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),It(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),It(t,n)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Mf:yf;t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sf,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ef,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bf,s)}function rx(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Kg;case 35668:case 35672:return Zg;case 35669:case 35673:return $g;case 5125:return Jg;case 36294:return jg;case 36295:return Qg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fx(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function vx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yf,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sf,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ef,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bf,r[o])}function Tx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Ex}}var yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},el=/(\w+)(\])?(\[|\.)?/g;function vu(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){let n=i.name,s=n.length;for(el.lastIndex=0;;){let r=el.exec(n),o=el.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vu(t,c===void 0?new yl(a,i,e):new Ml(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new bl(a),vu(t,u)),t=u}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ax(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wx=37297,Rx=0;function Cx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Px(i){let e=at.getPrimaries(at.workingColorSpace),t=at.getPrimaries(i),n;switch(e===t?n="":e===To&&t===Eo?n="LinearDisplayP3ToLinearSRGB":e===Eo&&t===To&&(n="LinearSRGBToLinearDisplayP3"),i){case Pt:case aa:return[n,"LinearTransferOETF"];case ft:case sc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Cx(i.getShaderSource(e),o)}else return s}function Lx(i,e){let t=Px(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ix(i,e){let t;switch(e){case Fd:t="Linear";break;case Bd:t="Reinhard";break;case zd:t="OptimizedCineon";break;case kd:t="ACESFilmic";break;case Gd:t="AgX";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Dx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_s).join(`
`)}function Nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _s(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(Fx,zx)}var Bx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function zx(i,e){let t=je[e];if(t===void 0){let n=Bx.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sl(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(kx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ts:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:e="ENVMAP_MODE_REFRACTION";break}return e}function Xx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tf:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case Od:e="ENVMAP_BLENDING_ADD";break}return e}function qx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Yx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gx(t),c=Vx(t),h=Wx(t),u=Xx(t),f=qx(t),m=t.isWebGL2?"":Dx(t),g=Ux(t),v=Nx(r),d=s.createProgram(),p,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_s).join(`
`),p.length>0&&(p+=`
`),_=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_s).join(`
`),_.length>0&&(_+=`
`)):(p=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),_=[m,Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?je.tonemapping_pars_fragment:"",t.toneMapping!==Fn?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),o=Sl(o),o=Mu(o,t),o=bu(o,t),a=Sl(a),a=Mu(a,t),a=bu(a,t),o=Su(o),a=Su(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=x+p+o,w=x+_+a,T=_u(s,s.VERTEX_SHADER,y),C=_u(s,s.FRAGMENT_SHADER,w);s.attachShader(d,T),s.attachShader(d,C),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function B(z){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(d).trim(),U=s.getShaderInfoLog(T).trim(),G=s.getShaderInfoLog(C).trim(),Q=!0,le=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,T,C);else{let te=yu(s,T,"vertex"),X=yu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+te+`
`+X)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(U===""||G==="")&&(le=!1);le&&(z.diagnostics={runnable:Q,programLog:j,vertexShader:{log:U,prefix:p},fragmentShader:{log:G,prefix:_}})}s.deleteShader(T),s.deleteShader(C),M=new Ss(s,d),S=Ox(s,d)}let M;this.getUniforms=function(){return M===void 0&&B(this),M};let S;this.getAttributes=function(){return S===void 0&&B(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(d,wx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=T,this.fragmentShader=C,this}var Kx=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tl(e),t.set(e,n)),n}},Tl=class{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}};function Zx(i,e,t,n,s,r,o){let a=new Lo,l=new El,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return M===0?"uv":`uv${M}`}function d(M,S,O,z,j){let U=z.fog,G=j.geometry,Q=M.isMeshStandardMaterial?z.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||Q),te=le&&le.mapping===ra?le.image.height:null,X=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let N=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,E=N!==void 0?N.length:0,Y=0;G.morphAttributes.position!==void 0&&(Y=1),G.morphAttributes.normal!==void 0&&(Y=2),G.morphAttributes.color!==void 0&&(Y=3);let F,q,J,de;if(X){let Dt=Un[X];F=Dt.vertexShader,q=Dt.fragmentShader}else F=M.vertexShader,q=M.fragmentShader,l.update(M),J=l.getVertexShaderID(M),de=l.getFragmentShaderID(M);let pe=i.getRenderTarget(),W=j.isInstancedMesh===!0,fe=j.isBatchedMesh===!0,Se=!!M.map,ve=!!M.matcap,k=!!le,ee=!!M.aoMap,ge=!!M.lightMap,ue=!!M.bumpMap,ie=!!M.normalMap,we=!!M.displacementMap,Pe=!!M.emissiveMap,A=!!M.metalnessMap,b=!!M.roughnessMap,K=M.anisotropy>0,me=M.clearcoat>0,_e=M.iridescence>0,Me=M.sheen>0,Ue=M.transmission>0,Re=K&&!!M.anisotropyMap,H=me&&!!M.clearcoatMap,L=me&&!!M.clearcoatNormalMap,Z=me&&!!M.clearcoatRoughnessMap,V=_e&&!!M.iridescenceMap,Le=_e&&!!M.iridescenceThicknessMap,ae=Me&&!!M.sheenColorMap,be=Me&&!!M.sheenRoughnessMap,xe=!!M.specularMap,I=!!M.specularColorMap,ne=!!M.specularIntensityMap,he=Ue&&!!M.transmissionMap,Ce=Ue&&!!M.thicknessMap,ye=!!M.gradientMap,ce=!!M.alphaMap,D=M.alphaTest>0,Ee=!!M.alphaHash,Ie=!!M.extensions,Ge=!!G.attributes.uv1,Ve=!!G.attributes.uv2,ot=!!G.attributes.uv3,lt=Fn;return M.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(lt=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:F,fragmentShader:q,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:fe,instancing:W,instancingColor:W&&j.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Pt,map:Se,matcap:ve,envMap:k,envMapMode:k&&le.mapping,envMapCubeUVHeight:te,aoMap:ee,lightMap:ge,bumpMap:ue,normalMap:ie,displacementMap:f&&we,emissiveMap:Pe,normalMapObjectSpace:ie&&M.normalMapType===tp,normalMapTangentSpace:ie&&M.normalMapType===df,metalnessMap:A,roughnessMap:b,anisotropy:K,anisotropyMap:Re,clearcoat:me,clearcoatMap:H,clearcoatNormalMap:L,clearcoatRoughnessMap:Z,iridescence:_e,iridescenceMap:V,iridescenceThicknessMap:Le,sheen:Me,sheenColorMap:ae,sheenRoughnessMap:be,specularMap:xe,specularColorMap:I,specularIntensityMap:ne,transmission:Ue,transmissionMap:he,thicknessMap:Ce,gradientMap:ye,opaque:M.transparent===!1&&M.blending===Ms,alphaMap:ce,alphaTest:D,alphaHash:Ee,combine:M.combine,mapUv:Se&&v(M.map.channel),aoMapUv:ee&&v(M.aoMap.channel),lightMapUv:ge&&v(M.lightMap.channel),bumpMapUv:ue&&v(M.bumpMap.channel),normalMapUv:ie&&v(M.normalMap.channel),displacementMapUv:we&&v(M.displacementMap.channel),emissiveMapUv:Pe&&v(M.emissiveMap.channel),metalnessMapUv:A&&v(M.metalnessMap.channel),roughnessMapUv:b&&v(M.roughnessMap.channel),anisotropyMapUv:Re&&v(M.anisotropyMap.channel),clearcoatMapUv:H&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:L&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(M.sheenRoughnessMap.channel),specularMapUv:xe&&v(M.specularMap.channel),specularColorMapUv:I&&v(M.specularColorMap.channel),specularIntensityMapUv:ne&&v(M.specularIntensityMap.channel),transmissionMapUv:he&&v(M.transmissionMap.channel),thicknessMapUv:Ce&&v(M.thicknessMap.channel),alphaMapUv:ce&&v(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ie||K),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:Ge,vertexUv2s:Ve,vertexUv3s:ot,pointsUvs:j.isPoints===!0&&!!G.attributes.uv&&(Se||ce),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:j.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:Y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Et,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Ie&&M.extensions.derivatives===!0,extensionFragDepth:Ie&&M.extensions.fragDepth===!0,extensionDrawBuffers:Ie&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ie&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)S.push(O),S.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(_(S,M),x(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){let S=g[M.type],O;if(S){let z=Un[S];O=zs.clone(z.uniforms)}else O=M.uniforms;return O}function w(M,S){let O;for(let z=0,j=c.length;z<j;z++){let U=c[z];if(U.cacheKey===S){O=U,++O.usedTimes;break}}return O===void 0&&(O=new Yx(i,S,M,r),c.push(O)),O}function T(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function B(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:B}}function $x(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Au(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,m,g,v,d){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:d},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=d),e++,p}function a(u,f,m,g,v,d){let p=o(u,f,m,g,v,d);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(u,f,m,g,v,d){let p=o(u,f,m,g,v,d);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Jx),n.length>1&&n.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Au,i.set(n,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ne};break;case"SpotLight":t={position:new P,direction:new P,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tv=0;function nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iv(i,e){let t=new Qx,n=ev(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,o=new Ye,a=new Ye;function l(h,u){let f=0,m=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let v=0,d=0,p=0,_=0,x=0,y=0,w=0,T=0,C=0,B=0,M=0;h.sort(nv);let S=u===!0?Math.PI:1;for(let z=0,j=h.length;z<j;z++){let U=h[z],G=U.color,Q=U.intensity,le=U.distance,te=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=G.r*Q*S,m+=G.g*Q*S,g+=G.b*Q*S;else if(U.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(U.sh.coefficients[X],Q);M++}else if(U.isDirectionalLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let N=U.shadow,E=n.get(U);E.shadowBias=N.bias,E.shadowNormalBias=N.normalBias,E.shadowRadius=N.radius,E.shadowMapSize=N.mapSize,s.directionalShadow[v]=E,s.directionalShadowMap[v]=te,s.directionalShadowMatrix[v]=U.shadow.matrix,y++}s.directional[v]=X,v++}else if(U.isSpotLight){let X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(G).multiplyScalar(Q*S),X.distance=le,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,s.spot[p]=X;let N=U.shadow;if(U.map&&(s.spotLightMap[C]=U.map,C++,N.updateMatrices(U),U.castShadow&&B++),s.spotLightMatrix[p]=N.matrix,U.castShadow){let E=n.get(U);E.shadowBias=N.bias,E.shadowNormalBias=N.normalBias,E.shadowRadius=N.radius,E.shadowMapSize=N.mapSize,s.spotShadow[p]=E,s.spotShadowMap[p]=te,T++}p++}else if(U.isRectAreaLight){let X=t.get(U);X.color.copy(G).multiplyScalar(Q),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),s.rectArea[_]=X,_++}else if(U.isPointLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity*S),X.distance=U.distance,X.decay=U.decay,U.castShadow){let N=U.shadow,E=n.get(U);E.shadowBias=N.bias,E.shadowNormalBias=N.normalBias,E.shadowRadius=N.radius,E.shadowMapSize=N.mapSize,E.shadowCameraNear=N.camera.near,E.shadowCameraFar=N.camera.far,s.pointShadow[d]=E,s.pointShadowMap[d]=te,s.pointShadowMatrix[d]=U.shadow.matrix,w++}s.point[d]=X,d++}else if(U.isHemisphereLight){let X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(Q*S),X.groundColor.copy(U.groundColor).multiplyScalar(Q*S),s.hemi[x]=X,x++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==v||O.pointLength!==d||O.spotLength!==p||O.rectAreaLength!==_||O.hemiLength!==x||O.numDirectionalShadows!==y||O.numPointShadows!==w||O.numSpotShadows!==T||O.numSpotMaps!==C||O.numLightProbes!==M)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=_,s.point.length=d,s.hemi.length=x,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=T+C-B,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=M,O.directionalLength=v,O.pointLength=d,O.spotLength=p,O.rectAreaLength=_,O.hemiLength=x,O.numDirectionalShadows=y,O.numPointShadows=w,O.numSpotShadows=T,O.numSpotMaps=C,O.numLightProbes=M,s.version=tv++)}function c(h,u){let f=0,m=0,g=0,v=0,d=0,p=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let y=h[_];if(y.isDirectionalLight){let w=s.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),f++}else if(y.isSpotLight){let w=s.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=s.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=s.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let w=s.hemi[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}}}return{setup:l,setupView:c,state:s}}function wu(i,e){let t=new iv(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sv(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new wu(i,e),t.set(r,[l])):o>=a.length?(l=new wu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Al=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rv=`void main() {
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
}`;function av(i,e,t){let n=new gr,s=new Te,r=new Te,o=new dt,a=new Al({depthPacking:ep}),l=new wl,c={},h=t.maxTextureSize,u={[Bn]:Ft,[Ft]:Bn,[Et]:Et},f=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let p=this.type;this.render=function(T,C,B){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),z=i.state;z.setBlending(On),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let j=p!==Zn&&this.type===Zn,U=p===Zn&&this.type!==Zn;for(let G=0,Q=T.length;G<Q;G++){let le=T[G],te=le.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let X=te.getFrameExtents();if(s.multiply(X),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,te.mapSize.y=r.y)),te.map===null||j===!0||U===!0){let E=this.type!==Zn?{minFilter:Ct,magFilter:Ct}:{};te.map!==null&&te.map.dispose(),te.map=new Bt(s.x,s.y,E),te.map.texture.name=le.name+".shadowMap",te.camera.updateProjectionMatrix()}i.setRenderTarget(te.map),i.clear();let N=te.getViewportCount();for(let E=0;E<N;E++){let Y=te.getViewport(E);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(o),te.updateMatrices(le,E),n=te.getFrustum(),y(C,B,te.camera,le,this.type)}te.isPointLightShadow!==!0&&this.type===Zn&&_(te,B),te.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(M,S,O)};function _(T,C){let B=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bt(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,B,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,B,m,v,null)}function x(T,C,B,M){let S=null,O=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)S=O;else if(S=B.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let z=S.uuid,j=C.uuid,U=c[z];U===void 0&&(U={},c[z]=U);let G=U[j];G===void 0&&(G=S.clone(),U[j]=G,C.addEventListener("dispose",w)),S=G}if(S.visible=C.visible,S.wireframe=C.wireframe,M===Zn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=B}return S}function y(T,C,B,M,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let j=e.update(T),U=T.material;if(Array.isArray(U)){let G=j.groups;for(let Q=0,le=G.length;Q<le;Q++){let te=G[Q],X=U[te.materialIndex];if(X&&X.visible){let N=x(T,X,M,S);T.onBeforeShadow(i,T,C,B,j,N,te),i.renderBufferDirect(B,null,j,N,T,te),T.onAfterShadow(i,T,C,B,j,N,te)}}}else if(U.visible){let G=x(T,U,M,S);T.onBeforeShadow(i,T,C,B,j,G,null),i.renderBufferDirect(B,null,j,G,T,null),T.onAfterShadow(i,T,C,B,j,G,null)}}let z=T.children;for(let j=0,U=z.length;j<U;j++)y(z[j],C,B,M,S)}function w(T){T.target.removeEventListener("dispose",w);for(let B in c){let M=c[B],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function lv(i,e,t){let n=t.isWebGL2;function s(){let D=!1,Ee=new dt,Ie=null,Ge=new dt(0,0,0,0);return{setMask:function(Ve){Ie!==Ve&&!D&&(i.colorMask(Ve,Ve,Ve,Ve),Ie=Ve)},setLocked:function(Ve){D=Ve},setClear:function(Ve,ot,lt,mt,Dt){Dt===!0&&(Ve*=mt,ot*=mt,lt*=mt),Ee.set(Ve,ot,lt,mt),Ge.equals(Ee)===!1&&(i.clearColor(Ve,ot,lt,mt),Ge.copy(Ee))},reset:function(){D=!1,Ie=null,Ge.set(-1,0,0,0)}}}function r(){let D=!1,Ee=null,Ie=null,Ge=null;return{setTest:function(Ve){Ve?fe(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Ve){Ee!==Ve&&!D&&(i.depthMask(Ve),Ee=Ve)},setFunc:function(Ve){if(Ie!==Ve){switch(Ve){case Rd:i.depthFunc(i.NEVER);break;case Cd:i.depthFunc(i.ALWAYS);break;case Pd:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case Ld:i.depthFunc(i.EQUAL);break;case Id:i.depthFunc(i.GEQUAL);break;case Dd:i.depthFunc(i.GREATER);break;case Ud:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ve}},setLocked:function(Ve){D=Ve},setClear:function(Ve){Ge!==Ve&&(i.clearDepth(Ve),Ge=Ve)},reset:function(){D=!1,Ee=null,Ie=null,Ge=null}}}function o(){let D=!1,Ee=null,Ie=null,Ge=null,Ve=null,ot=null,lt=null,mt=null,Dt=null;return{setTest:function(qe){D||(qe?fe(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(qe){Ee!==qe&&!D&&(i.stencilMask(qe),Ee=qe)},setFunc:function(qe,ht,Vt){(Ie!==qe||Ge!==ht||Ve!==Vt)&&(i.stencilFunc(qe,ht,Vt),Ie=qe,Ge=ht,Ve=Vt)},setOp:function(qe,ht,Vt){(ot!==qe||lt!==ht||mt!==Vt)&&(i.stencilOp(qe,ht,Vt),ot=qe,lt=ht,mt=Vt)},setLocked:function(qe){D=qe},setClear:function(qe){Dt!==qe&&(i.clearStencil(qe),Dt=qe)},reset:function(){D=!1,Ee=null,Ie=null,Ge=null,Ve=null,ot=null,lt=null,mt=null,Dt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},m={},g=new WeakMap,v=[],d=null,p=!1,_=null,x=null,y=null,w=null,T=null,C=null,B=null,M=new Ne(0,0,0),S=0,O=!1,z=null,j=null,U=null,G=null,Q=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,X=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=X>=1):N.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=X>=2);let E=null,Y={},F=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),J=new dt().fromArray(F),de=new dt().fromArray(q);function pe(D,Ee,Ie,Ge){let Ve=new Uint8Array(4),ot=i.createTexture();i.bindTexture(D,ot),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<Ie;lt++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ee,0,i.RGBA,1,1,Ge,0,i.RGBA,i.UNSIGNED_BYTE,Ve):i.texImage2D(Ee+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ve);return ot}let W={};W[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),fe(i.DEPTH_TEST),l.setFunc(Mo),Pe(!1),A(lh),fe(i.CULL_FACE),ie(On);function fe(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Se(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function ve(D,Ee){return m[D]!==Ee?(i.bindFramebuffer(D,Ee),m[D]=Ee,n&&(D===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ee),D===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ee)),!0):!1}function k(D,Ee){let Ie=v,Ge=!1;if(D)if(Ie=g.get(Ee),Ie===void 0&&(Ie=[],g.set(Ee,Ie)),D.isWebGLMultipleRenderTargets){let Ve=D.texture;if(Ie.length!==Ve.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,lt=Ve.length;ot<lt;ot++)Ie[ot]=i.COLOR_ATTACHMENT0+ot;Ie.length=Ve.length,Ge=!0}}else Ie[0]!==i.COLOR_ATTACHMENT0&&(Ie[0]=i.COLOR_ATTACHMENT0,Ge=!0);else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Ge=!0);Ge&&(t.isWebGL2?i.drawBuffers(Ie):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ie))}function ee(D){return d!==D?(i.useProgram(D),d=D,!0):!1}let ge={[Ni]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};if(n)ge[uh]=i.MIN,ge[fh]=i.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(ge[uh]=D.MIN_EXT,ge[fh]=D.MAX_EXT)}let ue={[gd]:i.ZERO,[tc]:i.ONE,[xd]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[_d]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[dr]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(D,Ee,Ie,Ge,Ve,ot,lt,mt,Dt,qe){if(D===On){p===!0&&(Se(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),D!==ec){if(D!==_||qe!==O){if((x!==Ni||T!==Ni)&&(i.blendEquation(i.FUNC_ADD),x=Ni,T=Ni),qe)switch(D){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,w=null,C=null,B=null,M.set(0,0,0),S=0,_=D,O=qe}return}Ve=Ve||Ee,ot=ot||Ie,lt=lt||Ge,(Ee!==x||Ve!==T)&&(i.blendEquationSeparate(ge[Ee],ge[Ve]),x=Ee,T=Ve),(Ie!==y||Ge!==w||ot!==C||lt!==B)&&(i.blendFuncSeparate(ue[Ie],ue[Ge],ue[ot],ue[lt]),y=Ie,w=Ge,C=ot,B=lt),(mt.equals(M)===!1||Dt!==S)&&(i.blendColor(mt.r,mt.g,mt.b,Dt),M.copy(mt),S=Dt),_=D,O=!1}function we(D,Ee){D.side===Et?Se(i.CULL_FACE):fe(i.CULL_FACE);let Ie=D.side===Ft;Ee&&(Ie=!Ie),Pe(Ie),D.blending===Ms&&D.transparent===!1?ie(On):ie(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let Ge=D.stencilWrite;c.setTest(Ge),Ge&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),K(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function A(D){D!==fd?(fe(i.CULL_FACE),D!==j&&(D===lh?i.cullFace(i.BACK):D===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),j=D}function b(D){D!==U&&(te&&i.lineWidth(D),U=D)}function K(D,Ee,Ie){D?(fe(i.POLYGON_OFFSET_FILL),(G!==Ee||Q!==Ie)&&(i.polygonOffset(Ee,Ie),G=Ee,Q=Ie)):Se(i.POLYGON_OFFSET_FILL)}function me(D){D?fe(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function _e(D){D===void 0&&(D=i.TEXTURE0+le-1),E!==D&&(i.activeTexture(D),E=D)}function Me(D,Ee,Ie){Ie===void 0&&(E===null?Ie=i.TEXTURE0+le-1:Ie=E);let Ge=Y[Ie];Ge===void 0&&(Ge={type:void 0,texture:void 0},Y[Ie]=Ge),(Ge.type!==D||Ge.texture!==Ee)&&(E!==Ie&&(i.activeTexture(Ie),E=Ie),i.bindTexture(D,Ee||W[D]),Ge.type=D,Ge.texture=Ee)}function Ue(){let D=Y[E];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function L(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function I(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function he(D){de.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function Ce(D,Ee){let Ie=u.get(Ee);Ie===void 0&&(Ie=new WeakMap,u.set(Ee,Ie));let Ge=Ie.get(D);Ge===void 0&&(Ge=i.getUniformBlockIndex(Ee,D.name),Ie.set(D,Ge))}function ye(D,Ee){let Ge=u.get(Ee).get(D);h.get(Ee)!==Ge&&(i.uniformBlockBinding(Ee,Ge,D.__bindingPointIndex),h.set(Ee,Ge))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},E=null,Y={},m={},g=new WeakMap,v=[],d=null,p=!1,_=null,x=null,y=null,w=null,T=null,C=null,B=null,M=new Ne(0,0,0),S=0,O=!1,z=null,j=null,U=null,G=null,Q=null,J.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:fe,disable:Se,bindFramebuffer:ve,drawBuffers:k,useProgram:ee,setBlending:ie,setMaterial:we,setFlipSided:Pe,setCullFace:A,setLineWidth:b,setPolygonOffset:K,setScissorTest:me,activeTexture:_e,bindTexture:Me,unbindTexture:Ue,compressedTexImage2D:Re,compressedTexImage3D:H,texImage2D:xe,texImage3D:I,updateUBOMapping:Ce,uniformBlockBinding:ye,texStorage2D:ae,texStorage3D:be,texSubImage2D:L,texSubImage3D:Z,compressedTexSubImage2D:V,compressedTexSubImage3D:Le,scissor:ne,viewport:he,reset:ce}}function cv(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):mr("canvas")}function v(A,b,K,me){let _e=1;if((A.width>me||A.height>me)&&(_e=me/Math.max(A.width,A.height)),_e<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let Me=b?wo:Math.floor,Ue=Me(_e*A.width),Re=Me(_e*A.height);u===void 0&&(u=g(Ue,Re));let H=K?g(Ue,Re):u;return H.width=Ue,H.height=Re,H.getContext("2d").drawImage(A,0,0,Ue,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ue+"x"+Re+")."),H}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function d(A){return ml(A.width)&&ml(A.height)}function p(A){return a?!1:A.wrapS!==ln||A.wrapT!==ln||A.minFilter!==Ct&&A.minFilter!==zt}function _(A,b){return A.generateMipmaps&&b&&A.minFilter!==Ct&&A.minFilter!==zt}function x(A){i.generateMipmap(A)}function y(A,b,K,me,_e=!1){if(a===!1)return b;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me=b;if(b===i.RED&&(K===i.FLOAT&&(Me=i.R32F),K===i.HALF_FLOAT&&(Me=i.R16F),K===i.UNSIGNED_BYTE&&(Me=i.R8)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(Me=i.R8UI),K===i.UNSIGNED_SHORT&&(Me=i.R16UI),K===i.UNSIGNED_INT&&(Me=i.R32UI),K===i.BYTE&&(Me=i.R8I),K===i.SHORT&&(Me=i.R16I),K===i.INT&&(Me=i.R32I)),b===i.RG&&(K===i.FLOAT&&(Me=i.RG32F),K===i.HALF_FLOAT&&(Me=i.RG16F),K===i.UNSIGNED_BYTE&&(Me=i.RG8)),b===i.RGBA){let Ue=_e?So:at.getTransfer(me);K===i.FLOAT&&(Me=i.RGBA32F),K===i.HALF_FLOAT&&(Me=i.RGBA16F),K===i.UNSIGNED_BYTE&&(Me=Ue===vt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(Me=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(Me=i.RGB5_A1)}return(Me===i.R16F||Me===i.R32F||Me===i.RG16F||Me===i.RG32F||Me===i.RGBA16F||Me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function w(A,b,K){return _(A,K)===!0||A.isFramebufferTexture&&A.minFilter!==Ct&&A.minFilter!==zt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){return A===Ct||A===bo||A===rr?i.NEAREST:i.LINEAR}function C(A){let b=A.target;b.removeEventListener("dispose",C),M(b),b.isVideoTexture&&h.delete(b)}function B(A){let b=A.target;b.removeEventListener("dispose",B),O(b)}function M(A){let b=n.get(A);if(b.__webglInit===void 0)return;let K=A.source,me=f.get(K);if(me){let _e=me[b.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&S(A),Object.keys(me).length===0&&f.delete(K)}n.remove(A)}function S(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let K=A.source,me=f.get(K);delete me[b.__cacheKey],o.memory.textures--}function O(A){let b=A.texture,K=n.get(A),me=n.get(b);if(me.__webglTexture!==void 0&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(K.__webglFramebuffer[_e]))for(let Me=0;Me<K.__webglFramebuffer[_e].length;Me++)i.deleteFramebuffer(K.__webglFramebuffer[_e][Me]);else i.deleteFramebuffer(K.__webglFramebuffer[_e]);K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer[_e])}else{if(Array.isArray(K.__webglFramebuffer))for(let _e=0;_e<K.__webglFramebuffer.length;_e++)i.deleteFramebuffer(K.__webglFramebuffer[_e]);else i.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&i.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&i.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let _e=0;_e<K.__webglColorRenderbuffer.length;_e++)K.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(K.__webglColorRenderbuffer[_e]);K.__webglDepthRenderbuffer&&i.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let _e=0,Me=b.length;_e<Me;_e++){let Ue=n.get(b[_e]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),o.memory.textures--),n.remove(b[_e])}n.remove(b),n.remove(A)}let z=0;function j(){z=0}function U(){let A=z;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),z+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Q(A,b){let K=n.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){let me=A.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,A,b);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function le(A,b){let K=n.get(A);if(A.version>0&&K.__version!==A.version){J(K,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function te(A,b){let K=n.get(A);if(A.version>0&&K.__version!==A.version){J(K,A,b);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function X(A,b){let K=n.get(A);if(A.version>0&&K.__version!==A.version){de(K,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let N={[Qn]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},E={[Ct]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[nc]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Y={[np]:i.NEVER,[lp]:i.ALWAYS,[ip]:i.LESS,[pf]:i.LEQUAL,[sp]:i.EQUAL,[ap]:i.GEQUAL,[rp]:i.GREATER,[op]:i.NOTEQUAL};function F(A,b,K){if(K?(i.texParameteri(A,i.TEXTURE_WRAP_S,N[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,N[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,N[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,E[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,E[b.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==ln||b.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,T(b.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==Ct&&b.minFilter!==zt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Y[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let me=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Ct||b.minFilter!==rr&&b.minFilter!==di||b.type===Jn&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===nn&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(A,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function q(A,b){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",C));let me=b.source,_e=f.get(me);_e===void 0&&(_e={},f.set(me,_e));let Me=G(b);if(Me!==A.__cacheKey){_e[Me]===void 0&&(_e[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),_e[Me].usedTimes++;let Ue=_e[A.__cacheKey];Ue!==void 0&&(_e[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(b)),A.__cacheKey=Me,A.__webglTexture=_e[Me].texture}return K}function J(A,b,K){let me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(me=i.TEXTURE_3D);let _e=q(A,b),Me=b.source;t.bindTexture(me,A.__webglTexture,i.TEXTURE0+K);let Ue=n.get(Me);if(Me.version!==Ue.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let Re=at.getPrimaries(at.workingColorSpace),H=b.colorSpace===tn?null:at.getPrimaries(b.colorSpace),L=b.colorSpace===tn||Re===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let Z=p(b)&&d(b.image)===!1,V=v(b.image,Z,!1,s.maxTextureSize);V=Pe(b,V);let Le=d(V)||a,ae=r.convert(b.format,b.colorSpace),be=r.convert(b.type),xe=y(b.internalFormat,ae,be,b.colorSpace,b.isVideoTexture);F(me,b,Le);let I,ne=b.mipmaps,he=a&&b.isVideoTexture!==!0&&xe!==hf,Ce=Ue.__version===void 0||_e===!0,ye=w(b,V,Le);if(b.isDepthTexture)xe=i.DEPTH_COMPONENT,a?b.type===Jn?xe=i.DEPTH_COMPONENT32F:b.type===hi?xe=i.DEPTH_COMPONENT24:b.type===Bi?xe=i.DEPTH24_STENCIL8:xe=i.DEPTH_COMPONENT16:b.type===Jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===zi&&xe===i.DEPTH_COMPONENT&&b.type!==ic&&b.type!==hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=hi,be=r.convert(b.type)),b.format===As&&xe===i.DEPTH_COMPONENT&&(xe=i.DEPTH_STENCIL,b.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Bi,be=r.convert(b.type))),Ce&&(he?t.texStorage2D(i.TEXTURE_2D,1,xe,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,xe,V.width,V.height,0,ae,be,null));else if(b.isDataTexture)if(ne.length>0&&Le){he&&Ce&&t.texStorage2D(i.TEXTURE_2D,ye,xe,ne[0].width,ne[0].height);for(let ce=0,D=ne.length;ce<D;ce++)I=ne[ce],he?t.texSubImage2D(i.TEXTURE_2D,ce,0,0,I.width,I.height,ae,be,I.data):t.texImage2D(i.TEXTURE_2D,ce,xe,I.width,I.height,0,ae,be,I.data);b.generateMipmaps=!1}else he?(Ce&&t.texStorage2D(i.TEXTURE_2D,ye,xe,V.width,V.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,V.width,V.height,ae,be,V.data)):t.texImage2D(i.TEXTURE_2D,0,xe,V.width,V.height,0,ae,be,V.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,xe,ne[0].width,ne[0].height,V.depth);for(let ce=0,D=ne.length;ce<D;ce++)I=ne[ce],b.format!==pn?ae!==null?he?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,I.width,I.height,V.depth,ae,I.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,xe,I.width,I.height,V.depth,0,I.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,I.width,I.height,V.depth,ae,be,I.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,xe,I.width,I.height,V.depth,0,ae,be,I.data)}else{he&&Ce&&t.texStorage2D(i.TEXTURE_2D,ye,xe,ne[0].width,ne[0].height);for(let ce=0,D=ne.length;ce<D;ce++)I=ne[ce],b.format!==pn?ae!==null?he?t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,I.width,I.height,ae,I.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,xe,I.width,I.height,0,I.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?t.texSubImage2D(i.TEXTURE_2D,ce,0,0,I.width,I.height,ae,be,I.data):t.texImage2D(i.TEXTURE_2D,ce,xe,I.width,I.height,0,ae,be,I.data)}else if(b.isDataArrayTexture)he?(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,xe,V.width,V.height,V.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ae,be,V.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,V.width,V.height,V.depth,0,ae,be,V.data);else if(b.isData3DTexture)he?(Ce&&t.texStorage3D(i.TEXTURE_3D,ye,xe,V.width,V.height,V.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ae,be,V.data)):t.texImage3D(i.TEXTURE_3D,0,xe,V.width,V.height,V.depth,0,ae,be,V.data);else if(b.isFramebufferTexture){if(Ce)if(he)t.texStorage2D(i.TEXTURE_2D,ye,xe,V.width,V.height);else{let ce=V.width,D=V.height;for(let Ee=0;Ee<ye;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,xe,ce,D,0,ae,be,null),ce>>=1,D>>=1}}else if(ne.length>0&&Le){he&&Ce&&t.texStorage2D(i.TEXTURE_2D,ye,xe,ne[0].width,ne[0].height);for(let ce=0,D=ne.length;ce<D;ce++)I=ne[ce],he?t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ae,be,I):t.texImage2D(i.TEXTURE_2D,ce,xe,ae,be,I);b.generateMipmaps=!1}else he?(Ce&&t.texStorage2D(i.TEXTURE_2D,ye,xe,V.width,V.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,be,V)):t.texImage2D(i.TEXTURE_2D,0,xe,ae,be,V);_(b,Le)&&x(me),Ue.__version=Me.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function de(A,b,K){if(b.image.length!==6)return;let me=q(A,b),_e=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+K);let Me=n.get(_e);if(_e.version!==Me.__version||me===!0){t.activeTexture(i.TEXTURE0+K);let Ue=at.getPrimaries(at.workingColorSpace),Re=b.colorSpace===tn?null:at.getPrimaries(b.colorSpace),H=b.colorSpace===tn||Ue===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let L=b.isCompressedTexture||b.image[0].isCompressedTexture,Z=b.image[0]&&b.image[0].isDataTexture,V=[];for(let ce=0;ce<6;ce++)!L&&!Z?V[ce]=v(b.image[ce],!1,!0,s.maxCubemapSize):V[ce]=Z?b.image[ce].image:b.image[ce],V[ce]=Pe(b,V[ce]);let Le=V[0],ae=d(Le)||a,be=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),I=y(b.internalFormat,be,xe,b.colorSpace),ne=a&&b.isVideoTexture!==!0,he=Me.__version===void 0||me===!0,Ce=w(b,Le,ae);F(i.TEXTURE_CUBE_MAP,b,ae);let ye;if(L){ne&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,I,Le.width,Le.height);for(let ce=0;ce<6;ce++){ye=V[ce].mipmaps;for(let D=0;D<ye.length;D++){let Ee=ye[D];b.format!==pn?be!==null?ne?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,0,0,Ee.width,Ee.height,be,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,I,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,0,0,Ee.width,Ee.height,be,xe,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,I,Ee.width,Ee.height,0,be,xe,Ee.data)}}}else{ye=b.mipmaps,ne&&he&&(ye.length>0&&Ce++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,I,V[0].width,V[0].height));for(let ce=0;ce<6;ce++)if(Z){ne?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,V[ce].width,V[ce].height,be,xe,V[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,I,V[ce].width,V[ce].height,0,be,xe,V[ce].data);for(let D=0;D<ye.length;D++){let Ie=ye[D].image[ce].image;ne?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,0,0,Ie.width,Ie.height,be,xe,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,I,Ie.width,Ie.height,0,be,xe,Ie.data)}}else{ne?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,be,xe,V[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,I,be,xe,V[ce]);for(let D=0;D<ye.length;D++){let Ee=ye[D];ne?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,0,0,be,xe,Ee.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,I,be,xe,Ee.image[ce])}}}_(b,ae)&&x(i.TEXTURE_CUBE_MAP),Me.__version=_e.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function pe(A,b,K,me,_e,Me){let Ue=r.convert(K.format,K.colorSpace),Re=r.convert(K.type),H=y(K.internalFormat,Ue,Re,K.colorSpace);if(!n.get(b).__hasExternalTextures){let Z=Math.max(1,b.width>>Me),V=Math.max(1,b.height>>Me);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Me,H,Z,V,b.depth,0,Ue,Re,null):t.texImage2D(_e,Me,H,Z,V,0,Ue,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ie(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,_e,n.get(K).__webglTexture,0,ue(b)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,_e,n.get(K).__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(A,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let me=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(K||ie(b)){let _e=b.depthTexture;_e&&_e.isDepthTexture&&(_e.type===Jn?me=i.DEPTH_COMPONENT32F:_e.type===hi&&(me=i.DEPTH_COMPONENT24));let Me=ue(b);ie(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,me,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,me,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,me,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let me=ue(b);K&&ie(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,b.width,b.height):ie(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let me=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let _e=0;_e<me.length;_e++){let Me=me[_e],Ue=r.convert(Me.format,Me.colorSpace),Re=r.convert(Me.type),H=y(Me.internalFormat,Ue,Re,Me.colorSpace),L=ue(b);K&&ie(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,L,H,b.width,b.height):ie(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L,H,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,H,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q(b.depthTexture,0);let me=n.get(b.depthTexture).__webglTexture,_e=ue(b);if(b.depthTexture.format===zi)ie(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(b.depthTexture.format===As)ie(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Se(A){let b=n.get(A),K=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");fe(b.__webglFramebuffer,A)}else if(K){b.__webglDepthbuffer=[];for(let me=0;me<6;me++)t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[me]),b.__webglDepthbuffer[me]=i.createRenderbuffer(),W(b.__webglDepthbuffer[me],A,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),W(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(A,b,K){let me=n.get(A);b!==void 0&&pe(me.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Se(A)}function k(A){let b=A.texture,K=n.get(A),me=n.get(b);A.addEventListener("dispose",B),A.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=b.version,o.memory.textures++);let _e=A.isWebGLCubeRenderTarget===!0,Me=A.isWebGLMultipleRenderTargets===!0,Ue=d(A)||a;if(_e){K.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(a&&b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[Re]=[];for(let H=0;H<b.mipmaps.length;H++)K.__webglFramebuffer[Re][H]=i.createFramebuffer()}else K.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let Re=0;Re<b.mipmaps.length;Re++)K.__webglFramebuffer[Re]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Me)if(s.drawBuffers){let Re=A.texture;for(let H=0,L=Re.length;H<L;H++){let Z=n.get(Re[H]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&ie(A)===!1){let Re=Me?b:[b];K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let H=0;H<Re.length;H++){let L=Re[H];K.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[H]);let Z=r.convert(L.format,L.colorSpace),V=r.convert(L.type),Le=y(L.internalFormat,Z,V,L.colorSpace,A.isXRRenderTarget===!0),ae=ue(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,K.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),W(K.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),F(i.TEXTURE_CUBE_MAP,b,Ue);for(let Re=0;Re<6;Re++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)pe(K.__webglFramebuffer[Re][H],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,H);else pe(K.__webglFramebuffer[Re],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);_(b,Ue)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){let Re=A.texture;for(let H=0,L=Re.length;H<L;H++){let Z=Re[H],V=n.get(Z);t.bindTexture(i.TEXTURE_2D,V.__webglTexture),F(i.TEXTURE_2D,Z,Ue),pe(K.__webglFramebuffer,A,Z,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,0),_(Z,Ue)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?Re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Re,me.__webglTexture),F(Re,b,Ue),a&&b.mipmaps&&b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)pe(K.__webglFramebuffer[H],A,b,i.COLOR_ATTACHMENT0,Re,H);else pe(K.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Re,0);_(b,Ue)&&x(Re),t.unbindTexture()}A.depthBuffer&&Se(A)}function ee(A){let b=d(A)||a,K=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let me=0,_e=K.length;me<_e;me++){let Me=K[me];if(_(Me,b)){let Ue=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(Me).__webglTexture;t.bindTexture(Ue,Re),x(Ue),t.unbindTexture()}}}function ge(A){if(a&&A.samples>0&&ie(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],K=A.width,me=A.height,_e=i.COLOR_BUFFER_BIT,Me=[],Ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),H=A.isWebGLMultipleRenderTargets===!0;if(H)for(let L=0;L<b.length;L++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let L=0;L<b.length;L++){Me.push(i.COLOR_ATTACHMENT0+L),A.depthBuffer&&Me.push(Ue);let Z=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(Z===!1&&(A.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),H&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[L]),Z===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ue]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ue])),H){let V=n.get(b[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,K,me,0,0,K,me,_e,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let L=0;L<b.length;L++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,Re.__webglColorRenderbuffer[L]);let Z=n.get(b[L]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function ue(A){return Math.min(s.maxSamples,A.samples)}function ie(A){let b=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Pe(A,b){let K=A.colorSpace,me=A.format,_e=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===pl||K!==Pt&&K!==tn&&(at.getTransfer(K)===vt?a===!1?e.has("EXT_sRGB")===!0&&me===pn?(A.format=pl,A.minFilter=zt,A.generateMipmaps=!1):b=Ro.sRGBToLinear(b):(me!==pn||_e!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}this.allocateTextureUnit=U,this.resetTextureUnits=j,this.setTexture2D=Q,this.setTexture2DArray=le,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=ve,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ie}function hv(i,e,t){let n=t.isWebGL2;function s(r,o=tn){let a,l=at.getTransfer(o);if(r===fi)return i.UNSIGNED_BYTE;if(r===rf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===of)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Wd)return i.BYTE;if(r===Xd)return i.SHORT;if(r===ic)return i.UNSIGNED_SHORT;if(r===sf)return i.INT;if(r===hi)return i.UNSIGNED_INT;if(r===Jn)return i.FLOAT;if(r===nn)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qd)return i.ALPHA;if(r===pn)return i.RGBA;if(r===Yd)return i.LUMINANCE;if(r===Kd)return i.LUMINANCE_ALPHA;if(r===zi)return i.DEPTH_COMPONENT;if(r===As)return i.DEPTH_STENCIL;if(r===pl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Zd)return i.RED;if(r===af)return i.RED_INTEGER;if(r===$d)return i.RG;if(r===lf)return i.RG_INTEGER;if(r===cf)return i.RGBA_INTEGER;if(r===wa||r===Ra||r===Ca||r===Pa)if(l===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ca)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ph||r===mh||r===gh||r===xh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ph)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===vh||r===_h)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===vh)return l===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===_h)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yh||r===Mh||r===bh||r===Sh||r===Eh||r===Th||r===Ah||r===wh||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===Dh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===yh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Eh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Th)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ah)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ch)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ph)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ih)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===La||r===Uh||r===Nh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===La)return l===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Uh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jd||r===Oh||r===Fh||r===Bh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===La)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Oh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Rl=class extends ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},it=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},uv={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cl=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,v=t.getContextAttributes(),d=null,p=null,_=[],x=[],y=new Te,w=null,T=new ct;T.layers.enable(1),T.viewport=new dt;let C=new ct;C.layers.enable(2),C.viewport=new dt;let B=[T,C],M=new Rl;M.layers.enable(1),M.layers.enable(2);let S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let q=_[F];return q===void 0&&(q=new cr,_[F]=q),q.getTargetRaySpace()},this.getControllerGrip=function(F){let q=_[F];return q===void 0&&(q=new cr,_[F]=q),q.getGripSpace()},this.getHand=function(F){let q=_[F];return q===void 0&&(q=new cr,_[F]=q),q.getHandSpace()};function z(F){let q=x.indexOf(F.inputSource);if(q===-1)return;let J=_[q];J!==void 0&&(J.update(F.inputSource,F.frame,c||o),J.dispatchEvent({type:F.type,data:F.inputSource}))}function j(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",U);for(let F=0;F<_.length;F++){let q=x[F];q!==null&&(x[F]=null,_[F].disconnect(q))}S=null,O=null,e.setRenderTarget(d),m=null,f=null,u=null,s=null,p=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new Bt(m.framebufferWidth,m.framebufferHeight,{format:pn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let q=null,J=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=v.stencil?As:zi,J=v.stencil?Bi:hi);let pe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Bt(f.textureWidth,f.textureHeight,{format:pn,type:fi,depthTexture:new Oo(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let W=e.properties.get(p);W.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(F){for(let q=0;q<F.removed.length;q++){let J=F.removed[q],de=x.indexOf(J);de>=0&&(x[de]=null,_[de].disconnect(J))}for(let q=0;q<F.added.length;q++){let J=F.added[q],de=x.indexOf(J);if(de===-1){for(let W=0;W<_.length;W++)if(W>=x.length){x.push(J),de=W;break}else if(x[W]===null){x[W]=J,de=W;break}if(de===-1)break}let pe=_[de];pe&&pe.connect(J)}}let G=new P,Q=new P;function le(F,q,J){G.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(J.matrixWorld);let de=G.distanceTo(Q),pe=q.projectionMatrix.elements,W=J.projectionMatrix.elements,fe=pe[14]/(pe[10]-1),Se=pe[14]/(pe[10]+1),ve=(pe[9]+1)/pe[5],k=(pe[9]-1)/pe[5],ee=(pe[8]-1)/pe[0],ge=(W[8]+1)/W[0],ue=fe*ee,ie=fe*ge,we=de/(-ee+ge),Pe=we*-ee;q.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Pe),F.translateZ(we),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let A=fe+we,b=Se+we,K=ue-Pe,me=ie+(de-Pe),_e=ve*Se/b*A,Me=k*Se/b*A;F.projectionMatrix.makePerspective(K,me,_e,Me,A,b),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function te(F,q){q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;M.near=C.near=T.near=F.near,M.far=C.far=T.far=F.far,(S!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,O=M.far);let q=F.parent,J=M.cameras;te(M,q);for(let de=0;de<J.length;de++)te(J[de],q);J.length===2?le(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),X(F,M,q)};function X(F,q,J){J===null?F.matrix.copy(q.matrixWorld):(F.matrix.copy(J.matrixWorld),F.matrix.invert(),F.matrix.multiply(q.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(q.projectionMatrix),F.projectionMatrixInverse.copy(q.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Rs*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)};let N=null;function E(F,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let J=h.views;m!==null&&(e.setRenderTargetFramebuffer(p,m.framebuffer),e.setRenderTarget(p));let de=!1;J.length!==M.cameras.length&&(M.cameras.length=0,de=!0);for(let pe=0;pe<J.length;pe++){let W=J[pe],fe=null;if(m!==null)fe=m.getViewport(W);else{let ve=u.getViewSubImage(f,W);fe=ve.viewport,pe===0&&(e.setRenderTargetTextures(p,ve.colorTexture,f.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(p))}let Se=B[pe];Se===void 0&&(Se=new ct,Se.layers.enable(pe),Se.viewport=new dt,B[pe]=Se),Se.matrix.fromArray(W.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(W.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(fe.x,fe.y,fe.width,fe.height),pe===0&&(M.matrix.copy(Se.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),de===!0&&M.cameras.push(Se)}}for(let J=0;J<_.length;J++){let de=x[J],pe=_[J];de!==null&&pe!==void 0&&pe.update(de,q,c||o)}N&&N(F,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Y=new _f;Y.setAnimationLoop(E),this.setAnimationLoop=function(F){N=F},this.dispose=function(){}}};function fv(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,vf(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,y)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,_,x):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Ft&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Ft&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(d.envMap.value=_,d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap){d.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,d.lightMapTransform)}p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,_,x){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=x*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),e.get(p).envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&d.clearcoatNormalScale.value.negate())),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let _=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",d));let w=x.program;n.updateUBOMapping(_,w);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let x=u();_.__bindingPointIndex=x;let y=i.createBuffer(),w=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,C=y.length;T<C;T++){let B=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,S=B.length;M<S;M++){let O=B[M];if(m(O,T,M,w)===!0){let z=O.__offset,j=Array.isArray(O.value)?O.value:[O.value],U=0;for(let G=0;G<j.length;G++){let Q=j[G],le=v(Q);typeof Q=="number"||typeof Q=="boolean"?(O.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,z+U,O.__data)):Q.isMatrix3?(O.__data[0]=Q.elements[0],O.__data[1]=Q.elements[1],O.__data[2]=Q.elements[2],O.__data[3]=0,O.__data[4]=Q.elements[3],O.__data[5]=Q.elements[4],O.__data[6]=Q.elements[5],O.__data[7]=0,O.__data[8]=Q.elements[6],O.__data[9]=Q.elements[7],O.__data[10]=Q.elements[8],O.__data[11]=0):(Q.toArray(O.__data,U),U+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,x,y,w){let T=_.value,C=x+"_"+y;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let B=w[C];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return w[C]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function g(_){let x=_.uniforms,y=0,w=16;for(let C=0,B=x.length;C<B;C++){let M=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,O=M.length;S<O;S++){let z=M[S],j=Array.isArray(z.value)?z.value:[z.value];for(let U=0,G=j.length;U<G;U++){let Q=j[U],le=v(Q),te=y%w;te!==0&&w-te<le.boundary&&(y+=w-te),z.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=le.storage}}}let T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function d(_){let x=_.target;x.removeEventListener("dispose",d);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xr=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this._useLegacyLights=!1,this.toneMapping=Fn,this.toneMappingExposure=1;let x=this,y=!1,w=0,T=0,C=null,B=-1,M=null,S=new dt,O=new dt,z=null,j=new Ne(0),U=0,G=t.width,Q=t.height,le=1,te=null,X=null,N=new dt(0,0,G,Q),E=new dt(0,0,G,Q),Y=!1,F=new gr,q=!1,J=!1,de=null,pe=new Ye,W=new Te,fe=new P,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ve(){return C===null?le:1}let k=n;function ee(R,$){for(let re=0;re<R.length;re++){let oe=R[re],se=t.getContext(oe,$);if(se!==null)return se}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let $=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&$.shift(),k=ee($,R),k===null)throw ee($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ge,ue,ie,we,Pe,A,b,K,me,_e,Me,Ue,Re,H,L,Z,V,Le,ae,be,xe,I,ne,he;function Ce(){ge=new Ig(k),ue=new Ag(k,ge,e),ge.init(ue),I=new hv(k,ge,ue),ie=new lv(k,ge,ue),we=new Ng(k),Pe=new $x,A=new cv(k,ge,ie,Pe,ue,I,we),b=new Rg(x),K=new Lg(x),me=new Vp(k,ue),ne=new Eg(k,ge,me,ue),_e=new Dg(k,me,we,ne),Me=new zg(k,_e,me,we),ae=new Bg(k,ue,A),Z=new wg(Pe),Ue=new Zx(x,b,K,ge,ue,ne,Z),Re=new fv(x,Pe),H=new jx,L=new sv(ge,ue),Le=new Sg(x,b,K,ie,Me,f,l),V=new av(x,Me,ue),he=new dv(k,we,ue,ie),be=new Tg(k,ge,we,ue),xe=new Ug(k,ge,we,ue),we.programs=Ue.programs,x.capabilities=ue,x.extensions=ge,x.properties=Pe,x.renderLists=H,x.shadowMap=V,x.state=ie,x.info=we}Ce();let ye=new Cl(x,k);this.xr=ye,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(R){R!==void 0&&(le=R,this.setSize(G,Q,!1))},this.getSize=function(R){return R.set(G,Q)},this.setSize=function(R,$,re=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Q=$,t.width=Math.floor(R*le),t.height=Math.floor($*le),re===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(G*le,Q*le).floor()},this.setDrawingBufferSize=function(R,$,re){G=R,Q=$,le=re,t.width=Math.floor(R*re),t.height=Math.floor($*re),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(N)},this.setViewport=function(R,$,re,oe){R.isVector4?N.set(R.x,R.y,R.z,R.w):N.set(R,$,re,oe),ie.viewport(S.copy(N).multiplyScalar(le).floor())},this.getScissor=function(R){return R.copy(E)},this.setScissor=function(R,$,re,oe){R.isVector4?E.set(R.x,R.y,R.z,R.w):E.set(R,$,re,oe),ie.scissor(O.copy(E).multiplyScalar(le).floor())},this.getScissorTest=function(){return Y},this.setScissorTest=function(R){ie.setScissorTest(Y=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){X=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(R=!0,$=!0,re=!0){let oe=0;if(R){let se=!1;if(C!==null){let Oe=C.texture.format;se=Oe===cf||Oe===lf||Oe===af}if(se){let Oe=C.texture.type,He=Oe===fi||Oe===hi||Oe===ic||Oe===Bi||Oe===rf||Oe===of,Xe=Le.getClearColor(),Ke=Le.getClearAlpha(),Qe=Xe.r,Ze=Xe.g,$e=Xe.b;He?(m[0]=Qe,m[1]=Ze,m[2]=$e,m[3]=Ke,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=Qe,g[1]=Ze,g[2]=$e,g[3]=Ke,k.clearBufferiv(k.COLOR,0,g))}else oe|=k.COLOR_BUFFER_BIT}$&&(oe|=k.DEPTH_BUFFER_BIT),re&&(oe|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),H.dispose(),L.dispose(),Pe.dispose(),b.dispose(),K.dispose(),Me.dispose(),ne.dispose(),he.dispose(),Ue.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Dt),ye.removeEventListener("sessionend",qe),de&&(de.dispose(),de=null),ht.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let R=we.autoReset,$=V.enabled,re=V.autoUpdate,oe=V.needsUpdate,se=V.type;Ce(),we.autoReset=R,V.enabled=$,V.autoUpdate=re,V.needsUpdate=oe,V.type=se}function Ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ie(R){let $=R.target;$.removeEventListener("dispose",Ie),Ge($)}function Ge(R){Ve(R),Pe.remove(R)}function Ve(R){let $=Pe.get(R).programs;$!==void 0&&($.forEach(function(re){Ue.releaseProgram(re)}),R.isShaderMaterial&&Ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,re,oe,se,Oe){$===null&&($=Se);let He=se.isMesh&&se.matrixWorld.determinant()<0,Xe=ld(R,$,re,oe,se);ie.setMaterial(oe,He);let Ke=re.index,Qe=1;if(oe.wireframe===!0){if(Ke=_e.getWireframeAttribute(re),Ke===void 0)return;Qe=2}let Ze=re.drawRange,$e=re.attributes.position,At=Ze.start*Qe,rn=(Ze.start+Ze.count)*Qe;Oe!==null&&(At=Math.max(At,Oe.start*Qe),rn=Math.min(rn,(Oe.start+Oe.count)*Qe)),Ke!==null?(At=Math.max(At,0),rn=Math.min(rn,Ke.count)):$e!=null&&(At=Math.max(At,0),rn=Math.min(rn,$e.count));let Ut=rn-At;if(Ut<0||Ut===1/0)return;ne.setup(se,oe,Xe,re,Ke);let Gn,Mt=be;if(Ke!==null&&(Gn=me.get(Ke),Mt=xe,Mt.setIndex(Gn)),se.isMesh)oe.wireframe===!0?(ie.setLineWidth(oe.wireframeLinewidth*ve()),Mt.setMode(k.LINES)):Mt.setMode(k.TRIANGLES);else if(se.isLine){let tt=oe.linewidth;tt===void 0&&(tt=1),ie.setLineWidth(tt*ve()),se.isLineSegments?Mt.setMode(k.LINES):se.isLineLoop?Mt.setMode(k.LINE_LOOP):Mt.setMode(k.LINE_STRIP)}else se.isPoints?Mt.setMode(k.POINTS):se.isSprite&&Mt.setMode(k.TRIANGLES);if(se.isBatchedMesh)Mt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)Mt.renderInstances(At,Ut,se.count);else if(re.isInstancedBufferGeometry){let tt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Sa=Math.min(re.instanceCount,tt);Mt.renderInstances(At,Ut,Sa)}else Mt.render(At,Ut)};function ot(R,$,re){R.transparent===!0&&R.side===Et&&R.forceSinglePass===!1?(R.side=Ft,R.needsUpdate=!0,zr(R,$,re),R.side=Bn,R.needsUpdate=!0,zr(R,$,re),R.side=Et):zr(R,$,re)}this.compile=function(R,$,re=null){re===null&&(re=R),d=L.get(re),d.init(),_.push(d),re.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(d.pushLight(se),se.castShadow&&d.pushShadow(se))}),R!==re&&R.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(d.pushLight(se),se.castShadow&&d.pushShadow(se))}),d.setupLights(x._useLegacyLights);let oe=new Set;return R.traverse(function(se){let Oe=se.material;if(Oe)if(Array.isArray(Oe))for(let He=0;He<Oe.length;He++){let Xe=Oe[He];ot(Xe,re,se),oe.add(Xe)}else ot(Oe,re,se),oe.add(Oe)}),_.pop(),d=null,oe},this.compileAsync=function(R,$,re=null){let oe=this.compile(R,$,re);return new Promise(se=>{function Oe(){if(oe.forEach(function(He){Pe.get(He).currentProgram.isReady()&&oe.delete(He)}),oe.size===0){se(R);return}setTimeout(Oe,10)}ge.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let lt=null;function mt(R){lt&&lt(R)}function Dt(){ht.stop()}function qe(){ht.start()}let ht=new _f;ht.setAnimationLoop(mt),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(R){lt=R,ye.setAnimationLoop(R),R===null?ht.stop():ht.start()},ye.addEventListener("sessionstart",Dt),ye.addEventListener("sessionend",qe),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera($),$=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,$,C),d=L.get(R,_.length),d.init(),_.push(d),pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F.setFromProjectionMatrix(pe),J=this.localClippingEnabled,q=Z.init(this.clippingPlanes,J),v=H.get(R,p.length),v.init(),p.push(v),Vt(R,$,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(te,X),this.info.render.frame++,q===!0&&Z.beginShadows();let re=d.state.shadowsArray;if(V.render(re,R,$),q===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset(),Le.render(v,R),d.setupLights(x._useLegacyLights),$.isArrayCamera){let oe=$.cameras;for(let se=0,Oe=oe.length;se<Oe;se++){let He=oe[se];Fr(v,R,He,He.viewport)}}else Fr(v,R,$);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,$),ne.resetDefaultState(),B=-1,M=null,_.pop(),_.length>0?d=_[_.length-1]:d=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Vt(R,$,re,oe){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||F.intersectsSprite(R)){oe&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);let He=Me.update(R),Xe=R.material;Xe.visible&&v.push(R,He,Xe,re,fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||F.intersectsObject(R))){let He=Me.update(R),Xe=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),fe.copy(He.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Xe)){let Ke=He.groups;for(let Qe=0,Ze=Ke.length;Qe<Ze;Qe++){let $e=Ke[Qe],At=Xe[$e.materialIndex];At&&At.visible&&v.push(R,He,At,re,fe.z,$e)}}else Xe.visible&&v.push(R,He,Xe,re,fe.z,null)}}let Oe=R.children;for(let He=0,Xe=Oe.length;He<Xe;He++)Vt(Oe[He],$,re,oe)}function Fr(R,$,re,oe){let se=R.opaque,Oe=R.transmissive,He=R.transparent;d.setupLightsView(re),q===!0&&Z.setGlobalState(x.clippingPlanes,re),Oe.length>0&&ad(se,Oe,$,re),oe&&ie.viewport(S.copy(oe)),se.length>0&&Br(se,$,re),Oe.length>0&&Br(Oe,$,re),He.length>0&&Br(He,$,re),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function ad(R,$,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;let Oe=ue.isWebGL2;de===null&&(de=new Bt(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")?nn:fi,minFilter:di,samples:Oe?4:0})),x.getDrawingBufferSize(W),Oe?de.setSize(W.x,W.y):de.setSize(wo(W.x),wo(W.y));let He=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(j),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let Xe=x.toneMapping;x.toneMapping=Fn,Br(R,re,oe),A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de);let Ke=!1;for(let Qe=0,Ze=$.length;Qe<Ze;Qe++){let $e=$[Qe],At=$e.object,rn=$e.geometry,Ut=$e.material,Gn=$e.group;if(Ut.side===Et&&At.layers.test(oe.layers)){let Mt=Ut.side;Ut.side=Ft,Ut.needsUpdate=!0,ih(At,re,oe,rn,Ut,Gn),Ut.side=Mt,Ut.needsUpdate=!0,Ke=!0}}Ke===!0&&(A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de)),x.setRenderTarget(He),x.setClearColor(j,U),x.toneMapping=Xe}function Br(R,$,re){let oe=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Oe=R.length;se<Oe;se++){let He=R[se],Xe=He.object,Ke=He.geometry,Qe=oe===null?He.material:oe,Ze=He.group;Xe.layers.test(re.layers)&&ih(Xe,$,re,Ke,Qe,Ze)}}function ih(R,$,re,oe,se,Oe){R.onBeforeRender(x,$,re,oe,se,Oe),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),se.onBeforeRender(x,$,re,oe,R,Oe),se.transparent===!0&&se.side===Et&&se.forceSinglePass===!1?(se.side=Ft,se.needsUpdate=!0,x.renderBufferDirect(re,$,oe,se,R,Oe),se.side=Bn,se.needsUpdate=!0,x.renderBufferDirect(re,$,oe,se,R,Oe),se.side=Et):x.renderBufferDirect(re,$,oe,se,R,Oe),R.onAfterRender(x,$,re,oe,se,Oe)}function zr(R,$,re){$.isScene!==!0&&($=Se);let oe=Pe.get(R),se=d.state.lights,Oe=d.state.shadowsArray,He=se.state.version,Xe=Ue.getParameters(R,se.state,Oe,$,re),Ke=Ue.getProgramCacheKey(Xe),Qe=oe.programs;oe.environment=R.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(R.isMeshStandardMaterial?K:b).get(R.envMap||oe.environment),Qe===void 0&&(R.addEventListener("dispose",Ie),Qe=new Map,oe.programs=Qe);let Ze=Qe.get(Ke);if(Ze!==void 0){if(oe.currentProgram===Ze&&oe.lightsStateVersion===He)return rh(R,Xe),Ze}else Xe.uniforms=Ue.getUniforms(R),R.onBuild(re,Xe,x),R.onBeforeCompile(Xe,x),Ze=Ue.acquireProgram(Xe,Ke),Qe.set(Ke,Ze),oe.uniforms=Xe.uniforms;let $e=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=Z.uniform),rh(R,Xe),oe.needsLights=hd(R),oe.lightsStateVersion=He,oe.needsLights&&($e.ambientLightColor.value=se.state.ambient,$e.lightProbe.value=se.state.probe,$e.directionalLights.value=se.state.directional,$e.directionalLightShadows.value=se.state.directionalShadow,$e.spotLights.value=se.state.spot,$e.spotLightShadows.value=se.state.spotShadow,$e.rectAreaLights.value=se.state.rectArea,$e.ltc_1.value=se.state.rectAreaLTC1,$e.ltc_2.value=se.state.rectAreaLTC2,$e.pointLights.value=se.state.point,$e.pointLightShadows.value=se.state.pointShadow,$e.hemisphereLights.value=se.state.hemi,$e.directionalShadowMap.value=se.state.directionalShadowMap,$e.directionalShadowMatrix.value=se.state.directionalShadowMatrix,$e.spotShadowMap.value=se.state.spotShadowMap,$e.spotLightMatrix.value=se.state.spotLightMatrix,$e.spotLightMap.value=se.state.spotLightMap,$e.pointShadowMap.value=se.state.pointShadowMap,$e.pointShadowMatrix.value=se.state.pointShadowMatrix),oe.currentProgram=Ze,oe.uniformsList=null,Ze}function sh(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=Ss.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function rh(R,$){let re=Pe.get(R);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function ld(R,$,re,oe,se){$.isScene!==!0&&($=Se),A.resetTextureUnits();let Oe=$.fog,He=oe.isMeshStandardMaterial?$.environment:null,Xe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pt,Ke=(oe.isMeshStandardMaterial?K:b).get(oe.envMap||He),Qe=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ze=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),$e=!!re.morphAttributes.position,At=!!re.morphAttributes.normal,rn=!!re.morphAttributes.color,Ut=Fn;oe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=x.toneMapping);let Gn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Mt=Gn!==void 0?Gn.length:0,tt=Pe.get(oe),Sa=d.state.lights;if(q===!0&&(J===!0||R!==M)){let fn=R===M&&oe.id===B;Z.setState(oe,R,fn)}let St=!1;oe.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Sa.state.version||tt.outputColorSpace!==Xe||se.isBatchedMesh&&tt.batching===!1||!se.isBatchedMesh&&tt.batching===!0||se.isInstancedMesh&&tt.instancing===!1||!se.isInstancedMesh&&tt.instancing===!0||se.isSkinnedMesh&&tt.skinning===!1||!se.isSkinnedMesh&&tt.skinning===!0||se.isInstancedMesh&&tt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&tt.instancingColor===!1&&se.instanceColor!==null||tt.envMap!==Ke||oe.fog===!0&&tt.fog!==Oe||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Z.numPlanes||tt.numIntersection!==Z.numIntersection)||tt.vertexAlphas!==Qe||tt.vertexTangents!==Ze||tt.morphTargets!==$e||tt.morphNormals!==At||tt.morphColors!==rn||tt.toneMapping!==Ut||ue.isWebGL2===!0&&tt.morphTargetsCount!==Mt)&&(St=!0):(St=!0,tt.__version=oe.version);let Ri=tt.currentProgram;St===!0&&(Ri=zr(oe,$,se));let oh=!1,Ks=!1,Ea=!1,Wt=Ri.getUniforms(),Ci=tt.uniforms;if(ie.useProgram(Ri.program)&&(oh=!0,Ks=!0,Ea=!0),oe.id!==B&&(B=oe.id,Ks=!0),oh||M!==R){Wt.setValue(k,"projectionMatrix",R.projectionMatrix),Wt.setValue(k,"viewMatrix",R.matrixWorldInverse);let fn=Wt.map.cameraPosition;fn!==void 0&&fn.setValue(k,fe.setFromMatrixPosition(R.matrixWorld)),ue.logarithmicDepthBuffer&&Wt.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Wt.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ks=!0,Ea=!0)}if(se.isSkinnedMesh){Wt.setOptional(k,se,"bindMatrix"),Wt.setOptional(k,se,"bindMatrixInverse");let fn=se.skeleton;fn&&(ue.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Wt.setValue(k,"boneTexture",fn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}se.isBatchedMesh&&(Wt.setOptional(k,se,"batchingTexture"),Wt.setValue(k,"batchingTexture",se._matricesTexture,A));let Ta=re.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0&&ue.isWebGL2===!0)&&ae.update(se,re,Ri),(Ks||tt.receiveShadow!==se.receiveShadow)&&(tt.receiveShadow=se.receiveShadow,Wt.setValue(k,"receiveShadow",se.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Ci.envMap.value=Ke,Ci.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),Ks&&(Wt.setValue(k,"toneMappingExposure",x.toneMappingExposure),tt.needsLights&&cd(Ci,Ea),Oe&&oe.fog===!0&&Re.refreshFogUniforms(Ci,Oe),Re.refreshMaterialUniforms(Ci,oe,le,Q,de),Ss.upload(k,sh(tt),Ci,A)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Ss.upload(k,sh(tt),Ci,A),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Wt.setValue(k,"center",se.center),Wt.setValue(k,"modelViewMatrix",se.modelViewMatrix),Wt.setValue(k,"normalMatrix",se.normalMatrix),Wt.setValue(k,"modelMatrix",se.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let fn=oe.uniformsGroups;for(let Aa=0,ud=fn.length;Aa<ud;Aa++)if(ue.isWebGL2){let ah=fn[Aa];he.update(ah,Ri),he.bind(ah,Ri)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ri}function cd(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function hd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,$,re){Pe.get(R.texture).__webglTexture=$,Pe.get(R.depthTexture).__webglTexture=re;let oe=Pe.get(R);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=re===void 0,oe.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,$){let re=Pe.get(R);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,re=0){C=R,w=$,T=re;let oe=!0,se=null,Oe=!1,He=!1;if(R){let Ke=Pe.get(R);Ke.__useDefaultFramebuffer!==void 0?(ie.bindFramebuffer(k.FRAMEBUFFER,null),oe=!1):Ke.__webglFramebuffer===void 0?A.setupRenderTarget(R):Ke.__hasExternalTextures&&A.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);let Qe=R.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(He=!0);let Ze=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[$])?se=Ze[$][re]:se=Ze[$],Oe=!0):ue.isWebGL2&&R.samples>0&&A.useMultisampledRTT(R)===!1?se=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?se=Ze[re]:se=Ze,S.copy(R.viewport),O.copy(R.scissor),z=R.scissorTest}else S.copy(N).multiplyScalar(le).floor(),O.copy(E).multiplyScalar(le).floor(),z=Y;if(ie.bindFramebuffer(k.FRAMEBUFFER,se)&&ue.drawBuffers&&oe&&ie.drawBuffers(R,se),ie.viewport(S),ie.scissor(O),ie.setScissorTest(z),Oe){let Ke=Pe.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ke.__webglTexture,re)}else if(He){let Ke=Pe.get(R.texture),Qe=$||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,re||0,Qe)}B=-1},this.readRenderTargetPixels=function(R,$,re,oe,se,Oe,He){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Xe=Xe[He]),Xe){ie.bindFramebuffer(k.FRAMEBUFFER,Xe);try{let Ke=R.texture,Qe=Ke.format,Ze=Ke.type;if(Qe!==pn&&I.convert(Qe)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $e=Ze===nn&&(ge.has("EXT_color_buffer_half_float")||ue.isWebGL2&&ge.has("EXT_color_buffer_float"));if(Ze!==fi&&I.convert(Ze)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ze===Jn&&(ue.isWebGL2||ge.has("OES_texture_float")||ge.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-oe&&re>=0&&re<=R.height-se&&k.readPixels($,re,oe,se,I.convert(Qe),I.convert(Ze),Oe)}finally{let Ke=C!==null?Pe.get(C).__webglFramebuffer:null;ie.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.copyFramebufferToTexture=function(R,$,re=0){let oe=Math.pow(2,-re),se=Math.floor($.image.width*oe),Oe=Math.floor($.image.height*oe);A.setTexture2D($,0),k.copyTexSubImage2D(k.TEXTURE_2D,re,0,0,R.x,R.y,se,Oe),ie.unbindTexture()},this.copyTextureToTexture=function(R,$,re,oe=0){let se=$.image.width,Oe=$.image.height,He=I.convert(re.format),Xe=I.convert(re.type);A.setTexture2D(re,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,re.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,re.unpackAlignment),$.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,oe,R.x,R.y,se,Oe,He,Xe,$.image.data):$.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,oe,R.x,R.y,$.mipmaps[0].width,$.mipmaps[0].height,He,$.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,oe,R.x,R.y,He,Xe,$.image),oe===0&&re.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(R,$,re,oe,se=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Oe=R.max.x-R.min.x+1,He=R.max.y-R.min.y+1,Xe=R.max.z-R.min.z+1,Ke=I.convert(oe.format),Qe=I.convert(oe.type),Ze;if(oe.isData3DTexture)A.setTexture3D(oe,0),Ze=k.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)A.setTexture2DArray(oe,0),Ze=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,oe.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,oe.unpackAlignment);let $e=k.getParameter(k.UNPACK_ROW_LENGTH),At=k.getParameter(k.UNPACK_IMAGE_HEIGHT),rn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ut=k.getParameter(k.UNPACK_SKIP_ROWS),Gn=k.getParameter(k.UNPACK_SKIP_IMAGES),Mt=re.isCompressedTexture?re.mipmaps[se]:re.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Mt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),re.isDataTexture||re.isData3DTexture?k.texSubImage3D(Ze,se,$.x,$.y,$.z,Oe,He,Xe,Ke,Qe,Mt.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Ze,se,$.x,$.y,$.z,Oe,He,Xe,Ke,Mt.data)):k.texSubImage3D(Ze,se,$.x,$.y,$.z,Oe,He,Xe,Ke,Qe,Mt),k.pixelStorei(k.UNPACK_ROW_LENGTH,$e),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At),k.pixelStorei(k.UNPACK_SKIP_PIXELS,rn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Gn),se===0&&oe.generateMipmaps&&k.generateMipmap(Ze),ie.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),ie.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,ie.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===sc?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===aa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ft?ki:ff}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ki?ft:Pt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Pl=class extends xr{};Pl.prototype.isWebGL1Renderer=!0;var Fo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kt=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new P,Gi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vr=class extends Jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,Qs=new P,ps=new P,ms=new P,gs=new Te,er=new Te,Tf=new Ye,lo=new P,tr=new P,co=new P,Ru=new Te,tl=new Te,Cu=new Te,Bo=class extends xt{constructor(e=new vr){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ds(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Gi(n,3,0,!1)),ds.setAttribute("uv",new Gi(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Tf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ho(lo.set(-.5,-.5,0),ms,o,ps,s,r),ho(tr.set(.5,-.5,0),ms,o,ps,s,r),ho(co.set(.5,.5,0),ms,o,ps,s,r),Ru.set(0,0),tl.set(1,0),Cu.set(1,1);let a=e.ray.intersectTriangle(lo,tr,co,!1,Qs);if(a===null&&(ho(tr.set(-.5,.5,0),ms,o,ps,s,r),tl.set(0,1),a=e.ray.intersectTriangle(lo,co,tr,!1,Qs),a===null))return;let l=e.ray.origin.distanceTo(Qs);l<e.near||l>e.far||t.push({distance:l,point:Qs.clone(),uv:Fi.getInterpolation(Qs,lo,tr,co,Ru,tl,Cu,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ho(i,e,t,n,s,r){gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(er.x=r*gs.x-s*gs.y,er.y=s*gs.x+r*gs.y):er.copy(gs),i.copy(e),i.x+=er.x,i.y+=er.y,i.applyMatrix4(Tf)}var Pu=new P,Lu=new dt,Iu=new dt,pv=new P,Du=new Ye,uo=new P,nl=new hn,Uu=new Ye,il=new Cs,zo=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingBox.expandByPoint(uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingSphere.expandByPoint(uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(s),e.ray.intersectsSphere(nl)!==!1&&(Uu.copy(s).invert(),il.copy(e.ray).applyMatrix4(Uu),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lu.fromBufferAttribute(s.attributes.skinIndex,e),Iu.fromBufferAttribute(s.attributes.skinWeight,e),Pu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Iu.getComponent(r);if(o!==0){let a=Lu.getComponent(r);Du.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(pv.copy(Pu).applyMatrix4(Du),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},_r=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ll=class extends kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ct,h=Ct,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new Ye,mv=new Ye,ko=class i{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:mv;Nu.multiplyMatrices(a,t[r]),Nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ll(t,e,e,pn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ei=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new Ye,Ou=new Ye,fo=[],Fu=new gn,gv=new Ye,nr=new ke,ir=new hn,wn=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Fu.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ir.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Ou.multiplyMatrices(n,xs),nr.matrixWorld=Ou,nr.raycast(e,fo);for(let o=0,a=fo.length;o<a;o++){let l=fo[o];l.instanceId=r,l.object=this,t.push(l)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vi=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bu=new P,zu=new P,ku=new Ye,sl=new Cs,po=new hn,Us=class extends xt{constructor(e=new rt,t=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bu.fromBufferAttribute(t,s-1),zu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bu.distanceTo(zu);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;ku.copy(s).invert(),sl.copy(e.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new P,h=new P,u=new P,f=new P,m=this.isLineSegments?2:1,g=n.index,d=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=p,y=_-1;x<y;x+=m){let w=g.getX(x),T=g.getX(x+1);if(c.fromBufferAttribute(d,w),h.fromBufferAttribute(d,T),sl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let B=e.ray.origin.distanceTo(f);B<e.near||B>e.far||t.push({distance:B,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=p,y=_-1;x<y;x+=m){if(c.fromBufferAttribute(d,x),h.fromBufferAttribute(d,x+1),sl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(f);T<e.near||T>e.far||t.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Hu=new P,Gu=new P,Ns=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Gu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Gu);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yr=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vu=new Ye,Il=new Cs,mo=new hn,go=new P,gi=class extends xt{constructor(e=new rt,t=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;Vu.copy(s).invert(),Il.copy(e.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,v=m;g<v;g++){let d=c.getX(g);go.fromBufferAttribute(u,d),Wu(go,d,l,s,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=f,v=m;g<v;g++)go.fromBufferAttribute(u,g),Wu(go,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wu(i,e,t,n,s,r,o){let a=Il.distanceSqToPoint(i);if(a<t){let l=new P;Il.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Os=class extends kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,l=new Ye;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ot(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ot(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Te,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ac(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var xo=new P,rl=new ac,ol=new ac,al=new ac,br=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),c=xo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),rl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,d),ol.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,d),al.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ol.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),al.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(rl.calc(l),ol.calc(l),al.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function xv(i,e){let t=1-i;return t*t*e}function vv(i,e){return 2*(1-i)*i*e}function _v(i,e){return i*i*e}function hr(i,e,t,n){return xv(i,e)+vv(i,t)+_v(i,n)}function yv(i,e){let t=1-i;return t*t*t*e}function Mv(i,e){let t=1-i;return 3*t*t*i*e}function bv(i,e){return 3*(1-i)*i*i*e}function Sv(i,e){return i*i*i*e}function ur(i,e,t,n,s){return yv(i,e)+Mv(i,t)+bv(i,n)+Sv(i,s)}var Go=class extends xn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,s.x,r.x,o.x,a.x),ur(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ul=class extends xn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,s.x,r.x,o.x,a.x),ur(e,s.y,r.y,o.y,a.y),ur(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends xn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends xn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends xn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,s.x,r.x,o.x),hr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends xn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hr(e,s.x,r.x,o.x),hr(e,s.y,r.y,o.y),hr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,l.x,c.x,h.x,u.x),Xu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:br,CubicBezierCurve:Go,CubicBezierCurve3:Ul,EllipseCurve:Mr,LineCurve:Vo,LineCurve3:Nl,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Xo,SplineCurve:qo}),Fl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ol[s.type]().fromJSON(s))}return this}},Yo=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wo(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Go(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Sr=class i extends rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,v=[],d=n/2,p=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(m,2));function _(){let y=new P,w=new P,T=0,C=(t-e)/n;for(let B=0;B<=r;B++){let M=[],S=B/r,O=S*(t-e)+e;for(let z=0;z<=s;z++){let j=z/s,U=j*l+a,G=Math.sin(U),Q=Math.cos(U);w.x=O*G,w.y=-S*n+d,w.z=O*Q,u.push(w.x,w.y,w.z),y.set(G,C,Q).normalize(),f.push(y.x,y.y,y.z),m.push(j,1-S),M.push(g++)}v.push(M)}for(let B=0;B<s;B++)for(let M=0;M<r;M++){let S=v[M][B],O=v[M+1][B],z=v[M+1][B+1],j=v[M][B+1];h.push(S,O,j),h.push(O,z,j),T+=6}c.addGroup(p,T,0),p+=T}function x(y){let w=g,T=new Te,C=new P,B=0,M=y===!0?e:t,S=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,d*S,0),f.push(0,S,0),m.push(.5,.5),g++;let O=g;for(let z=0;z<=s;z++){let U=z/s*l+a,G=Math.cos(U),Q=Math.sin(U);C.x=M*Q,C.y=d*S,C.z=M*G,u.push(C.x,C.y,C.z),f.push(0,S,0),T.x=G*.5+.5,T.y=Q*.5*S+.5,m.push(T.x,T.y),g++}for(let z=0;z<s;z++){let j=w+z,U=O+z;y===!0?h.push(U,U+1,j):h.push(U+1,U,j),B+=3}c.addGroup(p,B,y===!0?1:2),p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bl=class i extends rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new P,y=new P,w=new P;for(let T=0;T<t.length;T+=3)m(t[T+0],x),m(t[T+1],y),m(t[T+2],w),l(x,y,w,_)}function l(_,x,y,w){let T=w+1,C=[];for(let B=0;B<=T;B++){C[B]=[];let M=_.clone().lerp(y,B/T),S=x.clone().lerp(y,B/T),O=T-B;for(let z=0;z<=O;z++)z===0&&B===T?C[B][z]=M:C[B][z]=M.clone().lerp(S,z/O)}for(let B=0;B<T;B++)for(let M=0;M<2*(T-B)-1;M++){let S=Math.floor(M/2);M%2===0?(f(C[B][S+1]),f(C[B+1][S]),f(C[B][S])):(f(C[B][S+1]),f(C[B+1][S+1]),f(C[B+1][S]))}}function c(_){let x=new P;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let _=new P;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=d(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],y=o[_+2],w=o[_+4],T=Math.max(x,y,w),C=Math.min(x,y,w);T>.9&&C<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,x){let y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let _=new P,x=new P,y=new P,w=new P,T=new Te,C=new Te,B=new Te;for(let M=0,S=0;M<r.length;M+=9,S+=6){_.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),B.set(o[S+4],o[S+5]),w.copy(_).add(x).add(y).divideScalar(3);let O=d(w);v(T,S+0,_,O),v(C,S+2,x,O),v(B,S+4,y,O)}}function v(_,x,y,w){w<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=w/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Er=class extends Yo{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yo().fromJSON(s))}return this}},Ev={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Af(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,m;if(n&&(r=Cv(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Tr(r,o,t,a,l,m,0),o}};function Af(i,e,t,n,s){let r,o;if(s===kv(i,e,t,n)>0)for(r=e;r<t;r+=n)o=qu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=qu(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(wr(o),o=o.next),o}function Wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||bt(t.prev,t,t.next)===0)){if(wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Tr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Uv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Av(i,n,s,r):Tv(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),wr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wv(Wi(i),e,t),Tr(i,e,t,n,s,r,2)):o===2&&Rv(i,e,t,n,s,r):Tr(Wi(i),e,t,n,s,r,1);break}}}function Tv(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&ys(s,a,r,l,o,c,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Av(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,d=h>u?h>f?h:f:u>f?u:f,p=zl(m,g,e,t,n),_=zl(v,d,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&ys(a,h,l,u,c,f,x.x,x.y)&&bt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=m&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&ys(a,h,l,u,c,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&ys(a,h,l,u,c,f,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&ys(a,h,l,u,c,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&wf(s,n,n.next,r)&&Ar(s,r)&&Ar(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),wr(n),wr(n.next),n=i=r),n=n.next}while(n!==i);return Wi(n)}function Rv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fv(o,a)){let l=Rf(o,a);o=Wi(o,o.next),l=Wi(l,l.next),Tr(o,e,t,n,s,r,0),Tr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cv(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Af(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ov(c));for(s.sort(Pv),r=0;r<s.length;r++)t=Lv(s[r],t);return t}function Pv(i,e){return i.x-e.x}function Lv(i,e){let t=Iv(i,e);if(!t)return e;let n=Rf(t,i);return Wi(n,n.next),Wi(t,t.next)}function Iv(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ys(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ar(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Dv(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Dv(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Uv(i,e,t,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nv(s)}function Nv(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ov(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ys(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bv(i,e)&&(Ar(i,e)&&Ar(e,i)&&zv(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||ca(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){let s=_o(bt(i,e,t)),r=_o(bt(i,e,n)),o=_o(bt(t,n,i)),a=_o(bt(t,n,e));return!!(s!==r&&o!==a||s===0&&vo(i,t,e)||r===0&&vo(i,n,e)||o===0&&vo(t,i,n)||a===0&&vo(t,e,n))}function vo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _o(i){return i>0?1:i<0?-1:0}function Bv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ar(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function zv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){let t=new kl(i.i,i.x,i.y),n=new kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qu(i,e,t,n){let s=new kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yu(e),Ku(n,e);let o=e.length;t.forEach(Yu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ku(n,t[l]);let a=Ev.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ko=class i extends Bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zo=class i extends rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,m=new P,g=new Te;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let p=r+d/n*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let d=v*(n+1);for(let p=0;p<n;p++){let _=p+d,x=_,y=_+n+1,w=_+n+2,T=_+1;a.push(x,y,T),a.push(y,w,T)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$o=class i extends rt{constructor(e=new Er([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),m=f.shape,g=f.holes;fr.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,p=g.length;d<p;d++){let _=g[d];fr.isClockWise(_)===!0&&(g[d]=_.reverse())}let v=fr.triangulateShape(m,g);for(let d=0,p=g.length;d<p;d++){let _=g[d];m=m.concat(_)}for(let d=0,p=m.length;d<p;d++){let _=m[d];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let d=0,p=v.length;d<p;d++){let _=v[d],x=_[0]+u,y=_[1]+u,w=_[2]+u;n.push(x,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Hv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Fs=class i extends rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,m=[],g=[],v=[],d=[];for(let p=0;p<=n;p++){let _=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),d.push(T+y,1-x),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let x=h[p][_+1],y=h[p][_],w=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&m.push(x,y,T),(p!==n-1||l<Math.PI)&&m.push(y,w,T)}this.setIndex(m),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jo=class i extends rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let v=g/s*r,d=m/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(v),u.y=(e+t*Math.cos(d))*Math.sin(v),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let v=(s+1)*m+g-1,d=(s+1)*(m-1)+g-1,p=(s+1)*(m-1)+g,_=(s+1)*m+g;o.push(v,d,_),o.push(d,p,_)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jo=class i extends rt{constructor(e=new Xo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new Te,h=new P,u=[],f=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(m,2));function v(){for(let x=0;x<t;x++)d(x);d(r===!1?t:0),_(),p()}function d(x){h=e.getPointAt(x/t,h);let y=o.normals[x],w=o.binormals[x];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,B=Math.sin(C),M=-Math.cos(C);l.x=M*y.x+B*w.x,l.y=M*y.y+B*w.y,l.z=M*y.z+B*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let w=(s+1)*(x-1)+(y-1),T=(s+1)*x+(y-1),C=(s+1)*x+y,B=(s+1)*(x-1)+y;g.push(w,T,B),g.push(T,C,B)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qo=class extends Jt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ne(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var jt=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Cf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:r=e,a=2*t-n;break;case Hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=e,l=2*n-t;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,d=v*g,p=-f*d+2*f*v-f*g,_=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-m)*d+(1.5+m)*v+.5*g,y=m*d-m*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[c+w]+x*o[l+w]+y*o[u+w];return r}},Gl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Vl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case Hi:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Gv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Hi;var vi=class extends _n{};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=ws;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends _n{};ea.prototype.ValueTypeName="color";var ti=class extends _n{};ti.prototype.ValueTypeName="number";var Wl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Yt.slerpFlat(r,0,o,c-a,o,c,l);return r}},zn=class extends _n{InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};zn.prototype.ValueTypeName="quaternion";zn.prototype.DefaultInterpolation=Hi;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends _n{};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=ws;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends _n{};ni.prototype.ValueTypeName="vector";var ta=class{constructor(e,t=-1,n,s=jd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(_n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Vv(l);l=Zu(l,1,h),c=Zu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,g,v){if(m.length!==0){let d=[],p=[];Cf(m,d,p,g),d.length!==0&&v.push(new u(f,d,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)m[f[g].morphTargets[v]]=-1;for(let v in m){let d=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let x=f[g];d.push(x.time),p.push(x.morphTarget===v?1:0)}s.push(new ti(".morphTargetInfluence["+v+"]",d,p))}l=m.length*o}else{let m=".bones["+t[u].name+"]";n(ni,m+".position",f,"pos",s),n(zn,m+".quaternion",f,"rot",s),n(ni,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Wv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ti;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return ea;case"quaternion":return zn;case"bool":case"boolean":return vi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wv(i.type);if(i.times===void 0){let t=[],n=[];Cf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},qv=new Xl,ii=class{constructor(e){this.manager=e!==void 0?e:qv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn={},ql=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends ii{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ui.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Kn[e]!==void 0){Kn[e].push({onLoad:t,onProgress:n,onError:s});return}Kn[e]=[],Kn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Kn[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=f?parseInt(f):0,g=m!==0,v=0,d=new ReadableStream({start(p){_();function _(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:m});for(let T=0,C=h.length;T<C;T++){let B=h[T];B.onProgress&&B.onProgress(w)}p.enqueue(y),_()}})}}});return new Response(d)}else throw new ql(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(g=>m.decode(g))}}}).then(c=>{ui.add(e,c);let h=Kn[e];delete Kn[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=Kn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Kn[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Yl=class extends ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ui.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=mr("img");function l(){h(),ui.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var na=class extends ii{constructor(e){super(e)}load(e,t,n,s){let r=new kt,o=new Yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Bs=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},yn=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ll=new Ye,$u=new P,Ju=new P,Cr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=class extends Cr{constructor(){super(new ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xi=class extends Bs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ju=new Ye,sr=new P,cl=new P,Zl=class extends Cr{constructor(){super(new ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),cl.copy(n.position),cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cl),n.updateMatrixWorld(),s.makeTranslation(-sr.x,-sr.y,-sr.z),ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju)}},Mn=class extends Bs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$l=class extends Cr{constructor(){super(new mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tt=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ia=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ui.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ui.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ui.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ui.add(e,l),r.manager.itemStart(e)}};var sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qu(){return(typeof performance>"u"?Date:performance).now()}var lc="\\[\\]\\.:\\/",Yv=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",Kv="[^"+lc.replace("\\.","")+"]",Zv=/((?:WC+[\/:])*)/.source.replace("WC",cc),$v=/(WCOD+)?/.source.replace("WCOD",Kv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Qv=new RegExp("^"+Zv+$v+Jv+jv+"$"),e_=["material","materials","bones","map"],Jl=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yv,"")}static parseTrackName(e){let t=Qv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Jl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);var ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},t_=new mi(-1,1,1,-1,0,1),hc=class extends rt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},n_=new hc,Hs=class{constructor(e){this._mesh=new ke(n_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gs=class extends Cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zs.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Hs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Lr=class extends Cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ua=class extends Cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gs(ha),this.copyPass.material.blending=On,this.clock=new sa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lr!==void 0&&(o instanceof Lr?n=!0:o instanceof ua&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var da=class extends Cn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ne}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Pf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vs=class i extends Cn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new Ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,o,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Bt(r,o,{type:nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new Bt(r,o,{type:nn});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=Pf;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Te(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ha;this.copyUniforms=zs.clone(h.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ne,this.oldClearAlpha=1,this.basic=new pt,this.fsQuad=new Hs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Vs.BlurDirectionX=new Te(1,0);Vs.BlurDirectionY=new Te(0,1);var yt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Be=(i,e,t)=>i+(e-i)*t,Ae=(i,e,t)=>yt((i-e)/(t-e)),Fe=i=>i*i*(3-2*i);var Mi=i=>1-Math.pow(1-i,3),uc=(i,e,t,n=.18)=>Math.min(Fe(Ae(i,e,e+n)),1-Fe(Ae(i,t-n,t)));function Qt(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Je(i,e){if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){let n=Fe(Ae(i,e[t-1][0],e[t][0])),s=e[t-1][1],r=e[t][1];return Array.isArray(s)?s.map((o,a)=>Be(o,r[a],n)):Be(s,r,n)}return e[e.length-1][1]}function Gt(i,e,t,{srgb:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let o=new Os(r);return n&&(o.colorSpace=ft),s&&(o.wrapS=o.wrapT=Qn),o.anisotropy=8,o}var pa={uH:{value:800}};function Pn(i,{soft:e=1,fog:t=0}={}){let n=new rt,s=i.length,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s),l=new Ne;i.forEach((u,f)=>{r.set(u.p,f*3),l.set(u.c||"#ffd9a0").multiplyScalar(u.i||1),o.set([l.r,l.g,l.b],f*3),a[f]=u.s||1}),n.setAttribute("position",new _t(r,3)),n.setAttribute("color",new _t(o,3)),n.setAttribute("size",new _t(a,1));let c=new et({transparent:!0,depthWrite:!1,blending:cn,uniforms:{uH:pa.uH,uSoft:{value:e},uFog:{value:t},uI:{value:1}},vertexShader:"attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}",fragmentShader:"varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}"}),h=new gi(n,c);return h.frustumCulled=!1,h}var Ws=(i,e,t=1,n=-.05)=>{let s=Qt(t),r=[];for(;r.length<i;){let o=Be(n,1,s()),a=s()*6.283,l=Math.sqrt(1-o*o);r.push({p:[Math.cos(a)*l*e,o*e,Math.sin(a)*l*e],s:e*(.0022+.003*s()*s()),i:.25+.75*s()*s(),c:s()<.2?"#ffd9b0":s()<.3?"#b9cdff":"#ffffff"})}return r};function Xs(i){let e=new Set;i.traverse(t=>{if(!t.isMesh||e.has(t.geometry))return;let n=t.geometry,s=n.userData;if(e.add(n),!s.s)return;let r=(o,a)=>{let l=n.attributes[o];if(!l)return;let c=l.array,h=l.itemSize,u=new Float32Array(c.length);for(let f=0;f<c.length;f++)u[f]=a(c[f],f%h);n.setAttribute(o,new _t(u,h))};r("position",o=>o*s.s),r("normal",o=>o/127),s.uv&&r("uv",(o,a)=>s.uv[a]+o/65535*s.uv[2+a]),n.boundingSphere=n.boundingBox=null,n.computeBoundingSphere()})}function fc(i,e){if(e===uf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pr||e===oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Pr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ei=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _c(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new Tc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new Ic(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=yi.extractUrlBase(e);o=yi.resolveURL(c,this.path)}else o=yi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Nf){try{o[st.KHR_BINARY_GLTF]=new Dc(e)}catch(u){s&&s(u);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:o[u]=new xc;break;case st.KHR_DRACO_MESH_COMPRESSION:o[u]=new Uc(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[u]=new Nc;break;case st.KHR_MESH_QUANTIZATION:o[u]=new Oc;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function i_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gc=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Pt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Tt(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Mn(h),c.distance=u;break;case"spot":c=new Xi(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xc=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(s)}},vc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_c=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}},yc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Pt),Promise.all(r)}},Ec=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Tc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Pt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(r)}},Ac=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},wc=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rc=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cc=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pc=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lc=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(m),h,u,f,s.mode,s.filter),m})})}else return null}},Ic=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,m=[];for(let g of u){let v=new Ye,d=new P,p=new Yt,_=new P(1,1,1),x=new wn(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&d.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(d,p,_));for(let y in l)if(y==="_COLOR_0"){let w=l[y];x.instanceColor=new ei(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);xt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),m.push(x)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},Nf="glTF",Ir=12,Lf={JSON:1313821514,BIN:5130562},Dc=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ir,r=new DataView(e,Ir),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Lf.JSON){let c=new Uint8Array(e,Ir+o,a);this.content=n.decode(c)}else if(l===Lf.BIN){let c=Ir+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Bc[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Bc[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],m=qs[f.componentType];c[u]=m.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(m){for(let g in m.attributes){let v=m.attributes[g],d=l[g];d!==void 0&&(v.normalized=d)}u(m)},a,c,Pt,f)})})}},Nc=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oc=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},ma=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,m=f*u,g=e*c,v=g-c,d=-2*m+3*f,p=m-f,_=1-d,x=p-f+u;for(let y=0;y!==a;y++){let w=o[v+y+a],T=o[v+y+l]*h,C=o[g+y+a],B=o[g+y]*h;r[y]=_*w+x*T+d*C+p*B}return r}},s_=new Yt,Fc=class extends ma{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return s_.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},If={9728:Ct,9729:zt,9984:bo,9985:nc,9986:rr,9987:di},Df={33071:ln,33648:pr,10497:Qn},dc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r_={CUBICSPLINE:void 0,LINEAR:Hi,STEP:ws},pc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),i.DefaultMaterial}function qi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function a_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function l_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c_(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mc(t.attributes):e=i.indices+":"+mc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+mc(i.targets[n]);return e}function mc(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var u_=new Ye,kc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new na(this.options.manager):this.textureLoader=new ia(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return qi(r,a,s),Si(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(yi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=dc[s.type],a=qs[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new _t(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=dc[s.type],c=qs[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,d;if(m&&m!==u){let p=Math.floor(f/m),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(_);x||(v=new c(a,p*m,s.count*m/h),x=new Ds(v,m/h),t.cache.add(_,x)),d=new Gi(x,l,f%m/h,g)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),d=new _t(v,l,g);if(s.sparse!==void 0){let p=dc.SCALAR,_=qs[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new _(o[1],x,s.sparse.count*p),T=new c(o[2],y,s.sparse.count*l);a!==null&&(d=new _t(d.array.slice(),d.itemSize,d.normalized));for(let C=0,B=w.length;C<B;C++){let M=w[C];if(d.setX(M,T[C*l]),l>=2&&d.setY(M,T[C*l+1]),l>=3&&d.setZ(M,T[C*l+2]),l>=4&&d.setW(M,T[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return d})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=If[f.magFilter]||zt,h.minFilter=If[f.minFilter]||di,h.wrapS=Df[f.wrapS]||Qn,h.wrapT=Df[f.wrapT]||Qn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,m){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let d=new kt(v);d.needsUpdate=!0,f(d)}),t.load(yi.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||h_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new yr,Jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vi,Jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return jt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Pt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let h=r.alphaMode||pc.OPAQUE;if(h===pc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===pc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==pt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pt){let u=r.emissiveFactor;a.emissive=new Ne().setRGB(u[0],u[1],u[2],Pt)}return r.emissiveTexture!==void 0&&o!==pt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ft)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Si(u,r),t.associations.set(u,{materials:e}),r.extensions&&qi(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Uf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c_(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Uf(new rt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?o_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let v=h[m],d=o[m],p,_=c[m];if(d.mode===bn.TRIANGLES||d.mode===bn.TRIANGLE_STRIP||d.mode===bn.TRIANGLE_FAN||d.mode===void 0)p=r.isSkinnedMesh===!0?new zo(v,_):new ke(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),d.mode===bn.TRIANGLE_STRIP?p.geometry=fc(p.geometry,oa):d.mode===bn.TRIANGLE_FAN&&(p.geometry=fc(p.geometry,Pr));else if(d.mode===bn.LINES)p=new Ns(v,_);else if(d.mode===bn.LINE_STRIP)p=new Us(v,_);else if(d.mode===bn.LINE_LOOP)p=new Ho(v,_);else if(d.mode===bn.POINTS)p=new gi(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(p.geometry.morphAttributes).length>0&&l_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),d.extensions&&qi(s,p,d),t.assignFinalMaterial(p),u.push(p)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&qi(s,u[0],r),u[0];let f=new it;r.extensions&&qi(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,g=u.length;m<g;m++)f.add(u[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ct(mf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new mi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ko(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let m=s.channels[u],g=s.samplers[m.sampler],v=m.target,d=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",d)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],m=u[1],g=u[2],v=u[3],d=u[4],p=[];for(let _=0,x=f.length;_<x;_++){let y=f[_],w=m[_],T=g[_],C=v[_],B=d[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,w,T,C,B);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new ta(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(f,u_)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _r:c.length>1?h=new it:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&qi(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&qi(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,m]of s.associations)(f instanceof Jt||f instanceof kt)&&u.set(f,m);return h.traverse(f=>{let m=s.associations.get(f);m!=null&&u.set(f,m)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];bi[r.path]===bi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(bi[r.path]){case bi.weights:c=ti;break;case bi.rotation:c=zn;break;case bi.position:case bi.scale:c=ni;break;default:switch(n.itemSize){case 1:c=ti;break;case 2:case 3:default:c=ni;break}break}let h=s.interpolation!==void 0?r_[s.interpolation]:Hi,u=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let g=new c(l[f]+"."+bi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zn?Fc:ma;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function f_(i,e,t){let n=e.attributes,s=new gn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=zc(qs[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],m=f.min,g=f.max;if(m!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),f.normalized){let v=zc(qs[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Uf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Bc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==Pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Si(i,e),f_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?a_(i,e.targets,t):i})}var Ur=4e3,Hc=5200,Ln=(i,e)=>[(5-i)*200,(e+1)*200],Dr=(i,e)=>[2e3+(5+i)*200,(e+1)*200],d_=(i,e)=>[(i+1)*200,3200+(3.6-e)*200],p_=(i,e)=>[(15-i)*200,4200+(3.6-e)*200];function Gc(i,e,t,n,s="#fff",r="#d3132b"){i.fillStyle=s,i.beginPath(),i.arc(e-n*.35,t,n,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.arc(e-n*.1,t,n*.8,0,7),i.fill(),i.fillStyle=s,i.beginPath();for(let o=0;o<5;o++){let a=Math.PI+o*4*Math.PI/5;i.lineTo(e+n*.82+Math.cos(a)*n*.5,t+Math.sin(a)*n*.5)}i.fill()}function Yi(i,[e,t],n){for(let[s,r]of[[1,"#b3182b"],[.68,"#e9e6e0"],[.36,"#b3182b"]])i.fillStyle=r,i.beginPath(),i.arc(e,t,n*s,0,7),i.fill()}function m_(i,e){let t=Qt(16),n=(f,m)=>{i.beginPath(),m.forEach((g,v)=>i[v?"lineTo":"moveTo"](...f(...g))),i.closePath()},s=(f,m,g=2.2,v=.55)=>{i.strokeStyle=e?`rgba(0,0,0,${Math.min(1,v*1.6)})`:`rgba(18,22,26,${v})`,i.lineWidth=e?g*1.5:g,i.beginPath(),m.forEach((d,p)=>i[p?"lineTo":"moveTo"](...f(...d))),i.stroke(),i.fillStyle=e?"rgba(255,255,255,.5)":"rgba(20,24,28,.30)";for(let d=1;d<m.length;d++){let p=f(...m[d-1]),_=f(...m[d]),x=_[0]-p[0],y=_[1]-p[1],w=Math.hypot(x,y);if(!(w<60))for(let T=8;T<w;T+=13){let C=p[0]+x*T/w-y/w*7,B=p[1]+y*T/w+x/w*7;i.fillRect(C-1,B-1,2.2,2.2)}}},r=(f,m,g,v,d,p,_)=>s(f,[[m,g],[v,g],[v,d],[m,d],[m,g]],p,_),o=[Ln,Dr],a=[d_,p_],l=f=>{f(1),f(-1)};if(e)i.fillStyle="#808080",i.fillRect(0,0,Ur,Hc);else{let f="#8e989f",m="#737d85",g="#4f585f";i.fillStyle=m,i.fillRect(0,0,2e3,3200),i.fillStyle=f,i.fillRect(2e3,0,2e3,3200),i.fillStyle=m,i.fillRect(0,3200,Ur,2e3),i.fillStyle=g,n(Ln,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12],[-1.1,12],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]),i.fill();for(let v of a)i.fillStyle=g,n(v,[[4.6,3.6],[4.9,.3],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]),i.fill(),i.fillStyle=f,n(v,[[-1,-.3],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]),i.fill();i.fillStyle="rgba(70,76,82,.55)";for(let v of o)n(v,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]),i.fill();for(let v of a)n(v,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]),i.fill();for(let v=0;v<2600;v++){let d=t()*Ur,p=t()*Hc,_=20+t()*120,x=i.createRadialGradient(d,p,0,d,p,_),y=t()<.5?"255,255,255":"0,0,0";x.addColorStop(0,`rgba(${y},${.012+.03*t()})`),x.addColorStop(1,`rgba(${y},0)`),i.fillStyle=x,i.fillRect(d-_,p-_,2*_,2*_)}for(let v=0;v<900;v++){let d=t()<.7,p=t()*Ur,_=d?t()*3e3:3200+t()*2e3,x=40+t()*260,y=.03+.07*t(),w=d?i.createLinearGradient(0,_,0,_+x):i.createLinearGradient(p,0,p+(_<4200?x:-x),0);w.addColorStop(0,`rgba(20,20,20,${y})`),w.addColorStop(1,"rgba(20,20,20,0)"),i.fillStyle=w,d?i.fillRect(p,_,2+t()*9,x):i.fillRect(_<4200?p:p-x,_,x,2+t()*6)}for(let v of o){let[d,p]=v(0,12.1),_=i.createLinearGradient(0,p,0,p+420);_.addColorStop(0,"rgba(25,22,20,0)"),_.addColorStop(1,"rgba(25,22,20,.55)"),i.fillStyle=_,i.fillRect(d-230,p,460,460)}}let c=f=>10.12-(4.72-f)*.839,h=f=>11.12+(4.72-f)*.015;for(let f of o)l(m=>{s(f,[[m*1.15,c(1.15)+.5],[m*4.7,c(4.7)+.16]],3.4,.8),s(f,[[m*1.3,h(1.3)-.78],[m*3.55,h(3.55)-.46],[m*3.55,h(3.55)]],3.6,.85),s(f,[[m*1.3,h(1.3)-.78],[m*1.3,h(1.3)]],3.6,.85);for(let g of[1.9,2.5,3.1,3.75,4.35])s(f,[[m*g,c(g)+.3],[m*g,h(g)-.6]],1.8,.4);for(let g of[.36,.56])s(f,[[m*1.2,c(1.2)+3.9*g],[m*4.65,c(4.65)+1*g]],1.8,.38);r(f,m*2.05,9.3,m*2.4,9.75,2,.45),r(f,m*2.65,9.9,m*3,10.2,2,.45),s(f,[[m*1.12,12.7],[m*2.7,13.75]],1.8,.4),s(f,[[m*1.1,13.6],[m*2.72,14.05]],1.8,.4),s(f,[[m*1.9,12.75],[m*1.9,14.2]],1.6,.35),s(f,[[m*.62,4.4],[m*.8,7.2],[m*.88,11.6]],2,.5),s(f,[[m*.45,11.9],[m*1.05,11.9]],2.6,.6),s(f,[[m*.52,12.6],[m*1.05,12.6],[m*1.05,14]],3,.7)});for(let f of[1.95,2.6,5.4,6.2,7.1,8,8.9,9.8,10.7,11.6,12.5,13.15]){let m=f<3?.55:.9;for(let g of o)s(g,[[-m,f],[m,f]],f==1.95?3.4:2.1,f==1.95?.8:.5);for(let g of a)s(g,[[f,1],[f,-1.4]],f==1.95?3.4:2.1,f==1.95?.8:.5)}for(let f of[-.28,.28])s(Ln,[[f,6.1],[f,12.4]],2,.45),s(Dr,[[f,5.2],[f,12.8]],2,.45);for(let[f,m,g,v]of[[-.2,6.5,.2,7],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])r(Ln,f,m,g,v,2,.5);for(let[f,m,g,v]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])r(Dr,f,m,g,v,2,.5);r(Ln,-.11,8.9,.11,9.35,3,.8);for(let f of a){s(f,[[2,.02],[5.6,.02]],2,.45),s(f,[[2,-.3],[4.6,-.38]],2,.4),s(f,[[6,-.55],[12.5,-.35]],2,.4);for(let[m,g,v,d]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7,-.8,7.8,-1]])r(f,m,g,v,d,2,.5);s(f,[[12.15,1],[13,2.98]],3.6,.85),s(f,[[10.5,1.2],[13.4,1.2]],2,.5),s(f,[[11.35,2.1],[13.5,2.1]],1.8,.4),s(f,[[12.1,2.72],[13.6,2.72]],2.4,.55),s(f,[[10.6,1.15],[12.6,2.95]],1.8,.4)}if(e)return;let u=(f,m,g,v,d,p="#1d2226",_="center",x=0)=>{i.save(),i.translate(...f(m,g)),i.rotate(x),i.fillStyle=p,i.font=`700 ${d}px "Arial Narrow",Arial,sans-serif`,i.textAlign=_,i.textBaseline="middle",i.fillText(v,0,0),i.restore()};for(let f of a){let[m,g]=f(12.62,2.42),v=170,d=112;i.save(),i.translate(m,g),i.fillStyle="#c8102e",i.fillRect(-v/2,-d/2,v,d),Gc(i,-8,0,30,"#fff","#c8102e"),i.restore(),u(f,12.05,1.62,"93-0669",62,"#23292e"),u(f,11.75,1.36,"T\xDCRK HAVA KUVVETLER\u0130",24,"#23292e"),Yi(i,f(8.6,-.28),52),u(f,6.1,-.98,"669",64,"#2a3035"),u(f,3.1,.2,"KURTARMA \u25B8",20,"#d8b13a"),u(f,6.6,-.62,"D\u0130KKAT \xB7 HAVA ALI\u011EI",17,"#a52a2a"),i.fillStyle="#a3262c";let[p,_]=f(5.62,-1.4);i.fillRect(p-5,_,10,130)}Yi(i,Ln(3.35,10.15),88),Yi(i,Ln(-3.35,10.15),88),Yi(i,Dr(3.35,10.15),88),Yi(i,Dr(-3.35,10.15),88),i.strokeStyle="rgba(220,215,200,.5)",i.lineWidth=4,i.strokeRect(Ln(.16,0)[0],Ln(0,8.82)[1],64,122),u(Ln,2.2,9.15,"BASMAYIN",18,"#23292e"),u(Ln,-2.2,9.15,"BASMAYIN",18,"#23292e")}function Of(i,e){let t=document.createElement("canvas");t.width=Ur*i,t.height=Hc*i;let n=t.getContext("2d");n.scale(i,i),m_(n,e);let s=new Os(t);return s.flipY=!1,s.anisotropy=8,e||(s.colorSpace=ft),s}var Nr;async function Ff(i,e){Nr=(await new Ei().loadAsync("assets/f16.glb",o=>o.total&&e?.(o.loaded/o.total))).scene,Xs(Nr);let n=Of(i?.5:.75,!1),s=Of(.5,!0),r=new Set;Nr.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=!0;let a=o.material;r.has(a)||(r.add(a),a.name==="Body"&&(a.color.set("#fff"),a.map=n,a.bumpMap=s,a.bumpScale=1.2,a.roughness=.46,a.metalness=.3),a.name==="Glass"&&(a.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);
#include <opaque_fragment>`)},a.transparent=!0,a.depthWrite=!1,a.side=Et,a.envMapIntensity=2.2),(a.name==="Nozzle"||a.name==="NozzleIn")&&(a.side=Et))}),Nr.traverse(o=>{o.isMesh&&o.material.name==="Glass"&&(o.castShadow=!1,o.renderOrder=3)})}var Vc=()=>new et({transparent:!0,depthWrite:!1,side:Et,blending:cn,uniforms:{uT:{value:0},uP:{value:0}},vertexShader:"varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=.55+.45*cos(l*34.-.6);vec3 c=mix(vec3(1.,.55,.22),vec3(.35,.35,1.),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.32,.08),smoothstep(.3,1.,l));
    float a=f*pow(1.-l,1.5)*(.6+dia*1.5*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});function kn({gear:i=!0,tanks:e=!0,bombs:t=!0,flame:n=!1}={}){let s=Nr.clone(!0),r={};s.traverse(a=>{a.name&&(r[a.name]??=a)}),r.Gear.visible=i,r.Tanks.visible=e,r.Bombs.visible=t;let o=new it;if(o.add(s),o.n=r,n){let a=r.Burner.material.clone();r.Burner.material=a,a.emissive.set("#ff5a14");let l=(f,m,g)=>{let v=new Ht(f,m,g,32,24,!0);return v.translate(0,-g/2,0),v},c=new ke(l(.4,.1,6.5),Vc()),h=new ke(l(.26,.03,4.2),c.material);for(let f of[c,h])f.rotation.x=Math.PI/2,f.position.z=-6.7,f.renderOrder=5,o.add(f);let u=new Mn("#ff8a3c",0,60,1.7);u.position.set(0,.3,-9.5),o.add(u),o.burn=(f,m)=>{c.material.uniforms.uP.value=f,c.material.uniforms.uT.value=m,c.visible=h.visible=f>.01,a.emissiveIntensity=.4+f*5,u.intensity=f*95*(1+.06*Math.sin(m*60))},o.burn(0,0)}return o.show=a=>{for(let l of o.children)l.isLight?a||(l.intensity=0):l.visible=a&&(!l.material?.uniforms?.uP||l.material.uniforms.uP.value>.01)},o}function Bf(i){let e=new Kt;e.background=new Ne("#05070d"),e.fog=new Fo("#080b13",.0021),e.environmentIntensity=.1;let t=Qt(4),n=23,s=new it;s.scale.z=-1,e.add(s);let r=Gt(i?1536:2304,i?2048:3072,(E,Y,F)=>{let q=Y/1536;E.scale(q,q),Y/=q,F/=q,E.fillStyle="#8b8b88",E.fillRect(0,0,Y,F);for(let J=0;J<22e3;J++){let de=t()<.5?0:255;E.fillStyle=`rgba(${de},${de},${de},${.02+.04*t()})`;let pe=.5+t()*t()*9;E.fillRect(t()*Y,t()*F,pe,pe)}for(let J=0;J<10;J++)for(let de=0;de<8;de++)E.fillStyle=`rgba(${t()<.5?"20,20,24":"230,230,225"},${.02+.06*t()})`,E.fillRect(de*Y/8,J*F/10,Y/8,F/10);E.strokeStyle="rgba(25,25,28,.7)",E.lineWidth=2.5;for(let J=1;J<8;J++)E.beginPath(),E.moveTo(J*Y/8,0),E.lineTo(J*Y/8,F),E.stroke();for(let J=0;J<10;J++)E.beginPath(),E.moveTo(0,J*F/10),E.lineTo(Y,J*F/10),E.stroke();for(let J=0;J<26;J++){let de=t()*Y,pe=t()*F,W=t()*6.28;E.strokeStyle="rgba(15,15,17,.8)",E.lineWidth=1+t()*2,E.beginPath(),E.moveTo(de,pe);for(let fe=0;fe<22;fe++)W+=(t()-.5)*1.1,de+=Math.cos(W)*13,pe+=Math.sin(W)*13,E.lineTo(de,pe);E.stroke()}for(let J=0;J<70;J++){let de=Y/2+(t()-.5)*Y*.3,pe=E.createLinearGradient(0,0,0,F);pe.addColorStop(0,"rgba(10,10,12,.0)"),pe.addColorStop(.5,`rgba(10,10,12,${.1*t()})`),pe.addColorStop(1,"rgba(10,10,12,0)"),E.fillStyle=pe,E.fillRect(de,0,4+t()*16,F)}E.fillStyle="rgba(232,232,226,.92)",E.fillRect(Y*.035,0,Y*.022,F),E.fillRect(Y*.943,0,Y*.022,F),E.fillRect(Y/2-10,0,20,F*.55)},{repeat:!0});r.repeat.set(1,40);let o=Gt(1024,1024,(E,Y,F)=>{E.fillStyle="#3b3d3a",E.fillRect(0,0,Y,F);for(let q=0;q<26e3;q++){let J=t()*90|0;E.fillStyle=`rgba(${J},${J+4},${J},.35)`,E.fillRect(t()*Y,t()*F,1+t()*3,1+t()*6)}},{repeat:!0});o.repeat.set(90,130);let a=(E,Y,F,q,J,de=700)=>{let pe=new ke(new Rt(E,Y),F);return pe.rotation.x=-Math.PI/2,pe.position.set(q,J,de),pe.receiveShadow=!0,s.add(pe),pe},l=E=>new jt(E);a(1800,2600,l({map:o,roughness:1}),0,-.06),a(n*2,2400,l({map:r,bumpMap:r,bumpScale:1.5,roughness:.72}),0,0);let c=r.clone();c.repeat.set(3,10),a(120,620,l({map:c,roughness:.8,color:"#a9a9a9"}),-118,-.03,60);let h=l({map:o,color:"#8f9294",roughness:1});a(9,2400,h,n+4.5,-.02),a(9,2400,h,-n-4.5,-.02);let u=l({color:"#d9d9d4",roughness:.7});for(let E=0;E<12;E++){let Y=E<6?-20+E*3:5+(E-6)*3;a(1.7,34,u,Y,.015,330)}let f=[];for(let E=-480;E<1500;E+=30)for(let Y of[-n-1.4,n+1.4])f.push({p:[Y,.42,E],s:E>900?2.2:1.5,c:E>900?"#ffb13d":"#fff0cf",i:1.4});for(let E=-21;E<=21;E+=3)f.push({p:[E,.5,1500],s:5,c:"#ff2d1f",i:2});for(let E=-480;E<1500;E+=45)f.push({p:[-60,.4,E],s:1,c:"#3f74ff",i:1.6});let m=new wn(new Ht(.1,.16,.36,8),l({color:"#222"}),140),g=new Ye,v=0;for(let E=-480;E<1500&&v<140;E+=30)for(let Y of[-n-1.4,n+1.4])m.setMatrixAt(v++,g.makeTranslation(Y,.18,E));m.count=v,s.add(m);let d=l({color:"#14171b",roughness:.75,metalness:.3}),p=l({color:"#22262c",roughness:.6,metalness:.5}),_=(E,Y,F,q,J,de,pe=d)=>{let W=new ke(new sn(E,Y,F),pe);return W.position.set(q,J,de),s.add(W),W};for(let E of[-150,-85,-20,45,110,190,270]){_(.35,19,.35,-64,9.5,E),_(3,.5,.6,-64,19,E);for(let Y of[-1,1])f.push({p:[-63.6,19,E+Y*.9],s:8,c:"#ffb54d",i:1.5})}let x=Gt(512,64,(E,Y,F)=>{E.fillStyle="#000",E.fillRect(0,0,Y,F);for(let q=0;q<3;q++)for(let J=0;J<32;J++)t()<.72&&(E.fillStyle=t()<.8?"#ffae45":"#ffe2ac",E.globalAlpha=.4+.6*t(),E.fillRect(J*16+3,q*21+5,10,11))});for(let[E,Y]of[[-120,46],[-60,46],[10,54],[86,46]]){_(34,8,Y,-132,4,E);let F=new ke(new Ht(17.2,17.2,Y+1,28,1,!1,0,Math.PI),p);F.rotation.set(Math.PI/2,0,Math.PI/2,"YXZ"),F.rotation.set(-Math.PI/2,0,0),F.geometry.rotateY(-Math.PI/2),F.scale.z=.42,F.position.set(-132,8,E),s.add(F),f.push({p:[-114.6,7,E],s:5,c:"#ffd9a0",i:1})}let y=_(16,11,78,-128,5.5,178);y.material=[0,1,2,3,4,5].map(E=>E==0?new pt({map:x}):d);for(let E of[250,266,290]){let Y=new ke(new Ht(5,5,12,20),l({color:"#8b97a8",roughness:.5}));Y.position.set(-110,6,E),s.add(Y),f.push({p:[-104,11,E],s:2,c:"#cfe0ff",i:1})}let w=new it,T=(E,Y,F)=>{let q=new ke(E,Y);q.position.y=F,w.add(q)};T(new Ht(2.6,3.4,27,12),d,13.5),T(new Ht(5.2,3.4,2,12),p,28),T(new Ht(5.6,4.9,3.4,12),new pt({color:"#5a4526"}),30.6),T(new Ht(5.9,5.9,.6,12),p,32.6),T(new Ht(.1,.1,7,6),d,36),w.position.set(-100,0,134),s.add(w),f.push({p:[-100,39.6,134],s:7,c:"#ff2a1a",i:1.6},{p:[-95,30.6,134],s:9,c:"#ffd08a",i:.7});let C=new Vi({color:"#7d8ea8"}),B=[];for(let E=0;E<9;E++){let Y=3.2*(1-E/11),F=3.2*(1-(E+1)/11),q=E*3.4,J=[[-1,-1],[1,-1],[1,1],[-1,1]];J.forEach((de,pe)=>{let W=J[(pe+1)%4];B.push(de[0]*Y,q,de[1]*Y,de[0]*F,q+3.4,de[1]*F,de[0]*Y,q,de[1]*Y,W[0]*F,q+3.4,W[1]*F,de[0]*Y,q,de[1]*Y,W[0]*Y,q,W[1]*Y)})}let M=new rt;M.setAttribute("position",new We(B,3));let S=new Ns(M,C);S.position.set(-88,0,420),s.add(S),f.push({p:[-88,32,420],s:9,c:"#ff3524",i:1.6});for(let E=0;E<2;E++){let Y=new Er;Y.moveTo(-1600,-5);for(let J=-1600;J<=1600;J+=40)Y.lineTo(J,14+E*16+22*Math.abs(Math.sin(J*.004+E*2))+9*Math.sin(J*.013+E)+t()*5);Y.lineTo(1600,-5);let F=new $o(Y),q=new pt({color:E?"#0b101a":"#070a11",fog:!1,side:2});for(let[J,de,pe]of[[-620-E*60,400,Math.PI/2],[0,1900+E*80,Math.PI]]){let W=new ke(F,q);W.position.set(J,0,de),W.rotation.y=pe,s.add(W)}}let O=Pn(f,{fog:.0016});s.add(O);let z=Pn(Ws(900,2600,7,.02));e.add(z),e.add(new yn("#5b76a8","#0b0c10",.5));let j=new Tt("#9db8ea",1.15);j.castShadow=!0,j.shadow.mapSize.set(i?1024:2048,i?1024:2048),Object.assign(j.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:120}),j.shadow.bias=-6e-4,j.shadow.normalBias=.04,e.add(j,j.target);let U=[];for(let E=0;E<3;E++){let Y=new Xi("#ffd9a6",3e3,150,.82,.95,1.6);e.add(Y,Y.target),U.push(Y)}let G=kn({flame:!0});e.add(G);let Q=new Xi("#ffe2b0",260,90,.3,.8,1.5);Q.position.set(0,-1.3,2.4),Q.target.position.set(0,-3.2,26),G.add(Q,Q.target);let le=Pn([{p:[0,-1.45,2.25],s:1.5,c:"#ffe6bd",i:1.8},{p:[4.8,0,-2.5],s:.45,c:"#ff2a1a",i:1.4},{p:[-4.8,0,-2.5],s:.45,c:"#22ff66",i:1.4},{p:[0,2.98,-6.2],s:.4,c:"#ffffff",i:1}]);G.add(le);let te=new Tt("#ffdcae",.55);te.position.set(30,14,10),e.add(te);let X=new ct(34,1,.1,6e3),N=new P;return{scene:e,camera:X,update(E,Y,F){let q=E<2?Be(-230,0,Mi(Ae(E,.8,2.05))):Je(E,[[2,0],[2.9,9]])+900*Math.pow(Ae(E,2.85,4.5),2.5),J=Ae(E,3.55,4.5),de=1.92+150*Math.pow(J,2.3),pe=Fe(Ae(E,3.4,3.75))*.2+Fe(Ae(E,3.75,4.3))*.2;G.position.set(0,de-Math.sin(pe)*1.2*(1-J),-q),G.rotation.set(-pe,Math.PI,0,"YXZ");let W=Fe(Ae(E,2.85,3.1));G.burn(W,Y),G.n.Gear.scale.y=1-Fe(Ae(E,3.95,4.25)),G.n.Gear.visible=E<4.25;let fe=W*(1-J)*.05,Se=ie=>Math.sin(Y*ie)*Math.sin(Y*ie*1.7+1),ve=Je(E,[[.8,[31,3.2,22]],[2,[17.5,2.7,13.5]],[2.9,[15.5,2.2,17]],[3.35,[13,2,26]],[3.9,[17,3,250]],[4.5,[24,16,520]]]),k=F<1?1.45:1;X.position.set(ve[0]*k+Se(31)*fe,ve[1]+Se(37)*fe,-ve[2]);let ee=F<1?0:1,ge=Je(E,[[.8,-4],[2,3.2*ee],[2.9,3*ee],[3.4,0]]),ue=Je(E,[[.8,-16],[2,-4.6*ee],[2.9,-3.6*ee],[3.3,0]]);N.set(ge*.2,de-.1+Je(E,[[2,F<1?-1.6:.35],[3.2,.6],[4.2,0]]),-q-ue),X.lookAt(N),X.fov=(F<1?50:34)+Je(E,[[2.9,0],[3.6,9],[4.5,4]]),j.position.set(26,38,-q+22),j.target.position.set(0,0,-q),U.forEach((ie,we)=>{let Pe=(Math.round(q/65)+we-1)*65;ie.position.set(-60,21,-Pe),ie.target.position.set(-4,0,-Pe-4),ie.intensity=3e3*(1-Ae(Math.abs(Pe-q),50,98))*(1-Ae(q,280,420))})}}}var g_=i=>{let e=[0,3,-4,2,6,-3,1,5,-5,3,-2,4,0],t=19,n=i/t+6+60,s=Math.floor(n),r=n-s;return Be(e[s%13],e[(s+1)%13],r)+.35*Math.sin(i*1.3)+.16*Math.sin(i*2.9)};function zf(i){let e=new Kt;e.background=new Ne("#040508"),e.environmentIntensity=.22;let t=Qt(77),n={value:0},s={value:0},r=340,o=Pn(Ws(1100,3e3,3,-1));e.add(o);let a=[new it,new it];e.add(...a);let l=15,c=Gt(i?2048:4096,i?2048:4096,(ee,ge)=>{let ue=ge/260;ee.scale(ue,ue),ee.translate(130,130),ee.fillStyle="#101216",ee.fillRect(-130,-130,260,260);for(let ie=0;ie<5e3;ie++)ee.fillStyle=`rgba(${t()<.5?"0,0,0":"120,125,135"},.05)`,ee.fillRect(t()*260-130,t()*260-130,t()*2,t()*2);ee.fillStyle="#191c22";for(let ie of[-1,1])for(let we of[-1,1])ee.fillRect(ie>0?l:-130,we>0?l:-130,130-l,130-l);ee.strokeStyle="rgba(150,155,165,.5)",ee.lineWidth=.25;for(let ie of[-1,1])for(let we of[-1,1])ee.strokeRect(ie>0?l:-130,we>0?l:-130,130-l,130-l);ee.fillStyle="rgba(190,195,205,.55)";for(let ie=l+7;ie<130;ie+=6)for(let we of[-1,1])for(let Pe of[-7,7])ee.fillRect(we*ie-1.3,Pe-.12,2.6,.24),ee.fillRect(Pe-.12,we*ie-1.3,.24,2.6);ee.fillStyle="rgba(225,175,60,.6)";for(let ie of[-1,1])for(let we of[-.35,.35])ee.fillRect(ie>0?l+5:-130,we-.1,125-l,.2),ee.fillRect(we-.1,ie>0?l+5:-130,.2,125-l);ee.fillStyle="rgba(200,204,212,.62)";for(let ie=-l+1.5;ie<l-1;ie+=2)for(let we of[-1,1])ee.fillRect(ie,we*(l+2.5)-1.6,1,3.2),ee.fillRect(we*(l+2.5)-1.6,ie,3.2,1)}),h=new et({side:2,uniforms:{map:{value:c},uVis:n,uHot:{value:0}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform sampler2D map;uniform float uVis,uHot;void main(){vec2 u=w.xz/260.+.5;vec3 c=texture2D(map,vec2(u.x,1.-u.y)).rgb;float lamp=0.;vec2 q=abs(w.xz);vec2 c1=vec2(mod(q.x-18.,32.)-0.,0.);
      float d=min(abs(q.y-17.),abs(q.x-17.));lamp=exp(-d*.10);c*=vec3(.75,.85,1.1)*.8+vec3(1.,.62,.2)*lamp*1.3;float r=length(w.xz);c+=vec3(1.,.32,.06)*uHot*exp(-r*.035)*.7;c=mix(c,vec3(.05,.05,.055),smoothstep(120.,130.,max(q.x,q.y)));gl_FragColor=vec4(c*uVis*exp(-r*.004),1.);}`}),u=Gt(2048,256,(ee,ge,ue)=>{let ie=["#5b5f69","#33363d","#8a6a4c","#c08a58","#7d4a32","#a8643e","#d9a873","#6e3d2a","#93553a","#3b2a26","#241b1c"];ie.forEach((we,Pe)=>{ee.fillStyle=we,ee.beginPath(),ee.moveTo(0,ue);for(let A=0;A<=ge;A+=16)ee.lineTo(A,Pe*ue/ie.length+(Pe?7*Math.sin(A*.018+Pe)+5*Math.sin(A*.05+Pe*3):0));ee.lineTo(ge,ue),ee.fill()});for(let we=0;we<9e3;we++)ee.fillStyle=`rgba(${t()<.5?"0,0,0":"255,220,180"},${.05+.12*t()})`,ee.fillRect(t()*ge,t()*ue,1+t()*7,1+t()*2);for(let we=0;we<260;we++)ee.fillStyle=`rgba(20,14,12,${.2+.4*t()})`,ee.beginPath(),ee.ellipse(t()*ge,t()*ue,2+t()*6,1+t()*3,t(),0,7),ee.fill()},{repeat:!0}),f=new et({side:2,uniforms:{map:{value:u},uHot:h.uniforms.uHot,uT:s,uG:{value:0}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform sampler2D map;uniform float uHot,uT,uG;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float d=vU.y;vec3 c=texture2D(map,vec2(vU.x,1.-d)).rgb;c*=mix(1.05,.28,d)*(.55+uHot*1.2);
      float v=abs(n(vU*vec2(150.,7.))-.5)+.35*abs(n(vU*vec2(330.,15.))-.5);float lava=smoothstep(.055,.0,v)*smoothstep(.5,.95,d)+1.6*smoothstep(.95,.98,d);
      c+=vec3(1.,.09,.035)*lava*(1.5+.35*sin(uT*2.+vU.x*70.));c+=vec3(1.,.3,.05)*uHot*smoothstep(.2,1.,d)*.5;gl_FragColor=vec4(c*uG,1.);}`});a.forEach((ee,ge)=>{let ue=ge?1:-1,ie=700,we=[],Pe=[],A=[],b=[],K=[],me=8;for(let Re=0;Re<=ie;Re++){let H=Be(-r,r,Re/ie),L=g_(H);if(we.push(H,0,L,H,0,ue*r),Re<ie){let Z=Re*2;Pe.push(Z,Z+1,Z+2,Z+1,Z+3,Z+2)}for(let Z=0;Z<=me;Z++){let V=Z/me;if(A.push(H,-V*26,L-ue*V*(2.4+1.3*Math.sin(H*.16+Z*.5)+.22*Math.sin(H*1.7+Z))),b.push(H/90,V),Re<ie&&Z<me){let Le=Re*(me+1)+Z,ae=Le+me+1;K.push(Le,ae,Le+1,Le+1,ae,ae+1)}}}let _e=new rt;_e.setAttribute("position",new We(we,3)),_e.setIndex(Pe),ee.add(new ke(_e,h));let Me=new rt;Me.setAttribute("position",new We(A,3)),Me.setAttribute("uv",new We(b,2)),Me.setIndex(K);let Ue=new ke(Me,f);ee.add(Ue),ee.wall=Ue});let m=new et({uniforms:{uVis:n,uHot:h.uniforms.uHot},vertexShader:"attribute float seed;varying vec3 w,n;varying float vS,vH;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;vS=seed;vH=(instanceMatrix*vec4(0.,.5,0.,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:`varying vec3 w,n;varying float vS,vH;uniform float uVis,uHot;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 c=vec3(.012,.014,.02);if(n.y<.5){float u=abs(n.x)>.5?w.z:w.x;vec2 g=vec2(u/1.9,w.y/3.2);vec2 f=fract(g),i=floor(g);float r=h(vec3(i,vS+n.x*3.+n.z*7.));
        float on=step(.30,r)*step(.10,h(vec3(i.y,vS,n.x)));float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.74);
        vec3 wc=mix(vec3(1.,.27,.025),vec3(1.,.46,.09),h(vec3(i.yx,vS)));if(w.y>3.4&&w.y<vH-1.5)c+=wc*m*on*(.35+.75*r);
        if(w.y<3.2){c+=vec3(1.,.80,.5)*step(.5,h(vec3(floor(u/8.),vS,n.x)))*step(.6,w.y)*1.3;}}
        else{c=vec3(.018,.02,.027);}
        float d=length(w.xz);c+=vec3(1.,.3,.06)*uHot*exp(-d*.03)*(n.y<.5?.5:.12);gl_FragColor=vec4(c*uVis,1.);}`}),g=[[],[]],v=(ee,ge,ue,ie)=>{let we=2;for(let Pe=0;Pe<we;Pe++)for(let A=0;A<we;A++){if(t()<.12&&Pe+A>0)continue;let b=20+t()*5,K=20+t()*5,me=(t()<.25?46:16)+t()*38;g[ie>0?1:0].push([ue*(ee+13+Pe*27),ie*(ge+13+A*27),b,K,me])}};for(let ee=0;ee<4;ee++)for(let ge=0;ge<3;ge++)for(let ue of[-1,1])for(let ie of[-1,1])v(21+ee*84,21+ge*84,ue,ie);let d=new sn(1,1,1);d.translate(0,.5,0);let p=new Ye;g.forEach((ee,ge)=>{let ue=d.clone(),ie=new wn(ue,m,ee.length);ue.setAttribute("seed",new ei(new Float32Array(ee.map(()=>t()*50)),1)),ee.forEach((we,Pe)=>ie.setMatrixAt(Pe,p.makeScale(we[2],we[4],we[3]).setPosition(we[0],0,we[1]))),ie.frustumCulled=!1,a[ge].add(ie)});let _=[[],[]],x=[];for(let ee=18;ee<230;ee+=26)for(let ge of[-1,1])for(let ue of[-1,1])_[ue>0?1:0].push({p:[ge*ee,8,ue*17.5],s:6.2,c:"#ffc233",i:.95}),ee>20&&_[ue>0?1:0].push({p:[ge*17.5,8,ue*ee],s:6.2,c:"#ffc233",i:.95});let y=_.map((ee,ge)=>{let ue=Pn(ee,{soft:1.5});return a[ge].add(ue),ue});for(let ee=0;ee<36;ee++)x.push({v:6+t()*7,o:t()*400,l:t()<.5?1:-1,ax:t()<.6});let w=[0,1].map(ee=>{let ge=Pn(Array.from({length:x.length*2},(ue,ie)=>({p:[0,-999,0],s:2.2,c:ie%2?"#ff2a18":"#fff1d6",i:1.1})));return a[ee].add(ge),ge});e.add(new yn("#6d8ac0","#1b1714",.35));let T=new Tt("#b8cdf5",3.2);T.position.set(3,9,5),e.add(T);let C=new Tt("#e9dcc8",1.5);C.position.set(9,-5,8),e.add(C);let B=620,M=kn({gear:!1,flame:!0});e.add(M);let S=Pn([{p:[4.8,0,-2.5],s:.6,c:"#ff2a1a",i:1.6},{p:[-4.8,0,-2.5],s:.6,c:"#22ff66",i:1.6},{p:[0,2.98,-6.2],s:.5,c:"#ffffff",i:1.2}]);M.add(S);let O=M.n.JDAM_L,z=new it,j=O.clone(!0);j.position.set(-3.02,.56,2.25),z.add(j),e.add(z);let U=new Mn("#cfe0ff",18,14,2);e.add(U);let G=new ke(new Rt(1,1),new et({transparent:!0,depthWrite:!1,depthTest:!1,blending:cn,uniforms:{uA:{value:0},uT:s},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uA,uT;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.;a*=.5;}return s;}
      void main(){float r=length(v);float q=b(v*2.6+b(v*3.+uA*2.)*1.6-uA);float d=smoothstep(1.,.05,r+q*.75-.15);float heat=d*(1.-uA*.75);vec3 c=mix(vec3(.5,.06,.01),vec3(1.,.45,.06),smoothstep(.15,.5,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.6,1.,heat));gl_FragColor=vec4(c*heat*2.*(1.-smoothstep(.55,1.,uA)),1.);}`}));G.rotation.x=-Math.PI/2,G.position.y=8,G.renderOrder=8,e.add(G);let Q=(ee,ge)=>{let ue=new ke(new Zo(1-ge,1,128),new pt({color:ee,transparent:!0,depthWrite:!1,depthTest:!1,blending:cn}));return ue.rotation.x=-Math.PI/2,ue.position.y=30,ue.renderOrder=9,e.add(ue),ue},le=Q("#ffa52e",.07),te=Q("#e8dcc2",.13),X=i?120:260,N=new wn(new sn(1,1,1),new jt({color:"#7a5a40",roughness:.9,emissive:"#ff6a1a",emissiveIntensity:.5}),X),E=Array.from({length:X},()=>({a:t()*6.28,v:14+t()*60,u:40+t()*105,s:.3+t()*1.3,r:t()*9,k:.4+t()}));N.frustumCulled=!1,e.add(N);let Y=Gt(512,512,(ee,ge)=>{for(let ue=0;ue<90;ue++){let ie=t()*6.28,we=t()*150,Pe=ge/2+Math.cos(ie)*we,A=ge/2+Math.sin(ie)*we*.7,b=30+t()*80,K=ee.createRadialGradient(Pe,A,0,Pe,A,b);K.addColorStop(0,"rgba(150,170,205,.10)"),K.addColorStop(1,"rgba(150,170,205,0)"),ee.fillStyle=K,ee.fillRect(0,0,ge,ge)}}),F=Array.from({length:16},(ee,ge)=>{let ue=new Bo(new vr({map:Y,transparent:!0,depthWrite:!1,opacity:.5,rotation:t()*6}));return ue.scale.setScalar(130+t()*130),ue.position.set((t()-.5)*240,330+t()*130,(t()-.5)*200),e.add(ue),ue}),q=new ct(42,1,.1,8e3),J=new Yt,de=new Yt,pe=new xt,W=new Ye,fe=new P(0,1,0),Se=new P,ve=new P,k=new Ps;return de.setFromEuler(k.set(-Math.PI/2,0,0)),{scene:e,camera:q,update(ee,ge,ue){s.value=ge;let ie=5.45,we=7.75,Pe=Be(-70,46,Ae(ee,4.55,ie))+620*Math.pow(Ae(ee,ie,6.7),1.5);M.position.set(0,B+Math.sin(ge*.8)*.12+90*Math.pow(Ae(ee,ie,6.7),2),Pe),M.rotation.set(-.05-.3*Ae(ee,ie+.1,6.4),0,.1*Math.sin(ge*.5)+.5*Fe(Ae(ee,ie+.1,6.2)),"YXZ"),M.burn(.25+.75*Fe(Ae(ee,ie+.05,ie+.4)),ge),M.show(ee<6.8);let A=Ae(ee,ie,we),b=Math.pow(A,1.25);M.n.JDAM_L.visible=ee<ie,z.visible=ee>=ie&&ee<we,U.intensity=z.visible?18:0,ve.set(Be(3.02,0,Fe(Ae(A,0,.3))),Be(B-.56,2,b),Be(43.75,0,Fe(Ae(A,0,.55)))),z.position.copy(ve),z.rotation.set(Fe(Ae(A,0,.33))*Math.PI/2,0,0),z.rotateZ(A*9),z.updateMatrix(),U.position.set(1.5,1.5,-3).applyMatrix4(z.matrix);let K=ue<1?1.7:1,me=Fe(Ae(ee,ie-.05,ie+.55)),_e=Be(13*K,0,Fe(Ae(ee,ie,ie+.75))),Me=Math.max(ve.y+Be(-7,13*K,me)*1,132*(ue<1?1.15:1)),Ue=Je(ee,[[4.55,[13,-6,26]],[ie,[12,-3.6,8]]]),Re=ee<ie?Se.set(Ue[0]*K,B+Ue[1]*K,Pe+Ue[2]):Se.set(Be(12*K,0,Fe(Ae(ee,ie,6.1))),Be(B-3.6*K,Me,Fe(Ae(ee,ie,6.05))),Be(54,ve.z*.96,Fe(Ae(ee,ie,6.1))));q.position.copy(Re),pe.position.copy(Re);let H=ee<ie?M.position:ve;W.lookAt(Re,ee<ie?new P(0,B-.4,Pe-.5):ve,fe),J.setFromRotationMatrix(W),q.quaternion.slerpQuaternions(J,de,Fe(Ae(ee,ie+.12,6.1)));let L=Ae(ee,we,we+.95),Z=Mi(Ae(ee,we+.1,we+.9)),V=(1-L)*(L>0?1:0)*1.6;q.position.x+=Math.sin(ge*71)*V,q.position.z+=Math.sin(ge*83+1)*V,q.rotation.z+=.02*Math.sin(ge*.2);let Le=(ue<1?49:i?42:33)*Z;return a[0].position.z=-Le,a[1].position.z=Le,a.forEach(ae=>ae.wall.visible=Z>0),n.value=Fe(Ae(ee,5.95,6.7))*Be(1,.5,Z),h.uniforms.uHot.value=L>0?Math.pow(1-L,1.3)*2+.12:0,f.uniforms.uG.value=Fe(Ae(Z,0,.3)),y.forEach(ae=>ae.material.uniforms.uI.value=Fe(Ae(ee,6.1,6.9))*Be(1,0,Ae(Z,.1,.5))),w.forEach((ae,be)=>{let xe=ae.geometry.attributes.position;ae.material.uniforms.uI.value=n.value*(1-Ae(Z,0,.3)),x.forEach((I,ne)=>{let he=((I.o+ge*I.v)%400-200)*I.l,Ce=I.l*(I.ax?3.6:-3.6),ye=Math.abs(he)<200;for(let ce=0;ce<2;ce++){let D=he+(ce?-2.3:2.3)*I.l,Ee=I.ax?D:Ce,Ie=I.ax?Ce:D;xe.setXYZ(ne*2+ce,Ee,ye&&Ie>0==(be==1)?.8:-999,Ie)}}),xe.needsUpdate=!0}),G.visible=L>0&&L<1,G.material.uniforms.uA.value=L,G.scale.setScalar(30+95*Mi(L)),[[le,0,62],[te,.06,104]].forEach(([ae,be,xe])=>{let I=Ae(L,be,.75+be);ae.visible=I>0&&I<1,ae.scale.setScalar(Math.max(.01,xe*Mi(I))),ae.material.opacity=.75*(1-I)}),N.visible=L>0&&L<1,N.visible&&(E.forEach((ae,be)=>{let xe=L*1.5;pe.position.set(Math.cos(ae.a)*ae.v*xe,ae.u*xe-38*xe*xe,Math.sin(ae.a)*ae.v*xe*.8),pe.rotation.set(ae.r+xe*9*ae.k,ae.r*2+xe*7,0),pe.scale.set(ae.s*1.5,ae.s*.6,ae.s).multiplyScalar(1-Ae(L,.75,1)),pe.updateMatrix(),N.setMatrixAt(be,pe.matrix)}),N.instanceMatrix.needsUpdate=!0),F.forEach(ae=>{ae.material.opacity=.09*Fe(Ae(ee,5.6,6))*yt(Math.abs(q.position.y-ae.position.y)/30)*yt(ee<7.2?1:0)}),o.material.uniforms.uI.value=1-Fe(Ae(ee,6,6.6)),q.fov=ue<1?56:42,L>0&&L<.12?1-L/.12:0}}}function kf(i){let e=new Kt;e.background=new Ne("#1b2029");let t=Qt(9),n=W=>new jt(W),s=new it;e.add(s);let r=(W,fe,Se,ve,k,ee,ge,ue=!0,ie=s)=>{let we=new ke(new sn(W,fe,Se),ge);return we.position.set(ve,k,ee),we.castShadow=ue,we.receiveShadow=!0,ie.add(we),we},o=(W,fe,Se,ve,k,ee,ge,ue=s,ie=20)=>{let we=new ke(new Ht(W,fe,Se,ie),ge);return we.position.set(ve,k,ee),we.castShadow=we.receiveShadow=!0,ue.add(we),we},a=n({color:"#e2a90c",roughness:.42,metalness:.2}),l=n({color:"#343c49",roughness:.55,metalness:.55}),c=n({color:"#16181b",roughness:.7}),h=n({color:"#c01f1c",roughness:.35}),u=n({color:"#d9d9d4",roughness:.5}),f=n({color:"#e4561a",roughness:.6}),m=n({color:"#7b828b",roughness:.5,metalness:.4}),g=Gt(1024,512,(W,fe,Se)=>{for(let ve=0;ve<64;ve++){let k=W.createLinearGradient(ve*16,0,ve*16+16,0);k.addColorStop(0,"#5d6675"),k.addColorStop(.3,"#aab2be"),k.addColorStop(.6,"#98a1ae"),k.addColorStop(1,"#4d5563"),W.fillStyle=k,W.fillRect(ve*16,0,16,Se)}for(let ve=0;ve<500;ve++)W.fillStyle=`rgba(30,30,35,${.02+.05*t()})`,W.fillRect(t()*fe,t()*Se,2+t()*8,30+t()*160);W.fillStyle="rgba(20,24,30,.5)",W.fillRect(0,Se*.5,fe,3)},{repeat:!0});g.repeat.set(7,2);let v=n({map:g,bumpMap:g,bumpScale:4,roughness:.5,metalness:.35});r(110,20,.4,0,10,-17,v,!1),r(.4,20,60,40,10,10,v,!1);for(let W=-44;W<=40;W+=8.2)r(.5,20,.7,W,10,-16.4,l),r(.9,.5,1,W,.25,-16.3,a,!1);for(let W of[5.2,13.6])r(110,.28,.3,0,W,-16.5,W<6?a:l,!1);r(110,.16,.2,0,5.7,-16.5,a,!1);for(let W=-40;W<=40;W+=8.2)r(.3,.4,60,W,18.5,8,l,!1);for(let W=-14;W<30;W+=6)r(110,.25,.25,0,17.8,W,l,!1);let d=new it;d.name="crane",s.add(d),r(60,1,.6,8,11.6,-8,a,!0,d),r(60,1,.6,8,11.6,-5.4,a,!0,d),r(3,1.1,3.4,15,12.3,-6.7,c,!0,d),r(.7,.9,30,28,12.5,2,a,!0,d),o(.04,.04,3.4,15,9.9,-6.7,c,d,6),o(.22,.14,.6,15,8,-6.7,a,d);for(let W=-24;W<30;W+=9)r(5.4,.12,.5,W,16.6,-3,new pt({color:"#fff3d8"}),!1);let p=Gt(2048,512,(W,fe)=>{W.textBaseline="middle",W.fillStyle="rgba(226,230,236,.80)",W.font="700 170px Arial,sans-serif",W.fillText("5. ANA JET \xDCSS\xDC \xB7 MERZ\u0130FON",20,170,fe-40),W.fillStyle="rgba(226,169,12,.85)",W.font="700 92px Arial,sans-serif",W.fillText("BAKIM HANGARI 04  \xB7  G\u0130R\u0130\u015E \u0130ZNE TAB\u0130D\u0130R",24,350,fe-60)}),_=new ke(new Rt(30,7.5),n({map:p,transparent:!0,roughness:.7}));_.position.set(-9,9.6,-15.98),s.add(_);let x=Gt(2048,2048,(W,fe,Se)=>{W.fillStyle="#8d8a82",W.fillRect(0,0,fe,Se);for(let ve=0;ve<9e3;ve++){let k=t()<.5?0:255;W.fillStyle=`rgba(${k},${k},${k},.03)`,W.fillRect(t()*fe,t()*Se,2+t()*12,2+t()*12)}W.strokeStyle="rgba(40,38,35,.6)",W.lineWidth=2;for(let ve=0;ve<=8;ve++)W.beginPath(),W.moveTo(ve*fe/8,0),W.lineTo(ve*fe/8,Se),W.moveTo(0,ve*Se/8),W.lineTo(fe,ve*Se/8),W.stroke();for(let ve=0;ve<40;ve++){W.strokeStyle=`rgba(20,18,16,${.05+.1*t()})`,W.lineWidth=5+t()*8,W.beginPath();let k=t()*6;W.arc(t()*fe,t()*Se,60+t()*260,k,k+1),W.stroke()}}),y=new ke(new Rt(90,60),n({map:x,roughness:.3,metalness:.08,transparent:!0,opacity:.8}));y.rotation.x=-Math.PI/2,y.position.set(0,0,12),y.receiveShadow=!0,y.renderOrder=-1,e.add(y);let w=(W,fe,Se,ve,k)=>{let ee=new ke(new Rt(W,fe),k);ee.rotation.x=-Math.PI/2,ee.position.set(Se,.012,ve),ee.receiveShadow=!0,e.add(ee)},T=n({color:"#d9a310",roughness:.45});w(60,.14,4,-8.5,T),w(60,.14,4,9.5,T),w(40,.12,4,0,T),w(1.6,1.1,-7.4,4.6,n({color:"#8d1f1d",roughness:.6}));let C=new it;e.add(C);let B=(...W)=>r(...W,!0,C),M=(W,fe,Se,ve)=>{for(let k of fe)for(let ee of Se)o(ve,ve,.22,k,ve,ee,c,W).rotation.x=Math.PI/2},S=new it;S.position.set(11.8,0,6),S.rotation.y=2.5,C.add(S),r(2.5,1,1.4,0,.95,0,a,!0,S),r(1.1,.35,1.2,-.5,1.6,0,a,!0,S),r(.8,.5,.02,.5,1.05,.71,c,!0,S);for(let W=0;W<4;W++)r(.06,.35,.02,-.9+W*.16,1,.71,c,!0,S);M(S,[-.85,.85],[-.62,.62],.28),o(.04,.04,1.6,1.9,.55,0,c,S,8).rotation.z=1.2;let O=(W,fe,Se)=>{B(1.5,1.05,.7,W,.68,fe,Se);for(let ve=0;ve<4;ve++)B(1.4,.02,.02,W,.35+ve*.22,fe+.36,c);B(1.6,.06,.8,W,1.23,fe,m)};O(-2.5,-13.6,h),O(-.6,-13.6,h),O(8.4,-14,a);let z=new it;z.position.set(2.6,0,-11.8),C.add(z),r(3.4,.7,1.7,0,.75,0,u,!0,z),r(1.3,.7,1.5,-.5,1.4,0,u,!0,z),r(1.32,.45,1.35,-.5,1.45,0,c,!0,z),M(z,[-1.1,1.1],[-.8,.8],.36);for(let W of[13.5,-6,20])o(.2,.2,.9,W,.6,-15.4,h,C),o(.06,.06,.3,W,1.2,-15.4,c,C,8);for(let[W,fe]of[[-9.2,8.2],[-6.4,-5.5],[10.2,9.2],[-10.6,-2.5]])o(.03,.2,.62,W,.35,fe,f,C),o(.115,.15,.13,W,.38,fe,u,C),B(.5,.05,.5,W,.025,fe,f);let j=new it;j.position.set(17.2,0,-6.5),C.add(j);for(let W of[-.8,.8])for(let fe of[-.7,.7])o(.05,.05,3.2,W,1.6,fe,a,j,8);r(1.8,.1,1.6,0,2.3,0,m,!0,j);for(let W of[2.8,3.2])for(let fe of[-.7,.7])o(.04,.04,1.6,0,W,fe,a,j,8).rotation.z=Math.PI/2;for(let W=0;W<7;W++)r(.5,.06,1.2,-1-W*.2,2.1-W*.32,0,a,!0,j);let U=new br([[10.8,.9,5.6],[9.6,.1,5.2],[7.6,.05,4.6],[5.6,.05,3],[3.4,.06,1.8],[2.6,.7,.7]].map(W=>new P(...W))),G=new ke(new jo(U,60,.045,8),c);G.castShadow=!0,C.add(G);let Q=kn();Q.position.set(1.8,1.92,0),Q.rotation.y=Math.PI/2,e.add(Q);for(let W of[.62,-.12])for(let fe of[-1.18,1.18])B(.16,.14,.35,W,.07,fe,a);let le=W=>(W.traverse(fe=>{fe.isMesh&&(fe.castShadow=fe.receiveShadow=!1)}),W),te=new it;te.scale.y=-1,te.add(le(Q.clone(!0))),i||te.add(le(s.clone(!0)),le(C.clone(!0))),e.add(te);let X=te.getObjectByName("crane");e.add(new yn("#a9bedd","#4b4236",.55));let N=new Tt("#ffdfa6",4.6);N.position.set(17,21,17),N.target.position.set(1,0,-1),N.castShadow=!0;let E=i?1024:3072;N.shadow.mapSize.set(E,E),Object.assign(N.shadow.camera,{left:-30,right:30,top:22,bottom:-22,near:1,far:75}),N.shadow.bias=-4e-4,N.shadow.normalBias=.03,e.add(N,N.target);let Y=(W,fe,Se)=>{let ve=new ke(new Rt(W,fe),new pt({side:2,colorWrite:!1,depthWrite:!1}));ve.castShadow=!0,ve.position.copy(N.position).lerp(N.target.position,.22),ve.lookAt(N.position),ve.translateX(Se),e.add(ve)};Y(30,60,-23.5),Y(1.1,60,2.2),Y(1.1,60,13);let F=new Mn("#9fc0ff",60,50,1.5);F.position.set(-10,7,10),e.add(F);let q=!1,J=new ct(36,1,.1,200),de=new P,pe={};return te.children[0].traverse(W=>{W.name&&(pe[W.name]??=W)}),{scene:e,camera:J,setLoad(W,fe){Q.n[W].visible=pe[W].visible=fe,N.shadow.needsUpdate=!0},update(W,fe,Se){let ve=Se<1,k=Je(W,ve?[[9.8,[17,5,27.5]],[12.1,[12.4,3.7,25]]]:[[9.8,[4.2,3,17.5]],[12.1,[.6,2.3,14.5]]]);J.position.set(k[0]+Math.sin(fe*.3)*.08,k[1]+Math.sin(fe*.23)*.05,k[2]);let ee=Je(W,ve?[[9.8,[2,-1.5,0]],[12.1,[1.6,-1.2,0]]]:[[9.8,[-2.2,2.4,-2]],[12.1,[-2,2.2,-2]]]);J.lookAt(de.set(...ee)),J.fov=ve?50:40,q||(q=!0,N.shadow.autoUpdate=!1,N.shadow.needsUpdate=!0),d.position.x=Be(3,-3,(W-9.8)/2.2),X&&(X.position.x=d.position.x)}}}var x_=[[2.6,.1,-1.2],[0,1.15,3.1],[0,-.95,2.9],[0,.3,-6.4]];function Hf(){let i=new Kt;i.background=new Ne("#0b0b0d");let e=kn({gear:!1,flame:!0}),t=new it;t.add(e),i.add(t);let n=new Tt("#fff0d8",2.1),s=new Tt("#ffc88c",1.5),r=new Tt("#86a5d8",.9);i.add(n,s,r),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:70}),n.shadow.normalBias=.03,n.shadow.bias=-4e-4;let o=new ct(30,1,.1,600),a=new P,l=c=>{e.n.Tanks.visible=e.n.Bombs.visible=c};return{scene:i,camera:o,jet:e,intro(c,h){n.position.set(8,14,18),s.position.set(-14,3,-8),r.position.set(-8,-6,10),l(!0),t.position.set(Be(-5,1.6,Fe(c)),Be(4,1.9,c)+Math.sin(c*5)*.6,Be(-210,36,Math.pow(c,.82)*.55+Math.pow(c,4)*.45)),t.rotation.set(.03,0,Be(-.34,.16,Fe(c))),e.rotation.set(0,0,0),e.burn(.5,c*3),o.position.set(0,0,30),o.lookAt(0,.8,0),o.fov=h<1?44:30},update(c,h,u){let f=u<1;if(l(!1),c<15){n.position.set(6,20,-9),s.position.set(-16,7,7),r.position.set(4,-10,9);let m=Je(c-12,[[.55,0],[.9,1],[1.3,1],[1.65,2],[2.05,2],[2.4,3]]),g=Je(m,[[0,0],[1,-.5],[2,-2.35],[3,-.35]]),v=Je(m,[[0,0],[1,.12],[2,.18],[3,-.5]]);t.rotation.set(0,Math.PI/2+v,0),t.position.set(0,0,0),e.rotation.set(0,0,g+.02*Math.sin(h*.6)),e.burn(Fe(Ae(m,2.4,3))*.9,h);let d=Je(m,[[0,34],[1,29],[2,29],[3,31]])*(f?1.75:1),p=1-Mi(Ae(c,11.9,12.45)),_=f?0:-4.6,x=f?5.4:0;o.up.set(0,0,-1),o.position.set(_,d+p*26,x),o.lookAt(_,0,x),o.up.set(0,1,0),o.fov=f?38:30}else{n.position.set(5,16,12),s.position.set(-12,5,-10),r.position.set(0,-8,8);let m=Fe(Ae(c,15,16.1));t.rotation.set(0,Math.PI/2,0),e.rotation.set(0,0,-.06+.04*Math.sin(h*.5)),e.burn(.55,h),t.position.set(Be(-24,f?2:9.2,m)+Math.sin(h*.4)*.12,(f?6.6:5.4)+Math.sin(h*.7)*.08,0);let g=Ae(c,16.9,17.9);e.burn(.55+.45*Fe(Ae(g,0,.4)),h),t.position.x+=70*g*g*g,t.position.y+=5*g*g,e.rotation.x=-.25*Fe(g),o.position.set(0,.4,f?52:32),o.lookAt(0,f?0:.2,0),o.fov=30}},facing(c){return c===3?!0:(a.set(0,c===2?-1:1,0).transformDirection(e.matrixWorld),a.y>.25)},project(c,h,u){return a.set(...x_[c]),e.localToWorld(a),a.project(o),[(a.x*.5+.5)*h,(-a.y*.5+.5)*u]}}}var Gf=-28*Math.PI/180,Wc=.145,Xc=.15,qc=[];for(let i=0;i<8;i++){let e=Math.PI/2*i/7;qc.push([Wc-.045+.045*Math.cos(e),Xc-.045+.045*Math.sin(e)])}var v_=[...qc,...qc.slice().reverse().map(([i,e])=>[-i,e]),[-Wc+.02,-Xc],[Wc-.02,-Xc]].map(([i,e])=>new P(i,-.012+e*Math.cos(Gf),.6+e*Math.sin(Gf)));function Vf(i,e,t,n){let s=new it;s.visible=!1,i.add(s);let r=new P,o=n?.625:1,a=(X,N)=>{let E=Gt(X*o|0,N*o|0,()=>{});return E.image.getContext("2d").scale(o,o),E.flipY=!1,E.colorSpace=tn,E.generateMipmaps=!1,E.minFilter=zt,{t:E,g:E.image.getContext("2d"),w:X,h:N}},l=a(512,512),c=a(512,512),h=a(512,108),u={},f=1,m=-1,g=!1,v=new Ei().loadAsync("assets/cockpit.glb").then(X=>{Xs(X.scene),X.scene.traverse(N=>{if(N.name&&(u[N.name]??=N),!N.isMesh)return;let E=N.material,Y=E.name;E.envMap=e,E.envMapIntensity=.35,N.frustumCulled=!1;let F={C_MfdL:l,C_MfdR:c,C_Ded:h}[Y];F&&(N.material=new pt({map:F.t,side:2}),N.material.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));`)}),(Y==="C_Glass"||Y==="C_GlassEdge")&&(E.depthWrite=!1,E.side=2,N.renderOrder=6,E.envMapIntensity=.5,E.roughness=Y==="C_Glass"?.12:.55)}),s.add(X.scene),g=!0}).catch(X=>console.error("Kokpit y\xFCklenemedi",X)),d=[[-.4,.46,-.17,.4],[0,.47,-.17,.4],[.35,.455,-.185,.36],[.65,.42,-.205,.265],[.95,.345,-.235,.12],[1.25,.235,-.28,-.08],[1.5,.1,-.33,-.3]],p=X=>{let N=0;for(;N<5&&d[N+1][0]<X;)N++;let E=(X-d[N][0])/(d[N+1][0]-d[N][0]);return[1,2,3].map(Y=>{let F=d[Math.max(0,N-1)][Y],q=d[N][Y],J=d[N+1][Y],de=d[Math.min(6,N+2)][Y];return Y<3?q+(J-q)*E:.5*(2*q+(J-F)*E+(2*F-5*q+4*J-de)*E*E+(3*q-F-3*J+de)*E*E*E)})},_=[],x=[],y=56,w=56;for(let X=0;X<=y;X++){let N=-.4+1.9*X/y,[E,Y,F]=p(N),q=Y+.036;for(let J=0;J<=w;J++){let de=(J/w-.5)*Math.PI;if(_.push((E+.006)*Math.sin(de)*(1+.05*Math.cos(de)),q+(F-q)*Math.cos(de),N),X<y&&J<w){let pe=X*(w+1)+J;x.push(pe,pe+1,pe+w+1,pe+1,pe+w+2,pe+w+1)}}}let T=new rt;T.setAttribute("position",new We(_,3)),T.setIndex(x),T.computeVertexNormals();let C=new P(-.42,.2,.88).normalize(),B=new Yt,M={sun:{value:new P},up:{value:new P}},S=new ke(T,new et({side:Et,transparent:!0,depthWrite:!1,blending:ec,blendSrc:tc,blendDst:dr,uniforms:M,vertexShader:"varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p,n;uniform vec3 sun,up;float h(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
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
      gl_FragColor=vec4(r+vec3(.055,.038,.016)*al,al);}`}));S.frustumCulled=!1,S.renderOrder=5,s.add(S);let O=(X,N)=>{let E=X.g;return E.globalAlpha=1,E.fillStyle="#020504",E.fillRect(0,0,X.w,X.h),E.strokeStyle=E.fillStyle=N,E.lineWidth=3,E.font='700 25px "JetBrains Mono",monospace',E.textBaseline="middle",E.textAlign="center",E},z=(X,...N)=>{X.beginPath();for(let E=0;E<N.length;E+=2)X[E?"lineTo":"moveTo"](N[E],N[E+1]);X.stroke()},j="#5dff8c",U="#62e6ff",G="#ffb53d";function Q(X,N){let E=O(l,j),Y=X.st;E.fillText("CRM",92,26),E.fillText("RWS",175,26),E.fillText("NORM",265,26),E.fillText("OVRD",355,26),E.fillText("CNTL",440,26),E.fillText("SWAP",75,488),E.fillText("FCR",170,488),E.fillText("HSD",345,488),E.fillText("DCLT",440,488),E.textAlign="left",E.fillText("2,5",16,110),E.fillText("KM",16,138),E.fillText("A",16,230),E.fillText("4B",16,290);let F=70,q=62,J=384,de=384;E.globalAlpha=.4,E.strokeRect(F,q,J,de);for(let W=1;W<4;W++)z(E,F+J*W/4,q+de-14,F+J*W/4,q+de),z(E,F,q+de*W/4,F+14,q+de*W/4);E.globalAlpha=1;let pe=F+J/2+J/2*Math.sin(N*1.9);E.globalAlpha=.75,z(E,pe,q,pe,q+de),E.globalAlpha=1,E.save(),E.translate(F+J/2,q+de/2),E.rotate(-Y.roll),E.translate(0,yt(Y.pitch*57.3*4,-120,120)),z(E,-105,14,-105,0,-32,0),z(E,32,0,105,0,105,14),E.restore(),X.gates.forEach((W,fe)=>{if(fe<Y.next)return;let Se=W.x-X.pos.x,ve=W.z-X.pos.z,k=Math.hypot(Se,ve),ee=Math.atan2(Se,ve)-Y.yaw;if(ee=Math.atan2(Math.sin(ee),Math.cos(ee)),k>2500||Math.abs(ee)>1.05)return;let ge=F+J/2-ee/1.05*J/2,ue=q+de-k/2500*de;fe===Y.next&&(E.strokeStyle=E.fillStyle=G,E.beginPath(),E.arc(ge,ue,15,0,7),E.stroke(),z(E,ge,ue-15,ge,ue-34),E.textAlign="center",E.fillText(Math.round(W.y/10),ge,ue+32),E.strokeStyle=E.fillStyle=j),E.fillRect(ge-7,ue-7,14,14)}),l.t.needsUpdate=!0}function le(X){let N=O(c,U),E=X.st,Y=.155,F=256,q=330;N.fillText("DEP",92,26),N.fillText("DCPL",180,26),N.fillText("NORM",285,26),N.fillText("CNTL",430,26),N.fillText("SWAP",75,488),N.fillText("FCR",170,488),N.fillText("HSD",345,488),N.fillText("DCLT",440,488),N.save(),N.beginPath(),N.rect(0,46,512,420),N.clip(),N.globalAlpha=.35;for(let fe of[95,190,285])N.beginPath(),N.arc(F,q,fe,0,7),N.stroke();N.globalAlpha=1;let J=Math.cos(E.yaw),de=Math.sin(E.yaw),pe=(fe,Se)=>{let ve=fe-X.pos.x,k=Se-X.pos.z;return[F-(ve*J-k*de)*Y,q-(ve*de+k*J)*Y]},W=Math.floor((X.pos.z-900)/60)*60;for(let[fe,Se,ve]of[[0,"#1d4f86",20],[95,"#2f7d52",3],[-95,"#2f7d52",3]]){N.strokeStyle=Se,N.lineWidth=ve,N.beginPath();for(let k=0;k<52;k++){let ee=W+k*60;N[k?"lineTo":"moveTo"](...pe(t(ee)+fe,ee))}N.stroke()}N.lineWidth=3,X.gates.forEach((fe,Se)=>{let[ve,k]=pe(fe.x,fe.z);N.strokeStyle=N.fillStyle=Se===E.next?G:fe.st>0?j:fe.st<0?"#ff4a33":"#dfe8ea",Se===E.next&&(N.setLineDash([9,8]),z(N,F,q,ve,k),N.setLineDash([])),N.beginPath(),N.arc(ve,k,9,0,7),Se<E.next?N.fill():N.stroke(),N.fillText(Se+1,ve+24,k)}),N.restore(),N.strokeStyle=U,N.lineWidth=4,z(N,F,q-22,F,q+20),z(N,F-18,q,F+18,q),z(N,F-9,q+17,F+9,q+17),c.t.needsUpdate=!0}function te(X){let N=O(h,j),E=X.st;N.font='700 36px "JetBrains Mono",monospace',N.textAlign="left",N.fillText(`KAPI ${String(Math.min(E.next+1,X.n)).padStart(2,"0")}/${X.n}`,18,32),N.fillText("S\xDCRE "+E.time.toFixed(1).replace(".",","),18,78),N.textAlign="right",N.fillText((E.spd/340).toFixed(2).replace(".",",")+" M",494,32),N.fillText(E.hit+" TAMAM",494,78),h.t.needsUpdate=!0}return{G:s,load:v,get ready(){return g},update(X,N,E){let Y=X.st;B.copy(s.quaternion).invert(),M.sun.value.copy(C).applyQuaternion(B),M.up.value.set(0,1,0).applyQuaternion(B),m<0?(Q(X,N),le(X),te(X),m=0):(f+=E)>(n?.07:.035)&&(f=0,[()=>Q(X,N),()=>le(X),()=>te(X)][m=(m+1)%3]()),u.Stick&&u.Stick.rotation.set(-Y.sy*.13,0,Y.sx*.13),u.Throttle&&(u.Throttle.position.z=(u.Throttle.userData.z??=u.Throttle.position.z)-.02+Y.thr*.04+(Y.ab?.02:0))},glass(X,N,E){return v_.map(Y=>(r.copy(Y).applyMatrix4(s.matrixWorld).project(X),[(r.x+1)*N/2,(1-r.y)*E/2]))}}}var xa=14,Kf=520,ga=-500,Ay=xa*Kf+500,Wf=36,In=i=>230*Math.sin(i*.0011)+120*Math.sin(i*.0026+1),__=(i,e,t)=>{let n=yt((t-i)/(e-i));return n*n*(3-2*n)};function Xf(i,e){let t=Math.abs(i-In(e)),n=__(60,430,t),s=1-Math.abs(Math.sin(i*.0061+1.3*Math.sin(e*.0037))),r=1-Math.abs(Math.sin(e*.0083+1.1*Math.sin(i*.0049)+2));return n*(95+190*s*r+120*s+26*Math.sin(i*.021+e*.013)+11*Math.sin(i*.047-e*.039))+1.6*Math.sin(i*.05)*Math.sin(e*.043)-2}var qf=`float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y;float c=230.*sin(z*.0011)+120.*sin(z*.0026+1.);float w=ss(60.,430.,abs(x-c));
 float r=1.-abs(sin(x*.0061+1.3*sin(z*.0037))),q=1.-abs(sin(z*.0083+1.1*sin(x*.0049)+2.));
 return w*(95.+190.*r*q+120.*r+26.*sin(x*.021+z*.013)+11.*sin(x*.047-z*.039))+1.6*sin(x*.05)*sin(z*.043)-2.;}`,Yc=new P(-.42,.2,.88).normalize(),Yf="vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.40,.17),vec3(.30,.22,.34),smoothstep(0.,.22,h));c=mix(c,vec3(.035,.06,.15),smoothstep(.12,.75,h));float m=max(dot(d,s),0.);return c+vec3(1.,.5,.18)*pow(m,9.)*.55+vec3(1.,.75,.4)*pow(m,90.)*.8;}";function Zf(i,e){let t=new Kt,n=new ct(58,1,.06,9e3),s=new ke(new Fs(7e3,32,20),new et({side:Ft,depthWrite:!1,uniforms:{s:{value:Yc}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 s;${Yf}void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c+=vec3(8.,5.5,3.)*smoothstep(.9993,.9997,dot(n,s));gl_FragColor=vec4(c,1.);}`}));t.add(s);let r=i?30:22,o=i?110:170,a=i?140:230,l=new Rt(o*r,a*r,o,a);l.rotateX(-Math.PI/2);let c=new et({uniforms:{off:{value:new Te},s:{value:Yc},eye:{value:new P},t:{value:0}},vertexShader:`uniform vec2 off;varying vec3 w;${qf}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 s,eye;uniform float t;${qf}${Yf}
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      void main(){vec2 p=w.xz;float e=5.,h=H(p);vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float dist=length(eye-w),nr=exp(-dist*.0045),nm=exp(-dist*.0014);vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr);g=clamp((g-.5)*1.7+.5,0.,1.);n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.5*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.75*nr+vec3(n2(q*4.+3.)-.5,0.,n2(q*4.+7.)-.5)*.5*nr);vec3 v=normalize(eye-w);vec3 c;
      if(h<.0){vec3 wn=normalize(vec3((n2(p*.07+t*.5)-.5)*.04+(n2(p*vec2(.5,1.1)+t*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-t*2.)-.5)*.12*nr,1.,(n2(p*.07-t*.4+4.)-.5)*.04+(n2(p*vec2(.9,.6)-t*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.01,.02,.03),sky(r,s),f);c+=vec3(3.,1.6,.7)*pow(max(dot(r,s),0.),260.);}
      else{vec3 rock=mix(vec3(.20,.13,.10),vec3(.34,.24,.18),g),grass=mix(vec3(.065,.075,.035),vec3(.12,.11,.05),g),snow=vec3(.75,.78,.85);
      c=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(150.,240.,h+g*50.)));c*=.82+.18*smoothstep(.3,.6,fract(h*.045+g*.35));c=mix(c,snow,smoothstep(255.,330.,h+g*55.)*smoothstep(.45,.75,n.y));
      float l=max(dot(n,s),0.);c=c*(vec3(2.5,1.35,.72)*l+vec3(.20,.24,.40)*(.55+.45*n.y)+vec3(.26,.13,.07)*max(-n.z,0.)*.5);}
      vec3 hz=sky(normalize(vec3(-v.x,.03,-v.z)),s);c=mix(c,hz*.92,1.-exp(-pow(dist*.00036,1.5)));gl_FragColor=vec4(c,1.);}`}),h=new ke(l,c);h.frustumCulled=!1,t.add(h),t.add(new yn("#7f8fc0","#5a3a26",.9));let u=new Tt("#ffb070",3.4);u.position.copy(Yc),t.add(u);let f=new Tt("#8fa6dd",.9);f.position.set(.4,.6,-1),t.add(f);let m=kn({gear:!1,tanks:!1,bombs:!1,flame:!0});m.rotation.order="YXZ",t.add(m);let g=new Jo(Wf,1.1,8,56),v=[];for(let S=0;S<xa;S++){let O=(S+1)*Kf,z=62+34*Math.sin(S*1.9)+(S%4===3?45:0),j=In(O)+28*Math.sin(S*2.6),U=new ke(g,new pt({color:"#ff9d2e",transparent:!0}));U.position.set(j,z,O),U.rotation.y=Math.atan2(In(O+20)-In(O-20),40),t.add(U),v.push({m:U,x:j,y:z,z:O,st:0})}let d={on:!1,mode:"hazir",view:0,ix:0,iy:0,sx:0,sy:0,spd:190,thr:.45,ab:!1,time:0,hit:0,next:0,yaw:0,pitch:0,roll:0,g:1,count:0,shake:0},p=new P,_=new P,x=new P,y=new P,w=new P,T=()=>{Object.assign(d,{mode:"sayim",count:3,spd:190,thr:.45,ab:!1,time:0,hit:0,next:0,pitch:0,roll:0,g:1,sx:0,sy:0}),p.set(In(ga),80,ga),d.yaw=Math.atan2(In(ga+50)-In(ga),50),v.forEach(S=>{S.st=0,S.m.material.color.set("#ff9d2e"),S.m.material.opacity=1}),x.set(p.x,p.y+6,p.z-30)},C=Vf(t,e,In,i),B={scene:t,camera:n,st:d,pos:p,gates:v,reset:T,n:xa,cockpit:C,toggleView(){d.view^=1},update(S,O,z){c.uniforms.t.value=O,d.mode==="sayim"&&(d.count-=S,d.count<=0&&(d.mode="ucus"));let j=d.mode==="ucus",U=j||d.mode==="sayim";d.sx+=((j?d.ix:0)-d.sx)*(1-Math.exp(-S*7)),d.sy+=((j?d.iy:0)-d.sy)*(1-Math.exp(-S*7));let G=Be(130,255,d.thr)+(d.ab?85:0);if(d.spd+=(G-d.spd)*(1-Math.exp(-S*(G>d.spd?.9:.6))),d.spd-=Math.abs(d.sx)*S*7,U){let te=.62*d.sx*Math.pow(215/d.spd,.4);d.yaw-=te*S,d.pitch+=(d.sy*.62-d.pitch)*(1-Math.exp(-S*2.4)),d.roll+=(d.sx*1.28-d.roll)*(1-Math.exp(-S*5)),d.g+=(yt(1+Math.abs(d.sx)*6.4+Math.abs(d.sy*.62-d.pitch)*5,-1,9)-d.g)*(1-Math.exp(-S*4)),_.set(Math.sin(d.yaw)*Math.cos(d.pitch),Math.sin(d.pitch),Math.cos(d.yaw)*Math.cos(d.pitch));let X=p.z;if(p.addScaledVector(_,d.spd*S*(d.mode==="sayim"?.35:1)),p.y>520&&(p.y=520),j){d.time+=S;let N=v[d.next];if(N&&X<N.z&&p.z>=N.z){let E=Math.hypot(p.x-N.x,p.y-N.y)<Wf+3;N.st=E?1:-1,E&&d.hit++,N.m.material.color.set(E?"#4dff8e":"#ff3322"),d.next++}d.next>=xa?(d.mode="bitti",B.onEnd?.(!0)):p.y-1.2<Math.max(Xf(p.x,p.z),0)&&(d.mode="carpti",d.shake=1,B.onEnd?.(!1))}}else d.mode==="bitti"&&(p.addScaledVector(_,d.spd*S),p.y+=30*S,d.roll*=.98);m.position.copy(p),m.rotation.set(-d.pitch-.03,d.yaw,d.roll),m.burn(d.ab?1:.12+.2*d.thr,O),v.forEach((te,X)=>{let N=X===d.next?1+.035*Math.sin(O*6):1;te.m.scale.setScalar(N),te.m.material.opacity=te.st?.5:X===d.next?1:.4,te.m.visible=X>=d.next-1&&X<d.next+4}),m.updateMatrixWorld(!0),d.shake*=Math.exp(-S*2.5);let Q=(d.ab?.06:.015)+d.shake*3,le=C.G.visible=!!(d.view&&C.ready&&d.mode!=="carpti");if(m.show(!le&&d.mode!=="carpti"),le)C.G.position.copy(p),C.G.quaternion.copy(m.quaternion),C.G.updateMatrixWorld(!0),C.update(B,O,S),n.position.copy(w.set(-d.sx*.018,-(d.g-1)*.0022+Math.sin(O*61)*Q*.012,0).applyMatrix4(C.G.matrixWorld)),n.quaternion.copy(m.quaternion),n.rotateY(Math.PI-d.sx*.07),n.rotateX(-.135),n.rotateZ(d.roll*.03),n.fov=60;else if(d.mode==="carpti")n.position.y+=S*9,n.lookAt(p);else{w.set(Math.sin(d.yaw),0,Math.cos(d.yaw)),y.copy(p).addScaledVector(w,-(21+d.spd*.02)),y.y+=5.2-d.pitch*9,x.lerp(y,1-Math.exp(-S*7));let te=x.distanceTo(p);te>44&&x.sub(p).multiplyScalar(44/te).add(p),x.y=Math.max(x.y,Math.max(Xf(x.x,x.z),0)+3),n.position.copy(x),n.position.x+=Math.sin(O*53)*Q,n.position.y+=Math.sin(O*47)*Q,y.copy(p).addScaledVector(_,40),n.lookAt(y),n.rotateZ(-d.roll*.22),n.fov=56+(d.spd-190)*.06}z<1&&(n.fov+=le?24:16),h.material.uniforms.off.value.set(Math.round(p.x/r)*r,Math.round((p.z+a*r*.36)/r)*r),c.uniforms.eye.value.copy(n.position),s.position.copy(n.position)}};B.bore=()=>w.copy(M()).project(n);let M=()=>new P().copy(p).addScaledVector(_,3e3);return B.debug=S=>{T(),p.set(In(S),75,S),d.yaw=Math.atan2(In(S+50)-In(S),50),d.next=v.findIndex(O=>O.z>S),d.mode="ucus",d.ix=d.sx=.4,d.roll=.5,d.ab=!0,d.spd=300,x.copy(p).add(new P(-Math.sin(d.yaw)*24,6,-Math.cos(d.yaw)*24))},T(),d.mode="hazir",B}function $f(i,e,t,n,s){let r=n.st,o=e<700,a=s?"#f2fff5":n.cockpit.G.visible?"#58ff8a":"#7dffa0",l=Math.min(1.15,Math.max(.72,e/1300)),c=e/2,h=t/2,u=c,f=h,m=null,g=0,v=0;if(i.clearRect(0,0,e,t),r.mode==="carpti"||r.mode==="hazir")return;let d=n.cockpit.G.visible,p=t/2/Math.tan(n.camera.fov*Math.PI/360)*Math.tan(Math.PI/180);if(i.save(),d){m=n.cockpit.glass(n.camera,e,t);let O=m.map(U=>U[0]),z=m.map(U=>U[1]);g=(Math.max(...O)-Math.min(...O))/2,v=(Math.max(...z)-Math.min(...z))/2,i.beginPath(),m.forEach((U,G)=>i[G?"lineTo":"moveTo"](...U)),i.closePath(),i.clip();let j=n.bore();c=(j.x+1)*e/2,h=(1-j.y)*t/2,l=g/(o?188:215),u=(Math.max(...O)+Math.min(...O))/2,f=(Math.max(...z)+Math.min(...z))/2+v*.08}i.strokeStyle=i.fillStyle=a,i.lineWidth=d?1.9:1.6,i.shadowColor="rgba(0,24,10,1)",i.shadowBlur=d?7:4,i.font=`700 ${(d?15:13)*l}px "JetBrains Mono",monospace`,i.textBaseline="middle";let _=(...O)=>{i.beginPath();for(let z=0;z<O.length;z+=2)i[z?"lineTo":"moveTo"](O[z],O[z+1]);i.stroke()},x=d?g*.5:o?e*.34:270*l,y=d?v*.56:190*l;i.save(),i.beginPath(),i.rect(c-x*.75,h-y,x*1.5,y*2),i.clip(),i.translate(c,h),i.rotate(-r.roll);let w=d?p:8.2*l,T=r.pitch*57.3;for(let O=-40;O<=40;O+=5){let z=(T-O)*w;if(d&&O&&O%10||Math.abs(z)>y*1.2)continue;let j=O?62*l:x*.7,U=34*l;if(i.setLineDash(O<0?[7,5]:[]),_(-j-U,z,-U,z),_(U,z,j+U,z),i.setLineDash([]),O){let G=O>0?6:-6;_(-j-U,z,-j-U,z+G),_(j+U,z,j+U,z+G),i.textAlign="left",i.fillText(Math.abs(O),j+U+6,z)}}i.restore(),i.beginPath(),i.arc(c,h,7*l,0,7),i.stroke(),_(c-18*l,h,c-7*l,h),_(c+7*l,h,c+18*l,h),_(c,h-7*l,c,h-14*l);let C=(O,z,j,U,G,Q)=>{i.save(),i.beginPath(),i.rect(O-90,h-y*.8,180,y*1.6),i.clip();let le=Math.floor(z/j)*j;i.textAlign=G<0?"right":"left";for(let N=-6;N<=6;N++){let E=le+N*j,Y=h+(z-E)/j*U;if(E<0||Math.abs(Y-h)<14*l)continue;let F=E/j%2===0;_(O,Y,O+G*(F?12:7),Y),F&&i.fillText(Math.round(E),O+G*17,Y)}i.restore(),i.textAlign=G<0?"right":"left";let te=O+G*8,X=58*l;i.strokeRect(G<0?te-X:te,h-12*l,X,24*l),i.fillText(Math.round(z),O+G*16,h+1),i.textAlign="center",i.fillText(Q,O+G*(d?18:34)*l,h+y*.8+14)};c=u,h=f,C(c-x,r.spd*3.6,50,34*l,-1,"KM/S"),C(c+x,n.pos.y,50,34*l,1,"METRE");let B=(-r.yaw*57.3%360+360)%360,M=h-y-22*l;i.textAlign="center";for(let O=-30;O<=30;O+=5){let z=Math.round(B/5)*5+O,j=c+(z-B)*5.2*l;_(j,M,j,M-(z%10?5:9)),z%10===0&&Math.abs(j-c)>33*l&&i.fillText(String((z%360+360)%360/10|0).padStart(2,"0"),j,M-18*l)}if(i.strokeRect(c-20*l,M-30*l,40*l,20*l),i.fillText(String(Math.round(B)%360).padStart(3,"0"),c,M-19*l),i.textAlign="left",i.fillText(r.g.toFixed(1)+" G",c-x-74*l,h-y*.8-8),i.fillText(r.ab?"ART YAKICI":"GAZ %"+Math.round(r.thr*100),c-x-74*l,h+y*.8+36),d){let O=n.bore();c=(O.x+1)*e/2,h=(1-O.y)*t/2}let S=n.gates[r.next];if(S){let O=S.m.position.clone(),z=O.distanceTo(n.pos);O.applyMatrix4(n.camera.matrixWorldInverse);let j=O.z<0;O.applyMatrix4(n.camera.projectionMatrix);let U=O.x*e/2+e/2-c,G=-O.y*t/2+t/2-h;j||(U=-U,G=-G);let Q=d?g*.8:e*.4,le=d?v*.7:t*.36,te=!j||Math.abs(U)>Q||Math.abs(G)>le;if(te){let E=Math.max(Math.abs(U)/Q,Math.abs(G)/le,.001);U/=E,G/=E}i.strokeStyle=i.fillStyle="#ffc04a",i.shadowColor="rgba(40,20,0,.9)";let X=c+U,N=h+G;te?(i.save(),i.translate(X,N),i.rotate(Math.atan2(G,U)),i.beginPath(),i.moveTo(14,0),i.lineTo(-8,9),i.lineTo(-8,-9),i.fill(),i.restore()):i.strokeRect(X-13*l,N-13*l,26*l,26*l),i.textAlign="center",i.fillText(Math.round(z)+" m",X,N+27*l)}i.restore(),i.shadowBlur=0}var Kc=["KAAN","HURJET","HURKUS","KIZILELMA","AKINCI","TB2","ANKA3","AKSUNGUR"],Ti=(i,e,t)=>new P(i,e,t),Ai=i=>new Ne(i),y_={KAAN:{c:"#69737b",c2:"#535c64",hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,"KAAN",.62,"#cfd6da"],[16.6,1.25,"TUSA\u015E",.34,"#2a3035"]],ro:[4.7,14,.62],zik:1},HURJET:{c:"#b9bfc3",c2:"#8d969c",serit:["#b3182b",-.02,.1],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2],fs:.9,yan:[[8.2,-.42,"H\xDCRJET",.42,"#20262b"],[11.6,1.25,"TUSA\u015E",.28,"#20262b"]],ro:[3.1,8.5,.42]},HURKUS:{c:"#dcdedd",c2:"#c3c7c8",serit:["#b3182b",-.12,.16],burun:["#b3182b",1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,"H\xDCRKU\u015E",.3,"#20262b"]],ro:[3.6,4.75,.36]},KIZILELMA:{c:"#565d63",c2:"#444a50",hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,"KIZILELMA",.36,"#d9dee0"]],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},AKINCI:{c:"#c9ced1",c2:"#aab2b7",hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,"BAYRAKTAR AKINCI",.3,"#20262b"]],ro:[5.2,4.7,.34]},TB2:{c:"#cdd2d4",c2:"#b2b9bd",hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2,.06,"BAYRAKTAR TB2",.17,"#20262b"]],ro:[4.6,2.72,.17]},ANKA3:{c:"#4c545b",c2:"#3d444a",hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},AKSUNGUR:{c:"#d5d8d8",c2:"#b9bfc1",hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,"AKSUNGUR",.3,"#20262b"],[11.7,1.02,"TUSA\u015E",.2,"#20262b"]],ro:[7.6,4.95,.3]}};function M_(i,[e,t,n,s],r){let o=y_[i],a=Math.max(e,t)+1,l=t+1+2*n,c=r/a,h=Qt(i.length*31+i.charCodeAt(0));return Gt(r,Math.round(l*c),u=>{u.scale(c,c);let f=(p,_)=>[e/2+.5-p,_+.5],m=(p,_)=>[p+.5,t+1+s-_],g=(p,_)=>[t+.5-p,t+1+n+s-_];u.fillStyle=o.c,u.fillRect(0,0,a,l);let v=(p,_,x=.018,y=.5)=>{u.strokeStyle=`rgba(16,20,24,${y})`,u.lineWidth=Math.max(x,1.15/c),u.beginPath(),_.forEach((w,T)=>u[T?"lineTo":"moveTo"](...p(...w))),u.stroke()};for(let p=0;p<150;p++){let _=h()*a,x=h()*(t+1),y=.02+.05*h();u.fillStyle=h()<.5?`rgba(255,255,255,${y})`:`rgba(0,0,0,${y})`,u.fillRect(_,x,.3+h()*1.2,.3+h()*1)}for(let p=0;p<900;p++){let _=h()*a,x=h()*l,y=.1+h()*.8,w=u.createRadialGradient(_,x,0,_,x,y),T=h()<.5?"255,255,255":"0,0,0";w.addColorStop(0,`rgba(${T},${.015+.035*h()})`),w.addColorStop(1,`rgba(${T},0)`),u.fillStyle=w,u.fillRect(_-y,x-y,2*y,2*y)}for(let p=0;p<420;p++){let _=h()<.6,x=h()*a,y=_?h()*t:t+1+h()*2*n,w=.2+h()*1.3,T=.04+.1*h(),C=_?0:y<t+1+n?w:-w,B=u.createLinearGradient(x,y,x+C,_?y+w:y);B.addColorStop(0,`rgba(24,22,20,${T})`),B.addColorStop(1,"rgba(24,22,20,0)"),u.fillStyle=B,_?u.fillRect(x,y,.012+h()*.04,w):u.fillRect(Math.min(x,x+C),y,w,.012+h()*.035)}let d=u.createLinearGradient(e/2-.9,0,e/2+1.9,0);if(d.addColorStop(0,o.c2+"00"),d.addColorStop(.5,o.c2),d.addColorStop(1,o.c2+"00"),u.fillStyle=d,u.fillRect(e/2-.9,1.5,2.8,t),o.burun){u.fillStyle=o.burun[0],u.fillRect(0,0,a,.5+o.burun[1]);for(let p of[m,g]){let _=p(-1,s),x=p(o.burun[1],s-n);u.fillRect(Math.min(_[0],x[0]),_[1],Math.abs(_[0]-x[0]),n)}}if(o.serit)for(let p of[m,g])u.fillStyle=o.serit[0],u.beginPath(),[[.2,o.serit[1]],[t*.6,o.serit[1]+o.serit[2]],[t,o.serit[1]+1.1],[t,o.serit[1]+.85],[t*.6,o.serit[1]-o.serit[2]*.8],[.2,o.serit[1]-o.serit[2]*.7]].forEach((_,x)=>u[x?"lineTo":"moveTo"](...p(..._))),u.fill();for(let p of o.hat)for(let _ of[1,-1])v(f,p.map(([x,y])=>[x*_,y]),.022,.55);for(let p of o.enine){let _=o.zik?.14:0,x=[];for(let y=-.8;y<=.8;y+=.2)x.push([y,p+(Math.round(y*5)&1?_:0)]);v(f,x);for(let y of[m,g]){let w=[];for(let T=-1.1;T<=.8;T+=.2)w.push([p+(Math.round(T*5)&1?_*.7:0),T]);v(y,w,.018,.42)}}for(let p=0;p<16;p++){let _=(h()-.5)*e*.75,x=t*(.25+.6*h()),y=.12+h()*.2;v(f,[[_,x],[_+y,x],[_+y,x+y*1.3],[_,x+y*1.3],[_,x]],.012,.3)}for(let p of[m,g]){if(o.fin){let[_,x]=p(...o.fin),y=o.fs,w=y*.66;u.save(),u.translate(_,x),u.fillStyle="#c8102e",u.fillRect(-y/2,-w/2,y,w),Gc(u,-y*.05,0,y*.18,"#fff","#c8102e"),u.restore()}for(let[_,x,y,w,T]of o.yan)u.save(),u.translate(...p(_,x)),u.fillStyle=T,u.font='700 100px "Arial Narrow",Arial,sans-serif',u.scale(w/100,w/100),u.textAlign="center",u.textBaseline="middle",u.fillText(y,0,0),u.restore();if(o.elma){let[_,x]=p(o.elma[0],o.elma[1]),y=o.elma[2];u.fillStyle="#c8202e",u.beginPath(),u.arc(_-y*.28,x,y*.62,0,7),u.arc(_+y*.28,x,y*.62,0,7),u.fill(),u.strokeStyle="#c8202e",u.lineWidth=y*.16,u.beginPath(),u.moveTo(_,x-y*.4),u.lineTo(_+y*.18,x-y*1.05),u.stroke()}}for(let p of[1,-1])Yi(u,f(p*o.ro[0],o.ro[1]),o.ro[2])})}var va="float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}",Zc="uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}";function Jf(i){let e=new Kt,t=new ct(32,1,.1,3e4),n={uTop:{value:Ai("#123")},uHor:{value:Ai("#456")},uSun:{value:Ti(0,1,0)},uSunC:{value:Ai("#fff")},uT:{value:0},uCir:{value:0}},s=new ke(new Fs(2e4,40,24),new et({side:Ft,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uCir;${va}${Zc}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));s.renderOrder=-9,e.add(s);let r=Pn(Ws(i?500:1100,15e3,5,-.02));e.add(r);let o={...n,uK:{value:0},uOff:{value:new Te},uA:{value:Ai("#000")},uB:{value:Ai("#fff")},uEye:{value:Ti(0,0,0)},uFog:{value:4e-4},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0}},a=new Sr(18e3,64);a.rotateX(-Math.PI/2);let l=new ke(a,new et({uniforms:o,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater;${va}${Zc}
    void main(){vec2 p=w.xz+uOff;vec3 v=normalize(uEye-w),c;float D=length(uEye-w),nr=exp(-D*.02),nm=exp(-D*.0022);
    if(uK<1.5){ // deniz
      vec2 a=vec2(n2(p*.045+uT*.35)+n2(p*.13-uT*.5)*.6,n2(p*.05-uT*.3+9.)+n2(p*.12+uT*.45+4.)*.6)-.8;vec2 b=vec2(n2(p*.55+uT*1.1),n2(p*.6-uT*1.2+5.))-.5;b*=exp(-D*.006);
      vec3 n=normalize(vec3(a.x*.20*(.25+.75*nm)+b.x*.22*nm,1.,a.y*.20*(.25+.75*nm)+b.y*.22*nm));vec3 r=reflect(-v,n);r.y=abs(r.y)+.02;float f=.03+.97*pow(1.-max(dot(v,n),0.),5.);
      c=mix(uA*(.75+.5*a.x),sky(normalize(r)),clamp(f,0.,.92));c+=uSunC*2.2*pow(max(dot(normalize(r),uSun),0.),220.);
      c=mix(c,uB,smoothstep(.86,1.,n2(p*.11+uT*.2)*.6+n2(p*.5)*.5)*.35*nm);
      if(uGemi>.5){float x=abs(p.x),z=p.y;float hw=14.*smoothstep(1.,-46.,z);float e=max(x-hw,max(z-1.,-231.-z));float k=n2(p*.6+vec2(0.,uT*3.))*.6+n2(p*1.7+vec2(0.,uT*5.))*.4;float s=smoothstep(7.,0.,e)*smoothstep(.25,.7,k+.25*smoothstep(3.,0.,e));
        float iz=smoothstep(-225.,-245.,z)*smoothstep(20.+(-z-231.)*.06,6.,x)*exp((z+231.)*.004);s=max(s,iz*smoothstep(.2,.75,k));c=mix(c,uB,clamp(s,0.,1.)*.85);}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,l.renderOrder=-8,e.add(l);let c=new it;e.add(c),[[5200,520,.62,0],[3600,330,.4,40]].forEach(([H,L,Z,V])=>{let ae=[],be=[],xe=Qt(9+V),I=Array.from({length:7},()=>xe()*6.28);for(let Ce=0;Ce<=360;Ce++){let ye=Ce/360*Math.PI*2,ce=0;for(let Ee=0;Ee<7;Ee++)ce+=Math.sin(ye*(3+Ee*Ee*1|0)+I[Ee])/(1+Ee*.8);let D=L*(.45+.24*ce);ae.push(Math.cos(ye)*H,-60,Math.sin(ye)*H,Math.cos(ye)*H,Math.max(10,D),Math.sin(ye)*H),Ce<360&&be.push(Ce*2,Ce*2+1,Ce*2+2,Ce*2+1,Ce*2+3,Ce*2+2)}let ne=new rt;ne.setAttribute("position",new We(ae,3)),ne.setIndex(be);let he=new ke(ne,new et({side:2,uniforms:{...n,uA:o.uA,f:{value:Z}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${va}${Zc}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));he.renderOrder=-7,c.add(he)});let h=new Tt("#fff",3),u=new yn("#9ab","#543",.6),f=new Tt("#9bd",.6),m=new Mn("#ff8a3c",0,70,1.7);e.add(h,h.target,u,f,m),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160}),h.shadow.bias=-5e-4,h.shadow.normalBias=.03;let g=new ke(new Rt(60,60),new Qo({opacity:.55}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,e.add(g);let v={},d=new Set,p={scene:e,camera:t,ready:!1,fade:0,mode:0,hud:"",kilit:0,uzak:0},_,x={},y=H=>H.replace(/\.?\d{3}$/,"");p.load=new Ei().loadAsync("assets/filo.glb").then(H=>{_=H.scene,Xs(_),_.traverse(Z=>{if(!Z.isMesh)return;let V=Z.material;Z.castShadow=Z.receiveShadow=!0,d.add(V),V.userData.e===void 0&&(V.userData.e=1),V.name==="Glass"&&(Z.castShadow=!1,Z.renderOrder=3,V.transparent=!0,V.opacity=.45,V.depthWrite=!1,V.side=Et,V.userData.e=2.4),V.name==="Disc"&&(Z.castShadow=Z.receiveShadow=!1,Z.renderOrder=4,V.transparent=!0,V.depthWrite=!1,V.side=Et,V.opacity=.13),/^Nozzle/.test(V.name)&&(V.side=Et),(V.name==="Dark"||V.name==="Cockpit"||V.name==="Tub")&&(V.side=Et)}),[..._.children].forEach(Z=>{let V={g:new it,n:{},prop:[],r:Z};Z.traverse(ae=>{let be=y(ae.name);V.n[be]??=ae,/^Prop[LR]?$/.test(be)&&V.prop.push(ae)}),V.g.add(Z),V.g.visible=!1,e.add(V.g),v[Z.name]=V;let Le=[];Z.traverse(ae=>/Disc/.test(ae.name)&&Le.push(ae)),V.disc=Le,Z.traverse(ae=>{ae.isMesh&&/^Nav/.test(ae.material.name)&&(ae.castShadow=!1)})});let L=(Z,V,Le,ae)=>{Z.fm=Vc(),Z.alev=[];for(let[be,xe,I]of V)for(let[ne,he]of[[1,1],[.62,.66]]){let Ce=new Ht(Le*ne,Le*.22*ne,ae*he,28,20,!0);Ce.translate(0,-ae*he/2,0);let ye=new ke(Ce,Z.fm);ye.rotation.x=Math.PI/2,ye.position.set(be,xe,I),ye.renderOrder=5,Z.g.add(ye),Z.alev.push(ye)}};return L(v.KAAN,[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7),L(v.HURJET,[[0,0,-6.1]],.35,5),L(v.KIZILELMA,[[0,.02,-6.4]],.38,5.5),w(),p.ready=!0,p}),p.prep=H=>{let L=Kc[H],Z=v[L];Z.tex||(Z.tex=M_(L,Z.r.userData.a,i?1024:2048),Z.tex.flipY=!1,Z.r.traverse(V=>{V.isMesh&&/^Body/.test(V.material.name)&&(V.material.map=Z.tex,V.material.color.set("#fff"),V.material.roughness=.5,V.material.metalness=.22,V.material.needsUpdate=!0)}))};function w(){let H=Gt(512,i?2048:3696,(L,Z,V)=>{let Le=Z/32,ae=Qt(3);L.scale(Le,V/231),L.fillStyle="#33373b",L.fillRect(0,0,32,231);for(let be=0;be<2600;be++)L.fillStyle=`rgba(${ae()<.5?"0,0,0":"170,175,180"},${.03+.06*ae()})`,L.fillRect(ae()*32,ae()*231,.2+ae()*2,.2+ae()*3);L.fillStyle="rgba(235,235,225,.85)",L.fillRect(1.2,0,.18,231),L.fillRect(17,44,.18,180);for(let be=2;be<215;be+=6)L.fillRect(7.85,be,.3,3.6);L.strokeStyle="rgba(235,235,225,.8)",L.lineWidth=.22;for(let be of[66,92,118,144,170,196])L.beginPath(),L.ellipse(8,be,4.2,4.2,0,0,7),L.stroke(),L.font="700 3px Arial",L.fillText(String((be-40)/26|0),11.6,be+5);L.save(),L.translate(22.5,18),L.rotate(Math.PI),L.font='700 7px "Arial Narrow",Arial',L.textAlign="center",L.fillText("L400",0,0),L.restore()});H.flipY=!1,v.ANADOLU.r.traverse(L=>{L.isMesh&&L.material.name==="ShipDeck"&&(L.material.map=H,L.material.color.set("#fff"),L.material.needsUpdate=!0)}),v.ANADOLU.g.position.y=20}let T=(H,L)=>L.set(58*Math.cos(H),26*Math.sin(2*H),9*Math.sin(H)),C=(H,L)=>L.set(-58*Math.sin(H),52*Math.cos(2*H),9*Math.cos(H)).normalize(),B=Ti(0,0,0),M=Ti(0,0,0),S=Ti(0,0,0),O=Ti(0,0,0),z=new Ye,j=Ti(0,0,0),U=H=>{C(H,B);let L=Math.cos(H);return M.set(-B.y,B.x,0).multiplyScalar(L*1.6).add(S.set(0,0,Math.pow(Math.abs(Math.sin(H)),2)*.95+.05)).addScaledVector(B,-M.dot(B)).normalize(),j.crossVectors(M,B).normalize(),z.makeBasis(j,M,B)},G=i?700:1500,Q=[],le=[],te=[],X=Qt(4);for(let H=0;H<3;H++)for(let L=0;L<G;L++){let Z=L/G*Math.PI*2;U(Z),T(Z,O).addScaledVector(j,[2.6,0,-2.6][H]).addScaledVector(B,-7),Q.push(O.x+(X()-.5)*.5,O.y+(X()-.5)*.5,O.z+(X()-.5)*.5),le.push(...H===1?[.93,.94,.96]:[.8,.035,.06]),te.push(Z,X())}let N=new rt;N.setAttribute("position",new We(Q,3)),N.setAttribute("color",new We(le,3)),N.setAttribute("a",new We(te,2));let E=new et({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:"attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}",fragmentShader:"varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}"}),Y=new gi(N,E);Y.frustumCulled=!1,Y.renderOrder=2,e.add(Y);let F=new ke(new Sr(60,60,Math.PI/2-.95,1.9),new et({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:n.uT,uI:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}"}));F.rotation.x=Math.PI/2,e.add(F);let q=new ke(new Rt(260,260),new et({transparent:!0,depthWrite:!1,side:2,blending:cn,uniforms:{uT:n.uT,uI:{value:0}},vertexShader:"varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));q.rotation.x=-Math.PI/2,q.position.y=-1.1,e.add(q);let J=new it;e.add(J);let de=new jt({color:"#b9bcb8",roughness:.8,emissive:"#8a8a86",emissiveIntensity:.8}),pe=new it;J.add(pe),[[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(H=>{let L=new ke(new sn(H[0],H[1],H[2]),de);L.position.set(H[3],H[4],H[5]),L.castShadow=L.receiveShadow=!0,pe.add(L)});let W=Qt(12),fe=new wn(new Ko(1,1),new jt({color:"#3b4426",roughness:1}),i?160:320);for(let H=0;H<fe.count;H++){let L=W()*6.28,Z=66+W()*150,V=.7+W()*1.9;fe.setMatrixAt(H,z.makeScale(V*1.2,V,V*1.2).setPosition(Math.cos(L)*Z,V*.5,Math.sin(L)*Z))}fe.castShadow=!0,fe.frustumCulled=!1,J.add(fe);let Se=new ke(new Rt(1,1),new et({transparent:!0,depthWrite:!1,uniforms:{k:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float k;${va}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}));Se.renderOrder=6,J.add(Se);let ve={KAAN:{t:"#12275c",h:"#d08a68",s:[.8,.13,.5],sc:"#ffc394",i:4.2,z:2,a:"#2a3566",b:"#f3ab8c",y:-420,f:9e-5,st:.5,e:.95,hm:1.5,cir:.3},HURJET:{t:"#0f4c9e",h:"#8fc0e6",s:[.45,.62,.64],sc:"#fff4dc",i:4,z:3,a:"#4d5b2d",b:"#a89a5e",y:-320,f:22e-5,st:0,e:.8,hm:1.3,cir:.55,dag:1},HURKUS:{t:"#3d6ca8",h:"#f3c08a",s:[.8,.2,.42],sc:"#ffd29a",i:4.2,z:3,a:"#39451f",b:"#8d8a4a",y:0,f:3e-4,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},KIZILELMA:{t:"#2a4a78",h:"#e8a878",s:[.74,.22,.5],sc:"#ffc896",i:4.6,z:1,a:"#04222f",b:"#e9ddd0",y:0,f:22e-5,st:0,e:.9,hm:1.4,cir:.7,gemi:1},AKINCI:{t:"#061a44",h:"#7fb2de",s:[.55,.45,-.55],sc:"#fff2dc",i:4.2,z:2,a:"#5f7da6",b:"#f4f3ee",y:-900,f:9e-5,st:.25,e:.7,hm:1.1,cir:0},TB2:{t:"#4a7fb5",h:"#d8c9a8",s:[-.5,.5,.5],sc:"#ffeac4",i:3.8,z:3,a:"#5a5a30",b:"#b59f68",y:-700,f:22e-5,st:0,e:.7,hm:1.2,cir:.5},ANKA3:{t:"#03060d",h:"#16263d",s:[.5,.55,-.6],sc:"#8fb0e8",i:2.8,z:2,a:"#04070f",b:"#1c2a42",y:-500,f:18e-5,st:1,e:.6,hm:.9,cir:0},AKSUNGUR:{t:"#205a9c",h:"#b8d4e6",s:[0,1,0],sc:"#fff",i:3,z:1,a:"#052a3c",b:"#e8eef0",y:-260,f:2e-4,st:0,e:.6,hm:1,cir:.5}},k=[[-.35,"#02040c","#0a1426","#7f9fd8",.9,1],[-.08,"#0b1636","#3a2c48","#ff8a5a",1,.7],[.04,"#24407a","#f08a4e","#ff9a58",2.6,.15],[.22,"#2f68ac","#f0c79a","#ffd9a8",3.8,0],[.6,"#1a56a6","#a9cde8","#fff4e2",4.2,0]],ee="",ge=0,ue=0,ie=0,we=Ai(),Pe=Ai(),A=Ti(0,0,0),b=H=>{let L=ve[H];n.uTop.value.set(L.t),n.uHor.value.set(L.h),n.uSunC.value.set(L.sc),h.color.set(L.sc),h.intensity=L.i,A.set(...L.s).normalize(),n.uCir.value=L.cir,o.uK.value=L.z,o.uA.value.set(L.a),o.uB.value.set(L.b),o.uFog.value=L.f,l.position.y=L.y,r.material.uniforms.uI.value=L.st,r.visible=L.st>0,u.intensity=L.hm,u.color.set(L.t).lerp(Ai("#fff"),.35),u.groundColor.set(L.b).multiplyScalar(.55),f.intensity=.55,f.position.set(-L.s[0],.35,-L.s[2]),f.color.set(L.h),o.uPist.value=L.pist||0,o.uGemi.value=L.gemi||0,o.uAtis.value=0,o.uKrater.value=0,c.visible=!!L.dag,c.position.y=L.y,g.visible=!!L.pist;for(let Z of[...Kc,"ANADOLU"])v[Z].g.visible=Z===H||Z==="ANADOLU"&&!!L.gemi;Y.visible=H==="HURJET",F.visible=H==="AKINCI",q.visible=H==="ANKA3",J.visible=!1,m.intensity=0;for(let Z of d)Z.envMapIntensity=Z.userData.e*L.e;ge=ue=0},K=(H,L,Z)=>{let V=H.fm.uniforms;V.uP.value=L,V.uT.value=Z,H.alev.forEach(Le=>Le.visible=L>.01);for(let Le of["Burner","BurnerL"])H.n[Le]&&(H.n[Le].material.emissive.set("#ff5a14"),H.n[Le].material.emissiveIntensity=.3+L*5)},me=(H,L,Z)=>{H.prop.forEach((V,Le)=>V.rotation.z=(Le?-1:1)*Z*L),H.disc.forEach(V=>V.visible=L>8)},_e=(H,L)=>{H.n.DoorL.rotation.z=L*1.75,H.n.DoorR.rotation.z=-L*1.75},Me=(H,L,Z,V,Le,ae,be)=>{t.up.set(0,1,0),t.position.set(H,L,Z),t.lookAt(V,Le,ae),t.fov=be},Ue=(H,L,Z,V=0,Le=0,ae=0,be=32)=>Me(V+Math.sin(H)*Math.cos(L)*Z,Le+Math.sin(L)*Z,ae+Math.cos(H)*Math.cos(L)*Z,V,Le,ae,be),Re={KAAN(H,L,Z,V,Le){ue+=Le*260;let ae=Je(L,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),be=Fe(Ae(L,.38,.48))*(1-Fe(Ae(L,.7,.78))),xe=Math.pow(Ae(L,.84,1),2.2);H.g.position.set(0,Math.sin(Z*.7)*.15,xe*190),H.g.rotation.set(-.04-.16*Fe(Ae(L,.84,.95)),0,ae+Math.sin(Z*.5)*.04,"YXZ"),_e(H,be);let I=Ae(L,.52,.7);return[["Gok",0],["Gok2",.18]].forEach(([ne,he],Ce)=>{let ye=H.n[ne];ye.userData.y??=ye.position.y,ye.userData.z??=ye.position.z;let ce=yt((I-he)/(1-he));ye.position.y=ye.userData.y-3.2*Fe(Ae(ce,0,.35))-ce*1.5,ye.position.z=ye.userData.z+Math.pow(Ae(ce,.28,1),2)*130}),K(H,.28+.72*Fe(Ae(L,.8,.9)),Z),m.position.set(0,0,-13+xe*190),m.intensity=40+120*Ae(L,.8,.9),Ue(Je(L,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(Z*.15)*.03,Je(L,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),Je(L,[[0,30],[.45,25],[.7,27],[1,34]])*V,0,0,0,32),L<.38?"Azami h\u0131z Mach 1,8":L<.74?"G\xF6vde i\xE7i silah yuvas\u0131 "+(be>.5?"a\xE7\u0131k":"kapan\u0131yor"):"Art yak\u0131c\u0131 devrede"},HURJET(H,L,Z,V,Le){ue+=Le*20;let ae=Z*.62+L*5+.4;U(ae),H.g.quaternion.setFromRotationMatrix(z),T(ae,H.g.position),E.uniforms.uA.value=ae%(Math.PI*2)+Math.PI*2,E.uniforms.uH.value=innerHeight*(t.userData.pr||1)*.5/Math.tan(t.fov*Math.PI/360),K(H,.35,Z),m.position.copy(H.g.position).addScaledVector(B,-8),m.intensity=12;let be=Fe(Ae(L,.3,.62))*(1-.12*Fe(Ae(L,.8,1))),xe=H.g.position,I=Be(34,V>1?265:168,be);return Me(Be(xe.x+10,0,be)+Math.sin(Z*.1)*2,Be(xe.y-5,-22,be),Be(xe.z+I,I,be),Be(xe.x,0,be),Be(xe.y,2,be),Be(xe.z,0,be),Be(34,42,be)),be<.5?"Azami h\u0131z Mach 1,4":"K\u0131rm\u0131z\u0131 beyaz dumanla sekiz fig\xFCr\xFC"},HURKUS(H,L,Z,V,Le){let ae=Ae(L,.24,.56),be=Fe(Ae(L,.05,.2)),xe=62*Math.pow(ae,1.2);ue+=Le*xe+Math.max(0,L-(H.q??L))*900*ae,H.q=L;let I=Math.pow(Ae(L,.56,1),1.5)*46,ne=Fe(Ae(L,.5,.6))*(.17-.05*Ae(L,.8,1));H.g.position.set(0,1.78+I+(ae>0&&I<.01?Math.sin(Z*31)*.008:0),0),H.g.rotation.set(-ne,0,.03*Math.sin(Z*.8)*Ae(I,2,20)-.22*Fe(Ae(L,.82,1)),"YXZ"),I<.4&&(H.g.position.y+=Math.sin(ne)*.35);let he=Fe(Ae(L,.68,.84));H.n.GearN0.rotation.x=-he*1.6;for(let Ce of["GearM0","GearM1"])H.n[Ce].rotation.z=(Ce==="GearM0"?1:-1)*-he*1.5;for(let Ce of["GearN0","GearM0","GearM1"])H.n[Ce].visible=he<.98;return H.aci=(H.aci||0)+Le*be*34,H.prop[0].rotation.z=H.aci,H.disc[0].visible=be>.35,H.disc[0].material.opacity=.13*be,g.position.y=.02,Ue(Je(L,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),Je(L,[[0,.05],[.5,.06],[.75,0],[1,-.02]])+0,Je(L,[[0,11.5],[.3,16],[.56,17],[1,21]])*V,0,1.5+I*.985,0,36),t.position.y=Math.max(t.position.y,.75),L<.24?be<.95?"Motor \xE7al\u0131\u015F\u0131yor":"Kalk\u0131\u015Fa haz\u0131r":I<.3?"H\u0131z "+Math.round(xe*3.6)+" km/sa":"\u0130rtifa "+Math.round(I)+" m"},KIZILELMA(H,L,Z,V,Le){let ae=Ae(L,.14,.56),be=152*(1-Math.pow(ae,1.9)),xe=Ae(L,.56,1),I=-be,ne=20+1.95,he=0,Ce=be+1;if(Ce<44){let D=1-Ce/44;ne+=5.2*D*D,he=Math.atan(10.4*D/44)}xe>0&&(I=xe*210+xe*xe*260,ne+=xe*48-11*Math.sin(Math.min(1,xe*3)*Math.PI)*.12,he=Be(.235,.12,Fe(xe))),H.g.position.set(8,ne,I),H.g.rotation.set(-he,0,-.35*Fe(Ae(xe,.35,.8)),"YXZ"),ue=0,o.uGemi.value=1;let ye=Fe(Ae(xe,.12,.42));H.n.GearN0.rotation.x=-ye*1.6,H.n.GearM0.rotation.x=H.n.GearM1.rotation.x=-ye*1.6;for(let D of["GearN0","GearM0","GearM1"])H.n[D].visible=ye<.98;_e(H,0);let ce=.12+.88*Fe(Ae(L,.08,.2));if(K(H,ce,Z),m.position.set(8,ne+.4,I-9.5),m.intensity=ce*80,L<.36){let D=Fe(Ae(L,0,.36));Me(8+Be(13,-5,D)*V,ne+Be(1.4,3.4,D)*V,I+Be(17,-21,D)*V,8,ne+.3,I+Be(0,9,D),38)}else{let D=Fe(Ae(L,.36,.62)),Ee=Fe(Ae(L,.55,.7)),Ie=Be(8-5*V,44,D),Ge=Be(ne+3.4*V,31,D),Ve=Be(I-21*V,34,D),ot=1+.45*Ae(L,.8,1);Me(Be(Ie,8+19*V*ot,Ee),Be(Ge,ne+4,Ee),Be(Ve,I+17*V*ot,Ee),8,Be(ne,ne+.3,Ee),I+Be(9*(1-D),0,Ee),Be(38,36,D))}return xe>0?"U\xE7u\u015F g\xFCvertesinden ayr\u0131ld\u0131":ae>0?"Kalk\u0131\u015F ko\u015Fusu, "+Math.round(be)+" m kald\u0131":"TCG Anadolu g\xFCvertesi (temsili)"},AKINCI(H,L,Z,V,Le){return ue+=Le*70,me(H,26,Z),H.g.position.set(0,Math.sin(Z*.5)*.25,0),H.g.rotation.set(-.035,0,.1*Math.sin(Z*.22)+Je(L,[[.3,0],[.5,-.16],[.75,0]]),"YXZ"),H.n.Goz.rotation.y=1.3*Math.sin(Z*.5),F.position.set(0,.1,5.2),F.material.uniforms.uI.value=Fe(Ae(L,.36,.5)),Ue(Je(L,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(Z*.2),Je(L,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),Je(L,[[0,22],[.4,25],[.65,40],[1,26]])*V,0,.4,Je(L,[[.3,0],[.62,9],[1,0]]),32),"\u0130rtifa "+Math.round(Be(9e3,13752,Fe(Ae(L,.05,.8)))).toLocaleString("tr-TR")+" m"+(L>.8?" (rekor)":"")},TB2(H,L,Z,V,Le){let ae=L>.4&&L<.86;p.mode=ae?3:0,p.kilit=ae?.35+.65*Fe(Ae(L,.46,.54)):0,H.g.visible=!ae,J.visible=ae,p.uzak=Math.max(1-Math.abs(L-.4)/.025,1-Math.abs(L-.86)/.025,0),l.position.y=ae?0:-700,o.uAtis.value=ae?1:0,o.uFog.value=ae?12e-5:22e-5;for(let he of["GearN0"])H.n[he].visible=!0;if(!ae)return ue+=Le*36,o.uOff.value.set(ge,ue),me(H,30,Z),H.g.position.set(0,Math.sin(Z*.6)*.12,0),H.g.rotation.set(-.03,0,-.12+.05*Math.sin(Z*.4),"YXZ"),H.n.Goz.rotation.y=.4*Math.sin(Z*.7),L<.5?Ue(Je(L,[[0,1],[.25,.2],[.4,.12]]),Je(L,[[0,.22],[.25,-.08],[.4,-.16]]),Je(L,[[0,13.5],[.25,9],[.36,3.4],[.4,1]])*(L<.34?V:1),0,Je(L,[[0,.1],[.3,-.1],[.38,-.46]]),Je(L,[[0,0],[.28,.6],[.38,1.95]]),34):Ue(2.6+.2*Ae(L,.86,1),.2,12.5*V,0,.1,0,34),"Havada kal\u0131\u015F rekoru 27 sa 3 dk";ge=ue=0;let be=.06*Z+L*1.2,xe=Ae(L,.64,.84),I=xe>0;Ue(be,.62,430,0,1.5,0,Be(13,7,Fe(Ae(L,.42,.56)))*(V>1?1.5:1)),t.position.x+=Math.sin(Z*2.3)*.25,t.position.y+=Math.sin(Z*3.1)*.2,pe.visible=!I,o.uKrater.value=Fe(Ae(xe,0,.25)),Se.visible=I&&xe<1,Se.material.uniforms.k.value=xe;let ne=Be(14,62,Math.sqrt(xe));return Se.scale.set(ne,ne,1),Se.position.set(0,ne*.36,0),Se.quaternion.copy(t.quaternion),p.parla=I?Math.max(0,1-xe/.09):0,I?"\u0130sabet":L>.54?"Lazerle i\u015Faretlendi":"Hedef aran\u0131yor"},ANKA3(H,L,Z,V,Le){return ue+=Le*120,H.g.position.set(0,Math.sin(Z*.6)*.1,0),H.g.rotation.set(-.02,0,.07*Math.sin(Z*.35),"YXZ"),_e(H,0),q.material.uniforms.uI.value=Fe(Ae(L,.22,.38))*(1-Fe(Ae(L,.86,.97))),Ue(Je(L,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),Je(L,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),Je(L,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*V,0,0,Je(L,[[.3,0],[.6,7],[.85,5],[1,0]]),34),L<.25?"Kuyruksuz g\xF6vde":L<.9?"Radar dalgalar\u0131 yana sa\xE7\u0131l\u0131yor":"U\xE7an kanat"},AKSUNGUR(H,L,Z,V,Le){ue+=Le*55,me(H,26,Z);let ae=yt(L*1.12-.05)*50,be=(ae+8)%24,xe=(be-6)/12*Math.PI,I=Math.sin(xe)*.95;H.g.position.set(0,Math.sin(Z*.5)*.2,0),H.g.rotation.set(-.03,0,.08*Math.sin(Z*.25),"YXZ"),H.n.Goz.rotation.y=Math.sin(Z*.4);let ne=1;for(;ne<k.length-1&&I>k[ne][0];)ne++;let he=k[ne-1],Ce=k[ne],ye=yt((I-he[0])/(Ce[0]-he[0]));n.uTop.value.set(he[1]).lerp(we.set(Ce[1]),ye),n.uHor.value.set(he[2]).lerp(we.set(Ce[2]),ye),Pe.set(he[3]).lerp(we.set(Ce[3]),ye);let ce=I<-.05;A.set(Math.cos(xe)*.8*(ce?-1:1),ce?.5:Math.max(I,.03),.55).normalize(),n.uSunC.value.copy(Pe).multiplyScalar(ce?.25:1),h.color.copy(Pe),h.intensity=Be(he[4],Ce[4],ye),r.visible=!0,r.material.uniforms.uI.value=Be(he[5],Ce[5],ye),u.color.copy(n.uTop.value).lerp(we.set("#fff"),.2),u.intensity=Be(.45,1.1,yt(I+.4));for(let D of d)D.envMapIntensity=D.userData.e*Be(.22,.65,yt(I*2+.5));return o.uA.value.set("#052a3c").multiplyScalar(Be(.15,1,yt(I*2+.5))),o.uB.value.set("#e8eef0").multiplyScalar(Be(.1,1,yt(I*2+.5))),Ue(Be(.75,-.65,Fe(L))+.02*Math.sin(Z*.2),Je(L,[[0,.1],[.5,.24],[1,.06]]),Je(L,[[0,29],[.5,32],[1,26]])*V,0,.5,-.5,32),"U\xE7u\u015Fun "+Math.round(ae)+". saati, yerel saat "+String(Math.floor(be)).padStart(2,"0")+".00"}};return p.kare=(H,L,Z,V)=>{let Le=yt(Z-ie,0,.1);ie=Z;let ae=Kc[H],be=v[ae];p.prep(H),ee!==ae&&(b(ae),ee=ae,p.mode=p.kilit=p.uzak=p.parla=0),p.hud=Re[ae](be,L,Z,V<1?1.75:1,Le);let xe=be.g.position;n.uT.value=Z,n.uSun.value.copy(A),o.uOff.value.set(ge,ue),o.uEye.value.copy(t.position),s.position.copy(t.position),r.position.copy(t.position),l.position.x=t.position.x,l.position.z=t.position.z;let I=ae==="TB2"&&J.visible;h.target.position.copy(I?S.set(0,0,0):xe),h.position.copy(h.target.position).addScaledVector(A,70),g.position.x=xe.x,g.position.z=xe.z,c.position.x=t.position.x,c.position.z=t.position.z;let ne=V<1,he=ae==="HURJET"?Fe(Ae(L,.3,.62)):0;return t.setViewOffset(V,1,ne?0:-.15*V*(1-.35*he),ne?.17:-.02,V,1),p.fade=Math.max(1-Fe(Ae(L,0,.06)),Fe(Ae(L,.94,1)),p.uzak),p.parla||0},p}var $c=[{t:"GBU-31",n:"GBU-31 JDAM",k:"HASSAS G\xDCD\xDCM K\u0130TL\u0130 BOMBA",d:"Standart 925 kg s\u0131n\u0131f\u0131 Mk 84 g\xF6vdesine tak\u0131lan kuyruk kiti, serbest d\xFC\u015Fen bombay\u0131 g\xFCd\xFCml\xFC m\xFChimmata \xE7evirir. B\u0131rak\u0131ld\u0131ktan sonra koordinata kendi y\xF6nelir; gece, bulut ve toz etkilemez.",s:[["Kapasite","2 adet"],["A\u011F\u0131rl\u0131k","\u2248 925 kg"],["G\xFCd\xFCm","GPS / INS"],["Menzil","\u2248 28 km"]]},{t:"AIM-120",n:"AIM-120 AMRAAM",k:"G\xD6R\xDC\u015E \xD6TES\u0130 HAVA-HAVA F\xDCZES\u0130",d:"Kendi radar\u0131n\u0131 ta\u015F\u0131r. Son a\u015Famada hedefi kendisi izledi\u011Fi i\xE7in pilot at\u0131\u015Ftan sonra d\xF6n\xFCp uzakla\u015Fabilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 160 kg"],["G\xFCd\xFCm","Aktif radar"],["H\u0131z","\u2248 Mach 4"]]},{t:"AIM-9X",n:"AIM-9X Sidewinder",k:"KISA MENZ\u0130L, ISI G\xDCD\xDCML\xDC",d:"Yak\u0131n hava muharebesi i\xE7in. K\u0131z\u0131l\xF6tesi g\xF6r\xFCnt\xFCleyici ba\u015Fl\u0131\u011F\u0131 kaska ba\u011Fl\u0131 ni\u015Fang\xE2hla \xE7al\u0131\u015F\u0131r; pilot ba\u015F\u0131n\u0131 \xE7evirip bakt\u0131\u011F\u0131 hedefe kilitlenebilir.",s:[["Kapasite","6 adede kadar"],["A\u011F\u0131rl\u0131k","\u2248 85 kg"],["G\xFCd\xFCm","K\u0131z\u0131l\xF6tesi"],["Uzunluk","3,02 m"]]},{t:"M61A1",n:"M61A1 Vulcan",k:"G\xD6VDE \u0130\xC7\u0130 20 MM TOP",d:"Kokpitin hemen arkas\u0131nda, sol tarafa g\xF6m\xFCl\xFC alt\u0131 namlulu d\xF6ner top. Namlular s\u0131rayla ate\u015Flendi\u011Fi i\xE7in y\xFCksek at\u0131\u015F h\u0131z\u0131nda bile a\u015F\u0131r\u0131 \u0131s\u0131nmaz.",s:[["Mermi","511 adet"],["At\u0131\u015F h\u0131z\u0131","6.000 / dk"],["Kalibre","20 mm"],["Namlu","6, d\xF6ner"]]}],_a=[{t:"S-01",n:"G\xF6vdeyle kayna\u015Fan kanat",b:"40\xB0 ok a\xE7\u0131s\u0131",d:"Kanat g\xF6vdeye keskin bir k\xF6\u015Feyle de\u011Fil, yumu\u015Fak bir ge\xE7i\u015Fle ba\u011Flan\u0131r. \xD6ne uzanan strake\u2019ler y\xFCksek h\xFCcum a\xE7\u0131s\u0131nda girdap \xFCretir, bu girdaplar kanat \xFCst\xFCndeki ak\u0131\u015F\u0131 tutar. Sonu\xE7: dar d\xF6n\xFC\u015Fte fazladan ta\u015F\u0131ma."},{t:"S-02",n:"Kabarc\u0131k kanopi",b:"360\xB0 g\xF6r\xFC\u015F",d:"Pilotun \xF6n\xFCn\xFC kesen bir \xE7er\xE7eve yok. Koltuk 30\xB0 geriye yat\u0131k, kumanda kolu sa\u011F yan konsolda. \u0130kisi birlikte pilotun 9 g alt\u0131nda bilincini ve kontrol\xFCn\xFC korumas\u0131na yard\u0131m eder."},{t:"S-03",n:"Kar\u0131n alt\u0131 hava al\u0131\u011F\u0131",b:"Sabit geometri",d:"Al\u0131k g\xF6vdenin alt\u0131nda oldu\u011Fu i\xE7in burun yukar\u0131 kalkt\u0131\u011F\u0131nda bile motor d\xFCzg\xFCn hava al\u0131r. Hareketli par\xE7as\u0131 olmad\u0131\u011F\u0131 i\xE7in hafiftir ve bak\u0131m\u0131 kolayd\u0131r."},{t:"S-04",n:"Tek motor, art yak\u0131c\u0131",b:"131 kN itki",d:"F110-GE-129 turbofan, hafif y\xFCkl\xFC bir F-16\u2019y\u0131 kendi a\u011F\u0131rl\u0131\u011F\u0131ndan fazla itkiyle iter. A\xE7\u0131l\u0131p kapanan l\xFCle, art yak\u0131c\u0131 devreye girince geni\u015Fler."}],ya=[{t:"KAAN",k:"Pilotlu \xB7 5. nesil sava\u015F u\xE7a\u011F\u0131",d:"TUSA\u015E\u2019\u0131n geli\u015Ftirdi\u011Fi \xE7ift motorlu sava\u015F u\xE7a\u011F\u0131. F\xFCzelerini g\xF6vde i\xE7inde ta\u015F\u0131r; kanat alt\u0131 bo\u015F kald\u0131\u011F\u0131 i\xE7in radarda daha az iz b\u0131rak\u0131r.",s:[["\u0130lk u\xE7u\u015F","\u015Eubat 2024"],["Azami h\u0131z","Mach 1,8"],["Uzunluk","\u2248 21 m"]]},{t:"H\xDCRJET",k:"Pilotlu \xB7 Jet e\u011Fitim u\xE7a\u011F\u0131",d:"Pilot adaylar\u0131n\u0131 F-16 ve KAAN\u2019a haz\u0131rlamak i\xE7in tasarlanan, sesten h\u0131zl\u0131 ve iki ki\u015Filik jet. Hafif taarruz g\xF6revi de yapabilir.",s:[["\u0130lk u\xE7u\u015F","Nisan 2023"],["Azami h\u0131z","Mach 1,4"],["Uzunluk","13,6 m"]]},{t:"H\xDCRKU\u015E",k:"Pilotlu \xB7 Temel e\u011Fitim u\xE7a\u011F\u0131",d:"1.600 beygirlik turboprop motorlu, iki ki\u015Filik e\u011Fitim u\xE7a\u011F\u0131. Ad\u0131n\u0131, kendi u\xE7a\u011F\u0131n\u0131 yapan havac\u0131 Vecihi H\xFCrku\u015F\u2019tan al\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2013"],["Azami h\u0131z","574 km/sa"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","9,96 m"]]},{t:"KIZILELMA",k:"\u0130nsans\u0131z \xB7 Jet motorlu sava\u015F u\xE7a\u011F\u0131",d:"Baykar\u2019\u0131n jet motorlu insans\u0131z sava\u015F u\xE7a\u011F\u0131. TCG Anadolu gibi k\u0131sa pistli gemilerden kalk\u0131p inebilecek \u015Fekilde tasarland\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2022"],["Kalk\u0131\u015F a\u011F\u0131rl\u0131\u011F\u0131","8,5 ton"],["Uzunluk","14,7 m"]]},{t:"AKINCI",k:"\u0130nsans\u0131z \xB7 Taarruzi \u0130HA (T\u0130HA)",d:"\xC7ift turboprop motorlu, y\xFCksek irtifada u\xE7an b\xFCy\xFCk bir S\u0130HA. Testte 45.118 feet\u2019e, yani yakla\u015F\u0131k 13.750 metreye \xE7\u0131kt\u0131.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2019"],["Havada kal\u0131\u015F","24 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","20 m"]]},{t:"BAYRAKTAR TB2",k:"\u0130nsans\u0131z \xB7 Silahl\u0131 \u0130HA (S\u0130HA)",d:"T\xFCrkiye\u2019nin en tan\u0131nan S\u0130HA\u2019s\u0131. Burnunun alt\u0131ndaki kamera hedefi bulur ve lazerle i\u015Faretler, d\xF6rt ak\u0131ll\u0131 m\xFChimmat ta\u015F\u0131r.",s:[["\u0130lk u\xE7u\u015F","A\u011Fustos 2014"],["Rekor u\xE7u\u015F","27 sa 3 dk"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12 m"]]},{t:"ANKA-3",k:"\u0130nsans\u0131z \xB7 U\xE7an kanat",d:"TUSA\u015E\u2019\u0131n kuyru\u011Fu olmayan jet motorlu insans\u0131z u\xE7a\u011F\u0131. D\xFCz g\xF6vdesi radar dalgalar\u0131n\u0131 geldi\u011Fi yere de\u011Fil, yana sa\xE7ar.",s:[["\u0130lk u\xE7u\u015F","Aral\u0131k 2023"],["Havada kal\u0131\u015F","10 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","12,5 m"]]},{t:"AKSUNGUR",k:"\u0130nsans\u0131z \xB7 Deniz karakol ve S\u0130HA",d:"\u0130ki dizel motoruyla g\xFCnlerce havada kalabilen TUSA\u015E S\u0130HA\u2019s\u0131. Denizalt\u0131 arama \u015Famand\u0131ras\u0131 da ta\u015F\u0131yabilir.",s:[["\u0130lk u\xE7u\u015F","Mart 2019"],["Havada kal\u0131\u015F","50 saat"],["Kanat a\xE7\u0131kl\u0131\u011F\u0131","24 m"]]}];var ze=i=>document.querySelector(i),Or=i=>[...document.querySelectorAll(i)],en=new URLSearchParams(location.search),un=en.has("p")?+en.get("p"):null,Dn=matchMedia("(max-width:820px),(pointer:coarse)").matches,Jc=matchMedia("(prefers-reduced-motion:reduce)").matches,jc=i=>{let e=document.createElement("div");e.style.cssText="position:fixed;top:0;width:0;height:100"+i,document.body.append(e);let t=e.offsetHeight;return e.remove(),t||innerHeight},wi=innerHeight,Sn=17.9,Zi=1.55,$i=Sn+Zi*8,ba=$i+.9,Qf=()=>{wi=Dn?jc("svh"):innerHeight,ze("#track").style.height=Dn?(ba+1)*wi+(jc("lvh")-wi)+"px":(ba+1)*100+"vh"};Qf();"scrollRestoration"in history&&(history.scrollRestoration="manual");var ed=(i,e,t)=>{i.innerHTML=e.map((n,s)=>`<button type="button" aria-pressed="${!s}">${n.t}</button>`).join(""),[...i.children].forEach((n,s)=>n.onclick=()=>t(s))},Qc=(i,e)=>[...i.children].forEach((t,n)=>t.setAttribute("aria-pressed",e===n));function td(i){let e=$c[i];Qc(ze("#armTabs"),i),ze("#armBody").innerHTML=`<div><h3>${e.n}</h3><p class="kick">${e.k}</p><p>${e.d}</p></div><dl>${e.s.map(t=>`<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join("")}</dl>`}ed(ze("#armTabs"),$c,td);td(0);var jf=-1;function nd(i){if(i===jf)return;jf=i;let e=_a[i];Qc(ze("#engTabs"),i),ze("#engBody").innerHTML=`<div class="row"><h3>${e.n}</h3><span>${e.b}</span></div><p>${e.d}</p>`,Or(".spot").forEach((t,n)=>t.classList.toggle("on",n===i))}var id=[12.45,13.1,13.85,14.6];ze("#spots").innerHTML=_a.map(i=>`<button class="spot" type="button" aria-label="${i.n}"><i></i><b>${i.t}</b></button>`).join("");var Ys=i=>scrollTo({top:i*wi,behavior:Jc?"auto":"smooth"});ed(ze("#engTabs"),_a,i=>Ys(id[i]));Or(".spot").forEach((i,e)=>i.onclick=()=>Ys(id[e]));nd(0);var Ki=[[0,"Giri\u015F",0],[.9,"Tasar\u0131m ve bi\xE7im",2.5],[4.55,"G\xF6rev u\xE7u\u015Fu",5.2],[7.8,"M\xFChimmat",9.1],[9.95,"G\xF6rev ve m\xFCrettebat",11],[12,"M\xFChendislik",12.45],[15,"Teknik \xF6zellikler",16.4],[Sn,"T\xFCrk u\xE7aklar\u0131",Sn+Zi*.2],[$i,"S\u0131ra sende",ba]];ze("#nav").innerHTML=Ki.map(i=>`<button type="button" aria-label="${i[1]}"><span>${i[1]}</span></button>`).join("");[...ze("#nav").children].forEach((i,e)=>i.onclick=()=>Ys(Ki[e][2]));var si=-1;ze("#filoTabs").innerHTML=ya.map(i=>`<button type="button">${i.t.replace("BAYRAKTAR ","")}</button>`).join("");var eh=i=>Ys(Sn+Zi*(i+.2));[...ze("#filoTabs").children].forEach((i,e)=>i.onclick=()=>eh(e));Or(".goFilo").forEach(i=>i.onclick=()=>eh(0));function sd(i){if(i===si)return;si=i;let e=ya[i],t=ze("#filoTabs"),n=t.children[i];Qc(t,i),t.scrollTo({left:n.offsetLeft-t.offsetLeft-40,behavior:"smooth"}),ze("#filoBody").innerHTML=`<p class="kick">${e.k}</p><h2>${e.t}</h2><p>${e.d}</p><dl class="nums">${e.s.map(s=>`<div><dd>${s[1]}</dd><dt>${s[0]}</dt></div>`).join("")}</dl>`}sd(0);ze("#logo").onclick=i=>{i.preventDefault(),Ys(0)};var th=[["Tanks","2 yak\u0131t tank\u0131",2660],["Bombs","2 JDAM",1850],["Stores","4 hava-hava f\xFCzesi",490]],Ma={Tanks:1,Bombs:1,Stores:1},rd=()=>{};ze("#loadBtns").innerHTML=th.map(i=>`<button type="button" aria-pressed="true">${i[1]}</button>`).join("");function od(){let i=11920+th.reduce((t,n)=>t+(Ma[n[0]]?n[2]:0),0),e=131e3/(i*9.81);ze("#loadKg").textContent=i.toLocaleString("tr-TR")+" kg",ze("#loadTw").textContent=e.toFixed(2).replace(".",","),ze("#loadBar").style.transform=`scaleX(${e/1.3})`,ze("#loadTip").textContent=e>=1?"\u0130tki a\u011F\u0131rl\u0131ktan b\xFCy\xFCk: dikey t\u0131rman\u0131rken bile h\u0131zlanabilir.":e>.85?"Dengeli y\xFCk: \xE7evik ama dikey t\u0131rman\u0131\u015Fta h\u0131z kaybeder.":"A\u011F\u0131r y\xFCk: menzil ve vuru\u015F g\xFCc\xFC var, \xE7eviklik azald\u0131."}[...ze("#loadBtns").children].forEach((i,e)=>i.onclick=()=>{let t=th[e][0];Ma[t]^=1,i.setAttribute("aria-pressed",!!Ma[t]),rd(t,!!Ma[t]),od()});od();var b_=["Normal","Gece g\xF6r\xFC\u015F\xFC","Termal"],Hn=+(en.get("m")||0),nh=i=>{Hn=i%3,ze("#mode span").textContent=b_[Hn],document.body.dataset.mode=Hn};ze("#mode").onclick=()=>nh(Hn+1);nh(Hn);var S_=[["#card",2,3],["#arms",8.45,9.85],["#crew",10.15,11.85],["#load2",10.15,11.85],["#eng",12.1,14.95],["#specs",15.45,17],["#filo",Sn+.06,$i-.06],["#turn",$i+.12,99]].map(([i,e,t])=>({el:ze(i),a:e,b:t}));async function E_(){let i=new xr({canvas:ze("#c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:un!==null});i.toneMapping=Fn,i.shadowMap.enabled=!0,i.shadowMap.type=Ql;let e=I=>ze("#bar").style.transform=`scaleX(${I})`,t=()=>new Promise(I=>setTimeout(I,0));await Ff(Dn,I=>e(I*.6));let n=new Kt;n.background=new Ne("#0b0d11");let s=(I,ne,he,Ce,ye,ce,D)=>{let Ee=new ke(new Rt(I,ne),new pt({color:new Ne(ce).multiplyScalar(D),side:2}));Ee.position.set(he,Ce,ye),Ee.lookAt(0,0,0),n.add(Ee)};s(16,3,0,11,.01,"#fff1da",7),s(3,16,-11,5,3,"#ffd9a6",4),s(18,2.2,3,3,13,"#bcd0ff",2.6),s(18,2.2,-3,4,-13,"#ffcf98",3.2),s(30,30,0,-12,.01,"#2a2622",1);let r=new Is(i).fromScene(n,.03).texture,o={},a={studio:Hf,runway:Bf,strike:zf,hangar:kf,filo:Jf},l=I=>{if(!o[I]){let ne=o[I]=a[I](Dn);ne.scene.environment=r,u(ne.scene)}return o[I]},c={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},h=new Set,u=I=>I.traverse(ne=>ne.material&&[].concat(ne.material).forEach(he=>{he.isMeshStandardMaterial&&(he.userData.e??=he.envMapIntensity,h.add(he))}));l("studio"),e(.75),await t(),l("runway"),e(.9),await t(),(un!==null||en.has("bench"))&&(l("strike"),l("hangar"),un>=Sn&&un<$i&&await l("filo").load);let f=i.getContext(),m=f.getExtension("WEBGL_debug_renderer_info"),g=/Intel|UHD|Iris|Vega/i.test(m?f.getParameter(m.UNMASKED_RENDERER_WEBGL):""),v=new fa(i,new Bt(4,4,{type:nn,samples:Dn||g?2:4})),d=new da(o.studio.scene,o.studio.camera),p=new Vs(new Te(4,4),.42,.62,.9),_=p.setSize.bind(p);p.setSize=(I,ne)=>{let he=Dn||g?.6:.85;_(Math.round(I*he),Math.round(ne*he))};let x=new Gs({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new Te},uMode:{value:0},uVin:{value:.75}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;
      vec3 aces(vec3 c){c*=1.12/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);c=clamp(c,0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      vec3 T(vec2 q){return aces(texture2D(tDiffuse,q).rgb);}
      uniform float uT,uFade,uFlash,uMode,uVin;uniform vec2 uPx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0.);
      c=T(v);vec3 a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y));
      vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.30,lo*.92,hi*1.06); // kenar ta\u015F\u0131rmadan keskinle\u015Ftir
      c*=1.-smoothstep(.25,1.05,dot(d,d)*2.2)*uVin;c+=(h(v*700.)-.5)*.014;
      if(uMode>.5){float l=dot(c,vec3(.3,.59,.11));vec2 q=d*vec2(1.,.62);
       if(uMode>2.5){l=pow(clamp(l*1.15,0.,1.),.8);l+=(h(v*500.)-.5)*.05;l*=.97+.03*sin(v.y*700.);c=vec3(l);}
       else if(uMode<1.5){l=pow(clamp(l*1.5,0.,1.),.62);l+=(h(v*500.)-.5)*.13;l*=.93+.07*sin(v.y*900.);c=mix(vec3(0.,.05,.02),vec3(.42,1.,.50),l)*(1.-smoothstep(.36,.60,length(q)));}
       else{l=pow(clamp(l*1.25,0.,1.),.72);c=mix(vec3(.02,.0,.10),vec3(.42,.0,.55),smoothstep(0.,.30,l));c=mix(c,vec3(.95,.25,.12),smoothstep(.25,.55,l));c=mix(c,vec3(1.,.78,.12),smoothstep(.5,.78,l));c=mix(c,vec3(1.,1.,.92),smoothstep(.78,1.,l));}}
      c=mix(c,vec3(1.,.86,.62),uFlash);gl_FragColor=vec4(c*(1.-uFade),1.);}`});v.addPass(d),v.addPass(p),x.material.toneMapped=!1,v.addPass(x);let y=1,w=1,T=Math.min(devicePixelRatio,2),C=Math.min(T,1)*.85,B=()=>{y=innerWidth,w=Dn?jc("lvh"):innerHeight,i.setPixelRatio(T),i.setSize(y,w,!1),v.setPixelRatio(T),v.setSize(y,w),x.uniforms.uPx.value.set(1/(y*T),1/(w*T))};B(),addEventListener("resize",()=>{if(Dn&&innerWidth===y)return;let I=scrollY/wi;Qf(),B(),Dn&&scrollTo({top:I*wi,behavior:"instant"})});let M=un??scrollY/wi,S=performance.now(),O=S,z="",j=un!==null||M>.3||Jc?9:-.3,U=0,G=0,Q=0,le=-1,te="",X=0;en.has("intro")&&(j=+en.get("intro"));let N=I=>I<.85?"studio":I<4.55?"runway":I<9.95?"strike":I<12?"hangar":I>=Sn&&I<$i?"filo":"studio",E=(I,ne=.22,he=.28)=>M<I?Fe(Ae(M,I-ne,I)):1-Fe(Ae(M,I,I+he)),Y=I=>{let ne=new Set;return I.traverse(he=>he.material&&[].concat(he.material).forEach(Ce=>{for(let ye of["map","bumpMap"])Ce[ye]?.image&&ne.add(Ce[ye])})),ne},F=new Set,q=new Bt(48,32,{type:nn,samples:Dn||g?2:4}),J={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],filo:[...Array.from({length:8},(I,ne)=>Sn+Zi*(ne+.3)),Sn+Zi*5.5,Sn+Zi*5.68]},de=I=>{let ne=yt((I-Sn)/Zi,0,7.9999),he=Math.floor(ne);return[he,ne-he]},pe=(I,ne,he,Ce)=>I.kare?I.ready?I.kare(...de(ne),he,Ce):0:I.update(ne,he,Ce)||0,W=async(I,ne)=>{let he=l(I);if(he.load&&await he.load,await ne(),he.prep)for(let ye=0;ye<8;ye++)he.prep(ye),await ne();i.setRenderTarget(v.renderTarget1);let Ce=i.compileAsync(he.scene,he.camera);i.setRenderTarget(null),await Promise.race([Ce.catch(()=>{}),new Promise(ye=>setTimeout(ye,1500))]);for(let ye of Y(he.scene))F.has(ye)||(F.add(ye),i.initTexture(ye),await ne());for(let ye of J[I])(z!==I||un!==null||!document.body.classList.contains("ready"))&&(pe(he,ye,0,1.8),he.camera.updateMatrixWorld(),i.setRenderTarget(q),i.render(he.scene,he.camera),i.setRenderTarget(null)),await ne()};un===null&&!en.has("fly")&&await Promise.race([(async()=>{await W("studio",t),await W("runway",t)})().catch(console.warn),new Promise(I=>setTimeout(I,4e3))]),e(1);let fe=()=>new Promise(I=>window.requestIdleCallback?requestIdleCallback(()=>I(),{timeout:400}):setTimeout(I,60));un===null&&setTimeout(async()=>{for(let I of["strike","hangar","filo"])await W(I,fe);q.dispose()},2600);let Se=()=>{if(un===null||++X<=3)return!1;let I=ze("#c"),ne=new Image;return ne.src=I.toDataURL("image/jpeg",.95),ne.style.cssText="position:fixed;inset:0;width:100vw;height:100vh",ze("#load").remove(),I.replaceWith(ne),!0},ve=T,k={},ee=I=>{Math.abs(I-T)>.01&&(T=I,B())},ge=I=>{if(!(I>.09||document.hidden)&&(U+=I,++G===20)){let ne=U/G*1e3;ne>20.5&&T>C?(++Q>1||ne>28)&&(k[z]=Math.max(C,T*(ne>28?.78:.88)),ee(k[z]),Q=0):Q=0,U=G=0}},ue=I=>{k[z]&&!k[I]&&(k[I]=Math.min(ve,k[z]*1.15)),z=I,U=G=Q=0,ee(k[I]??ve)};rd=(I,ne)=>o.hangar.setLoad(I,ne);let ie=ze("#hud"),we=ie.getContext("2d"),Pe={},A=!1,b=null,K=0,me=()=>{let I=b.st,ne=(ye,ce)=>(Pe[ye]?1:0)-(Pe[ce]?1:0),he=ne("ArrowRight","ArrowLeft")+ne("KeyD","KeyA"),Ce=ne("ArrowUp","ArrowDown")+ne("KeyW","KeyS");(he||Ce||me.key)&&(I.ix=yt(he,-1,1),I.iy=yt(Ce,-1,1),me.key=!!(he||Ce)),I.ab=!!(Pe.ShiftLeft||Pe.ShiftRight||Pe.Space||me.ab)},_e=()=>{try{return+localStorage.getItem("f16-en-iyi")||0}catch{return 0}},Me=I=>I.toFixed(1).replace(".",",")+" sn",Ue=(I,ne,he)=>{ze("#flyMsg h2").textContent=I,ze("#flyMsg .say").textContent=ne,ze("#flyGo").textContent=he,ze("#flyBest").textContent=_e()?"En iyi skorun: "+Me(_e()):"",ze("#flyMsg").hidden=!1},Re=()=>{b||(b=Zf(Dn,r),b.scene.environment=r,o.flight=b,u(b.scene),b.cockpit.load.then(()=>{u(b.scene);let I=b.cockpit.G;I.position.copy(b.camera.position),I.visible=!0,i.setRenderTarget(q),i.render(b.scene,b.camera),i.setRenderTarget(null),I.visible=!1}),b.onEnd=I=>setTimeout(()=>{if(!A)return;let ne=b.st,he=b.n-ne.hit,Ce=ne.time+he*5;if(I){let ye=_e(),ce=!ye||Ce<ye;if(ce)try{localStorage.setItem("f16-en-iyi",Ce)}catch{}Ue(ce?"Yeni rekor!":"Parkur bitti",`${ne.hit}/${b.n} kap\u0131, skor ${Me(Ce)}`+(he?" (ka\xE7an her kap\u0131 +5 sn).":"."),"Tekrar u\xE7")}else Ue("U\xE7a\u011F\u0131 kaybettin",`${ne.hit} kap\u0131 ge\xE7tin. Vadide al\xE7al ama yere yakla\u015F\u0131nca burnu kald\u0131r.`,"Tekrar dene")},I?700:1400)),A=!0,document.body.classList.add("flying"),b.st.mode="hazir",b.reset(),b.st.mode="hazir",Ue("Vadi parkuru",`${b.n} kap\u0131dan ge\xE7, yere \xE7arpma, en k\u0131sa s\xFCrede bitir.`,"Kalk\u0131\u015F"),ze("#flyGo").focus()},H=()=>{A=!1,K=0,document.body.classList.remove("flying","dead"),ze("#flyMsg").hidden=!0,S=performance.now()};Or(".goFly").forEach(I=>I.onclick=Re),ze("#flyExit").onclick=H,ze("#flyGo").onclick=()=>{b.reset(),ze("#flyMsg").hidden=!0,ze("#flyGo").blur()},ze("#flyView").onclick=I=>{b.toggleView(),I.currentTarget.blur()},addEventListener("keydown",I=>{if(I.code==="KeyV"&&!I.repeat&&nh(Hn+1),!!A){if(I.code==="Escape")return H();I.code==="KeyC"&&!I.repeat&&b.toggleView(),Pe[I.code]=!0,ze("#flyMsg").hidden&&/Arrow|Space/.test(I.code)&&I.preventDefault()}}),addEventListener("keyup",I=>Pe[I.code]=!1),addEventListener("blur",()=>{for(let I in Pe)Pe[I]=!1});let L=0,Z=0,V=ze("#fly");V.addEventListener("pointerdown",I=>{I.pointerType!=="mouse"&&!I.target.closest("button")&&(L=I.clientX,Z=I.clientY)}),V.addEventListener("pointermove",I=>{if(!b||me.key||I.target.closest("#flyAb"))return;let ne=Math.min(y,w),he=b.st,Ce=ye=>Math.sign(ye)*Math.pow(Math.min(1,Math.abs(ye)),1.35);I.pointerType==="mouse"?(he.ix=Ce((I.clientX-y/2)/(ne*.48)),he.iy=Ce(-(I.clientY-w/2)/(ne*.44))):(he.ix=Ce((I.clientX-L)/(ne*.28)),he.iy=Ce(-(I.clientY-Z)/(ne*.28)))}),V.addEventListener("pointerup",I=>{b&&I.pointerType!=="mouse"&&!I.target.closest("#flyAb")&&(b.st.ix=b.st.iy=0)}),V.addEventListener("wheel",I=>{b.st.thr=yt(b.st.thr-I.deltaY*6e-4),I.preventDefault()},{passive:!1});let Le=ze("#flyAb");Le.onpointerdown=I=>{me.ab=!0,Le.setPointerCapture(I.pointerId)},Le.onpointerup=Le.onpointercancel=()=>me.ab=!1;let ae=()=>{let I=Math.min(devicePixelRatio,2);(ie.width!==y*I|0||ie.height!==w*I|0)&&(ie.width=y*I|0,ie.height=w*I|0),we.setTransform(I,0,0,I,0,0)},be=(I,ne)=>{let he=b.st,Ce=y/w;z!=="flight"&&(ue("flight"),h.forEach(ce=>ce.envMapIntensity=ce.userData.e*c.flight),d.scene=b.scene,d.camera=b.camera),me(),b.update(I,ne,Ce),b.camera.aspect=Ce,b.camera.updateProjectionMatrix(),b.camera.updateMatrixWorld(),pa.uH.value=w*T*.5/Math.tan(b.camera.fov*Math.PI/360);let ye=x.uniforms;ye.uT.value=ne%10,ye.uFlash.value=0,K=he.mode==="carpti"?Math.min(1,K+I/.09):Math.max(0,K-I/.6),ye.uFade.value=K,document.body.classList.toggle("dead",he.mode==="carpti"),ye.uMode.value=Hn,p.strength=.28,v.render(),ae(),$f(we,y,w,b,Hn>0),ze("#flyNum").textContent=he.mode==="sayim"?Math.ceil(he.count):"",ze("#flyStat").textContent=`${he.hit}/${b.n} kap\u0131 \xB7 ${Me(he.time)}`},xe=()=>{let I=performance.now(),ne=Math.min(.1,(I-S)/1e3);S=I;let he=un!==null?+(en.get("t")||3):(I-O)/1e3;if(A)return be(un!==null?.016:ne,he),Se()?void 0:(ge(ne),requestAnimationFrame(xe));let Ce=un??yt(scrollY/wi,0,ba);M+=(Ce-M)*(Jc?1:1-Math.exp(-ne*5.5)),Math.abs(Ce-M)<4e-4&&(M=Ce),j<9&&!en.has("intro")&&(j+=ne/2.3);let ye=y/w,ce=N(M),D=l(ce),Ee=M<.85;ce!==z&&(ue(ce),h.forEach(qe=>qe.envMapIntensity=qe.userData.e*c[ce]),d.scene=D.scene,d.camera=D.camera);let Ie=0;Ee?(D.intro(yt(j),ye),D.jet.show(j<1)):(D.jet&&D.jet.show(!0),D.camera.userData.pr=T,Ie=pe(D,M,he,ye)),D.camera.aspect=ye,D.camera.updateProjectionMatrix(),D.camera.updateMatrixWorld(),pa.uH.value=w*T*.5/Math.tan(D.camera.fov*Math.PI/360);let Ge=x.uniforms;Ge.uT.value=he%10,Ge.uFlash.value=Ie*.85,Ge.uMode.value=ce==="filo"&&D.mode&&!Hn?D.mode:Hn,Ge.uFade.value=Math.max(ce==="filo"?D.ready?D.fade:1:0,E(Sn,.25,.01),E($i,.01,.2),E(.85,.35,.35),E(4.55),E(9.95),E(12,.2,.2),E(15,.2,.2)),Ge.uVin.value=ce==="filo"?.4:.75,p.strength=ce==="hangar"?.1:ce==="filo"?si===6||si===0?.36:.16:Ee?.25:.36,v.render();let Ve=Ee&&j>1?1-Fe(Ae(M,.15,.6)):0,ot=ze("#hero");ot.style.opacity=Ve,ot.style.visibility=Ve>0?"visible":"hidden",ot.classList.toggle("in",j>1.05);for(let qe of S_){let ht=uc(M,qe.a,qe.b,.22);qe.el.style.opacity=ht,qe.el.style.visibility=ht>.01?"visible":"hidden",qe.el.style.setProperty("--y",(1-ht)*(M<(qe.a+qe.b)/2?26:-26)+"px")}ce==="filo"&&(sd(de(M)[0]),ze("#filoHud").textContent=D.ready?D.hud:"U\xE7aklar y\xFCkleniyor",ze("#filoHud").classList.toggle("bekle",!D.ready)),ze("#hedef").style.opacity=ce==="filo"&&D.ready&&D.kilit||0,ze("#hedef").classList.toggle("on",(D.kilit||0)>.95),nd(M<12.75?0:M<13.45?1:M<14.2?2:3);let lt=uc(M,12.35,14.9,.2);ze("#spots").style.opacity=lt,ze("#spots").style.visibility=lt>.01?"visible":"hidden",lt>.01&&Or(".spot").forEach((qe,ht)=>{let[Vt,Fr]=o.studio.project(ht,y,w);qe.style.transform=`translate(${Vt}px,${Fr}px)`,qe.classList.toggle("off",!o.studio.facing(ht))});let mt=0;Ki.forEach((qe,ht)=>{M>=qe[0]&&(mt=ht)});let Dt=mt+"/"+(ce==="filo"?si:"");if(Dt!==te&&(te=Dt,le=mt,[...ze("#nav").children].forEach((qe,ht)=>qe.setAttribute("aria-current",ht===mt)),ze("#next").textContent=ce==="filo"&&si<7?ya[si+1].t:mt===0?"A\u015Fa\u011F\u0131 kayd\u0131r":mt<Ki.length-1?Ki[mt+1][1]:"Ba\u015Fa d\xF6n"),ze("#foot").style.opacity=j>1.3||M>.5?1:0,en.has("bench")){let qe=new Uint8Array(4);f.readPixels(0,0,1,1,f.RGBA,f.UNSIGNED_BYTE,qe);let ht=performance.now();for(let Vt=0;Vt<30;Vt++)pe(D,M,he+Vt/60,ye),v.render(),f.readPixels(0,0,1,1,f.RGBA,f.UNSIGNED_BYTE,qe);window.BENCH=["p="+M,((performance.now()-ht)/30).toFixed(1)+"ms",i.info.render.calls,y+"x"+w+"@"+T,f.getParameter(f.RENDERER)];return}Se()||(ge(ne),requestAnimationFrame(xe))};ze("#foot").onclick=()=>z==="filo"&&si<7?eh(si+1):Ys(le<Ki.length-1?Ki[le+1][2]:0),document.body.classList.add("ready"),S=performance.now(),!(en.has("fly")&&(Re(),window.FL=b,+en.get("fly")>0&&(b.debug(+en.get("fly")),en.has("v")&&(b.toggleView(),b.cockpit.load.then(()=>{X=0,xe()})),ze("#flyMsg").hidden=!0,en.has("v"))))&&xe()}E_().catch(i=>{console.error(i),ze("#load").innerHTML="<p>3D sahne a\xE7\u0131lamad\u0131. Siteyi <b>BASLAT.bat</b> ile a\xE7t\u0131\u011F\u0131ndan ve taray\u0131c\u0131nda WebGL\u2019in a\xE7\u0131k oldu\u011Fundan emin ol.</p>"});
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
