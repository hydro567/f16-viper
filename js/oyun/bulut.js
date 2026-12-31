// Bulut denizi: gerçek hacim. Tepe yüksekliği haritadan, kabarıklık üç boyutlu gürültüden gelir.
// Küçük çözünürlükte yürütülür, önceki karelerle birleştirilir, sahneye derinliğiyle birlikte basılır.
import * as THREE from 'three';
export const TABAN=700,KALIN=620,KARO=9600;
const GN=`precision highp float;uniform float z;in vec2 v;
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float wo(vec3 p,float n){p*=n;vec3 i=floor(p),f=fract(p);float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 g=vec3(a,b,c),r=g+h3(mod(i+g,n)+n)-f;d=min(d,dot(r,r));}return clamp(1.-d,0.,1.);}
float w2(vec2 p,float n,float s){p*=n;vec2 i=floor(p),f=fract(p);float o=0.;for(int a=-2;a<3;a++)for(int b=-2;b<3;b++){vec2 g=vec2(a,b);vec3 k=h3(vec3(mod(i+g,n),s));vec2 r=g+k.xy-f;float R=.75+.65*k.z;o=max(o,sqrt(max(0.,1.-dot(r,r)/(R*R)))*(.55+.45*k.z));}return o;}
float vn(vec2 p,vec2 n,float s){p*=n;vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);float a=h3(vec3(mod(i,n),s)).x,b=h3(vec3(mod(i+vec2(1,0),n),s)).x,c=h3(vec3(mod(i+vec2(0,1),n),s)).x,d=h3(vec3(mod(i+1.,n),s)).x;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float fb(vec2 p,vec2 n,float s){float a=.5,o=0.;for(int i=0;i<6;i++){o+=a*vn(p,n,s+float(i));n*=2.;a*=.5;}return o;}`;
export function bulutlar(ren,sc,U,SK,low){
  const kam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),s0=new THREE.Scene();q.frustumCulled=false;s0.add(q);
  const VS='out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',mt=(u,f)=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,uniforms:u,vertexShader:VS,fragmentShader:f,depthTest:false,depthWrite:false,blending:THREE.NoBlending,toneMapped:false});
  const ciz=(m,t,k=0)=>{q.material=m;ren.setRenderTarget(t,k);ren.render(s0,kam)};
  // haritalar bir kez, ekran kartında üretilir
  const eski=ren.getRenderTarget(),RW=THREE.RepeatWrapping,BN=low?512:1024,N3=low?48:80;
  const rb=new THREE.WebGLRenderTarget(BN,BN,{depthBuffer:false,wrapS:RW,wrapT:RW,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true});rb.texture.anisotropy=2;
  const r3=new THREE.WebGL3DRenderTarget(N3,N3,N3);r3.depthBuffer=false;Object.assign(r3.texture,{wrapS:RW,wrapT:RW,wrapR:RW,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});
  // R: kubbeler, G: geniş örtü, B: ince üst bulut, A: üst bulut örtüsü
  const mb=mt({z:{value:0}},GN+`out vec4 o;void main(){vec2 k=vec2(fb(v,vec2(9.),20.),fb(v,vec2(9.),30.))-.5,p=v+k*.035;float a=w2(p,8.,1.),b=w2(p+k*.02,19.,2.),c=w2(p,43.,3.),d=w2(p,97.,4.);float r=a*.40+b*.36*(.3+.7*a)+c*.16*(.3+.7*b)+d*.08*(.3+.7*c);r=mix(r,smoothstep(.12,.92,r),.6);
    vec2 e=v+vec2(fb(v,vec2(3.,4.),40.)-.5,fb(v,vec2(4.,3.),50.)-.5)*.16;float t=fb(e,vec2(5.,22.),60.),u=fb(e+k*.03,vec2(24.,9.),70.);o=vec4(r,fb(v,vec2(3.),10.),clamp(t*.62+u*.45,0.,1.),fb(v,vec2(3.,5.),80.));}`);
  const m3=mt({z:{value:0}},GN+`out vec4 o;void main(){vec3 p=vec3(v,z);float a=wo(p,4.)*.55+wo(p+.13,8.)*.3+wo(p+.31,16.)*.15;o=vec4(a,wo(p,7.)*.6+wo(p,14.)*.4,0.,1.);}`);
  ciz(mb,rb);for(let i=0;i<N3;i++){m3.uniforms.z.value=(i+.5)/N3;ciz(m3,r3,i)}ren.setRenderTarget(eski);mb.dispose();m3.dispose();
  U.tB.value=rb.texture;
  const O={};['a','g','h'].forEach(k=>{const r=O[k]=new THREE.WebGLMultipleRenderTargets(4,4,2,{type:THREE.HalfFloatType,depthBuffer:false});r.texture.forEach(t=>{t.type=THREE.HalfFloatType;t.minFilter=t.magFilter=THREE.LinearFilter})});
  const X={iPV:{value:new THREE.Matrix4()},eV:{value:new THREE.Matrix4()},uPx:{value:new THREE.Vector2()},uJ:{value:new THREE.Vector4()},uK:{value:0},tA:{value:null},tD:{value:null},tG:{value:null},tH:{value:null},t3:{value:r3.texture},uIle:{value:new THREE.Vector3()},uNF:{value:new THREE.Vector2()}};
  const u={...U,...X};
  const yuru=mt(u,`precision highp sampler3D;in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform mat4 iPV;uniform vec4 uJ;uniform vec3 uEye,uL,uA;uniform float uSim,uGece,uOrt;uniform sampler3D t3;${SK}${HK}
    void main(){o0=vec4(0.);o1=vec4(3e4);vec4 a=iPV*vec4((v+uJ.xy)*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-uEye);
      float yb=${TABAN.toFixed(1)},yt=${(TABAN+KALIN*1.12).toFixed(1)},iy=1./(abs(d.y)<1e-4?1e-4:d.y),A=(yb-uEye.y)*iy,B=(yt-uEye.y)*iy,t0=max(min(A,B),0.),t1=min(max(A,B),2.6e4);if(t1<=t0)return;o1=vec4(max(t0,90.)+${(KALIN*.5).toFixed(1)}*min(abs(iy),6.));
      float ph=max(dot(d,uSun),0.),g=mix(.30,.46,uSic)+.34*pow(ph,5.)+.9*pow(ph,40.),t=t0+(8.+t0*.012)*uJ.z,T=1.,dw=0.,wt=0.;t+=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uJ.w)*(12.+t0*.014);vec3 C=vec3(0.);
      vec3 gk=mix(uMid,uTop,.45),am=uA*.85+gk*.40+uHor*.10*uSic,yr=uA*mix(.7,.35,max(uSic,uUst))+uHor*mix(.17,.06,max(uSic*.7,uUst));
      for(int i=0;i<${low?32:54};i++){if(t>t1||T<.02)break;vec3 p=uEye+d*t;float y=(p.y-yb)/${KALIN.toFixed(1)},l=max(0.,log2(t*.00045)),h=hk(p.xz,l),e=min(h-y,y*3.+.01),st=11.+t*.017;
        if(e>-.02){vec3 n=texture(t3,p*.0021).rgb;float yk=exp(-t*.00010);e-=(1.-n.r)*.42*yk;if(t<3200.)e-=(1.-texture(t3,p*.0087+.2).g)*.15*(1.-t/3200.);}
        if(e>0.){float s=min(1.,e*14.)*.045*smoothstep(10.,150.,t),od=0.;vec3 q=p+uSun*45.;od+=max(0.,hk(q.xz,l)-(q.y-yb)/${KALIN.toFixed(1)});q+=uSun*110.;od+=1.7*max(0.,hk(q.xz,l+.5)-(q.y-yb)/${KALIN.toFixed(1)});q+=uSun*270.;od+=2.6*max(0.,hk(q.xz,l+1.)-(q.y-yb)/${KALIN.toFixed(1)});
          od+=e*1.2;float L=max(exp(-od*3.4),.40*exp(-od*.9)),oc=smoothstep(-.42,.25,y-hk(p.xz,5.5))*.75+.25;oc*=.55+.45*exp(-e*5.);
          vec3 c=uL*L*g*(.55+.45*oc)+mix(yr,am,clamp(y*1.1,0.,1.))*oc+uSim*vec3(.5,.55,.7);float k=1.-exp(-s*st);C+=T*k*c;dw+=T*k*t;wt+=T*k;T*=1.-k;t+=st;}
        else t+=max(st*1.5,-e*${KALIN.toFixed(1)}*.42/(abs(d.y)+.35));}
      if(wt<.004)return;float D=dw/wt,al=1.-T;vec3 c=C/max(wt,1e-3);vec3 hz=sky(normalize(vec3(d.x,max(d.y,.02),d.z)));c=mix(c,hz,1.-exp(-pow(D*uBpus,1.35)));al*=1.-smoothstep(2.1e4,2.6e4,D);o0=vec4(c*al,al);o1=vec4(D);}`);
  const topla=mt(u,`in vec2 v;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tA,tD,tG,tH;uniform mat4 iPV,eV;uniform vec3 uEye;uniform vec2 uPx;uniform float uK;
    void main(){vec4 c=texture(tA,v),lo=c,hi=c;float D=texture(tD,v).r;for(int i=0;i<8;i++){vec2 k=vec2(i<3?-1:i<6?1:0,i<6?i%3-1:(i-6)*2-1);vec4 s=texture(tA,v+k*uPx);lo=min(lo,s);hi=max(hi,s);D=min(D,texture(tD,v+k*uPx).r);}
      vec4 a=iPV*vec4(v*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-uEye);vec4 e=eV*vec4(uEye+d*D,1.);vec2 g=e.xy/e.w*.5+.5;float k=uK;if(e.w<=0.||g.x<0.||g.y<0.||g.x>1.||g.y>1.)k=0.;
      vec4 m=(hi-lo)*.35+.004,h=clamp(texture(tG,g),lo-m,hi+m);o0=mix(c,h,k);o1=vec4(mix(D,min(texture(tH,g).r,D*1.5),k*.5));}`);
  const bas=new THREE.Mesh(q.geometry,new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,transparent:true,depthWrite:false,depthTest:true,toneMapped:false,uniforms:u,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:VS,
    fragmentShader:`in vec2 v;out vec4 o;uniform sampler2D tG,tH;uniform mat4 iPV;uniform vec3 uEye,uIle;uniform vec2 uNF;void main(){o=texture(tG,v);if(o.a<.004)discard;vec4 a=iPV*vec4(v*2.-1.,1.,1.);float z=max(texture(tH,v).r*dot(normalize(a.xyz/a.w-uEye),uIle),60.);gl_FragDepth=clamp(uNF.y/(uNF.y-uNF.x)*(1.-uNF.x/z),0.,1.);}`}));bas.frustumCulled=false;bas.renderOrder=2;sc.add(bas);
  const PV=new THREE.Matrix4(),son=new THREE.Vector3(1e9,0,0);let n=0,W=0,H=0;const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
  return{bas,get ustu(){return TABAN+KALIN},
    ciz(cam,w,h){const k=low?4:3,a=Math.max(8,Math.ceil(w/k)),b=Math.max(8,Math.ceil(h/k));let yeni=0;if(a!==W||b!==H){W=a;H=b;for(const x in O)O[x].setSize(a,b);X.uPx.value.set(1/a,1/b);yeni=1}
      if(cam.position.distanceTo(son)>400)yeni=1;son.copy(cam.position);n++;PV.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);X.iPV.value.copy(PV).invert();X.uIle.value.set(0,0,-1).transformDirection(cam.matrixWorld);X.uNF.value.set(cam.near,cam.far);
      X.uJ.value.set((hal(n%16+1,2)-.5)/a,(hal(n%16+1,3)-.5)/b,0,(n*.61803)%1);X.uK.value=yeni||n<2?0:.9;const e=ren.getRenderTarget(),yz=O[n&1?'g':'h'],ok=O[n&1?'h':'g'];
      ciz(yuru,O.a);X.tA.value=O.a.texture[0];X.tD.value=O.a.texture[1];X.tG.value=ok.texture[0];X.tH.value=ok.texture[1];ciz(topla,yz);X.tG.value=yz.texture[0];X.tH.value=yz.texture[1];X.eV.value.copy(PV);ren.setRenderTarget(e)}}}
// sütunun tepe yüksekliği (0-1); arazi gölgesi ve bulut aynı haritayı okur
export const HK=`uniform sampler2D tB;uniform float uBo,uBpus;float hk(vec2 p,float l){float m=textureLod(tB,p.yx*${(.23/KARO).toExponential(5)}+.37,max(l-2.,0.)).g;return textureLod(tB,p*${(1/KARO).toExponential(5)},l).r+(m-.47)*1.1-1.+uBo;}`;
