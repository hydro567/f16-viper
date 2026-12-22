// Savaş: patlama ve duman parçacıkları, mermiler, füzeler, bombalar, yer hedefleri ve düşman uçakları.
import * as THREE from 'three';
import {mergeGeometries} from '../../vendor/examples/jsm/utils/BufferGeometryUtils.js';
import {clamp,lerp,rng} from '../util.js';
import {zemin,nehir,doku} from './dunya.js';
import {Ucak} from './ucus.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),R=Math.random,r2=k=>(R()-.5)*2*k,Y=V(0,1,0),t1=V(),t2=V(),t3=V(),q1=new THREE.Quaternion(),m1=new THREE.Matrix4(),Z=V(0,0,1);

// ---------------------------------------------------------------- parçacıklar: tek çizim çağrısı, hareket tamamen GPU'da
export function parcacik(sc,low){
  const N=low?2600:6000,g=new THREE.BufferGeometry(),A={position:3,v:3,k:4,c:4},b={};for(const n in A){b[n]=new THREE.BufferAttribute(new Float32Array(N*A[n]),A[n]);b[n].setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,b[n])}
  for(let i=0;i<N;i++)b.k.array[i*4]=-99;const U={uT:{value:0},uH:{value:800},uL:{value:V(1,1,1)},tN:{value:doku.tZ}};
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:U,
    // k: doğum anı, ömür, boy, büyüme · c: renk, tür (0 duman, 1 ateş, 2 kıvılcım)
    vertexShader:`attribute vec3 v;attribute vec4 k,c;varying vec4 C;varying float a,y,sd;uniform float uT,uH;void main(){float t=uT-k.x,s=t/k.y;if(s<0.||s>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
      float d=c.w>1.5?.6:1.6;vec3 p=position+v*(1.-exp(-d*t))/d;if(c.w>1.5)p.y-=6.*t*t;else p.y+=t*(c.w>.5?3.:2.2);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;C=c;a=s;sd=fract(k.x*7.31+position.x*.137+position.z*.071);y=clamp((-q.z-3.)/9.,0.,1.);gl_PointSize=clamp((k.z+k.w*sqrt(s))*uH/max(-q.z,1.),1.5,420.);}`,
    fragmentShader:`varying vec4 C;varying float a,y,sd;uniform vec3 uL;uniform sampler2D tN;void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.;if(r>1.)discard;float s=smoothstep(1.,.0,r),n=.5;if(C.w<1.5){float w=sd*6.28,co=cos(w),si=sin(w);n=texture2D(tN,mat2(co,-si,si,co)*u*.30+sd*vec2(3.1,5.7)+a*.02).r;s=smoothstep(.0,.75,(1.-r)*1.25+(n-.5)*(.9+.9*a)-a*.10)*smoothstep(1.,.62,r)*smoothstep(1.,.80,max(abs(u.x),abs(u.y))*2.);}
      if(C.w<.5){float o=s*(1.-a)*smoothstep(0.,.06,a)*.62*y;vec3 c=C.rgb*uL*(1.18-.62*gl_PointCoord.y)*(.62+.76*n);gl_FragColor=vec4(c*o,o);}
      else if(C.w<1.5){float o=s*pow(1.-a,1.3),h=clamp(n*1.5-a*.9+.1,0.,1.);vec3 c=mix(vec3(.16,.035,.01),mix(vec3(1.0,.22,.03),C.rgb*vec3(2.6,2.2,1.5),h*h),smoothstep(0.,.55,h+.25-a*.3));o*=.80;gl_FragColor=vec4(c*o,o*(.70+.2*a));}
      else gl_FragColor=vec4(C.rgb*6.*s*(1.-a),0.);}`});
  const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=4;sc.add(o);let i=0,lo=1e9,hi=-1,sar=false;
  const ekle=(x,y,z,vx,vy,vz,omur,boy,buyu,r,gg,bb,tur)=>{b.position.array.set([x,y,z],i*3);b.v.array.set([vx,vy,vz],i*3);b.k.array.set([U.uT.value,omur,boy,buyu],i*4);b.c.array.set([r,gg,bb,tur],i*4);lo=Math.min(lo,i);hi=Math.max(hi,i);if(++i>=N){i=0;sar=true}};
  return{ekle,U,duman(p,s=1,k=.55,om=2.4,v=null){ekle(p.x+r2(.3*s),p.y+r2(.3*s),p.z+r2(.3*s),(v?.x||0)+r2(2*s),(v?.y||0)+r2(2*s),(v?.z||0)+r2(2*s),om*(.7+R()*.6),s*1.1,s*5,k,k,k*1.03,0)},
    patla(p,s=1){for(let j=0;j<16*Math.min(s,2.4);j++)ekle(p.x+r2(1.5*s),p.y+r2(1.2*s),p.z+r2(1.5*s),r2(26*s),R()*24*s,r2(26*s),.45+R()*.6,3*s,9*s,1,.55,.16,1);for(let j=0;j<14*Math.min(s,2.4);j++){const k=.05+R()*.12;ekle(p.x+r2(2*s),p.y+r2(1.5*s),p.z+r2(2*s),r2(20*s),R()*26*s,r2(20*s),2+R()*2.6,3*s,15*s,k,k,k,0)}for(let j=0;j<20*Math.min(s,2);j++)ekle(p.x,p.y,p.z,r2(75*s),R()*70*s,r2(75*s),.7+R()*1.1,.5*Math.sqrt(s),0,1,.6,.25,2);ekle(p.x,p.y,p.z,0,0,0,.16,34*s,10,1,.8,.5,1)},
    kivilcim(p,n=5){for(let j=0;j<n;j++)ekle(p.x,p.y,p.z,r2(26),R()*24,r2(26),.25+R()*.35,.35,0,1,.75,.4,2)},
    toz(p){const k=.22+R()*.1;ekle(p.x,p.y+.4,p.z,r2(3),5+R()*7,r2(3),.7+R()*.5,1,4,k*1.1,k,k*.8,0)},
    guncelle(t,h,L){U.uT.value=t;U.uH.value=h;U.uL.value.copy(L).multiplyScalar(.55).addScalar(.12);if(hi>=0){const a=sar?0:lo,z=sar?N-1:hi;for(const n in b){const s=A[n];b[n].clearUpdateRanges();b[n].addUpdateRange(a*s,(z-a+1)*s);b[n].needsUpdate=true}lo=1e9;hi=-1;sar=false}},
    temiz(){for(let j=0;j<N;j++)b.k.array[j*4]=-99;lo=0;hi=N-1}};
}

