// Oyun dünyası: sonsuz arazi (iki katmanlı ızgara), orman, bulut, dört ayrı saat.
// Yükseklik formülü GPU'da ve JS'te aynıdır; çarpışma, ağaç ve hedefler aynı zemine oturur.
import * as THREE from 'three';
import {mergeGeometries} from '../../vendor/examples/jsm/utils/BufferGeometryUtils.js';
import {clamp,rng} from '../util.js';
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)},S=Math.sin;
// Dağlar: tools/arazi.mjs ile aşındırılmış, 6144 m'de bir döşenen harita. Nehir vadisi ve düzlükler formülle üstüne oyulur.
const N=1024,TL=6144,GEN=440;let Hm=null;export const doku={};
export async function araziYukle(v,adim=()=>{}){
  const al=async a=>{const r=await fetch('assets/arazi/'+a+'?v='+v);if(!r.ok)throw new Error(a);const b=await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'});adim();return b};
  const[y,m,k,z]=await Promise.all(['yukseklik.png','maske.webp','kaya.webp','zemin.webp'].map(al));
  const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(y,0,0);const d=g.getImageData(0,0,N,N).data;Hm=new Float32Array(N*N);for(let i=0;i<N*N;i++)Hm[i]=(d[i*4]*256+d[i*4+1])/65535;
  const H=THREE.DataUtils.toHalfFloat,o=new Uint16Array(N*N*4),M=N-1,q=GEN/(2*TL/N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const n=j*N+i;o[n*4]=H(Hm[n]);o[n*4+1]=H((Hm[j*N+(i+1&M)]-Hm[j*N+(i-1&M)])*q);o[n*4+2]=H((Hm[(j+1&M)*N+i]-Hm[(j-1&M)*N+i])*q);o[n*4+3]=H(d[n*4+2]/255)}
  const ay=(t,a)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=a;t.flipY=false;t.needsUpdate=true;return t};
  doku.tY=ay(new THREE.DataTexture(o,N,N,THREE.RGBAFormat,THREE.HalfFloatType),2);doku.tM=ay(new THREE.Texture(m),2);doku.tK=ay(new THREE.Texture(k),4);doku.tZ=ay(new THREE.Texture(z),4)}
export const nehir=z=>230*S(z*.0011)+120*S(z*.0026+1);
export const NP=8,PAD=Array.from({length:NP},()=>new THREE.Vector4(0,1e7,1,0)); // düzlükler: x, z, yarıçap, yükseklik
export const PIST=new THREE.Vector4(0,1e7,0,1500); // havaalanı: x, z, yön, uzunluk
const dag=(x,z)=>{const u=x/TL*N-.5,v=z/TL*N-.5,X=Math.floor(u),Y=Math.floor(v),a=u-X,b=v-Y,M=N-1,p=(Y&M)*N,q=(Y+1&M)*N,i=X&M,j=X+1&M;return(Hm[p+i]*(1-a)+Hm[p+j]*a)*(1-b)+(Hm[q+i]*(1-a)+Hm[q+j]*a)*b};
// havaalanının iki ucunda alçak yaklaşma koridoru
const kor=(x,z)=>{if(PIST.y>1e6)return 1;const k=Math.max(ss(260,1100,Math.abs(x-PIST.x)),ss(5200,7600,Math.abs(z-PIST.y)));return .10+.90*k};
export function yer(x,z){
  const a=Math.abs(x-nehir(z)),b=.42+.58*ss(-.7,.8,S(x*.00083+1.2)*S(z*.00071+.6)+.4*S(x*.0017-z*.0012));
  let h=-3.6+10*ss(45,150,a)+ss(90,640,a)*b*kor(x,z)*GEN*dag(x,z)+1.2*S(x*.05)*S(z*.043);
  for(const p of PAD){const d=Math.hypot(x-p.x,z-p.y);if(d<p.z*2.2){const k=ss(p.z,p.z*2.2,d);h=p.w+(h-p.w)*k}}
  return h}
