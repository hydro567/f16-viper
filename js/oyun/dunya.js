// Oyun dünyası: sonsuz arazi (iki katmanlı ızgara), orman, bulut, dört ayrı saat.
// Yükseklik formülü GPU'da ve JS'te aynıdır; çarpışma, ağaç ve hedefler aynı zemine oturur.
import * as THREE from 'three';
import {clamp,rng} from '../util.js';
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)},S=Math.sin,sirt=a=>1.04-Math.sqrt(a*a+.035);
export const nehir=z=>230*S(z*.0011)+120*S(z*.0026+1);
export const NP=8,PAD=Array.from({length:NP},()=>new THREE.Vector4(0,1e7,1,0)); // düzlükler: x, z, yarıçap, yükseklik
export function yer(x,z){
  const w=ss(60,430,Math.abs(x-nehir(z))),r=sirt(S(x*.0061+1.3*S(z*.0037))),q=sirt(S(z*.0083+1.1*S(x*.0049)+2)),b=.28+.95*ss(-.7,.8,S(x*.00083+1.2)*S(z*.00071+.6)+.4*S(x*.0017-z*.0012));
  let h=w*(38+(58+200*r*q+130*r)*b+22*S(x*.021+z*.013)*b+9*S(x*.047-z*.039))+1.2*S(x*.05)*S(z*.043)-3.6;
  for(const p of PAD){const d=Math.hypot(x-p.x,z-p.y);if(d<p.z*2.2){const k=ss(p.z,p.z*2.2,d);h=p.w+(h-p.w)*k}}
  return h}
export const zemin=(x,z)=>Math.max(yer(x,z),0);
const HG=`uniform vec4 uPad[${NP}];uniform int uN;float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y,c=230.*sin(z*.0011)+120.*sin(z*.0026+1.),w=ss(60.,430.,abs(x-c)),r=1.04-sqrt(pow(sin(x*.0061+1.3*sin(z*.0037)),2.)+.035),q=1.04-sqrt(pow(sin(z*.0083+1.1*sin(x*.0049)+2.),2.)+.035),b=.28+.95*ss(-.7,.8,sin(x*.00083+1.2)*sin(z*.00071+.6)+.4*sin(x*.0017-z*.0012));
 float h=w*(38.+(58.+200.*r*q+130.*r)*b+22.*sin(x*.021+z*.013)*b+9.*sin(x*.047-z*.039))+1.2*sin(x*.05)*sin(z*.043)-3.6;
 for(int i=0;i<${NP};i++){if(i>=uN)break;vec4 a=uPad[i];float d=distance(p,a.xy);if(d<a.z*2.2)h=mix(a.w,h,ss(a.z,a.z*2.2,d));}return h;}`;
const NO=`float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}`;
const SK=`uniform vec3 uTop,uMid,uHor,uSun,uSunC;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.22,h));c=mix(c,uTop,smoothstep(.12,.75,h));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,9.)*.20+pow(m,90.)*.35);}`;
// gök üst/orta/ufuk, güneş rengi, yönü, yer ışığı, gölge ışığı, pus, ışık şiddetleri
export const SAAT={
  gunduz:{ad:'Gündüz',t:'#1f5fb0',m:'#6fa6d8',h:'#c4d8e4',s:[1.5,1.35,1.1],y:[-.45,.72,.4],l:[2.5,2.3,1.95],a:[.34,.42,.56],pus:.00016,gun:3.3,hemi:1.5,env:1},
  aksam:{ad:'Gün batımı',t:'#0b1a38',m:'#57425c',h:'#e0733a',s:[1.5,.75,.3],y:[-.42,.2,.88],l:[2.6,1.4,.72],a:[.21,.24,.40],pus:.00020,gun:3.4,hemi:.9,env:.7},
  safak:{ad:'Sisli sabah',t:'#5b7ea6',m:'#a9b4c4',h:'#e6c9b4',s:[1.1,.8,.55],y:[.62,.26,.74],l:[1.9,1.45,1.05],a:[.36,.39,.46],pus:.00036,gun:2.6,hemi:1.4,env:.9},
  gece:{ad:'Gece',t:'#03060f',m:'#0a1428',h:'#1b2c4a',s:[.28,.34,.5],y:[.5,.55,.55],l:[.30,.38,.62],a:[.045,.06,.11],pus:.00022,gun:.9,hemi:.42,env:.3,gece:1}};