// ---------------------------------------------------------------- tek ağa indirgenmiş modeller (çizim sayısı düşük kalsın)
const boyaliG=(g,c)=>{g=g.index?g.toNonIndexed():g.clone();for(const k in g.attributes)if(k!=='position'&&k!=='normal')g.deleteAttribute(k);const n=g.attributes.position.count,a=new Float32Array(n*3),q=new THREE.Color(c);for(let i=0;i<n;i++)a.set([q.r,q.g,q.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
export function tekParca(root,govde,serit){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),L=[];
  root.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.normal)return;for(let p=o;p&&p!==root;p=p.parent)if(/^(Gear|Tanks|Bombs|Suit|Pilot)/.test(p.name)||p.visible===false)return;const n=o.material.name||'';if(/Disc|Form|Beacon|Nav|Suit|Helmet|Visor/.test(n)||o.material.uniforms)return;
    const g=boyaliG(o.geometry,/^Body/.test(n)?govde:/Glass/.test(n)?'#0a0d10':/Nozzle|Dark|Prop|Cockpit|Tire/.test(n)?'#15171a':'#3a3d40');g.applyMatrix4(m1.multiplyMatrices(inv,o.matrixWorld));
    if(/^Body/.test(n)&&serit){const p=g.attributes.position,c=g.attributes.color,s=new THREE.Color(serit);g.computeBoundingBox();for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))>3.6&&Math.abs(p.getX(i))<4.3)c.setXYZ(i,s.r,s.g,s.b)}L.push(g)});
  return mergeGeometries(L)}