export const zemin=(x,z)=>Math.max(yer(x,z),0);
const HG=`uniform sampler2D tY,tM;uniform vec4 uPad[${NP}],uPist;uniform int uN;float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float neh(float z){return 230.*sin(z*.0011)+120.*sin(z*.0026+1.);}
float bol(vec2 p){float K=1.;if(uPist.y<1e6)K=.10+.90*max(ss(260.,1100.,abs(p.x-uPist.x)),ss(5200.,7600.,abs(p.y-uPist.y)));return K*(.42+.58*ss(-.7,.8,sin(p.x*.00083+1.2)*sin(p.y*.00071+.6)+.4*sin(p.x*.0017-p.y*.0012)));}
float Hs(vec2 p,float l){float a=abs(p.x-neh(p.y));return -3.6+10.*ss(45.,150.,a)+ss(90.,640.,a)*bol(p)*${GEN}.*textureLod(tY,p/${TL}.,l).r;}
float H(vec2 p,float l){float h=Hs(p,l)+1.2*sin(p.x*.05)*sin(p.y*.043);for(int i=0;i<${NP};i++){if(i>=uN)break;vec4 a=uPad[i];float d=distance(p,a.xy);if(d<a.z*2.2)h=mix(a.w,h,ss(a.z,a.z*2.2,d));}return h;}
vec3 eg(vec2 p,vec4 T){float d=p.x-neh(p.y),a=abs(d),w=ss(90.,640.,a),t=clamp((a-90.)/550.,0.,1.),t1=clamp((a-45.)/105.,0.,1.),b=bol(p),m=(6.*t*(1.-t)/550.*b*${GEN}.*T.r+6.*t1*(1.-t1)/105.*10.)*sign(d);vec2 g=w*b*T.gb+vec2(m,-m*(.253*cos(p.y*.0011)+.312*cos(p.y*.0026+1.)));float h=-3.6+10.*ss(45.,150.,a)+w*b*${GEN}.*T.r;
 for(int i=0;i<${NP};i++){if(i>=uN)break;vec4 A=uPad[i];vec2 q=p-A.xy;float D=length(q);if(D<A.z*2.2){float k=ss(A.z,A.z*2.2,D),u=clamp((D-A.z)/(A.z*1.2),0.,1.);g=g*k+(h-A.w)*6.*u*(1.-u)/(A.z*1.2)*q/max(D,1.);h=mix(A.w,h,k);}}return vec3(g.x,h,g.y);}`;
const NO=`float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}`;
const SK=`uniform vec3 uTop,uMid,uHor,uSun,uSunC;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.22,h));c=mix(c,uTop,smoothstep(.12,.75,h));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,9.)*.20+pow(m,90.)*.35);}`;
// gök üst/orta/ufuk, güneş rengi, yönü, yer ışığı, gölge ışığı, pus, ışık şiddetleri
export const SAAT={
  gunduz:{ad:'Gündüz',t:'#2a5f9e',m:'#7ba3c8',h:'#c3d3dc',s:[1.5,1.35,1.1],y:[-.62,.50,.45],l:[2.9,2.6,2.15],a:[.30,.36,.46],pus:.00011,gun:3.3,hemi:1.5,env:1},
  aksam:{ad:'Gün batımı',t:'#0b1a38',m:'#57425c',h:'#e0733a',s:[1.5,.75,.3],y:[-.42,.2,.88],l:[2.6,1.4,.72],a:[.21,.24,.40],pus:.00020,gun:3.4,hemi:.9,env:.7},
  safak:{ad:'Sisli sabah',t:'#5b7ea6',m:'#a9b4c4',h:'#e6c9b4',s:[1.1,.8,.55],y:[.62,.26,.74],l:[1.9,1.45,1.05],a:[.36,.39,.46],pus:.00036,gun:2.6,hemi:1.4,env:.9},
  gece:{ad:'Gece',t:'#03060f',m:'#0a1428',h:'#1b2c4a',s:[.28,.34,.5],y:[.5,.55,.55],l:[.30,.38,.62],a:[.045,.06,.11],pus:.00022,gun:.9,hemi:.42,env:.3,gece:1}};