export function dunya(sc,low){
  const U={uTop:{value:new THREE.Color()},uMid:{value:new THREE.Color()},uHor:{value:new THREE.Color()},uSun:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Vector3()},uL:{value:new THREE.Vector3()},uA:{value:new THREE.Vector3()},uPus:{value:.0002},uEye:{value:new THREE.Vector3()},uT:{value:0},uPad:{value:PAD},uN:{value:0},uGece:{value:0},uGolge:{value:new THREE.Vector3()}};
  const gok=new THREE.Mesh(new THREE.SphereGeometry(20000,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:U,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 d;uniform float uT,uGece;${NO}${SK}void main(){vec3 n=normalize(d),c=sky(n);if(n.y>.015){vec2 q=n.xz/(n.y+.16);float f=n2(q*vec2(1.2,2.6)+n2(q*2.)*1.2)*.55+n2(q*4.7)*.3+n2(q*11.)*.15;c=mix(c,uHor*1.08+uSunC*.10,smoothstep(.5,.9,f)*.55*smoothstep(.015,.2,n.y));}
      if(uGece>.5&&n.y>0.){vec2 q=vec2(atan(n.x,n.z)*70.,asin(n.y)*78.),i=floor(q);float r=h1(i);vec2 o=fract(q)-.5-.35*(vec2(h1(i+7.),h1(i+3.))-.5);c+=step(.955,r)*smoothstep(.09,.0,length(o))*(.3+1.3*h1(i+1.))*smoothstep(0.,.25,n.y);}
      c+=uSunC*mix(6.,3.5,uGece)*smoothstep(.9990,.9994,dot(n,uSun));gl_FragColor=vec4(c,1.);}`}));gok.renderOrder=1;gok.frustumCulled=false;sc.add(gok);
  const VS=`uniform vec2 off;uniform float alt;varying vec3 w;${HG}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.)-alt,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  const FS=`varying vec3 w;uniform vec3 uEye,uL,uA,uGolge;uniform vec4 uKes;uniform float uT,uPus;${HG}${NO}${SK}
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
      for(int i=0;i<${NP};i++){if(i>=uN)break;float d=distance(p,uPad[i].xy)/uPad[i].z;if(d<1.05)c=mix(c,vec3(.23,.21,.18)*(.75+.5*g),smoothstep(1.05,.9,d)*.8);}
      float gl=max(dot(n,uSun),0.);vec2 gp=p-uGolge.xy;gl*=1.-uGolge.z*smoothstep(1.,.2,length(gp)*.12);c*=uL*gl+uA*(.55+.45*n.y)+uSunC*.05;}
    vec3 hz=sky(normalize(vec3(-v.x,.035,-v.z)));float f=1.-exp(-pow(D*uPus*2.,1.45));f=max(f,(1.-exp(-D*uPus*3.))*smoothstep(90.,0.,w.y)*.35);c=mix(c,hz*.95,f);gl_FragColor=vec4(c,1.);}`;
  // yakın ızgara sık, uzak ızgara seyrek; uzaktakinin ortası kesilir
  const kat=(C,N,alt)=>{const g=new THREE.PlaneGeometry(N*C,N*C,N,N);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...U,off:{value:new THREE.Vector2()},alt:{value:alt},uKes:{value:new THREE.Vector4(0,0,0,0)}},vertexShader:VS,fragmentShader:FS}));m.frustumCulled=false;m.C=C;m.R=N*C/2;sc.add(m);return m};
  const yakin=kat(low?28:20,low?90:150,0),uzakK=kat(low?130:95,low?120:176,3);
  // orman: ağaçlar kameranın çevresinde sarılır, yerini gölgelendirici bulur
  const AG=low?1800:5200,AL=low?900:1500,R=rng(5),koni=new THREE.ConeGeometry(1,1,6,1,true);koni.translate(0,.5,0);const k2=koni.clone();
  const ag=new THREE.InstancedBufferGeometry();ag.index=k2.index;ag.attributes.position=k2.attributes.position;ag.attributes.normal=k2.attributes.normal;const ai=new Float32Array(AG*4);for(let i=0;i<AG;i++){ai[i*4]=R()*AL*2;ai[i*4+1]=R()*AL*2;ai[i*4+2]=.7+R()*.8;ai[i*4+3]=R()}ag.setAttribute('a',new THREE.InstancedBufferAttribute(ai,4));ag.instanceCount=AG;
  const orman=new THREE.Mesh(ag,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{...U,uM:{value:new THREE.Vector2()}},
    vertexShader:`attribute vec4 a;uniform vec2 uM;varying vec3 w,n;varying float k;${HG}${NO}void main(){vec2 L=vec2(${(AL*2).toFixed(1)}),p=mod(a.xy-uM,L)-L*.5+uM;float h=H(p),bg=n2(p*.0045)*.65+n2(p*.017)*.35,e=6.;vec3 nn=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float ok=step(.44+a.w*.16,bg)*step(5.,h)*step(h,205.)*step(.76,nn.y);for(int i=0;i<uN;i++)ok*=step(uPad[i].z*1.02,distance(p,uPad[i].xy));float u=distance(p,uM);ok*=1.-smoothstep(${(AL*.75).toFixed(1)},${(AL*.98).toFixed(1)},u);float s=a.z*ok;
      w=vec3(p.x,h-.6,p.y)+position*vec3(3.4,13.,3.4)*s;n=normalize(normal*vec3(1.,.4,1.)+vec3(0.,.35,0.));k=position.y+a.w*.25;gl_Position=ok<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec3 w,n;varying float k;uniform vec3 uEye,uL,uA;uniform float uPus;${SK}void main(){vec3 c=mix(vec3(.018,.034,.014),vec3(.062,.092,.032),k);c*=uL*max(dot(normalize(n),uSun)*.75+.25,0.)+uA*1.1;float D=length(uEye-w);vec3 v=normalize(uEye-w);c=mix(c,sky(normalize(vec3(-v.x,.035,-v.z)))*.95,1.-exp(-pow(D*uPus*2.,1.45)));gl_FragColor=vec4(c,1.);}`}));orman.frustumCulled=false;sc.add(orman);
  // bulutlar: yumuşak öbekler, içinden geçerken saydamlaşır
  const BN=low?46:120,BL=5200,bg=new THREE.InstancedBufferGeometry(),pl=new THREE.PlaneGeometry(2,2);bg.index=pl.index;bg.attributes.position=pl.attributes.position;const b1=new Float32Array(BN*4),b2=new Float32Array(BN*2);let bx=0,bz=0,by=0,bs=0;
  for(let i=0;i<BN;i++){if(i%6===0){bx=R()*BL*2;bz=R()*BL*2;by=430+R()*330;bs=130+R()*150}b1[i*4]=bx+(R()-.5)*bs*2.6;b1[i*4+1]=by+(R()-.35)*bs*.5;b1[i*4+2]=bz+(R()-.5)*bs*1.5;b1[i*4+3]=bs*(.55+R()*.6);b2[i*2]=R()*50;b2[i*2+1]=R()}
  bg.setAttribute('a',new THREE.InstancedBufferAttribute(b1,4));bg.setAttribute('b',new THREE.InstancedBufferAttribute(b2,2));bg.instanceCount=BN;
  const bulut=new THREE.Mesh(bg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:`attribute vec4 a;attribute vec2 b;varying vec2 u,s;varying float f;varying vec3 vd;uniform vec3 uEye;void main(){vec2 L=vec2(${(BL*2).toFixed(1)}),q=mod(a.xz-uEye.xz,L)-L*.5+uEye.xz;vec3 c=vec3(q.x,a.y,q.y);float D=distance(c,uEye);f=smoothstep(a.w*.25,a.w*1.6,D)*(1.-smoothstep(3600.,5000.,D));u=position.xy;s=b;vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*a.w*vec2(1.25,.72);vd=c-uEye;gl_Position=f<.01?vec4(2.,2.,2.,1.):projectionMatrix*m;}`,
    fragmentShader:`varying vec2 u,s;varying float f;varying vec3 vd;uniform vec3 uL,uA;${NO}${SK}void main(){float r=length(u);if(r>1.)discard;float n=n2(u*2.3+s.x)*.6+n2(u*5.1+s.x*2.)*.4;float a=smoothstep(1.,.15,r+(n-.5)*.9)*f*.62;if(a<.01)discard;vec3 d=normalize(vd);vec3 c=uA*1.35+uL*(.20+.18*smoothstep(-.7,.8,u.y+n*.5));c+=uSunC*pow(max(dot(d,uSun),0.),8.)*.5;c=mix(c,sky(vec3(d.x,max(d.y,.03),d.z)),smoothstep(900.,4600.,length(vd))*.6);gl_FragColor=vec4(c,a);}`}));bulut.frustumCulled=false;bulut.renderOrder=2;sc.add(bulut);
  const gun=new THREE.DirectionalLight('#fff',3),hemi=new THREE.HemisphereLight('#9ab','#543',1),arka=new THREE.DirectionalLight('#8fa6dd',.6);arka.position.set(.4,.5,-1);sc.add(gun,gun.target,hemi,arka);
  gun.castShadow=true;gun.shadow.mapSize.set(1024,1024);Object.assign(gun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:90});gun.shadow.bias=-.0006;gun.shadow.normalBias=.03;
  let S0=SAAT.gunduz;
  return{U,yakin,hemi,gun,get saat(){return S0},gorsel:b=>{orman.visible=b},
    ayarla(k){const s=S0=SAAT[k];U.uTop.value.set(s.t);U.uMid.value.set(s.m);U.uHor.value.set(s.h);U.uSun.value.set(...s.y).normalize();U.uSunC.value.set(...s.s);U.uL.value.set(...s.l);U.uA.value.set(...s.a);U.uPus.value=s.pus;U.uGece.value=s.gece||0;gun.color.setRGB(...s.l.map(x=>x/Math.max(...s.l)));gun.intensity=s.gun;hemi.color.set(s.m).lerp(new THREE.Color('#fff'),.35);hemi.groundColor.set(s.gece?'#0a0f16':'#4a4636');hemi.intensity=s.hemi;arka.intensity=s.gece?.25:.55},
    guncelle(cam,p,t){const e=cam.position;U.uEye.value.copy(e);U.uT.value=t%1000;U.uN.value=PAD.filter(a=>a.y<1e6).length;gok.position.copy(e);orman.material.uniforms.uM.value.set(e.x,e.z);
      for(const m of[yakin,uzakK])m.material.uniforms.off.value.set(Math.round(e.x/m.C)*m.C,Math.round(e.z/m.C)*m.C);const o=yakin.material.uniforms.off.value;uzakK.material.uniforms.uKes.value.set(o.x,o.y,yakin.R-uzakK.C*1.2,0);
      gun.target.position.copy(p);gun.position.copy(p).addScaledVector(U.uSun.value,45);gun.target.updateMatrixWorld();
      const h=p.y-zemin(p.x,p.z),s=U.uSun.value,k=h/Math.max(s.y,.15);U.uGolge.value.set(p.x-s.x*k,p.z-s.z*k,clamp(1-h/160)*.75)}}
}