const kutu=(w,h,d,x,y,z,c,ry=0,rx=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z);return boyaliG(g,c)},sil=(r,R2,h,x,y,z,c,n=14,rx=0,rz=0)=>{const g=new THREE.CylinderGeometry(r,R2,h,n);g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);return boyaliG(g,c)};
const yarimS=(r,L,x,z,c)=>{const g=new THREE.CylinderGeometry(r,r,L,20,1,false,-Math.PI/2,Math.PI);g.rotateX(Math.PI/2);g.rotateZ(0);const o=g.attributes.position;for(let i=0;i<o.count;i++)if(o.getY(i)<0)o.setY(i,0);g.translate(x,0,z);g.computeVertexNormals();return boyaliG(g,c)};
const YAP={
  radar:()=>[kutu(9,3.2,5,0,1.6,0,'#4b5140'),kutu(8,.4,4.4,0,3.4,0,'#33382c'),sil(.5,.8,8,0,7,0,'#5a5f52'),kutu(3,2.4,3,7,1.2,3,'#3f4538'),kutu(1.6,3,.2,-4.6,1.6,0,'#1b1d18',Math.PI/2)],
  sam:()=>[kutu(3,1.1,8.4,0,1.5,0,'#4c523d'),kutu(2.9,1.7,2,0,2.6,3.4,'#454b38'),...[-1,1].flatMap(k=>[-2.8,0,2.8].map(z=>sil(.65,.65,.5,k*1.5,.65,z,'#14150f',12,0,Math.PI/2))),...[-.9,-.3,.3,.9].map(x=>{const g=new THREE.CylinderGeometry(.26,.26,5,10);g.rotateX(Math.PI/2-.75);g.translate(x,4.2,-1.2);return boyaliG(g,'#6a705a')}),kutu(12,1,1,0,.5,-8,'#6e6250'),kutu(12,1,1,0,.5,8,'#6e6250'),kutu(1,1,15,-8,.5,0,'#6e6250'),kutu(1,1,15,8,.5,0,'#6e6250')],
  aaa:()=>[sil(2.6,3,1,0,.5,0,'#4a4f3e',12),sil(1.2,1.6,1.4,0,1.6,0,'#40453a',10),...[-.35,.35].map(x=>{const g=new THREE.CylinderGeometry(.09,.12,5,8);g.rotateX(Math.PI/2-.7);g.translate(x,3.6,1.6);return boyaliG(g,'#1b1c1a')}),...[0,1,2,3,4,5,6,7].map(i=>kutu(3.4,1,1,Math.sin(i*.785)*4.6,.5,Math.cos(i*.785)*4.6,'#7a6d58',i*.785))],
  depo:()=>[yarimS(7,24,0,0,'#59604c'),kutu(9,7,.6,0,3.5,12.1,'#3c4035'),kutu(5,4.6,.7,0,2.3,12.3,'#22241e'),kutu(1.2,.5,24.4,0,7,0,'#474d3d')],
  tank:()=>[sil(6,6,8,0,4,0,'#b9b4a6',28),sil(.5,6,1.4,0,8.7,0,'#9f9a8c',28),sil(6.08,6.08,.7,0,6.6,0,'#a8321f',28),kutu(.6,8,.3,6.1,4,0,'#5d5a50')],
  hangar:()=>[yarimS(16,34,0,0,'#6b7276'),kutu(31,14,.6,0,7,17,'#4b5155'),kutu(22,10,.7,0,5,17.2,'#22262a'),kutu(6,3.4,8,20,1.7,8,'#5a6063')],
  kule:()=>[sil(1.6,2.4,17,0,8.5,0,'#8b8f8a',10),sil(4.4,3.2,3.4,0,18.4,0,'#1d2a31',10),sil(4.9,4.9,.6,0,20.4,0,'#6d716c',10),sil(.12,.12,7,0,24,0,'#a8321f',6)],
  kamyon:()=>[kutu(2.5,1,8,0,1.2,0,'#33372c'),kutu(2.5,2.1,2.2,0,2.5,2.9,'#4c523f'),kutu(2.4,.8,.1,0,3,4.05,'#0d1114'),kutu(2.6,2.4,5.2,0,2.7,-1.2,'#5b6149'),...[-1,1].flatMap(k=>[-2.8,-1,2.8].map(z=>sil(.6,.6,.45,k*1.2,.6,z,'#111',12,0,Math.PI/2)))],
  gemi:()=>[kutu(9,5,46,0,1.5,0,'#565d62'),kutu(6.5,7,12,0,7,-8,'#6a7176'),kutu(4,5,5,0,12,-7,'#737a80'),sil(.2,.3,10,0,18,-7,'#40464a',6),kutu(2.4,1.8,4,0,4.8,12,'#474d52')]};
const BILGI={radar:{ad:'Radar',can:60,r:8,p:300},sam:{ad:'SAM',can:50,r:8,p:350},aaa:{ad:'Uçaksavar',can:40,r:6,p:200},depo:{ad:'Mühimmat deposu',can:110,r:13,p:400,b:3},tank:{ad:'Yakıt tankı',can:50,r:8,p:200,b:2.6},hangar:{ad:'Hangar',can:170,r:19,p:500,b:3},kule:{ad:'Kule',can:60,r:9,p:200},kamyon:{ad:'Kamyon',can:22,r:5,p:100},gemi:{ad:'Hücumbot',can:120,r:20,p:450,b:2.4}};