// hava: örtü (bulut), ışık çarpanı, pus çarpanı, yağış (1 yağmur, 2 kar), rüzgâr sarsıntısı, şimşek
export const HAVA={acik:{ad:'Açık',b:.12,l:1,p:1,y:0,r:.15},bulutlu:{ad:'Bulutlu',b:.75,l:.62,p:1.5,y:0,r:.45},yagmur:{ad:'Yağmur',b:1,l:.34,p:2.6,y:1,r:.7},firtina:{ad:'Fırtına',b:1,l:.2,p:3,y:1,r:1.5,s:1},kar:{ad:'Kar',b:.95,l:.5,p:3,y:2,r:.5}};
export function dunya(sc,low){
  const U={uTop:{value:new THREE.Color()},uMid:{value:new THREE.Color()},uHor:{value:new THREE.Color()},uSun:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Vector3()},uL:{value:new THREE.Vector3()},uA:{value:new THREE.Vector3()},uPus:{value:.0002},uEye:{value:new THREE.Vector3()},uT:{value:0},uPad:{value:PAD},uN:{value:0},uGece:{value:0},uGolge:{value:new THREE.Vector3()},uOrt:{value:0},uKar:{value:0},uIslak:{value:0},uSim:{value:0},uPist:{value:PIST},tY:{value:doku.tY},tM:{value:doku.tM},tK:{value:doku.tK},tZ:{value:doku.tZ}};
  const gok=new THREE.Mesh(new THREE.SphereGeometry(20000,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:U,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 d;uniform float uT,uGece,uOrt,uSim;${NO}${SK}void main(){vec3 n=normalize(d),c=sky(n)+uSim*vec3(.5,.55,.7);if(n.y>.015){vec2 q=n.xz/(n.y+.16);float f=n2(q*vec2(1.2,2.6)+n2(q*2.)*1.2)*.55+n2(q*4.7)*.3+n2(q*11.)*.15;c=mix(c,uHor*1.08+uSunC*.10,smoothstep(.58-.5*uOrt,.95-.3*uOrt,f)*(.55+.35*uOrt)*smoothstep(.015,.2,n.y));c*=1.-uOrt*.35*(f-.3)*smoothstep(.0,.3,n.y);}
      if(uGece>.5&&n.y>0.){vec2 q=vec2(atan(n.x,n.z)*70.,asin(n.y)*78.),i=floor(q);float r=h1(i);vec2 o=fract(q)-.5-.35*(vec2(h1(i+7.),h1(i+3.))-.5);c+=(1.-uOrt)*step(.955,r)*smoothstep(.09,.0,length(o))*(.3+1.3*h1(i+1.))*smoothstep(0.,.25,n.y);}
      c+=(1.-uOrt)*uSunC*mix(6.,3.5,uGece)*smoothstep(.9990,.9994,dot(n,uSun));gl_FragColor=vec4(c,1.);}`}));gok.renderOrder=1;gok.frustumCulled=false;sc.add(gok);
  const GOLGE=`float golge(vec3 q){vec2 d=normalize(uSun.xz);float e=uSun.y/length(uSun.xz),o=1.,s=26.;for(int i=0;i<9;i++){o=min(o,(q.y+2.+s*e-Hs(q.xz+d*s,2.))/(s*.07+3.));s*=1.6;}return clamp(o*.5+.5,0.,1.);}`;
  const VS=`uniform vec2 off;uniform float alt,uLod;uniform vec3 uSun;varying vec3 w;varying float vG;${HG}${GOLGE}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p,uLod),0.)-alt,p.y);vG=golge(w);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  const FS=`varying vec3 w;varying float vG;uniform sampler2D tK,tZ;uniform vec3 uEye,uL,uA,uGolge;uniform vec4 uKes;uniform float uT,uPus,uKar,uIslak,uSim,uGece;${HG}${NO}${SK}
    void main(){vec2 p=w.xz;if(uKes.z>0.&&abs(p.x-uKes.x)<uKes.z&&abs(p.y-uKes.y)<uKes.z)discard;
    float D=length(uEye-w),nr=exp(-D*.0040),nm=exp(-D*.0011);vec4 T=texture2D(tY,p/${TL}.);vec3 G=eg(p,T),v=normalize(uEye-w),c;float h=G.y;
    if(h<0.){vec3 wn=normalize(vec3((n2(p*.07+uT*.5)-.5)*.05+(n2(p*vec2(.5,1.1)+uT*1.3)-.5)*.09*nm+(n2(p*vec2(2.1,3.7)-uT*2.)-.5)*.10*nr,1.,(n2(p*.07-uT*.4+4.)-.5)*.05+(n2(p*vec2(.9,.6)-uT*1.1+5.)-.5)*.09*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y)+.004;float f=.05+.95*pow(1.-max(dot(v,wn),0.),4.5);
      vec3 yan=sky(r);float s=30.,k=0.;for(int i=0;i<7;i++){vec3 q=w+r*s;float y=Hs(q.xz,3.);k=max(k,smoothstep(-6.-s*.02,10.+s*.02,y-q.y));s*=1.75;}
      yan=mix(yan,(vec3(.045,.055,.032)*(uL*.55+uA*1.2)+sky(vec3(r.x,.03,r.z))*(1.-exp(-(D+400.)*uPus*2.))),k*.88);
      c=mix(vec3(.010,.034,.036)*(uA*2.4+uL*.3*vG),yan,f);c+=uSunC*2.2*vG*pow(max(dot(r,uSun),0.),260.);c=mix(c,(uL*.3*vG+uA)*.8,smoothstep(-.8,-.05,h+n2(p*.35+uT*.5)*.55)*.4*nm);}
    else{vec3 n=normalize(vec3(-G.x,1.,-G.z)),mk=texture2D(tM,p/${TL}.).rgb;float ao=T.a;
      vec3 z1=texture2D(tZ,p*.031).rgb,z2=texture2D(tZ,p*.0043+.3).rgb,kb=vec3(0.);float kx=abs(n.x)/(abs(n.x)+abs(n.z)+.001);kx=smoothstep(.3,.7,kx);
      vec3 k1=mix(texture2D(tK,vec2(p.x,w.y)*.0125).rgb,texture2D(tK,vec2(p.y,w.y)*.0125+.37).rgb,kx),k2=mix(texture2D(tK,vec2(p.x,w.y)*.061).rgb,texture2D(tK,vec2(p.y,w.y)*.061).rgb,kx);
      float g=mix(z2.r,z1.r*.6+z2.r*.4,nm),kg=mix(k1.r,k1.r*.55+k2.r*.45,nm);
      float dik=1.-n.y,kay=smoothstep(.20,.34,dik+(kg-.5)*.13+(mk.b-.5)*.08);
      vec3 kn=(k1.gbb-.5)*1.1+(k2.gbb-.5)*1.3*nr,zn=(z2.gbb-.5)*.5+(z1.gbb-.5)*1.1*nr;vec3 kt=vec3((1.-kx)*kn.x,kn.y,kx*kn.x);
      n=normalize(n+mix(vec3(zn.x,0.,zn.y),kt,kay));
      vec3 kaya=mix(vec3(.060,.055,.052),vec3(.235,.215,.195),clamp(kg*1.25-.12,0.,1.));kaya*=.82+.36*texture2D(tZ,vec2(mk.b*.4,w.y*.006)).r;kaya=mix(kaya,kaya*vec3(1.12,.96,.80),mk.b);
      vec3 cim=mix(vec3(.030,.052,.016),vec3(.105,.118,.044),clamp(g*.75+mk.b*.55-.18,0.,1.)),orm=mix(vec3(.010,.021,.009),vec3(.030,.048,.018),g),tas=vec3(.20,.185,.165)*(.55+.8*g);
      float ys=h+(mk.b-.5)*90.+(g-.5)*40.,fo=smoothstep(.42,.56,mk.g+(g-.5)*.12)*smoothstep(5.,15.,h)*(1.-smoothstep(200.,250.,ys));
      cim=mix(cim,vec3(.115,.100,.060)*(.6+.7*g),smoothstep(150.,270.,ys)*.75);
      c=mix(mix(cim,orm,fo*mix(.94,.75,nr)),kaya,kay);c=mix(c,tas,smoothstep(.35,.9,mk.r+(g-.5)*.3)*smoothstep(8.,40.,h)*.55*(1.-kay));
      c=mix(c,vec3(.30,.265,.20)*(.6+.6*g),1.-smoothstep(.5,3.2,h+g*1.4));
      float a=abs(p.x-neh(p.y)); // vadi tabanında tarlalar
      if(h<34.&&a>130.&&a<900.){vec2 q=mat2(.92,-.39,.39,.92)*p/vec2(95.,60.),i=floor(q),o=fract(q);float r=h1(i),e=min(min(o.x,1.-o.x)*95.,min(o.y,1.-o.y)*60.),t=smoothstep(34.,24.,h)*smoothstep(.10,.03,dik)*step(.38,h1(floor(q/3.)+4.))*(1.-fo);vec3 tr=r<.3?vec3(.17,.135,.055):r<.55?vec3(.075,.095,.028):r<.8?vec3(.12,.085,.055):vec3(.050,.082,.024);tr*=.72+.4*g+.12*nr*step(.5,fract(o.y*22.));c=mix(c,mix(vec3(.035,.045,.018),tr,smoothstep(.6,2.6,e)),t*.9);}
      float kr=smoothstep(mix(285.,-40.,uKar),mix(355.,30.,uKar),ys)*smoothstep(.46,.72,n.y+uKar*.1);c=mix(c,vec3(.72,.76,.82),kr*(1.-.35*uKar*fo));
      for(int i=0;i<${NP};i++){if(i>=uN)break;float d=distance(p,uPad[i].xy)/uPad[i].z;if(d<1.05&&uPad[i].z<500.)c=mix(c,vec3(.17,.155,.13)*(.6+.75*g),smoothstep(1.05,.85,d+(g-.5)*.2)*.85);}
      float yol=0.;vec2 pq=p-uPist.xy;if(dot(pq,pq)<1.3e6){float C=cos(uPist.z),Z=sin(uPist.z);vec2 q=vec2(pq.x*C-pq.y*Z,pq.x*Z+pq.y*C);float L=uPist.w*.5,x=abs(q.x),y=abs(q.y);vec3 as=vec3(.070,.071,.075)*(.75+.5*g);
        #define KT(X,Y,W,B) (smoothstep(W+.35,W-.35,abs(q.x-(X)))*smoothstep(B+.35,B-.35,abs(q.y-(Y))))
        float ps=KT(0.,0.,23.,L),tk=max(KT(120.,0.,9.,L-30.),max(KT(71.,L-40.,49.,9.),max(KT(71.,-L+40.,49.,9.),max(KT(71.,0.,49.,9.),KT(190.,40.,62.,150.)))));yol=max(ps,tk);c=mix(c,vec3(.090,.112,.044)*(.6+.8*g),smoothstep(300.,230.,x-60.)*smoothstep(L+130.,L+40.,y)*.8);
        c=mix(c,as*1.5,tk);c=mix(c,as,ps);float s=smoothstep(14.,2.,x)*smoothstep(L-60.,L-160.,y)*smoothstep(L-520.,L-330.,y);c*=1.-.45*s*ps*(.5+g);
        float ci=smoothstep(.55,.35,x)*step(fract(q.y/50.),.6)*step(y,L-90.);ci=max(ci,smoothstep(.5,.3,abs(x-21.5)));ci=max(ci,step(L-42.,y)*step(y,L-10.)*step(3.,x)*step(x,20.)*step(.5,fract((x-3.)/3.6)));ci=max(ci,step(abs(y-L+210.),24.)*step(abs(x-9.),3.));ci*=ps;ci=max(ci,smoothstep(.35,.15,abs(q.x-120.))*tk*step(abs(q.y),L-40.)*.8);c=mix(c,vec3(.62,.60,.52),ci*(.75+.3*g));kr*=1.-yol*.8;}
      c*=1.-uIslak*(.35+.25*yol)*(1.-kr);n=normalize(mix(n,vec3(0.,1.,0.),yol*.85));
      float gl=max(dot(n,uSun),0.)*vG;vec2 gp=p-uGolge.xy;gl*=1.-uGolge.z*smoothstep(1.,.2,length(gp)*.12);float A=ao*ao;
      vec3 al=c;c=al*(uL*gl+(uA*(.45+.55*n.y)+uSim*1.2)*(.35+.65*A)+uL*.05*(1.-n.y*.5)*A);c+=uIslak*sky(reflect(-v,normalize(n+vec3(0.,2.5,0.))))*(.03+.45*yol)*pow(1.-max(v.y,0.),4.);
      if(uGece>.5&&yol>0.)c+=vec3(1.,.72,.38)*.05;}
    vec3 hz=sky(normalize(vec3(-v.x,.035,-v.z)));float f=1.-exp(-pow(D*uPus*1.7,1.5));f=max(f,(1.-exp(-D*uPus*2.6))*smoothstep(110.,0.,w.y)*.42);c=mix(c,hz*.95,f);gl_FragColor=vec4(c,1.);}`;
  // yakın ızgara sık, uzak ızgara seyrek; uzaktakinin ortası kesilir
  const kat=(C,N,alt)=>{const g=new THREE.PlaneGeometry(N*C,N*C,N,N);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...U,off:{value:new THREE.Vector2()},alt:{value:alt},uLod:{value:C>50?3:C>18?1:0},uKes:{value:new THREE.Vector4(0,0,0,0)}},vertexShader:VS,fragmentShader:FS}));m.frustumCulled=false;m.C=C;m.R=N*C/2;sc.add(m);return m};
  const yakin=kat(low?28:17,low?90:186,0),uzakK=kat(low?130:95,low?120:176,3);
  // orman: ağaçlar kameranın çevresinde sarılır, yerini gölgelendirici bulur
  const AG=low?1800:7000,AL=low?900:1500,R=rng(5),koni=new THREE.ConeGeometry(1,1,6,1,true);koni.translate(0,.5,0);const k2=mergeGeometries([[1,.62,.06],[.74,.5,.36],[.44,.36,.66]].slice(0,low?2:3).map(([r,h,y])=>{const g=new THREE.ConeGeometry(r,h,6,1,true);g.translate(0,h/2+y,0);return g}));
  const ag=new THREE.InstancedBufferGeometry();ag.index=k2.index;ag.attributes.position=k2.attributes.position;ag.attributes.normal=k2.attributes.normal;const ai=new Float32Array(AG*4);for(let i=0;i<AG;i++){ai[i*4]=R()*AL*2;ai[i*4+1]=R()*AL*2;ai[i*4+2]=.7+R()*.8;ai[i*4+3]=R()}ag.setAttribute('a',new THREE.InstancedBufferAttribute(ai,4));ag.instanceCount=AG;
  const orman=new THREE.Mesh(ag,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{...U,uM:{value:new THREE.Vector2()}},
    vertexShader:`attribute vec4 a;uniform vec2 uM;uniform vec3 uSun;varying vec3 w,n;varying float k,vG;${HG}void main(){vec2 L=vec2(${(AL*2).toFixed(1)}),p=mod(a.xy-uM,L)-L*.5+uM;float u=distance(p,uM),h=H(p,0.);vec4 T=textureLod(tY,p/${TL}.,1.);float ny=1./length(vec3(T.gb*bol(p),1.)),ok=step(.46+a.w*.10,textureLod(tM,p/${TL}.,0.).g)*step(6.,h)*step(h,215.+a.w*40.)*step(.70,ny);for(int i=0;i<uN;i++)ok*=step(uPad[i].z*1.02,distance(p,uPad[i].xy));ok*=1.-smoothstep(${(AL*.75).toFixed(1)},${(AL*.98).toFixed(1)},u);vec2 sd=normalize(uSun.xz);vG=smoothstep(-8.,8.,h+60.*uSun.y/length(uSun.xz)-Hs(p+sd*60.,1.))*smoothstep(-20.,20.,h+220.*uSun.y/length(uSun.xz)-Hs(p+sd*220.,2.));float s=a.z*ok;
      w=vec3(p.x,h-.6,p.y)+position*vec3(3.1,13.5,3.1)*s*vec3(1.,.8+.5*fract(a.w*7.),1.);n=normalize(normal*vec3(1.,.4,1.)+vec3(0.,.35,0.));k=position.y+a.w*.25;gl_Position=ok<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec3 w,n;varying float k,vG;uniform vec3 uEye,uL,uA;uniform float uPus,uKar,uSim;${SK}void main(){vec3 c=mix(vec3(.007,.015,.006),vec3(.034,.052,.019),k);c=mix(c,vec3(.6,.64,.7),uKar*smoothstep(.35,.9,k)*.75);c*=uL*max(dot(normalize(n),uSun)*.75+.25,0.)*vG+uA*1.1+uSim;float D=length(uEye-w);vec3 v=normalize(uEye-w);c=mix(c,sky(normalize(vec3(-v.x,.035,-v.z)))*.95,1.-exp(-pow(D*uPus*2.,1.45)));gl_FragColor=vec4(c,1.);}`}));orman.frustumCulled=false;sc.add(orman);
  // köyler: vadi tabanında, nehirden uzakta; pencereler gece yanar
  const EV=low?160:520,eg=new THREE.InstancedBufferGeometry();{const p=[],q=[],F=(a,b,c,d,k)=>{p.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<6;i++)q.push(k)},x=.5,z=.5,h=.5,t=.86;F([-x,-.4,z],[x,-.4,z],[x,h,z],[-x,h,z],0);F([x,-.4,-z],[-x,-.4,-z],[-x,h,-z],[x,h,-z],0);F([x,-.4,z],[x,-.4,-z],[x,h,-z],[x,h,z],0);F([-x,-.4,-z],[-x,-.4,z],[-x,h,z],[-x,h,-z],0);const o=.56;F([-o,h-.03,o],[o,h-.03,o],[o,t,0],[-o,t,0],1);F([o,h-.03,-o],[-o,h-.03,-o],[-o,t,0],[o,t,0],1);p.push(x,h,z,x,h,-z,x,t,0,-x,h,-z,-x,h,z,-x,t,0);q.push(0,0,0,0,0,0);eg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));eg.setAttribute('ct',new THREE.Float32BufferAttribute(q,1));eg.computeVertexNormals();
    const a=new Float32Array(EV*4),L=5000;let cx=0,cz=0;for(let i=0;i<EV;i++){if(i%13===0){cx=(R()<.5?-1:1)*(230+R()*330);cz=R()*L}a[i*4]=cx+(R()-.5)*190;a[i*4+1]=cz+(R()-.5)*230;a[i*4+2]=R()*6.28;a[i*4+3]=R()}eg.setAttribute('a',new THREE.InstancedBufferAttribute(a,4));eg.instanceCount=EV}
  const koy=new THREE.Mesh(eg,new THREE.ShaderMaterial({uniforms:{...U,uM:{value:new THREE.Vector2()}},
    vertexShader:`attribute vec4 a;attribute float ct;uniform vec2 uM;varying vec3 w,n,l;varying float r,t;${HG}void main(){float z=mod(a.y-uM.y,5000.)-2500.+uM.y;vec2 p=vec2(neh(z)+a.x,z);float h=H(p,0.),y=abs(H(p+vec2(9.,0.),0.)-H(p-vec2(9.,0.),0.)),ok=step(h,46.)*step(5.,h)*step(y,7.)*step(abs(z-uM.y),2400.);for(int i=0;i<uN;i++)ok*=step(uPad[i].z*1.1,distance(p,uPad[i].xy));
      vec3 s=vec3(8.+a.w*7.,6.+fract(a.w*9.)*4.,8.+fract(a.w*5.)*3.);float A=floor(a.z*2.)*.785,C=cos(A),S=sin(A);vec3 q=position*s*ok;l=position*s;w=vec3(p.x+q.x*C+q.z*S,h+q.y,p.y-q.x*S+q.z*C);n=vec3(normal.x*C+normal.z*S,normal.y,-normal.x*S+normal.z*C);r=a.w;t=ct;gl_Position=ok<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec3 w,n,l;varying float r,t;uniform vec3 uEye,uL,uA;uniform float uPus,uGece,uKar,uSim;${SK}void main(){vec3 N=normalize(n),c=t>.5?mix(vec3(.21,.075,.042),vec3(.12,.07,.05),fract(r*13.)):mix(vec3(.46,.43,.37),vec3(.40,.31,.21),step(.6,fract(r*17.)));if(t>.5)c=mix(c,vec3(.7,.74,.8),uKar*.9);
      float p=0.;if(t<.5&&l.y>0.){float u=abs(n.x)>abs(n.z)?l.x+l.z:l.x+l.z;vec2 q=fract(vec2(u/2.9,l.y/2.7));p=step(.32,q.x)*step(q.x,.68)*step(.36,q.y)*step(q.y,.78);c=mix(c,vec3(.03,.035,.045),p);}
      c*=uL*max(dot(N,uSun),0.)+uA*(.7+.3*N.y)+uSim;c+=p*uGece*step(.35,fract(r*31.+floor(l.y/2.7)*.37))*vec3(1.3,.75,.3);float D=length(uEye-w);vec3 v=normalize(uEye-w);c=mix(c,sky(normalize(vec3(-v.x,.035,-v.z)))*.95,1.-exp(-pow(D*uPus*1.7,1.5)));gl_FragColor=vec4(c,1.);}`}));koy.frustumCulled=false;sc.add(koy);
  // yağış: kameranın çevresinde dönen kutu, hareketi gölgelendirici yapar
  const YN=low?900:2600,yg=new THREE.InstancedBufferGeometry();yg.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1,0],3));{const a=new Float32Array(YN*3);for(let i=0;i<a.length;i++)a[i]=R()*60;yg.setAttribute('a',new THREE.InstancedBufferAttribute(a,3));yg.instanceCount=YN}
  const yagis=new THREE.Mesh(yg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{...U,uTur:{value:1},uHiz:{value:new THREE.Vector3()},uYol:{value:new THREE.Vector3()}},vertexShader:`attribute vec3 a;uniform vec3 uEye,uHiz,uYol;uniform float uTur,uT;varying vec2 u;varying float f;void main(){float k=uTur>1.5?1.:0.;vec3 q=mod(a-uYol+vec3(k*sin(uT*1.3+a.y),0.,k*cos(uT+a.x)),60.)-30.,v=uHiz+vec3(0.,k>.5?3.:22.,0.);vec3 c=uEye+q,d=normalize(v),e=normalize(cross(d,q+vec3(.01)));float L=k>.5?.07+length(v)*.003:.4+length(v)*.009;u=position.xy;f=smoothstep(30.,18.,length(q))*smoothstep(1.5,5.,length(q));vec3 w=c+e*position.x*(k>.5?.055:.018)+d*(position.y-.5)*L;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec2 u;varying float f;uniform vec3 uL,uA;uniform float uTur,uSim;void main(){float a=(1.-pow(abs(u.x*2.),2.))*sin(u.y*3.14)*f;gl_FragColor=vec4(uA*2.2+uL*.25+uSim,a*(uTur>1.5?.8:.34));}`}));yagis.frustumCulled=false;yagis.visible=false;yagis.renderOrder=6;sc.add(yagis);
  // bulutlar: yumuşak öbekler, içinden geçerken saydamlaşır
  const BN=low?46:120,BL=5200,bg=new THREE.InstancedBufferGeometry(),pl=new THREE.PlaneGeometry(2,2);bg.index=pl.index;bg.attributes.position=pl.attributes.position;const b1=new Float32Array(BN*4),b2=new Float32Array(BN*2);let bx=0,bz=0,by=0,bs=0;
  for(let i=0;i<BN;i++){if(i%6===0){bx=R()*BL*2;bz=R()*BL*2;by=430+R()*330;bs=130+R()*150}b1[i*4]=bx+(R()-.5)*bs*2.6;b1[i*4+1]=by+(R()-.35)*bs*.5;b1[i*4+2]=bz+(R()-.5)*bs*1.5;b1[i*4+3]=bs*(.55+R()*.6);b2[i*2]=R()*50;b2[i*2+1]=R()}
  bg.setAttribute('a',new THREE.InstancedBufferAttribute(b1,4));bg.setAttribute('b',new THREE.InstancedBufferAttribute(b2,2));bg.instanceCount=BN;
  const bulut=new THREE.Mesh(bg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:`attribute vec4 a;attribute vec2 b;varying vec2 u,s;varying float f;varying vec3 vd;uniform vec3 uEye;void main(){vec2 L=vec2(${(BL*2).toFixed(1)}),q=mod(a.xz-uEye.xz,L)-L*.5+uEye.xz;vec3 c=vec3(q.x,a.y,q.y);float D=distance(c,uEye);f=smoothstep(a.w*.25,a.w*1.6,D)*(1.-smoothstep(3600.,5000.,D));u=position.xy;s=b;vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*a.w*vec2(1.25,.72);vd=c-uEye;gl_Position=f<.01?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,
    fragmentShader:`varying vec2 u,s;varying float f;varying vec3 vd;uniform vec3 uL,uA;uniform float uOrt,uSim;${NO}${SK}void main(){float r=length(u);if(r>1.)discard;float n=n2(u*2.3+s.x)*.6+n2(u*5.1+s.x*2.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.9)*smoothstep(1.,.72,r)*f*(.62+.2*uOrt);if(a<.01)discard;vec3 d=normalize(vd);vec3 c=uA*1.35+uL*(.20+.18*smoothstep(-.7,.8,u.y+n*.5));c+=uSunC*pow(max(dot(d,uSun),0.),8.)*.5+uSim*.8;c=mix(c,uHor*(.9-.25*uOrt)+uA*.35,.35+.55*uOrt);c=mix(c,sky(vec3(d.x,max(d.y,.03),d.z)),smoothstep(700.,4600.,length(vd))*.7);gl_FragColor=vec4(c,a);}`}));bulut.frustumCulled=false;bulut.renderOrder=2;sc.add(bulut);
  const gun=new THREE.DirectionalLight('#fff',3),hemi=new THREE.HemisphereLight('#9ab','#543',1),arka=new THREE.DirectionalLight('#8fa6dd',.6);arka.position.set(.4,.5,-1);sc.add(gun,gun.target,hemi,arka);
  gun.castShadow=true;gun.shadow.mapSize.set(1024,1024);Object.assign(gun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:90});gun.shadow.bias=-.0006;gun.shadow.normalBias=.03;
  let S0=SAAT.gunduz,HV=HAVA.acik,sim=0,simT=4,te=null;const yol=new THREE.Vector3(),hz=new THREE.Vector3(),gri=new THREE.Color(),g2=new THREE.Color();const lum=c=>c.r*.3+c.g*.55+c.b*.15;
  return{U,yakin,hemi,gun,get saat(){return S0},get hava(){return HV},gorsel:b=>{orman.visible=b;koy.visible=b},simsek:null,
    ayarla(k,hv='acik'){const s=S0=SAAT[k],h=HV=HAVA[hv]||HAVA.acik,o=h.b>.3?h.b:0;for(const[u,x,p]of[['uTop',s.t,.55],['uMid',s.m,.72],['uHor',s.h,.82]]){const c=U[u].value.set(x);const m=lum(g2.set(s.m).lerp(gri.set(s.h),.45))*p*(h.l*.6+.45);c.lerp(gri.setRGB(m*.95,m,m*1.06),o*.92)}
      U.uSun.value.set(...s.y).normalize();U.uSunC.value.set(...s.s).multiplyScalar((1-o)*1);const la=(s.l[0]+s.l[1]+s.l[2])/3,L=1-o*(1-h.l);U.uL.value.set(...s.l.map(x=>(x+(la*.9-x)*o*.7)*L));const aa=(s.a[0]+s.a[1]+s.a[2])/3;U.uA.value.set(...s.a.map(x=>(x+(aa-x)*o*.7)*(1+o*.75*(h.l+.35))));U.uPus.value=s.pus*h.p;U.uGece.value=s.gece||0;U.uOrt.value=h.b;U.uKar.value=h.y===2?1:0;U.uIslak.value=h.y===1?1:0;yagis.visible=!!h.y;yagis.material.uniforms.uTur.value=h.y;
      gun.color.setRGB(...s.l.map(x=>x/Math.max(...s.l)));gun.intensity=s.gun*L;hemi.color.set(s.m).lerp(new THREE.Color('#fff'),.62);hemi.groundColor.set(s.gece?'#0a0f16':h.y===2?'#8a8f96':'#4a4636');hemi.intensity=s.hemi*(1+o*.2);arka.intensity=s.gece?.25:.45},
    guncelle(cam,p,t,vel){const e=cam.position,dt=te===null?0:clamp(t-te,0,.05);te=t;U.uEye.value.copy(e);U.uT.value=t%1000;U.uN.value=PAD.filter(a=>a.y<1e6).length;gok.position.copy(e);orman.material.uniforms.uM.value.set(e.x,e.z);koy.material.uniforms.uM.value.set(e.x,e.z);
      if(yagis.visible){const k=HV.y===2;hz.set(k?2:5,k?-4:-24,k?1:3);yol.x=(yol.x+e.x-(yol.ex??e.x)-hz.x*dt)%6e3;yol.y=(yol.y+e.y-(yol.ey??e.y)-hz.y*dt)%6e3;yol.z=(yol.z+e.z-(yol.ez??e.z)-hz.z*dt)%6e3;yol.ex=e.x;yol.ey=e.y;yol.ez=e.z;yagis.material.uniforms.uYol.value.copy(yol);yagis.material.uniforms.uHiz.value.copy(vel||hz).sub(hz).multiplyScalar(vel?1:0)}
      if(HV.s){simT-=dt;if(simT<=0){simT=3+Math.random()*8;sim=1;this.simsek?.(.4+Math.random()*2.2)}}sim*=Math.exp(-dt*5);U.uSim.value=HV.s?sim*(.55+.45*Math.sin(t*70)):0;
      for(const m of[yakin,uzakK])m.material.uniforms.off.value.set(Math.round(e.x/m.C)*m.C,Math.round(e.z/m.C)*m.C);const o=yakin.material.uniforms.off.value;uzakK.material.uniforms.uKes.value.set(o.x,o.y,yakin.R-uzakK.C*1.2,0);
      gun.target.position.copy(p);gun.position.copy(p).addScaledVector(U.uSun.value,45);gun.target.updateMatrixWorld();
      const h=p.y-zemin(p.x,p.z),s=U.uSun.value,k=h/Math.max(s.y,.15);U.uGolge.value.set(p.x-s.x*k,p.z-s.z*k,clamp(1-h/160)*.75)}}
}