// ---------------------------------------------------------------- savaş alanı
export function savas(sc,low,ses){
  const P=parcacik(sc,low),mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.15}),matU=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.35}),geo={},hedef=[],fuze=[],bomba=[],flare=[],UG={};
  const api={P,hedef,fuze,bomba,flare,oyuncu:null,puan:0,isabet:0,atis:0,zor:1,olay:()=>{},UG,sars:0};
  // yanık gövde: hedef vurulunca kararır
  const yanik=new THREE.MeshStandardMaterial({color:'#0c0b0a',roughness:1});
  // --- mermiler
  const MN=low?160:300,mg=new THREE.BoxGeometry(.16,.16,9),mm=new THREE.InstancedMesh(mg,new THREE.MeshBasicMaterial({color:'#fff',blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}),MN);mm.frustumCulled=false;mm.setColorAt(0,new THREE.Color('#fff'));sc.add(mm);
  const mer=Array.from({length:MN},()=>({t:0,p:V(),v:V(),d:0,g:0}));let mi=0;const gizli=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<MN;i++)mm.setMatrixAt(i,gizli);
  const kC=[new THREE.Color(3.2,2.2,.9),new THREE.Color(3.4,.7,.3)];
  api.mermi=(p,v,guc,dusman)=>{const b=mer[mi];b.t=1.7;b.p.copy(p);b.v.copy(v);b.g=guc;b.d=dusman?1:0;mm.setColorAt(mi,kC[b.d]);mm.instanceColor.needsUpdate=true;mi=(mi+1)%MN;if(!dusman)api.atis++};
  // --- füze ve bomba gövdeleri
  const fG=mergeGeometries([sil(.13,.13,2.8,0,0,0,'#d8dadb',10,Math.PI/2),(()=>{const g=new THREE.ConeGeometry(.13,.5,10);g.rotateX(Math.PI/2);g.translate(0,0,1.65);return boyaliG(g,'#4a4d50')})(),kutu(.95,.03,.4,0,0,-1.2,'#b9bcbe'),kutu(.03,.95,.4,0,0,-1.2,'#b9bcbe'),kutu(.6,.03,.3,0,0,.5,'#b9bcbe'),kutu(.03,.6,.3,0,0,.5,'#b9bcbe')]);
  const bG=(()=>{const g=new THREE.LatheGeometry([[0,-1.3],[.12,-1.25],[.2,-.7],[.23,0],[.2,.7],[.1,1.15],[0,1.3]].map(a=>new THREE.Vector2(...a)),14);g.rotateX(Math.PI/2);return mergeGeometries([boyaliG(g,'#4a5136'),kutu(.8,.03,.45,0,0,-1.15,'#3b4130'),kutu(.03,.8,.45,0,0,-1.15,'#3b4130'),sil(.235,.235,.1,0,0,.55,'#d8b13a',14,Math.PI/2)])})();
  const havuz=(g,n)=>Array.from({length:n},()=>{const m=new THREE.Mesh(g,mat);m.visible=false;sc.add(m);return m}),fH=havuz(fG,22),bH=havuz(bG,14);const al=h=>h.find(m=>!m.visible);
  /** hedefe güdümlü füze: h = hedef nesnesi (pos, vel alanları) veya null */
  api.fuzeAt=(p,v,yon,h,dusman,o={})=>{const m=al(fH);if(!m)return null;m.visible=true;const f={m,p:p.clone(),d:yon.clone().normalize(),s:Math.max(v,110),h,dusman,t:0,om:o.om||9,mx:o.mx||430,don:o.don||1.5,guc:o.guc||70,r:o.r||9,dm:0};fuze.push(f);ses.cal('fuze',dusman?p:null,dusman?.8:1);return f};
  api.bombaAt=(p,v,guc=150)=>{const m=al(bH);if(!m)return;m.visible=true;m.scale.setScalar(1.25);bomba.push({m,p:p.clone(),v:v.clone(),guc});ses.cal('birak')};
  api.flareAt=u=>{for(const k of[-1,1])for(let i=0;i<3;i++)flare.push({p:u.pos.clone().addScaledVector(u.f,-4),v:u.f.clone().multiplyScalar(u.spd*.55).addScaledVector(u.sag,k*(16+i*9)).add(V(0,-6-i*5,0)),t:2.6+i*.2});ses.cal('flare');
    for(const f of fuze)if(f.h===u&&!f.kandi&&f.p.distanceTo(u.pos)<1500&&R()<(f.t<.8?.5:.88)){f.kandi=1;f.h={pos:flare[flare.length-1].p}}};
  api.carp=(p,s)=>{const d=api.oyuncu?p.distanceTo(api.oyuncu.pos):500;api.sars=Math.max(api.sars,clamp(1.2-d/(260*s))*Math.min(s,2)*.5)};
  api.patlat=(p,s)=>{P.patla(p,s);ses.cal('patlama',p,Math.min(1.4,.6+s*.3));api.carp(p,s)};

  api.yapi=tur=>new THREE.Mesh(geo[tur]??=mergeGeometries(YAP[tur]()),mat);
  // --- yer hedefleri
  api.yerHedef=(tur,x,z,o={})=>{geo[tur]??=mergeGeometries(YAP[tur]());const B=BILGI[tur],m=new THREE.Mesh(geo[tur],mat);const y=tur==='gemi'?0:zemin(x,z)-.15;m.position.set(x,y,z);m.rotation.y=o.don??R()*6.28;sc.add(m);
    const h={tur,ad:o.ad||B.ad,can:B.can,mc:B.can,r:B.r,p:B.p,b:B.b||1.5,m,pos:V(x,y+3,z),vel:V(),yer:1,ana:o.ana!==false,olu:0,at:2+R()*3,s:0,git:o.git,menzil:o.menzil};
    if(tur==='radar'){const d=new THREE.Mesh(geo.canak??=(()=>{const g=new THREE.SphereGeometry(4.6,18,8,0,6.29,0,.75);g.rotateX(Math.PI/2);g.scale(1.3,.8,1);g.translate(0,0,-4.2);const k=g.clone();return boyaliG(g,'#7b8270')})(),matC);d.position.y=11.5;m.add(d);h.canak=d}
    hedef.push(h);return h};
  const matC=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:THREE.DoubleSide});
  // --- düşman uçakları
  api.dusmanUcak=(k,p,o={})=>{const T={ad:o.ad||'Düşman',v0:o.v||165,mn:85,mx:(o.v||165)*1.25,ab:40,rr:o.rr||2.6,pr:o.pr||.72},u=new Ucak(T);u.koy(p.x,p.y,p.z,o.yaw??Math.PI);const m=new THREE.Mesh(UG[k],matU);m.castShadow=false;sc.add(m);
    const h=Object.assign(u,{tur:'ucak',ad:T.ad,can:o.can||60,mc:o.can||60,r:o.r||9,p:o.p||500,b:1.8,m,vel:V(),ana:o.ana!==false,olu:0,at:2+R()*2,fz:6+R()*6,hal:'gel',ht:0,ust2:o.ust,flr:o.flare||0,isb:o.isabet||.5,ofs:V(r2(60),r2(30),r2(60))});m.quaternion.copy(u.q);m.position.copy(u.pos);hedef.push(h);return h};
  api.vur=(h,g,kim)=>{if(h.olu)return;if(h===api.oyuncu){api.olay('yara',g,kim);return}h.can-=g;h.son=1;if(h.can<=0){h.olu=1e-3;if(h.tur==='ucak'){api.patlat(h.pos,1.3);h.dus=V(r2(1.5),r2(1),2+R()*3)}else{h.m.material=yanik;if(h.canak)h.canak.material=yanik;h.m.scale.y=.55;api.patlat(h.pos,h.b);if(h.b>2)for(let i=1;i<5;i++)sira.push({t:.25*i+R()*.2,p:h.pos.clone().add(V(r2(14),R()*8,r2(14))),s:1.3+R()})}
      if(kim!=='ben'&&kim!=='zincir')return api.olay('oldu',h,false);api.puan+=h.p;api.olay('oldu',h,true)}else if(kim==='ben')api.olay('isabet',h)};
  const alan=(p,g,rr,kim)=>{for(const h of hedef){if(h.olu)continue;const d=h.pos.distanceTo(p)-h.r;if(d<rr)api.vur(h,g*clamp(1-d/rr*.75),kim)}};
  const sira=[];
  api.temizle=()=>{for(const h of hedef)sc.remove(h.m);hedef.length=0;for(const a of[fuze,bomba]){for(const f of a)f.m.visible=false;a.length=0}flare.length=0;sira.length=0;for(const b of mer)b.t=0;P.temiz();api.puan=api.isabet=api.atis=0;api.sars=0};
  /** bombanın düşeceği yer (HUD için) */
  api.dusus=(p,v,out)=>{const a=t1.copy(p),b=t2.copy(v);for(let i=0;i<120;i++){a.addScaledVector(b,.12);b.y-=9.81*.12;if(a.y<zemin(a.x,a.z))return out.copy(a)}return null};
  const onle=(p,h,hv,s)=>{const d=t3.copy(h).sub(p).length()/s;return t3.copy(h).addScaledVector(hv,d)};api.onle=onle;

  const yapay=(h,dt,t)=>{const o=api.oyuncu;h.m.visible=true;if(h.canak&&!h.olu)h.canak.rotation.y=t*1.4;
    if(h.olu){h.olu+=dt;
      if(h.tur==='ucak'){if(!h.bit){h.vel.y-=14*dt;h.pos.addScaledVector(h.vel,dt);h.don(Z,h.dus.z*dt);h.don(V(1,0,0),.35*dt);h.m.position.copy(h.pos);h.m.quaternion.copy(h.q);if((h.d2=(h.d2||0)+dt)>.03){h.d2=0;P.duman(h.pos,1.7,.07,2.8);P.ekle(h.pos.x,h.pos.y,h.pos.z,r2(4),r2(4),r2(4),.4,2.4,3,1,.5,.12,1)}if(h.pos.y<zemin(h.pos.x,h.pos.z)||h.olu>9){h.bit=1;h.m.visible=false;api.patlat(h.pos,1.6)}}else h.m.visible=false}
      else if(h.olu<40&&(h.d2=(h.d2||0)+dt)>.13&&h.pos.distanceTo(o.pos)<4500){h.d2=0;P.duman(h.pos,3.2*Math.min(h.b,2),.06,4.5,V(3,11,1));if(h.olu<16)P.ekle(h.pos.x+r2(4),h.pos.y-1,h.pos.z+r2(4),0,7,0,.7,3.5,4,1,.5,.12,1)}return}
    if(h.can<h.mc*.5&&h.tur==='ucak'&&(h.d2=(h.d2||0)+dt)>.05){h.d2=0;P.duman(h.pos,.9,.18,1.6)}
    if(o.olu||api.sessiz)return;const D=h.pos.distanceTo(o.pos);h.at-=dt;
    if(h.tur==='ucak'){ // --- it dalaşı
      h.ht-=dt;h.fz-=dt;const y=zemin(h.pos.x+h.f.x*260,h.pos.z+h.f.z*260),hed=t1;let sert=1;
      const arkada=t2.copy(o.pos).sub(h.pos).normalize().dot(h.f),pesinde=D<700&&t2.dot(o.f)>.9;
      if(h.ht<=0){h.ht=1.5+R()*2.2;h.hal=pesinde&&R()<.75?'kac':D<130?'uzak':'gel';h.kv=V(r2(1),r2(.55),r2(1)).normalize();h.ofs.set(r2(1),r2(1),r2(1)).multiplyScalar(D*.05*(1.2-h.isb))}
      if(h.hal==='gel')hed.copy(onle(h.pos,o.pos,o.vel,D<900?850:400)).add(h.ofs).sub(h.pos);else if(h.hal==='kac')hed.copy(h.f).multiplyScalar(.5).add(h.kv);else hed.copy(h.f).add(V(h.kv.x*.4,.35,h.kv.z*.4));
      hed.normalize();const pay=h.pos.y-Math.max(y,zemin(h.pos.x,h.pos.z));if(pay<130)hed.y=Math.max(hed.y,.25+(130-pay)*.012);if(h.pos.y>Math.max(1150,o.pos.y+350))hed.y=Math.min(hed.y,-.2);
      const uy=api.hedef.find(x=>x!==h&&x.tur==='ucak'&&!x.olu&&x.pos.distanceTo(h.pos)<45);if(uy)hed.addScaledVector(t2.copy(h.pos).sub(uy.pos).normalize(),.4);
      h.yonel(hed.normalize(),1);h.c.thr=D>1100?1:D<260?.45:.75;h.c.ab=D>1900||h.hal==='kac'&&h.ust2;h.adim(dt,false);
      const hz=h.hal==='gel'&&D<820&&arkada>.985;if(hz&&h.at<=0){h.sa=(h.sa||0)+1;h.at=h.sa%14?.075:1.6+R()*1.6/api.zor;const yon=t2.copy(onle(h.pos,o.pos,o.vel,900)).sub(h.pos).normalize().add(V(r2(.022),r2(.022),r2(.022)).multiplyScalar(1.5-h.isb)).normalize();api.mermi(t3.copy(h.pos).addScaledVector(h.f,7),yon.multiplyScalar(900),4.5*api.zor,true);if(h.sa%3===1)ses.cal('top2',h.pos,.7)}
      if(h.fz<=0&&D<2000&&D>450&&arkada>.93&&!api.fuze.some(f=>f.h===o)){h.fz=(h.ust2?8:14)/api.zor+R()*7;api.fuzeAt(h.pos,h.spd,h.f,o,true,{don:h.ust2?1.35:1.1,mx:360,guc:34*api.zor,om:8})}
      if(h.flr>0&&fuze.some(f=>f.h===h&&f.p.distanceTo(h.pos)<500)&&R()<dt*3){h.flr--;api.flareAt(h)}
      h.vel.copy(h.f).multiplyScalar(h.spd);h.m.position.copy(h.pos);h.m.quaternion.copy(h.q);if(h.pos.y<zemin(h.pos.x,h.pos.z)+2){api.vur(h,999,'yer')}
      if(h.c.ab&&(h.iz=(h.iz||0)+dt)>.02){h.iz=0;const p=t2.copy(h.pos).addScaledVector(h.f,-8);P.ekle(p.x,p.y,p.z,0,0,0,.12,1.2,.5,1,.5,.2,1)}return}
    if(h.git&&h.tur==='gemi'){const z=h.pos.z+h.git*dt,x=nehir(z),k=nehir(z+20)-x;h.vel.set((x-h.pos.x)/Math.max(dt,.001),0,h.git);h.pos.set(x,3,z);h.m.position.set(x,0,z);h.m.rotation.y=Math.atan2(k,20);if((h.kp=(h.kp||0)+dt)>.06){h.kp=0;P.ekle(x-Math.sin(h.m.rotation.y)*23,.6,z-23,0,1,-2,2.2,2.5,7,.75,.8,.85,0)}}else if(h.git){h.pos.addScaledVector(h.vel,dt);h.vel.set(Math.sin(h.m.rotation.y),0,Math.cos(h.m.rotation.y)).multiplyScalar(h.git);h.pos.y=(h.tur==='gemi'?0:zemin(h.pos.x,h.pos.z))+3;h.m.position.copy(h.pos);h.m.position.y-=3.1}
    const alt=o.pos.y-zemin(o.pos.x,o.pos.z);
    if(h.tur==='sam'){const Rm=h.menzil||2300;if(D<Rm&&D>350&&alt>45){h.s+=dt;if(h.s>2.2/api.zor&&h.at<=0&&fuze.filter(f=>f.h===o).length<2){h.at=(7+R()*4)/api.zor;h.s=0;const p=h.pos.clone().add(V(0,3,0));api.fuzeAt(p,120,t1.copy(o.pos).sub(p).normalize().add(V(0,.6,0)),o,true,{don:1.15,mx:390,guc:38*api.zor,om:10});for(let i=0;i<14;i++)P.duman(p,1.6,.6,2)}}else h.s=Math.max(0,h.s-dt)}
    if(h.tur==='aaa'||h.tur==='gemi'){if(D<1050&&h.at<=0){h.sa=(h.sa||0)+1;h.at=h.sa%18?.11:1.8+R()*1.2;const p=t1.copy(h.pos).add(V(0,2,0)),y=onle(p,o.pos,o.vel,620).clone().sub(p).normalize().add(V(r2(.035),r2(.035),r2(.035))).normalize();api.mermi(p,y.multiplyScalar(620),4*api.zor,true);if(h.sa%3===1)ses.cal('top2',h.pos,.6)}}};

  const dY=V(),onceki=V();
  api.guncelle=(dt,t)=>{const o=api.oyuncu;
    for(const h of hedef)yapay(h,dt,t);
    // mermiler: kare arası doğru parçasıyla isabet
    for(let i=0;i<MN;i++){const b=mer[i];if(b.t<=0)continue;b.t-=dt;onceki.copy(b.p);b.p.addScaledVector(b.v,dt);let bit=b.t<=0;
      const parca=(c,r)=>{dY.copy(b.p).sub(onceki);const L=dY.lengthSq()||1,k=clamp(t1.copy(c).sub(onceki).dot(dY)/L);return t1.copy(onceki).addScaledVector(dY,k).distanceToSquared(c)<r*r};
      if(!bit){if(b.d){if(!o.olu&&parca(o.pos,5.5)){api.vur(o,b.g,'top');P.kivilcim(o.pos,4);bit=true}}else for(const h of hedef)if(!h.olu&&parca(h.pos,h.r*(h.yer?.85:1.15))){api.isabet++;api.vur(h,b.g,'ben');P.kivilcim(b.p.lerp(h.pos,.6),5);bit=true;break}}
      if(!bit&&b.p.y<zemin(b.p.x,b.p.z)){P.toz(b.p);bit=true}
      if(bit){b.t=0;mm.setMatrixAt(i,gizli)}else mm.setMatrixAt(i,m1.compose(b.p,q1.setFromUnitVectors(Z,t1.copy(b.v).normalize()),t2.set(1,1,1)))}
    mm.instanceMatrix.needsUpdate=true;
    for(let i=fuze.length;i--;){const f=fuze[i];f.t+=dt;f.s=Math.min(f.mx,f.s+260*dt);let pat=f.t>f.om,yk=1e9;
      if(f.h&&!f.h.olu&&f.t>.18){const hv=f.h.vel||t2.set(0,0,0);t1.copy(onle(f.p,f.h.pos,hv,f.s)).sub(f.p).normalize();const a=Math.acos(clamp(t1.dot(f.d),-1,1)),w=f.don*dt;if(a>.001)f.d.lerp(t1,Math.min(1,w/a)).normalize();if(a>1.9&&f.dusman)f.h=null}
      onceki.copy(f.p);f.p.addScaledVector(f.d,f.s*dt);dY.copy(f.p).sub(onceki);const yak=c=>{const k=clamp(t1.copy(c).sub(onceki).dot(dY)/(dY.lengthSq()||1));return t1.copy(onceki).addScaledVector(dY,k).distanceTo(c)};
      if(f.dusman){if(!o.olu&&f.h===o&&(yk=yak(o.pos))<f.r){api.vur(o,f.guc,'fuze');pat=true}}else if(f.t>.15)for(const h of hedef)if(!h.olu&&yak(h.pos)<h.r+f.r*.6){f.p.copy(h.pos);api.vur(h,f.guc,'ben');alan(f.p,f.guc*.5,14,'ben');pat=true;break}
      if(!pat&&f.p.y<zemin(f.p.x,f.p.z)){pat=true;if(!f.dusman)alan(f.p,f.guc*.7,16,'ben')}
      if(pat){f.m.visible=false;fuze.splice(i,1);api.patlat(f.p,.75);continue}
      f.m.position.copy(f.p);f.m.quaternion.setFromUnitVectors(Z,f.d);f.dm+=dt;const ara=f.t<4?.014:.03;while(f.dm>ara){f.dm-=ara;const k=R();P.duman(t1.copy(f.p).addScaledVector(f.d,-2-k*f.s*ara),.75,.72,1.9)}P.ekle(f.p.x-f.d.x*2,f.p.y-f.d.y*2,f.p.z-f.d.z*2,0,0,0,.07,1.5,0,1,.7,.3,1)}
    for(let i=bomba.length;i--;){const b=bomba[i];b.v.y-=9.81*dt;b.p.addScaledVector(b.v,dt);b.m.position.copy(b.p);b.m.quaternion.setFromUnitVectors(Z,t1.copy(b.v).normalize());const y=zemin(b.p.x,b.p.z);if(b.p.y<y+.5||hedef.some(h=>h.yer&&!h.olu&&h.pos.distanceTo(b.p)<h.r*.7)){b.p.y=Math.max(b.p.y,y);b.m.visible=false;bomba.splice(i,1);api.patlat(b.p,2.1);alan(b.p,b.guc,38,'ben')}}
    for(let i=flare.length;i--;){const f=flare[i];f.t-=dt;if(f.t<=0){flare.splice(i,1);continue}f.v.multiplyScalar(1-dt*.9);f.v.y-=12*dt;f.p.addScaledVector(f.v,dt);P.ekle(f.p.x,f.p.y,f.p.z,0,0,0,.1,2.6,0,1,.75,.45,1);if(R()<dt*45)P.duman(f.p,.6,.7,1.3)}
    for(let i=sira.length;i--;){const s=sira[i];s.t-=dt;if(s.t<=0){sira.splice(i,1);api.patlat(s.p,s.s)}}
    api.sars*=Math.exp(-dt*3)};
  return api;
}
