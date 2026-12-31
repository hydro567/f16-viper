// Türk uçakları: sekiz ayrı model, sekiz ayrı sahne. Tek gök kubbe ve tek zemin gölgelendiricisi her uçakta başka ayarlanır.
import * as THREE from 'three';
import {GLTFLoader} from '../vendor/examples/jsm/loaders/GLTFLoader.js';import {mergeGeometries} from '../vendor/examples/jsm/utils/BufferGeometryUtils.js';
import {ac} from './kucuk.js';import {panelle,yerYaz,eskit,kusak} from './panel.js';import {duzen,hatDoku,yarim} from './hat.js';import {egzozla,camla} from './egzoz.js';import {pilotla} from './pilot.js';import {golgele} from './yuzey.js';import {golgeAlan} from './golge.js';import {tekerKur,tekerDon,kutu} from './teker.js';
import {flameMat,moonStar,roundel,makeJet} from './jet.js';
import {clamp,lerp,seg,smooth,keys,rng,glows,starList,canvasTex} from './util.js';

export const SIRA=['KAAN','HURJET','HURKUS','KIZILELMA','AKINCI','TB2','ANKA3','AKSUNGUR'];
// uçağa özel sitenin zaman çizelgesi (ekran boyu cinsinden): giriş, tasarım, dört görev bölümü, mühendislik, özellikler, son
// akış: giriş uçuşu -> görev uçuşu (dışarıda, kesintisiz) -> hangar: tasarım, mühendislik, özellikler, son
export const TL={gir:1.05,g0:1.05,gl:1.6};TL.g1=TL.g0+TL.gl*4;TL.kart=TL.g1;TL.muh=TL.kart+1.75;TL.ozl=TL.muh+2.8;TL.son=TL.ozl+1.3;TL.END=TL.son+.9;
const V=(x,y,z)=>new THREE.Vector3(x,y,z),C=c=>new THREE.Color(c);

// ---------------------------------------------------------------- gövde boyası (metre cinsinden çizilir)
// hat: üstten görünen panel çizgileri [x, s], iki yana aynalanır. yan: [s, z, yazı, boy(m), renk]
const BOYA={
  KAAN:{c:'#69737b',c2:'#535c64',hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,'KAAN',.62,'#cfd6da'],[16.6,1.25,'TUSAŞ',.34,'#2a3035']],ro:[4.7,14,.62],zik:1},
  HURJET:{c:'#b4babe',c2:'#969ea3',serit:['#990c1e',-.02,.10],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2.0],fs:.9,yan:[[8.2,-.42,'HÜRJET',.42,'#20262b'],[11.6,1.25,'TUSAŞ',.28,'#20262b']],ro:[3.1,8.5,.42]},
  HURKUS:{c:'#cdd0d0',c2:'#bfc3c4',serit:['#990c1e',-.12,.16],burun:['#990c1e',1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,'HÜRKUŞ',.30,'#20262b']],ro:[3.6,4.75,.36]},
  KIZILELMA:{c:'#565d63',c2:'#444a50',hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,'KIZILELMA',.36,'#d9dee0']],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},
  AKINCI:{c:'#b5bbbf',c2:'#a2aaaf',hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,'BAYRAKTAR AKINCI',.30,'#20262b']],ro:[5.2,4.7,.34]},
  TB2:{c:'#babfc2',c2:'#a8afb3',hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2.0,.06,'BAYRAKTAR TB2',.17,'#20262b']],ro:[4.6,2.72,.17]},
  ANKA3:{c:'#4c545b',c2:'#3d444a',hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},
  AKSUNGUR:{c:'#bfc3c4',c2:'#adb3b6',hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,'AKSUNGUR',.30,'#20262b'],[11.7,1.02,'TUSAŞ',.2,'#20262b']],ro:[7.6,4.95,.3]}};

const DUZ={},duzenler=k=>DUZ[k]??=duzen(k);
// panel haritasını uçağın boya atlasıyla aynı düzende yazar
const hatYap=(k,[S,L,H,zt],w)=>{const W=Math.max(S,L)+1,Hc=L+1+2*H,M={ust:[(x,s)=>[S/2+.5-x,s+.5]],yan:[(s,z)=>[s+.5,L+1+zt-z],(s,z)=>[L+.5-s,L+1+H+zt-z]]},h=[];for(const[m,p,r]of duzenler(k).hat)for(const f of M[m])h.push([p.map(q=>f(...q)),r]);return{t:hatDoku(h,W,Hc,w),w:W,h:Hc}};
function boya(name,[S,L,H,zt],w,sk){
  const b=sk?{...BOYA[name],serit:null,burun:null,...sk}:BOYA[name],W=Math.max(S,L)+1,Hc=L+1+2*H,k=w/W,R=rng(name.length*31+name.charCodeAt(0));
  return canvasTex(w,Math.round(Hc*k),g=>{
    g.scale(k,k);const top=(x,s)=>[S/2+.5-x,s+.5],left=(s,z)=>[s+.5,L+1+zt-z],right=(s,z)=>[L+.5-s,L+1+H+zt-z];
    g.fillStyle=b.c;g.fillRect(0,0,W,Hc);
    const line=(m,pts,wd=.018,a=.5)=>{g.strokeStyle=`rgba(16,20,24,${a})`;g.lineWidth=Math.max(wd,1.15/k);g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...m(...p)));g.stroke()};
    // panel ton farkları, boya dalgası, akış yönünde kir
    const HR={ust:[top],yan:[left,right]},D=duzenler(name);for(const[m,p,t]of D.pan)for(const h of HR[m]){g.fillStyle=t>0?`rgba(255,255,255,${t})`:`rgba(0,0,0,${-t})`;g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...h(...q)));g.fill()}
    for(let i=0;i<900;i++){const x=R()*W,y=R()*Hc,r=.1+R()*.8,q=g.createRadialGradient(x,y,0,x,y,r),c=R()<.5?'255,255,255':'0,0,0';q.addColorStop(0,`rgba(${c},${.015+.035*R()})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
    for(let i=0;i<420;i++){const t=R()<.6,x=R()*W,y=t?R()*L:L+1+R()*2*H,l=.2+R()*1.3,a=.04+.10*R(),d=t?0:(y<L+1+H?l:-l),q=g.createLinearGradient(x,y,x+d,t?y+l:y);q.addColorStop(0,`rgba(24,22,20,${a})`);q.addColorStop(1,'rgba(24,22,20,0)');g.fillStyle=q;t?g.fillRect(x,y,.012+R()*.04,l):g.fillRect(Math.min(x,x+d),y,l,.012+R()*.035)}
    // üst sırt koyu ton
    const q=g.createLinearGradient(S/2-.9,0,S/2+1.9,0);q.addColorStop(0,b.c2+'00');q.addColorStop(.5,b.c2);q.addColorStop(1,b.c2+'00');g.fillStyle=q;g.fillRect(S/2-.9,1.5,2.8,L);
    b.desen?.(g,W,Hc,rng(77),{S,L,H,zt,top,left,right});
    if(b.burun){g.fillStyle=b.burun[0];g.fillRect(0,0,W,.5+b.burun[1]);for(const m of[left,right]){const a=m(-1,zt),c=m(b.burun[1],zt-H);g.fillRect(Math.min(a[0],c[0]),a[1],Math.abs(a[0]-c[0]),H)}}
    if(b.serit)for(const m of[left,right]){g.fillStyle=b.serit[0];g.beginPath();[[.2,b.serit[1]],[L*.6,b.serit[1]+b.serit[2]],[L,b.serit[1]+1.1],[L,b.serit[1]+.85],[L*.6,b.serit[1]-b.serit[2]*.8],[.2,b.serit[1]-b.serit[2]*.7]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...m(...p)));g.fill()}
    // çizgiler artık panel.js ile gövdeye düz çiziliyor; dokuda yamuk görünüyordu
    // işaretler
    for(const m of[left,right]){
      if(b.fin){const[a,c]=m(...b.fin),w2=b.fs,h=w2*.66;g.save();g.translate(a,c);g.fillStyle='#a1061a';g.fillRect(-w2/2,-h/2,w2,h);moonStar(g,-w2*.05,0,w2*.18,'#fff','#a1061a');g.restore()}
      for(const[s,z,t,px,c]of b.yan){g.save();g.translate(...m(s,z));g.fillStyle=b.yazi||c;g.font=`700 100px "Arial Narrow",Arial,sans-serif`;g.scale(px/100,px/100);g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,0);g.restore()}
      if(b.elma){const[a,c]=m(b.elma[0],b.elma[1]),r=b.elma[2];g.fillStyle='#a1061a';g.beginPath();g.arc(a-r*.28,c,r*.62,0,7);g.arc(a+r*.28,c,r*.62,0,7);g.fill();g.strokeStyle='#a1061a';g.lineWidth=r*.16;g.beginPath();g.moveTo(a,c-r*.4);g.lineTo(a+r*.18,c-r*1.05);g.stroke()}
    }
    for(const s of[1,-1])roundel(g,top(s*b.ro[0],b.ro[1]),b.ro[2]);
  });
}

// ---------------------------------------------------------------- gök ve zemin
const N=`float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.26+n2(p*4.3+3.)*.14+n2(p*8.9)*.07;}`;
const SKY=`uniform vec3 uTop,uHor,uSun,uSunC;uniform float uT;vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float m=max(dot(d,uSun),0.);return c+uSunC*(pow(m,7.)*.22+pow(m,70.)*.35);}`;

export function filo(low){
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,30000);
  const U={uTop:{value:C('#123')},uHor:{value:C('#456')},uSun:{value:V(0,1,0)},uSunC:{value:C('#fff')},uT:{value:0},uCir:{value:0}};
  const dome=new THREE.Mesh(new THREE.SphereGeometry(20000,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:U,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 d;uniform float uCir;${N}${SKY}void main(){vec3 n=normalize(d),c=sky(n);if(uCir>0.&&n.y>.02){vec2 q=n.xz/(n.y+.12);float f=fb(q*vec2(1.1,2.6)+fb(q*1.7)*1.3+uT*.004);c=mix(c,uHor*1.12+uSunC*.12,smoothstep(.46,.86,f)*uCir*smoothstep(.02,.2,n.y));}
      c+=uSunC*7.*smoothstep(.99955,.9998,dot(n,uSun))*step(-.02,n.y);gl_FragColor=vec4(c,1.);}`}));dome.renderOrder=-9;S.add(dome);
  const stars=glows(starList(low?500:1100,15000,5,-.02));S.add(stars);
  const G={...U,uK:{value:0},uOff:{value:new THREE.Vector2()},uA:{value:C('#000')},uB:{value:C('#fff')},uEye:{value:V(0,0,0)},uFog:{value:.0004},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0},uHalka:{value:V(0,0,0)},uDz:{value:0}};
  const gg=new THREE.CircleGeometry(18000,64);gg.rotateX(-Math.PI/2);
  const zemin=new THREE.Mesh(gg,new THREE.ShaderMaterial({uniforms:G,vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
    fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater,uDz;uniform vec3 uHalka;${N}${SKY}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));zemin.frustumCulled=false;zemin.renderOrder=-8;S.add(zemin);
  // ufuktaki dağlar
  const dag=new THREE.Group();S.add(dag);[[5200,520,.62,0],[3600,330,.40,40]].forEach(([r,h,f,o])=>{const n=360,p=[],ix=[],R=rng(9+o),ph=Array.from({length:7},()=>R()*6.28);for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;let y=0;for(let j=0;j<7;j++)y+=Math.sin(a*(3+j*j*1.0|0)+ph[j])/(1+j*.8);const q=h*(.45+.24*y);p.push(Math.cos(a)*r,-60,Math.sin(a)*r,Math.cos(a)*r,Math.max(10,q),Math.sin(a)*r);if(i<n)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({side:2,uniforms:{...U,uA:G.uA,f:{value:f}},vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${N}${SKY}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));m.renderOrder=-7;dag.add(m)});
  // ışıklar: sayı hep aynı kalır (değişirse gölgelendiriciler yeniden derlenir)
  const sun=new THREE.DirectionalLight('#fff',3),hemi=new THREE.HemisphereLight('#9ab','#543',.6),dolgu=new THREE.DirectionalLight('#9bd',.6),nokta=new THREE.PointLight('#ff8a3c',0,70,1.7);S.add(sun,sun.target,hemi,dolgu,nokta);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160});sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;
  const golge=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.55}));golge.rotation.x=-Math.PI/2;golge.receiveShadow=true;S.add(golge);

  // ---------------------------------------------------------------- modeller
  const A={},ES={},mats=new Set(),BEA=[],FORM=[],api={scene:S,camera:cam,ready:false,fade:0,mode:0,hud:'',sah:'',kilit:0,uzak:0};
  const temiz=s=>s.replace(/\.?\d{3}$/,''),X1=V(1,0,0),_q=new THREE.Quaternion();
  // her uçak bir paket: düğümler adla bulunur, ilk duruşları saklanır (sahne değişince geri döner)
  // ana tekerlerin yere değdiği yer: h gövde ekseninin yerden yüksekliği, z aksın yeri, r yarıçap
  const yerOlc=a=>{const o=a.tk.find(o=>o.parent.name.startsWith('GearM'));if(!o)return null;const r=o.userData.r,p=o.position.clone().add(o.parent.position);return{h:r-p.y,z:p.z,r}};
  // burun b kadar kalkınca ana tekerler yerde kalsın diye gövdenin duracağı yükseklik
  const yerY=(a,b,h=0)=>{const T=a.yer,k=1-seg(h,0,3);return h+T.h+((T.h-T.r)*Math.cos(b)+T.r-T.z*Math.sin(b)-T.h)*k};
  const paket=r=>{const a={g:new THREE.Group(),n:{},prop:[],disc:[],tk:[],r};r.traverse(o=>{const k=temiz(o.name);a.n[k]??=o;if(/^Prop[LR]?$/.test(k))a.prop.push(o);if(/Disc/.test(o.name)&&o.isMesh)a.disc.push(o);if(/^Teker/.test(o.name))a.tk.push(o);o.userData.p0=o.position.clone();o.userData.q0=o.quaternion.clone();o.userData.v0=o.visible});a.g.add(r);a.g.visible=false;a.yer=yerOlc(a);return a};
  const sifirla=a=>a.r.traverse(o=>{const d=o.userData;if(!d.p0)return;o.position.copy(d.p0);o.quaternion.copy(d.q0);o.visible=d.v0});
  const ALEV={KAAN:[[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7],HURJET:[[[0,0,-6.1]],.35,5],KIZILELMA:[[[0,.02,-6.4]],.38,5.5]};
  const alev=a=>{const f=ALEV[a.r.name];if(!f)return;a.fm=flameMat();a.alev=[];for(const[x,y,z]of f[0])for(const[q,l]of[[1,1],[.62,.66]]){const g=new THREE.CylinderGeometry(f[1]*q,f[1]*.22*q,f[2]*l,28,20,true);g.translate(0,-f[2]*l/2,0);const m=new THREE.Mesh(g,a.fm);m.rotation.x=Math.PI/2;m.position.set(x,y,z);m.renderOrder=5;a.g.add(m);a.alev.push(m)}};
  // kopya: aynı geometri ve boya, ayrı düğümler (kol uçuşu ve "Sen uçur" için)
  const kopyala=k=>{const c=paket(A[k].r.clone(true)),o2=[];c.r.traverse(o=>o2.push(o));let i=0;A[k].r.traverse(o=>{const d=o2[i++].userData;d.p0=o.userData.p0.clone();d.q0=o.userData.q0.clone();d.v0=o.userData.v0});sifirla(c);alev(c);api.prep(SIRA.indexOf(k));return c};
  const es=k=>{if(!ES[k]){ES[k]=kopyala(k);S.add(ES[k].g)}ES[k].g.visible=true;takim(ES[k],1);return ES[k]};
  api.load=new GLTFLoader().loadAsync('assets/filo.glb?v=e32a0001').then(gl=>{const root=gl.scene;ac(root);
    root.traverse(o=>{if(!o.isMesh)return;const m=o.material;o.castShadow=o.receiveShadow=true;mats.add(m);if(m.userData.e===undefined)m.userData.e=1;
      if(m.name==='Glass'){o.castShadow=false;o.renderOrder=3;m.transparent=true;camla(m)}
      if(m.name==='Disc'){o.castShadow=o.receiveShadow=false;o.renderOrder=4;m.transparent=true;m.depthWrite=false;m.side=THREE.DoubleSide;m.opacity=.13}
      if(/^Nozzle/.test(m.name))m.side=THREE.DoubleSide;if(m.name==='Dark'||m.name==='Cockpit'||m.name==='Tub')m.side=THREE.DoubleSide;if(/^Nav|Beacon|Form/.test(m.name))o.castShadow=false});
    for(const m of mats){if(/^Body_/.test(m.name))panelle(m);else if(/^(Missile|Store|White|Gear)$/.test(m.name))eskit(m);if(!/Glass|Disc|Nav|Beacon|Form|Burner|Window/.test(m.name))golgele(m);if(/Missile|Store|White|Gear/.test(m.name))m.color.multiplyScalar(m.name==='Missile'?.52:.58);if(m.name==='Beacon')BEA.push(m);if(m.name==='Form')FORM.push(m)}
    [...root.children].forEach(r=>{if(r.userData.a)yerYaz(r,r.userData.a[4],yarim(r.name),r.userData.a[1]*.66);kusak(r);egzozla(r);tekerKur(r,null,1);pilotla(r);const a=A[r.name]=paket(r);S.add(a.g);alev(a)});
    gemiYazi();api.ready=true;return api});
  // oyun: kaplama değiştir (sk yoksa fabrika boyası)
  api.kapla=(k,sk)=>{api.prep(SIRA.indexOf(k));const a=A[k],e=a.kap;const x=sk?boya(k,a.r.userData.a,low?1024:2048,sk):a.tex;x.flipY=false;a.r.traverse(o=>{if(o.isMesh&&/^Body/.test(o.material.name)){o.material.map=x;o.material.roughness=sk?.pr??.58;o.material.metalness=sk?.mt??0}});if(e&&e!==a.tex)e.dispose();a.kap=x};
  api.kaynak=k=>A[k];
  api.prep=i=>{const k=SIRA[i],a=A[k];if(a.tex)return;a.tex=boya(k,a.r.userData.a,low?1024:2048);a.tex.flipY=false;const hd=hatYap(k,a.r.userData.a,low?1024:2048),zk=/KAAN|KIZIL|ANKA/.test(k)?1:0;a.r.traverse(o=>{if(o.isMesh&&/^Body/.test(o.material.name)){o.material.map=a.tex;const u=o.material.userData.hat;if(u){u.tHat.value=hd.t;u.uHat.value=[hd.w,hd.h,zk];const[S,L,H,zt]=a.r.userData.a;u.uAt.value=[S/2+.5,.5,L+1+zt,L+.5];u.uAl.value=[L+1+H+zt,0,-1,0]}o.material.color.setScalar(.60);o.material.roughness=.58;o.material.metalness=0;o.material.needsUpdate=true}})};
  function gemiYazi(){const d=canvasTex(512,low?2048:3696,(g,w,h)=>{const k=w/32,R=rng(3);g.scale(k,h/231);g.fillStyle='#33373b';g.fillRect(0,0,32,231);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'170,175,180'},${.03+.06*R()})`;g.fillRect(R()*32,R()*231,.2+R()*2,.2+R()*3)}
      g.fillStyle='rgba(235,235,225,.85)';g.fillRect(1.2,0,.18,231);g.fillRect(17,44,.18,180);for(let s=2;s<215;s+=6)g.fillRect(8-.15,s,.3,3.6);g.strokeStyle='rgba(235,235,225,.8)';g.lineWidth=.22;for(const s of[66,92,118,144,170,196]){g.beginPath();g.ellipse(8,s,4.2,4.2,0,0,7);g.stroke();g.font='700 3px Arial';g.fillText(String((s-40)/26|0),11.6,s+5)}
      g.save();g.translate(22.5,18);g.rotate(Math.PI);g.font='700 7px "Arial Narrow",Arial';g.textAlign='center';g.fillText('L400',0,0);g.restore()});d.flipY=false;
    A.ANADOLU.r.traverse(o=>{if(o.isMesh&&o.material.name==='ShipDeck'){o.material.map=d;o.material.color.set('#fff');o.material.needsUpdate=true}});A.ANADOLU.g.position.y=20}

  // "Sen uçur" için ayrı kopya: uçuş sahnesine eklenir, kanatçıklar ve pervaneler oradan sürülür
  api.ucak=k=>{const c=kopyala(k);c.g.visible=true;c.g.rotation.order='YXZ';const g=c.g;let gor=true;
    g.burn=(p,t)=>{if(c.fm){c.fm.uniforms.uP.value=p;c.fm.uniforms.uT.value=t;c.alev.forEach(m=>m.visible=gor&&p>.01)}c.prop.forEach((o,i)=>o.rotation.z=(i?-1:1)*t*30);c.disc.forEach(d=>d.visible=gor)};
    g.show=b=>{gor=b;c.r.visible=b;if(c.alev)c.alev.forEach(m=>m.visible=b&&m.visible)};g.kontrol=(ail,el,fl=0)=>kum(c,ail,fl,el,ail*.4);g.takim=v=>takim(c,v);g.don=y=>tekerDon(c.tk,y);g.kanopi=v=>kanopi(c,v);g.n=c.n;g.ic=v=>{if(c.n.Canopy)c.n.Canopy.visible=!v};takim(c,1);return g};

  // ---------------------------------------------------------------- hareketli parçalar
  const rx=(o,v)=>{if(o)o.quaternion.copy(o.userData.q0).multiply(_q.setFromAxisAngle(X1,v))};
  // kanatçık (+ sol kanadı kaldırır), flap (aşağı), irtifa dümeni (+ burnu kaldırır), istikamet dümeni
  const kum=(a,ail,flap,el,rud)=>{const n=a.n;if(n.AilL){rx(n.AilL,ail);rx(n.AilR,-ail)}else if(n.ElevL&&!n.StabL&&a.r.name==='ANKA3'){rx(n.ElevL,el+ail);rx(n.ElevR,el-ail);return}
    rx(n.FlapL,-flap);rx(n.FlapR,-flap);for(const k of['StabL','StabR','ElevL','ElevR','Elev'])rx(n[k],el);rx(n.CanardL,-el*.8);rx(n.CanardR,-el*.8);for(const k of['Rud','RudL','RudR'])rx(n[k],rud)};
  // takım toplanırken bacak döner, yuvasına çekilir ve kapakla birlikte yassılır; gövdeden taşmadan kaybolur. TB2'nin takımı sabittir
  const YUVA={KAAN:[1,.5,.25],HURJET:[1,.42,.2],HURKUS:[1,.42,.0],KIZILELMA:[1,.45,.22],AKINCI:[-1,.55,.1],ANKA3:[1,.4,.2],AKSUNGUR:[-1,.5,.1]};
  const takim=(a,g)=>{const y=YUVA[a.r.name];if(!y)return;const n=a.n,geri=a.r.name==='AKINCI'||a.r.name==='AKSUNGUR',k=smooth(seg(g,.3,.95)),
      cek=(o,yuk,sx,sy,sz)=>{o.position.copy(o.userData.p0);o.position.y+=yuk*k;o.scale.set(lerp(1,sx,k),lerp(1,sy,k),lerp(1,sz,k));o.visible=g<.98};
    if(n.GearN0){rx(n.GearN0,y[0]*g*1.57);cek(n.GearN0,y[1],.8,.75,.3)}
    for(const[ad,s]of[['GearM0',1],['GearM1',-1]]){const o=n[ad];if(!o)continue;if(geri){rx(o,g*1.57);cek(o,y[2],.6,.32,.3)}else{o.quaternion.copy(o.userData.q0);o.rotateZ(-s*g*1.57);cek(o,y[2],.3,.8,.8)}}};
  const kanopi=(a,k)=>rx(a.n.Canopy,k*(a.r.name==='HURKUS'?-1.25:-.62));
  const kapak=(a,k)=>{a.n.DoorL.rotation.z=k*1.75;a.n.DoorR.rotation.z=-k*1.75};
  const don=(a,hiz,t)=>{a.prop.forEach((o,i)=>o.rotation.z=(i?-1:1)*t*hiz);a.disc.forEach(d=>{d.visible=hiz>8;d.material.opacity=.13})};
  const pervane=(a,h,dt)=>{a.aci=(a.aci||0)+dt*h*34;a.prop.forEach((o,i)=>o.rotation.z=(i?-1:1)*a.aci);a.disc.forEach(d=>{d.visible=h>.35;d.material.opacity=.13*Math.min(1,h)})};
  const yan=(a,p,t)=>{const u=a.fm.uniforms;u.uP.value=p;u.uT.value=t;a.alev.forEach(m=>m.visible=p>.01);for(const k of['Burner','BurnerL'])if(a.n[k]){a.n[k].material.emissive.set('#ff5a14');a.n[k].material.emissiveIntensity=.3+p*5}};
  // kanat ve kuyruk yüzeyleri gövdenin dönüşünden kendiliğinden hesaplanır
  const oto=(a,dt)=>{const e=a.g.rotation;if(a.rz!==undefined&&dt>0){a.vr=lerp(a.vr,(e.z-a.rz)/dt,.12);a.vp=lerp(a.vp,(e.x-a.rx)/dt,.12)}else a.vr=a.vp=0;a.rz=e.z;a.rx=e.x;
    kum(a,clamp(-a.vr*.55,-.38,.38)+(a.ail||0),a.flap||0,clamp(-a.vp*1.1,-.32,.32)+(a.el||0),(a.rud||0)+clamp(a.vr*.12,-.15,.15))};

  // ---------------------------------------------------------------- sahne parçaları
  const tv=V(0,0,0),nv=V(0,0,0),zv=V(0,0,0),pv=V(0,0,0),mx=new THREE.Matrix4(),wv=V(0,0,0),hpx=()=>innerHeight*(cam.userData.pr||1)*.5/Math.tan(cam.fov*Math.PI/360);
  // HÜRJET dumanı: kapalı yol üzerinde sabit parçacıklar, uçağın geçtiği yerde belirip dağılır
  const yol=(a,o)=>o.set(58*Math.cos(a),26*Math.sin(2*a),9*Math.sin(a)),yolT=(a,o)=>o.set(-58*Math.sin(a),52*Math.cos(2*a),9*Math.cos(a)).normalize();
  const cerceve=a=>{yolT(a,tv);const c=Math.cos(a);nv.set(-tv.y,tv.x,0).multiplyScalar(c*1.6).add(zv.set(0,0,Math.pow(Math.abs(Math.sin(a)),2)*.95+.05)).addScaledVector(tv,-nv.dot(tv)).normalize();wv.crossVectors(nv,tv).normalize();return mx.makeBasis(wv,nv,tv)};
  const sekizF=a=>{cerceve(a);yol(a,pv)},TR=70,taklaF=a=>{const c=Math.cos(a),s=Math.sin(a);pv.set(0,TR*(1-c),TR*s);tv.set(0,s,c);nv.set(0,c,-s);wv.crossVectors(nv,tv);mx.makeBasis(wv,nv,tv)};
  const dm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:`attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}`,
    fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}`});
  const dumanYap=(f,DN)=>{const dp=[],dc=[],da=[],dr=rng(4);for(let j=0;j<3;j++)for(let i=0;i<DN;i++){const a=i/DN*Math.PI*2;f(a);pv.addScaledVector(wv,[2.6,0,-2.6][j]).addScaledVector(tv,-7);dp.push(pv.x+(dr()-.5)*.5,pv.y+(dr()-.5)*.5,pv.z+(dr()-.5)*.5);dc.push(...(j===1?[.93,.94,.96]:[.80,.035,.06]));da.push(a,dr())}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));g.setAttribute('color',new THREE.Float32BufferAttribute(dc,3));g.setAttribute('a',new THREE.Float32BufferAttribute(da,2));const p=new THREE.Points(g,dm.clone());p.frustumCulled=false;p.renderOrder=2;p.visible=false;S.add(p);return p};
  const duman=dumanYap(sekizF,low?700:1500),takla=dumanYap(taklaF,low?500:1000);
  const dumanAc=(d,u)=>{d.visible=true;d.material.uniforms.uA.value=u%(Math.PI*2)+Math.PI*2;d.material.uniforms.uH.value=hpx()};
  // AKINCI radar yelpazesi
  const yel=new THREE.Mesh(new THREE.CircleGeometry(60,60,Math.PI/2-.95,1.9),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{uT:U.uT,uI:{value:1}},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}`}));yel.rotation.x=Math.PI/2;S.add(yel);
  // ANKA-3 radar dalgaları: gelen mavi, yana saçılan turuncu
  const dal=new THREE.Mesh(new THREE.PlaneGeometry(260,260),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT,uI:{value:0}},vertexShader:`varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));dal.rotation.x=-Math.PI/2;dal.position.y=-1.1;S.add(dal);
  // atış alanı: boş konteyner hedef ve çalılar
  const alan=new THREE.Group();S.add(alan);const hm=new THREE.MeshStandardMaterial({color:'#b9bcb8',roughness:.8,emissive:'#8a8a86',emissiveIntensity:.8}),hedef=new THREE.Group();alan.add(hedef);
  [[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(b=>{const m=new THREE.Mesh(new THREE.BoxGeometry(b[0],b[1],b[2]),hm);m.position.set(b[3],b[4],b[5]);m.castShadow=m.receiveShadow=true;hedef.add(m)});
  const cr=rng(12),cali=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#3b4426',roughness:1}),low?160:320);for(let i=0;i<cali.count;i++){const a=cr()*6.28,r=66+cr()*150,s=.7+cr()*1.9;cali.setMatrixAt(i,mx.makeScale(s*1.2,s,s*1.2).setPosition(Math.cos(a)*r,s*.5,Math.sin(a)*r))}cali.castShadow=true;cali.frustumCulled=false;alan.add(cali);
  // patlama ve su sıçraması: kameraya dönük düzlem
  const patM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0},uSu:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float k,uSu;${N}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6)*(1.-uSu);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);c=mix(c,vec3(.86,.9,.94)*(.7+.25*f),uSu);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`});
  const patlar=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),patM.clone());m.renderOrder=6;m.visible=false;S.add(m);return m});
  const pat=(i,P,k,sc,su=0)=>{const m=patlar[i];m.visible=k>0&&k<1;if(!m.visible)return;const u=m.material.uniforms;u.k.value=k;u.uSu.value=su;const s=lerp(sc*.22,sc,Math.sqrt(k));m.scale.set(s,s,1);m.position.copy(P);m.position.y+=s*.36};
  // iz: iki nokta arasında dağılan duman (roket, füze, kanat ucu buharı, su serpintisi)
  const IZN=240,izG=new THREE.BufferGeometry();{const p=new Float32Array(IZN*3),u=new Float32Array(IZN),r=new Float32Array(IZN*3),R=rng(77);for(let i=0;i<IZN;i++){u[i]=i/(IZN-1);r[i*3]=R();r[i*3+1]=R();r[i*3+2]=R()}izG.setAttribute('position',new THREE.BufferAttribute(p,3));izG.setAttribute('u',new THREE.BufferAttribute(u,1));izG.setAttribute('r',new THREE.BufferAttribute(r,3))}
  const izM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{A:{value:V(0,0,0)},B:{value:V(0,0,1)},uC:{value:C('#fff')},uW:{value:1},uS:{value:2},uAl:{value:.5},uH:{value:800}},
    vertexShader:`attribute float u;attribute vec3 r;uniform vec3 A,B;uniform float uW,uS,uH;varying float v;void main(){float o=1.-u;vec3 q=mix(A,B,u)+(r-.5)*uS*(.12+o*o*1.8)+vec3(0.,o*o*uS*.25,0.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;v=u;gl_PointSize=clamp(uW*(.6+o*2.4)*uH/-m.z,1.,260.);}`,
    fragmentShader:`uniform vec3 uC;uniform float uAl;varying float v;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*uAl*smoothstep(0.,.35,v)*(.4+.6*v);if(a<.004)discard;gl_FragColor=vec4(uC*(1.05-.2*gl_PointCoord.y),a);}`});
  const izler=[0,1,2,3].map(()=>{const p=new THREE.Points(izG,izM.clone());p.frustumCulled=false;p.visible=false;p.renderOrder=2;S.add(p);return p});
  const iz=(i,a,b,c='#fff',w=1,s=2,al=.5)=>{const p=izler[i];p.visible=al>.005;const u=p.material.uniforms;u.A.value.copy(a);u.B.value.copy(b);u.uC.value.set(c);u.uW.value=w;u.uS.value=s;u.uAl.value=al;u.uH.value=hpx()};
  // ses duvarındaki buhar konisi
  const koni=new THREE.Mesh(new THREE.CylinderGeometry(1.1,3.7,7.5,56,8,true).rotateX(Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{uK:{value:0},uT:U.uT},vertexShader:`varying vec2 q;varying vec3 n,vv;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying vec2 q;varying vec3 n,vv;uniform float uK,uT;${N}void main(){float f=fb(vec2(q.x*16.,q.y*3.-uT*7.));float e=pow(1.-abs(dot(n,vv)),1.4);float a=uK*smoothstep(0.,.3,q.y)*smoothstep(1.,.55,q.y)*(.3+.7*f)*(.35+e);gl_FragColor=vec4(vec3(.96,.97,1.),a*.8);}`}));koni.renderOrder=4;koni.visible=false;S.add(koni);
  // hedef tekne ve sonar şamandırası
  const tekne=new THREE.Group();{const m=new THREE.MeshStandardMaterial({color:'#8d959b',roughness:.6}),d=new THREE.MeshStandardMaterial({color:'#2d3237',roughness:.7}),b=(w,h,l,x,y,z,mm=m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),mm);o.position.set(x,y,z);o.castShadow=true;tekne.add(o)};
    b(5,2.4,20,0,.5,-1);b(3.6,2.2,6,0,2.8,-3);b(3.8,.35,6.4,0,4,-3,d);b(.25,4.5,.25,0,6,-3.6,d);b(2.4,.2,.2,0,7.6,-3.6,d);const p=new THREE.Mesh(new THREE.ConeGeometry(3.5,6,4).rotateY(Math.PI/4).rotateX(Math.PI/2),m);p.scale.set(.72,.48,1);p.position.set(0,.6,12);tekne.add(p)}S.add(tekne);tekne.visible=false;
  const sono=new THREE.Group();{sono.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.9,12),new THREE.MeshStandardMaterial({color:'#c9c19a',roughness:.6})));const p=new THREE.Mesh(new THREE.ConeGeometry(1.4,.8,16,1,true),new THREE.MeshStandardMaterial({color:'#e8742c',roughness:.8,side:2}));p.position.y=3.4;sono.add(p);sono.add(new THREE.Mesh(new THREE.CylinderGeometry(.01,1.2,3,8,1,true),new THREE.MeshBasicMaterial({color:'#ddd',wireframe:true})).translateY(1.6))}S.add(sono);sono.visible=false;

  // ---------------------------------------------------------------- ışık ve gök ayarları
  // gök rengi (üst, ufuk), güneş yönü/rengi/gücü, zemin türü (1 deniz, 2 bulut, 3 kara) ve iki rengi, yüksekliği, sis, yıldız, ortam yansıması
  const AYAR={
    KAAN:{t:'#12275c',h:'#d08a68',s:[.80,.13,.50],sc:'#ffc394',i:4.2,z:2,a:'#2a3566',b:'#f3ab8c',y:-420,f:.00009,st:.5,e:.95,hm:1.5,cir:.3},
    HURJET:{t:'#0f4c9e',h:'#8fc0e6',s:[.45,.62,.64],sc:'#fff4dc',i:4,z:3,a:'#4d5b2d',b:'#a89a5e',y:-320,f:.00022,st:0,e:.8,hm:1.3,cir:.55,dag:1},
    HURKUS:{t:'#3d6ca8',h:'#f3c08a',s:[.80,.20,.42],sc:'#ffd29a',i:4.2,z:3,a:'#39451f',b:'#8d8a4a',y:0,f:.0003,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},
    KIZILELMA:{t:'#2a4a78',h:'#e8a878',s:[.74,.22,.50],sc:'#ffc896',i:4.6,z:1,a:'#04222f',b:'#e9ddd0',y:0,f:.00022,st:0,e:.9,hm:1.4,cir:.7,gemi:1},
    AKINCI:{t:'#061a44',h:'#7fb2de',s:[.55,.45,-.55],sc:'#fff2dc',i:4.2,z:2,a:'#5f7da6',b:'#f4f3ee',y:-900,f:.00009,st:.25,e:.7,hm:1.1,cir:0},
    TB2:{t:'#4a7fb5',h:'#d8c9a8',s:[-.5,.5,.5],sc:'#ffeac4',i:3.8,z:3,a:'#5a5a30',b:'#b59f68',y:-700,f:.00022,st:0,e:.7,hm:1.2,cir:.5},
    ANKA3:{t:'#03060d',h:'#16263d',s:[.5,.55,-.6],sc:'#8fb0e8',i:2.8,z:2,a:'#04070f',b:'#1c2a42',y:-500,f:.00018,st:1,e:.6,hm:.9,cir:0},
    AKSUNGUR:{t:'#205a9c',h:'#b8d4e6',s:[0,1,0],sc:'#fff',i:3,z:1,a:'#052a3c',b:'#e8eef0',y:-260,f:.0002,st:0,e:.6,hm:1,cir:.5}};
  const SAFAK={t:'#1d3566',h:'#e9a173',s:[.75,.10,-.62],sc:'#ffb37a',i:3.6,z:3,a:'#3a4220',b:'#8a7f4a',y:0,f:.0003,st:.12,e:.7,hm:.9,cir:.5,pist:1,dag:1},
    OGLE={t:'#2f68ac',h:'#bcd6ec',s:[.5,.6,.5],sc:'#fff3df',i:4,z:3,a:'#45522a',b:'#9c925a',y:0,f:.0003,st:0,e:.75,hm:1.25,cir:.5,pist:1,dag:1},
    AKSAM={t:'#22305e',h:'#f08a4e',s:[-.8,.08,.5],sc:'#ff9a58',i:3,z:3,a:'#2f3a1c',b:'#7d6f40',y:0,f:.00035,st:.25,e:.6,hm:.8,cir:.6,pist:1,dag:1},
    DENIZ={t:'#1e5a9e',h:'#b7d3ea',s:[.4,.7,.5],sc:'#fff6e8',i:4,z:1,a:'#063247',b:'#eef3f5',y:-260,f:.0002,st:0,e:.8,hm:1.2,cir:.5},
    GECE={t:'#02050f',h:'#10203d',s:[-.4,.35,.6],sc:'#a9c0ff',i:1.5,z:2,a:'#0b1426',b:'#41557a',y:-800,f:.00012,st:1,e:.35,hm:.55,cir:0};
  const gun=[[-.35,'#02040c','#0a1426','#7f9fd8',.9,1],[-.08,'#0b1636','#3a2c48','#ff8a5a',1,.7],[.04,'#24407a','#f08a4e','#ff9a58',2.6,.15],[.22,'#2f68ac','#f0c79a','#ffd9a8',3.8,0],[.6,'#1a56a6','#a9cde8','#fff4e2',4.2,0]];
  let son='',offX=0,offZ=0,lastT=0,gece=0,genis=0;const c0=C(),c1=C(),yon=V(0,0,0);
  const kur=(k,ov)=>{const a={...AYAR[k],...ov};U.uTop.value.set(a.t);U.uHor.value.set(a.h);U.uSunC.value.set(a.sc);sun.color.set(a.sc);sun.intensity=a.i;yon.set(...a.s).normalize();U.uCir.value=a.cir;G.uK.value=a.z;G.uA.value.set(a.a);G.uB.value.set(a.b);G.uFog.value=a.f;zemin.position.y=a.y;stars.material.uniforms.uI.value=a.st;stars.visible=a.st>0;hemi.intensity=a.hm;hemi.color.set(a.t).lerp(C('#fff'),.35);hemi.groundColor.set(a.b).multiplyScalar(.55);dolgu.intensity=.55;dolgu.position.set(-a.s[0],.35,-a.s[2]);dolgu.color.set(a.h);G.uPist.value=a.pist||0;G.uGemi.value=a.gemi||0;G.uAtis.value=0;G.uKrater.value=0;G.uHalka.value.set(0,0,0);G.uDz.value=0;dag.visible=!!a.dag;dag.position.y=a.y;golge.visible=!!a.pist;golge.position.y=.02;gece=a.st>.6;dome.visible=zemin.visible=true;S.background=null;yer.visible=yapi.visible=tavan.visible=f16.visible=false;bulut.visible=true;golge.material.opacity=.55;
    for(const n of[...SIRA,'ANADOLU'])A[n].g.visible=n===k||(n==='ANADOLU'&&!!a.gemi);for(const n in ES)ES[n].g.visible=false;for(const o of[duman,takla,yel,dal,alan,koni,tekne,sono,...patlar,...izler])o.visible=false;nokta.intensity=0;nokta.color.set('#ff8a3c');for(const m of mats)m.envMapIntensity=m.userData.e*a.e;offX=offZ=0;genis=0;
    const p=A[k];sifirla(p);p.uu=p.rz=undefined;p.ail=p.flap=p.el=p.rud=0;p.g.position.set(0,0,0);p.g.rotation.set(0,0,0,'YXZ');takim(p,1);if(p.alev)yan(p,0,0)};
  const bak=(x,y,z,tx,ty,tz,fov)=>{cam.up.set(0,1,0);cam.position.set(x,Math.max(y,zemin.position.y+.7),z);cam.lookAt(tx,ty,tz);cam.fov=fov};
  const kut=(yaw,pit,d,tx=0,ty=0,tz=0,fov=32)=>bak(tx+Math.sin(yaw)*Math.cos(pit)*d,ty+Math.sin(pit)*d,tz+Math.cos(yaw)*Math.cos(pit)*d,tx,ty,tz,fov);
  const tep=(u,a,b)=>Math.sin(Math.PI*seg(u,a,b)),kx=(u,k)=>keys(u,k);
  // pistten kalkış ve piste iniş: gövde ana tekerlekler üstünde döner, zemin kaydırılır
  const kalkis=(a,u,t,dt,o)=>{const k=seg(u,o.k0,o.k1),v=o.vr*(Math.pow(k,1.15)+Math.max(0,u-o.k1)*.8);offZ+=dt*v+Math.max(0,u-(a.uu??u))*o.L*(u>o.k0?1:0);a.uu=u;
    const h=Math.pow(seg(u,o.k1,1),1.5)*o.h,b=smooth(seg(u,o.k1-.07,o.k1+.03))*o.b*(1-.35*seg(u,.85,1));
    a.g.position.set(0,yerY(a,b,h)+(h<.05&&k>0?Math.sin(t*31)*.006:0),0);a.g.rotation.set(-b,0,.03*Math.sin(t*.8)*seg(h,2,20),'YXZ');
    takim(a,smooth(seg(u,o.k1+.1,o.k1+.25)));a.flap=(o.fl??.3)*(1-smooth(seg(u,o.k1+.2,o.k1+.35)));return{v,h}};
  const inis=(a,u,t,dt,o)=>{const T=o.td,d=seg(u,0,T),h=o.H*Math.pow(1-d,1.4),v=u<T?o.va:o.va*(1-smooth(seg(u,T,T+.36)));offZ+=dt*v+Math.max(0,u-(a.uu??u))*o.L*(v/o.va);a.uu=u;
    const b=u<T?lerp(.02,o.b,smooth(seg(u,T-.14,T))):o.b*(1-smooth(seg(u,T+.03,T+.13)));
    a.g.position.set(0,yerY(a,b,h),0);a.g.rotation.set(-b,0,.05*Math.sin(t*.9)*(1-d),'YXZ');takim(a,1-smooth(seg(u,0,.12)));a.flap=.45*(1-smooth(seg(u,.88,1)));
    nokta.color.set('#fff3dc');nokta.position.set(0,a.yer.h+h-.6,o.on);nokta.intensity=u<T+.25?70:0;
    const s=.5*tep(u,T-.005,T+.14);for(const[i,x]of[[0,o.gx],[1,-o.gx]])iz(i,zv.set(x,.4,a.yer.z-9),pv.set(x,.3,a.yer.z),'#cfcfcf',1.1,1.6,s);return{v,h,yer:u>=T}};
  const kmh=v=>Math.round(v*3.6)+' km/sa';

  // ---------------------------------------------------------------- her uçağa dört bölüm
  const TB2=(a,q,t,m,dt)=>{const ic=q>.40&&q<.86;api.mode=ic?3:0;api.kilit=ic?.35+.65*smooth(seg(q,.46,.54)):0;a.g.visible=!ic;alan.visible=ic;api.uzak=Math.max(1-Math.abs(q-.40)/.025,1-Math.abs(q-.86)/.025,0);zemin.position.y=ic?0:-700;G.uAtis.value=ic?1:0;G.uFog.value=ic?.00012:.00022;
    if(!ic){offZ+=dt*36;don(a,30,t);a.g.position.set(0,Math.sin(t*.6)*.12,0);a.g.rotation.set(-.03,0,-.12+.05*Math.sin(t*.4),'YXZ');a.n.Goz.rotation.y=.4*Math.sin(t*.7);
      if(q<.5)kut(kx(q,[[0,1.0],[.25,.2],[.40,.12]]),kx(q,[[0,.22],[.25,-.08],[.40,-.16]]),kx(q,[[0,13.5],[.25,9],[.36,3.4],[.40,1.0]])*(q<.34?m:1),0,kx(q,[[0,.1],[.3,-.1],[.38,-.46]]),kx(q,[[0,0],[.28,.6],[.38,1.95]]),34);
      else kut(2.6+.2*seg(q,.86,1),.2,12.5*m,0,.1,0,34);return q<.3?'Burnun altındaki kamera dönüyor':'Kamera görüntüsüne geçiliyor'}
    offX=offZ=0;const h=.06*t+q*1.2,f=seg(q,.64,.84),im=f>0;kut(h,.62,430,0,1.5,0,lerp(13,7,smooth(seg(q,.42,.56)))*(m>1?1.5:1));cam.position.x+=Math.sin(t*2.3)*.25;cam.position.y+=Math.sin(t*3.1)*.2;hedef.visible=!im;G.uKrater.value=smooth(seg(f,0,.25));pat(0,zv.set(0,0,0),f,62);api.parla=im?Math.max(0,1-f/.09):0;
    return im?'İsabet':q>.54?'Lazerle işaretlendi':'Hedef aranıyor'};
  let girU=0,girI=9;const girA=()=>smooth(clamp(girI/1.2)),yak=(a,b)=>lerp(a,b,girA());
  const GIRIS={
    KAAN:['Gece pisti',{...AKSAM,t:'#0a1230',h:'#c2603a',sc:'#ff8a50',i:1.6,st:.5,hm:.45},(a,u,t,m,dt)=>{takim(a,0);a.g.position.set(0,a.yer.h,0);kanopi(a,0);const g=.55+.2*Math.sin(t*1.7)*Math.sin(t*.9);yan(a,g*.6,t);
      nokta.color.set('#ff7a30');nokta.position.set(0,2.6,-12);nokta.intensity=90+60*g;
      kut(yak(3.05,2.55)-1.6*smooth(u)+.04*Math.sin(t*.13),yak(.02,.05)+.06*u,yak(24,34)*m+10*u,0,2.6+3.5*(1-u),-2*u,yak(46,34));return''}],
    HURJET:['Şafak geçişi',SAFAK,(a,u,t,m,dt)=>{offZ+=dt*120;a.g.position.set(0,40+Math.sin(t*.6)*.3,0);a.g.rotation.set(-.03,0,-.35+.05*Math.sin(t*.5),'YXZ');yan(a,.45,t);
      kut(yak(.25,.55)+1.1*u+.03*Math.sin(t*.17),yak(-.05,.04),yak(22,30)*m,0,41.5+2*(1-u),0,yak(44,32));return''}],
    HURKUS:['Pervane',SAFAK,(a,u,t,m,dt)=>{takim(a,0);a.g.position.set(0,a.yer.h,0);kanopi(a,1);pervane(a,yak(.15,1),dt);
      kut(yak(.05,.35)+1.7*u+.03*Math.sin(t*.2),yak(.04,.08),yak(10,15)*m+4*u,0,1.9+1.5*(1-u),yak(2.5,0),yak(48,34));return''}],
    KIZILELMA:['Deniz üstü',{gemi:0},(a,u,t,m,dt)=>{offZ+=dt*260;a.g.position.set(0,14+Math.sin(t*.7)*.25,0);a.g.rotation.set(-.02,0,.06*Math.sin(t*.45),'YXZ');yan(a,.5,t);
      kut(yak(-.15,.35)+2.2*u,yak(-.06,.02)+.05*u,yak(22,30)*m+6*u,0,15+2*(1-u),0,yak(46,32));return''}],
    AKINCI:['Bulutların üstü',{...AYAR.AKINCI,s:[-.85,.06,-.5],sc:'#ffa060',h:'#f0a878',t:'#1a2a5c',i:3},(a,u,t,m,dt)=>{offZ+=dt*60;takim(a,1);a.g.position.set(0,Math.sin(t*.5)*.3,0);a.g.rotation.set(-.02,0,.05*Math.sin(t*.3),'YXZ');pervane(a,1,dt);
      kut(yak(2.2,1.6)-1.2*u+.03*Math.sin(t*.1),yak(.02,.1)+.1*u,yak(22,34)*m+10*u,0,2+3*(1-u),0,yak(42,32));return''}],
    TB2:['Gün batımı',{...AKSAM,y:-600,pist:0,dag:0},(a,u,t,m,dt)=>{offZ+=dt*36;don(a,30,t);a.g.position.set(0,Math.sin(t*.6)*.12,0);a.g.rotation.set(-.03,0,-.1+.05*Math.sin(t*.4),'YXZ');a.n.Goz.rotation.y=.5*Math.sin(t*.5);
      kut(yak(.4,.7)+1.6*u,yak(-.2,-.08)+.1*u,yak(11,17)*m+4*u,0,1.4*(1-u),yak(1.5,0),yak(46,34));return''}],
    ANKA3:['Yıldızların altında',GECE,(a,u,t,m,dt)=>{offZ+=dt*180;a.g.position.set(0,Math.sin(t*.5)*.2,0);a.g.rotation.set(-.02,0,.04*Math.sin(t*.35),'YXZ');if(a.alev)yan(a,.35,t);
      kut(yak(.5,.9)+1.5*u,yak(-.45,-.22)+.2*u,yak(22,32)*m+8*u,0,2.5*(1-u),0,yak(46,34));return''}],
    AKSUNGUR:['Okyanus',DENIZ,(a,u,t,m,dt)=>{offZ+=dt*55;takim(a,1);a.g.position.set(0,Math.sin(t*.5)*.25,0);a.g.rotation.set(-.02,0,.08+.05*Math.sin(t*.35),'YXZ');pervane(a,1,dt);
      kut(yak(-1.9,-1.4)+1.2*u+.03*Math.sin(t*.12),yak(.0,.08)+.06*u,yak(32,44)*m+10*u,0,2+3*(1-u),0,yak(42,32));return''}]};
  const SAHNE={
  KAAN:[
    ['Kalkış',SAFAK,(a,u,t,m,dt)=>{kanopi(a,1-smooth(seg(u,.02,.14)));const b=smooth(seg(u,.14,.22)),ab=smooth(seg(u,.24,.3));yan(a,b*.22+ab*.78,t);
      const r=kalkis(a,u,t,dt,{vr:82,k0:.26,k1:.6,h:70,b:.19,L:650});nokta.position.set(0,a.g.position.y,-13);nokta.intensity=b*60+ab*120;
      kut(kx(u,[[0,.72],[.22,1.3],[.5,2.2],[.75,2.75],[1,3.0]]),kx(u,[[0,.05],[.5,.05],[1,.1]]),kx(u,[[0,16],[.22,21],[.6,27],[1,36]])*m,0,a.g.position.y-.4,0,34);
      return u<.14?'Kanopi kapanıyor':u<.25?'İki motor çalışıyor':r.h<.5?'Art yakıcıyla kalkış koşusu, '+kmh(r.v):'Takımlar gövdeye çekiliyor'}],
    ['Kol uçuşu',{t:'#0e3d86',h:'#9cc4e8',s:[.35,.7,.6],sc:'#fff6e6',i:4.2,z:2,a:'#7d98c0',b:'#f6f6f2',y:-700,f:.00008,st:0,e:.9,hm:1.3,cir:.4},(a,u,t,m,dt)=>{const w=es('KAAN');offZ+=dt*230;yan(a,.3,t);yan(w,.3,t);
      const r=kx(u,[[.45,0],[.58,-.9],[.84,-.9],[.97,0]]),k=smooth(seg(u,.04,.4)),ox=lerp(-46,-15,k),oy=lerp(-13,-2.6,k),oz=lerp(-70,-14,k),c=Math.cos(r),s=Math.sin(r);offX+=dt*r*80;
      a.g.position.set(0,Math.sin(t*.6)*.2,0);a.g.rotation.set(-.03,0,r,'YXZ');w.g.position.set(ox*c-oy*s,ox*s+oy*c+Math.sin(t*.6+1)*.25,oz);w.g.rotation.set(-.03,0,r+.08*Math.sin(t*.9)*(1-k),'YXZ');oto(w,dt);
      kut(kx(u,[[0,2.75],[.4,2.4],[.65,1.9],[1,1.3]]),kx(u,[[0,.16],[.5,.26],[1,.12]]),kx(u,[[0,52],[.4,46],[1,56]])*m,-7,kx(u,[[.4,-1],[.6,4],[.9,4],[1,0]]),-8,34);
      return u<.4?'Kanat adamı sağdan yaklaşıyor':u<.5?'İkili kol düzeni':'Birlikte sola dönüş'}],
    ['Silah yuvası',{},(a,u,t,m,dt)=>{offZ+=dt*260;const q=u,r=kx(q,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),ac_=smooth(seg(q,.38,.48))*(1-smooth(seg(q,.70,.78))),git=Math.pow(seg(q,.84,1),2.2);
      a.g.position.set(0,Math.sin(t*.7)*.15,git*190);a.g.rotation.set(-.04-.16*smooth(seg(q,.84,.95)),0,r+Math.sin(t*.5)*.04,'YXZ');kapak(a,ac_);
      const f=seg(q,.52,.70);[['Gok',0],['Gok2',.18]].forEach(([n,g])=>{const o=a.n[n],p0=o.userData.p0,k=clamp((f-g)/(1-g));o.position.y=p0.y-3.2*smooth(seg(k,0,.35))-k*1.5;o.position.z=p0.z+Math.pow(seg(k,.28,1),2)*130});
      yan(a,.28+.72*smooth(seg(q,.80,.9)),t);nokta.position.set(0,0,-13+git*190);nokta.intensity=40+120*seg(q,.8,.9);
      kut(kx(q,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(t*.15)*.03,kx(q,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),kx(q,[[0,30],[.45,25],[.7,27],[1,34]])*m,0,0,0,32);
      return q<.38?'Ters uçuşa dönüyor':q<.74?'Gövde içi silah yuvası '+(ac_>.5?'açık, füzeler bırakıldı':'açılıyor'):'Art yakıcı devrede'}],
    ['Ses hızı',{t:'#020b26',h:'#4f7fbf',s:[-.5,.25,.8],sc:'#ffe8c8',i:4,z:2,a:'#40567e',b:'#c9d6e8',y:-1500,f:.00005,st:.6,e:.8,hm:1,cir:0},(a,u,t,m,dt)=>{offZ+=dt*560;const M=kx(u,[[0,.9],[.15,.97],[.33,1.02],[.45,1.12],[.92,1.8]]),k=smooth(seg(M,.955,.99))*(1-smooth(seg(M,1.03,1.1)));yan(a,1,t);nokta.position.set(0,0,-13);nokta.intensity=160;
      a.g.position.set(0,Math.sin(t*.9)*.1,0);a.g.rotation.set(-.02,0,Math.PI*2*smooth(seg(u,.62,.8)),'YXZ');koni.visible=k>.01;koni.material.uniforms.uK.value=k;koni.position.set(0,0,1.2);koni.rotation.copy(a.g.rotation);
      kut(kx(u,[[0,.45],[.3,1.1],[.5,1.9],[.75,2.6],[1,2.95]]),kx(u,[[0,.05],[.4,.12],[1,.17]]),kx(u,[[0,30],[.3,17],[.5,18],[1,34]])*m,0,0,0,32);const z=k*.12;cam.position.x+=Math.sin(t*47)*z;cam.position.y+=Math.sin(t*53)*z;api.parla=tep(u,.3,.38)*.5;
      return'Mach '+M.toFixed(2).replace('.',',')+(k>.3?', ses duvarında buhar konisi':M>1.03?', sesten hızlı':'')}]],
  HURJET:[
    ['İki kişilik kokpit',{},(a,u,t,m,dt)=>{offZ+=dt*140;a.g.position.set(0,Math.sin(t*.7)*.08,0);a.g.rotation.set(-.02,0,.04*Math.sin(t*.4),'YXZ');yan(a,.3,t);
      const K=[[0,[3.4,.5,11],[0,.2,6]],[.33,[2.3,1.5,5.6],[0,.9,3.3]],[.66,[-2,1.9,1.3],[0,.95,2.1]],[1,[-6,3.4,-9],[0,.6,1]]],p=i=>kx(u,K.map(c=>[c[0],c[1][i]])),q=i=>kx(u,K.map(c=>[c[0],c[2][i]]));
      bak(p(0)*m,p(1)*(m>1?1.2:1),p(2)*(m>1?1.25:1),q(0),q(1),q(2),40);
      return u<.4?'Önde öğrenci pilot':u<.72?'Arkada eğitmen, daha yüksekte oturur':'Tek motor, art yakıcılı'}],
    ['Dumanla sekiz',{},(a,u,t,m,dt)=>{offZ+=dt*20;const s=t*.62+u*5+.4;cerceve(s);a.g.quaternion.setFromRotationMatrix(mx);yol(s,a.g.position);dumanAc(duman,s);yan(a,.35,t);nokta.position.copy(a.g.position).addScaledVector(tv,-8);nokta.intensity=12;
      const z=smooth(seg(u,.30,.62))*(1-.12*smooth(seg(u,.8,1))),P=a.g.position,d=lerp(34,m>1?265:168,z);genis=z;bak(lerp(P.x+10,0,z)+Math.sin(t*.1)*2,lerp(P.y-5,-22,z),lerp(P.z+d,d,z),lerp(P.x,0,z),lerp(P.y,2,z),lerp(P.z,0,z),lerp(34,42,z));
      return z<.5?'Kırmızı beyaz duman açıldı':'Gökyüzüne sekiz çiziyor'}],
    ['Takla',{t:'#1c4f9a',h:'#f2c79a',s:[.85,.25,.35],sc:'#ffdcb0',i:4,y:-260},(a,u,t,m,dt)=>{const s=t*.5+u*4.2;taklaF(s);a.g.quaternion.setFromRotationMatrix(mx);a.g.position.copy(pv);dumanAc(takla,s);yan(a,.55,t);nokta.position.copy(pv).addScaledVector(tv,-8);nokta.intensity=20;
      bak(lerp(250,190,u)*m,lerp(40,95,u),lerp(150,-60,u),0,TR,0,40);return'Kırmızı beyaz takla, çapı '+TR*2+' metre'}],
    ['Alçak geçiş',OGLE,(a,u,t,m,dt)=>{let z,y,p=0,r=0;const R=130;
      if(u<.4){z=-520+u/.4*520;y=16}else if(u<.56){const g=(u-.4)/.16*Math.PI/2;z=R*Math.sin(g);y=16+R*(1-Math.cos(g));p=g}else{z=R;y=16+R+(u-.56)*650;p=Math.PI/2;r=smooth(seg(u,.62,.94))*Math.PI*4}
      a.g.position.set(0,y,z);a.g.rotation.set(-p,0,r,'YXZ');yan(a,u>.38?1:.35,t);nokta.position.copy(a.g.position).add(zv.set(0,0,-7).applyQuaternion(a.g.quaternion));nokta.intensity=u>.38?130:30;
      const P=a.g.position;bak(38*m,2.2+Math.max(0,P.y-120)*.9,48,P.x,P.y,P.z,lerp(42,26,smooth(seg(u,.5,1))));return u<.4?'Pistin 16 metre üstünden geçiş':u<.56?'Art yakıcı, dikine çekiş':'Dikine tırmanırken tonoz'}]],
  HURKUS:[
    ['Motor ve kalkış',{},(a,u,t,m,dt)=>{const q=u,kos=seg(q,.24,.56),hiz=smooth(seg(q,.07,.2)),v=62*Math.pow(kos,1.2);offZ+=dt*v+Math.max(0,q-(a.uu??q))*900*kos;a.uu=q;const h=Math.pow(seg(q,.56,1),1.5)*46,burun=smooth(seg(q,.50,.6))*(.17-.05*seg(q,.8,1));
      kanopi(a,1-smooth(seg(q,0,.08)));a.g.position.set(0,yerY(a,burun,h)+(kos>0&&h<.01?Math.sin(t*31)*.008:0),0);a.g.rotation.set(-burun,0,.03*Math.sin(t*.8)*seg(h,2,20)-.22*smooth(seg(q,.82,1)),'YXZ');
      takim(a,smooth(seg(q,.68,.84)));a.flap=.25*(1-smooth(seg(q,.72,.86)));pervane(a,hiz,dt);
      kut(kx(q,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),kx(q,[[0,.05],[.5,.06],[.75,.0],[1,-.02]]),kx(q,[[0,11.5],[.3,16],[.56,17],[1,21]])*m,0,1.5+h*.985,0,36);
      return q<.08?'Kanopi kapanıyor':q<.24?(hiz<.95?'Motor çalışıyor':'Kalkışa hazır'):h<.3?'Hız '+kmh(v):'İrtifa '+Math.round(h)+' m'}],
    ['Akrobasi',{y:-300,pist:0,s:[.7,.3,.5]},(a,u,t,m,dt)=>{offZ+=dt*75;pervane(a,1,dt);const rl=Math.PI*2*smooth(seg(u,.08,.34)),g=seg(u,.42,.92)*Math.PI*2,R=40;
      a.g.position.set(0,R*(1-Math.cos(g))+Math.sin(t*.7)*.2,R*Math.sin(g));a.g.rotation.set(-g,0,rl,'YXZ');
      const w=smooth(seg(u,.34,.46)),P=a.g.position;kut(lerp(kx(u,[[0,2.5],[.34,2.0]]),1.57,w),lerp(.12,.08,w),lerp(22,96,w)*m,0,lerp(P.y,R,w),lerp(P.z,0,w),lerp(34,42,w));
      return u<.36?'Tonoz: kanatçıklar tam açık':'Takla'}],
    ['Roket atışı',{y:0,pist:0,s:[.6,.55,.45]},(a,u,t,m,dt)=>{alan.visible=true;hedef.visible=u<.6;G.uAtis.value=1;G.uKrater.value=smooth(seg(u,.6,.7));pervane(a,1,dt);
      const d=Math.min(u,.55)*700,P=a.g.position;P.set(0,170-.311*d,-520+.95*d);let pit=-.32;if(u>.55){const e=u-.55;P.z+=e*300;P.y+=e*e*900;pit=lerp(-.32,.35,smooth(seg(u,.55,.75)))}a.g.rotation.set(-pit,0,0,'YXZ');
      const f=seg(u,.42,.6);if(u>.42){a.n.CiritL.visible=a.n.CiritR.visible=false;const L=pv.set(0,170-.311*294,-520+.95*294);for(const[i,x]of[[0,2.2],[1,-2.2]]){const B=zv.set(x*(1-f),lerp(L.y-1,1,f),lerp(L.z,0,f));iz(i,V(x,L.y-1,L.z),B,'#e7e3dc',1,2.4,.55*(1-smooth(seg(u,.8,1))))}nokta.position.set(0,lerp(L.y,1,f),lerp(L.z,0,f));nokta.intensity=f<1?60:0}
      pat(0,zv.set(0,0,0),seg(u,.6,.86),70);pat(1,pv.set(7,0,4),seg(u,.62,.9),48);api.parla=tep(u,.6,.64)*.6;
      const w=smooth(seg(u,.45,.58));bak(lerp(P.x-16*m,150*m,w),lerp(P.y+5,26,w),lerp(P.z-20*m,-70,w),lerp(P.x,0,w),lerp(P.y-2,8,w),lerp(P.z+12,-20,w),lerp(38,40,w));
      return u<.42?'Hedefe dalış':u<.6?'CİRİT roketleri ateşlendi':'İsabet'}],
    ['İniş',AKSAM,(a,u,t,m,dt)=>{const r=inis(a,u,t,dt,{va:42,H:30,td:.5,b:.12,L:500,on:4,gx:1.5});pervane(a,1-.6*seg(u,.6,1),dt);kanopi(a,smooth(seg(u,.88,1)));
      kut(kx(u,[[0,.3],[.5,.85],[1,1.7]]),kx(u,[[0,.03],[.5,.06],[1,.12]]),kx(u,[[0,26],[.5,17],[1,13]])*m,0,1.5+r.h*.95,0,36);
      return r.yer?(r.v>2?'Tekerlekler pistte, '+kmh(r.v):'Kanopi açılıyor'):'Flaplar ve takımlar açık, '+Math.round(r.h)+' m'}]],
  KIZILELMA:[
    ['Gemiden kalkış',{},(a,u,t,m,dt)=>{const q=u,k=seg(q,.14,.56),s=152*(1-Math.pow(k,1.9)),uc=seg(q,.56,1);let z=-s,y=20+a.yer.h,e=0;const rz=s+1;if(rz<44){const o=1-rz/44;y+=5.2*o*o;e=Math.atan(10.4*o/44)}
      if(uc>0){z=uc*210+uc*uc*260;y+=uc*48-11*Math.sin(Math.min(1,uc*3)*Math.PI)*.12;e=lerp(.235,.12,smooth(uc))}
      a.g.position.set(8,y,z);a.g.rotation.set(-e,0,-.35*smooth(seg(uc,.35,.8)),'YXZ');takim(a,smooth(seg(uc,.12,.42)));a.flap=.3*(1-uc);
      const b=.12+.88*smooth(seg(q,.08,.2));yan(a,b,t);nokta.position.set(8,y+.4,z-9.5);nokta.intensity=b*80;
      if(q<.36){const w=smooth(seg(q,0,.36));bak(8+lerp(13,-5,w)*m,y+lerp(1.4,3.4,w)*m,z+lerp(17,-21,w)*m,8,y+.3,z+lerp(0,9,w),38)}
      else{const w=smooth(seg(q,.36,.62)),v=smooth(seg(q,.55,.70));const ax=lerp(8-5*m,44,w),ay=lerp(y+3.4*m,31,w),az=lerp(z-21*m,34,w);const d=1+.45*seg(q,.8,1);bak(lerp(ax,8+19*m*d,v),lerp(ay,y+4,v),lerp(az,z+17*m*d,v),8,lerp(y,y+.3,v),z+lerp(9*(1-w),0,v),lerp(38,36,w))}
      return uc>0?'Uçuş güvertesinden ayrıldı':k>0?'Kalkış koşusu, '+Math.round(s)+' m kaldı':'TCG Anadolu güvertesi (temsili)'}],
    ['KAAN ile kol uçuşu',{z:1,a:'#073a52',b:'#eef3f5',y:-220,gemi:0,s:[.5,.6,.55],sc:'#fff2e0',t:'#1d5aa0',h:'#b9d4ea'},(a,u,t,m,dt)=>{const w=es('KAAN');offZ+=dt*210;yan(a,.25,t);yan(w,.3,t);const k=smooth(seg(u,.05,.45));
      a.g.position.set(lerp(-34,-17,k),lerp(-9,-1.5,k)+Math.sin(t*.7)*.2,lerp(-60,-11,k));a.g.rotation.set(-.03,0,.25*Math.sin(Math.PI*seg(u,.1,.45)),'YXZ');w.g.position.set(0,Math.sin(t*.6)*.2,0);w.g.rotation.set(-.03,0,.03*Math.sin(t*.5),'YXZ');oto(w,dt);
      kut(kx(u,[[0,2.8],[.45,2.6],[.75,3.5],[1,4.1]]),kx(u,[[0,.2],[.5,.3],[1,.14]]),kx(u,[[0,58],[.5,46],[1,44]])*m,-8,0,-5,34);
      return u<.45?'Pilotlu KAAN’ın kanadına giriyor':'İnsanlı ve insansız birlikte (temsili)'}],
    ['Deniz üstünde alçak uçuş',{z:1,a:'#04222f',b:'#e9ddd0',y:-12,gemi:0,s:[.7,.12,.55]},(a,u,t,m,dt)=>{offZ+=dt*300;yan(a,.6,t);a.g.position.set(0,Math.sin(t*1.3)*.15,0);a.g.rotation.set(-.02,0,.05*Math.sin(t*.6),'YXZ');
      iz(0,V(0,-10.6,-80),V(0,-10.9,-7),'#e6edf2',2.4,7,.38);iz(1,V(3,-10.9,-60),V(1.2,-11.1,-9),'#dfe7ee',1.4,4,.25);
      kut(kx(u,[[0,.55],[.5,1.5],[1,2.6]]),kx(u,[[0,-.02],[.5,.03],[1,.08]]),kx(u,[[0,22],[.5,15],[1,26]])*m,0,-1,0,34);return'Dalgaların 12 metre üstünde'}],
    ['Keskin dönüş',{z:2,a:'#2a3566',b:'#f3ab8c',y:-600,gemi:0,st:.3},(a,u,t,m,dt)=>{offZ+=dt*240;const r=kx(u,[[.15,0],[.3,-1.35],[.8,-1.35],[.95,0]]),g=smooth(seg(u,.28,.38))*(1-smooth(seg(u,.78,.9)));offX+=dt*g*120;
      a.g.position.set(0,Math.sin(t*.8)*.15,0);a.g.rotation.set(-.06-g*.12,0,r,'YXZ');a.el=g*.28;yan(a,.4+g*.6,t);a.g.updateMatrixWorld();
      for(const[i,s]of[[0,1],[1,-1]]){const B=a.g.localToWorld(pv.set(5*s,0,-4.4));iz(i,zv.copy(B).add(nv.set(0,0,-55)),B,'#fff',.7,.8,.45*g)}
      kut(kx(u,[[0,2.9],[.3,2.6],[.7,2.1],[1,1.6]]),kx(u,[[0,.15],[.4,.35],[1,.2]]),kx(u,[[0,30],[.5,26],[1,32]])*m,0,0,0,34);
      return g>.5?'Keskin dönüş, kanat uçlarında buhar':'Kanard yüzeyleri burnu çeviriyor'}]],
  AKINCI:[
    ['Kalkış',SAFAK,(a,u,t,m,dt)=>{const sp=smooth(seg(u,0,.2));pervane(a,sp,dt);const r=kalkis(a,u,t,dt,{vr:55,k0:.2,k1:.62,h:40,b:.12,L:420});a.n.Goz.rotation.y=.5*Math.sin(t*.5);
      kut(kx(u,[[0,.55],[.3,1.1],[.6,1.9],[1,2.6]]),kx(u,[[0,.08],[.6,.06],[1,.1]]),kx(u,[[0,24],[.4,28],[1,38]])*m,0,a.g.position.y,0,36);
      return u<.2?'Pervaneler dönüyor':r.h<.5?'Kalkış koşusu, '+kmh(r.v):'Takımlar motor gövdelerine çekiliyor'}],
    ['Rekor irtifa',{},(a,u,t,m,dt)=>{const q=u;offZ+=dt*70;don(a,26,t);a.g.position.set(0,Math.sin(t*.5)*.25,0);a.g.rotation.set(-.035,0,.10*Math.sin(t*.22)+kx(q,[[.3,0],[.5,-.16],[.75,0]]),'YXZ');a.n.Goz.rotation.y=1.3*Math.sin(t*.5);yel.visible=true;yel.position.set(0,.1,5.2);yel.material.uniforms.uI.value=smooth(seg(q,.36,.5));
      kut(kx(q,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(t*.2),kx(q,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),kx(q,[[0,22],[.4,25],[.65,40],[1,26]])*m,0,.4,kx(q,[[.3,0],[.62,9],[1,0]]),32);
      return(q>.36&&q<.8?'Radar önünü tarıyor · ':'')+'İrtifa '+Math.round(lerp(9000,13752,smooth(seg(q,.05,.8)))).toLocaleString('tr-TR')+' m'+(q>.8?' (rekor)':'')}],
    ['Füze atışı',{y:-900},(a,u,t,m,dt)=>{offZ+=dt*70;don(a,26,t);a.g.position.set(0,Math.sin(t*.5)*.2,0);a.g.rotation.set(-.03,0,.05*Math.sin(t*.3),'YXZ');a.g.updateMatrixWorld();
      const o=a.n.Yuk0L,p0=o.userData.p0,d=seg(u,.22,.4),f=seg(u,.38,1);o.position.set(p0.x,p0.y-4.5*d*d-f*8,p0.z+Math.pow(f,1.7)*1100);const M=o.getWorldPosition(V(0,0,0));
      if(f>0){const L=o.parent.localToWorld(V(p0.x,p0.y-4.5,p0.z));iz(0,L,M,'#e9e6e0',1.3,3,.5);nokta.position.copy(M);nokta.intensity=70}
      const w=smooth(seg(u,.38,.62));kut(lerp(kx(u,[[0,2.2],[.3,1.4]]),3.02,w),kx(u,[[0,.12],[.35,.04],[1,.1]]),lerp(kx(u,[[0,28],[.3,18]]),46,w)*m,lerp(0,M.x,w),lerp(0,M.y,w),lerp(0,M.z,w),34);
      return u<.22?'Kanat altında uzun menzilli füze':u<.4?'Füze bırakıldı':'Motoru ateşlendi (temsili)'}],
    ['Gece devriyesi',GECE,(a,u,t,m,dt)=>{offZ+=dt*70;don(a,26,t);a.g.position.set(0,Math.sin(t*.5)*.2,0);a.g.rotation.set(-.03,0,.06*Math.sin(t*.25),'YXZ');a.n.Goz.rotation.y=Math.sin(t*.3);
      kut(lerp(-.6,-2.5,smooth(u))+.02*Math.sin(t*.2),kx(u,[[0,.1],[.5,.22],[1,.08]]),kx(u,[[0,30],[.5,24],[1,32]])*m,0,.4,0,32);
      return'Uçuşun '+Math.round(lerp(14,24,u))+'. saati, çakar ışıklar yanıyor'}]],
  TB2:[
    ['Kalkış',OGLE,(a,u,t,m,dt)=>{const sp=smooth(seg(u,0,.16));pervane(a,sp,dt);const r=kalkis(a,u,t,dt,{vr:34,k0:.16,k1:.55,h:30,b:.1,L:300,fl:.3});
      kut(kx(u,[[0,.9],[.3,1.4],[.6,2.2],[1,2.7]]),kx(u,[[0,.1],[.6,.08],[1,.14]]),kx(u,[[0,11],[.4,14],[1,22]])*m,0,a.g.position.y,0,36);
      return u<.16?'İtici pervane dönüyor':r.h<.5?'Kalkış koşusu, '+kmh(r.v):'Yer kontrol istasyonundan yönetiliyor'}],
    ['Devriye',{},(a,u,t,m,dt)=>TB2(a,u*.4,t,m,dt)],
    ['Kamera görüntüsü',{},(a,u,t,m,dt)=>TB2(a,.4+u*.46,t,m,dt)],
    ['İniş',AKSAM,(a,u,t,m,dt)=>{pervane(a,1-.7*seg(u,.6,1),dt);const r=inis(a,u,t,dt,{va:30,H:24,td:.52,b:.1,L:300,on:1.5,gx:.55});
      kut(kx(u,[[0,.35],[.5,1],[1,2.1]]),kx(u,[[0,.05],[.5,.08],[1,.16]]),kx(u,[[0,15],[.5,11],[1,10]])*m,0,.7+r.h*.95,0,36);
      return r.yer?'Pistte, '+kmh(r.v):'Otomatik iniş, '+Math.round(r.h)+' m'}]],
  ANKA3:[
    ['Uçan kanat',{t:'#123f86',h:'#a7c8e8',s:[.3,.8,.4],sc:'#fff4e4',i:4.2,z:2,a:'#6d88b2',b:'#f2f2ee',y:-650,f:.0001,st:0,e:.85,hm:1.3,cir:.4},(a,u,t,m,dt)=>{offZ+=dt*120;a.g.position.set(0,Math.sin(t*.6)*.1,0);a.g.rotation.set(-.02,0,.3*Math.sin(u*Math.PI*2),'YXZ');kapak(a,0);
      kut(lerp(-.4,2.7,smooth(u)),kx(u,[[0,.45],[.5,1.0],[1,.35]]),kx(u,[[0,20],[.5,24],[1,19]])*m,0,0,0,34);
      return u<.5?'Dikey kuyruk yok, yönü arka kenardaki yüzeyler verir':'Hava girişi sırtta, aşağıdan görünmez'}],
    ['Radar dalgaları',{},(a,u,t,m,dt)=>{const q=u;offZ+=dt*120;a.g.position.set(0,Math.sin(t*.6)*.1,0);a.g.rotation.set(-.02,0,.07*Math.sin(t*.35),'YXZ');kapak(a,0);dal.visible=true;dal.material.uniforms.uI.value=smooth(seg(q,.22,.38))*(1-smooth(seg(q,.86,.97)));
      kut(kx(q,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),kx(q,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),kx(q,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*m,0,0,kx(q,[[.3,0],[.6,7],[.85,5],[1,0]]),34);
      return q<.25?'Gece, kuyruksuz gövde':'Radar dalgaları yana saçılıyor'}],
    ['Alçak irtifa',{t:'#24407a',h:'#f0a060',s:[.8,.12,-.4],sc:'#ffb070',i:3.4,z:3,a:'#3a3a22',b:'#8c7a50',y:-55,f:.0004,st:.1,e:.6,hm:.8,cir:.5,dag:1},(a,u,t,m,dt)=>{offZ+=dt*230;const r=.55*Math.sin(t*.9+u*6);offX+=dt*r*80;a.g.position.set(0,Math.sin(t*.9)*1.2,0);a.g.rotation.set(-.02,0,r,'YXZ');
      kut(kx(u,[[0,2.8],[.5,2.3],[1,.5]]),kx(u,[[0,.06],[.5,.16],[1,.05]]),kx(u,[[0,22],[.5,18],[1,26]])*m,0,0,0,36);return'Yere 55 metre: radarın altında'}],
    ['İç yuvadan bomba',{t:'#24497f',h:'#e9b98c',s:[.5,.4,.6],sc:'#ffd9b0',i:3.8,z:3,a:'#4a5030',b:'#a3956a',y:-420,f:.00025,st:0,e:.7,hm:1.1,cir:.5,dag:1},(a,u,t,m,dt)=>{const P=a.g.position;P.set(0,Math.sin(t*.6)*.1,u*500);a.g.rotation.set(-.02,0,0,'YXZ');kapak(a,smooth(seg(u,.08,.18))*(1-smooth(seg(u,.42,.52))));
      const b=a.n.Bomb,p0=b.userData.p0,d=seg(u,.2,.72);b.position.set(p0.x,p0.y-420*d*d,p0.z-d*40);b.rotation.x=d*.5;a.g.updateMatrixWorld();const B=b.getWorldPosition(V(0,0,0)),I=V(0,-420,.72*500+p0.z-40);
      pat(0,I,seg(u,.72,.97),150);pat(1,V(10,-420,I.z+8),seg(u,.74,.99),100);api.parla=tep(u,.72,.76)*.5;
      const w=smooth(seg(u,.3,.62)),T=u<.72?B:I;bak(lerp(P.x+16*m,60*m,w),lerp(P.y+3,P.y-80,w),lerp(P.z-6,P.z-60,w),lerp(P.x,T.x,w),lerp(P.y,T.y,w),lerp(P.z,T.z,w),lerp(34,30,w));
      return u<.2?'Gövde içi yuva açılıyor':u<.72?'Bomba düşüyor':'Hedef vuruldu'}]],
  AKSUNGUR:[
    ['Kalkış',SAFAK,(a,u,t,m,dt)=>{const sp=smooth(seg(u,0,.2));pervane(a,sp,dt);const r=kalkis(a,u,t,dt,{vr:48,k0:.2,k1:.62,h:40,b:.1,L:420});a.n.Goz.rotation.y=.4*Math.sin(t*.5);
      kut(kx(u,[[0,.6],[.3,1.1],[.6,1.9],[1,2.6]]),kx(u,[[0,.1],[.6,.07],[1,.12]]),kx(u,[[0,26],[.4,30],[1,40]])*m,0,a.g.position.y,0,36);
      return u<.2?'İki dizel motor çalışıyor':r.h<.5?'Kalkış koşusu, '+kmh(r.v):'Takımlar kirişlere çekiliyor'}],
    ['50 saat',{},(a,u,t,m,dt)=>{const q=u;offZ+=dt*55;don(a,26,t);const sa=clamp(q*1.12-.05)*50,g=(sa+8)%24,al=(g-6)/12*Math.PI,el=Math.sin(al)*.95;a.g.position.set(0,Math.sin(t*.5)*.2,0);a.g.rotation.set(-.03,0,.08*Math.sin(t*.25),'YXZ');a.n.Goz.rotation.y=Math.sin(t*.4);
      let i=1;while(i<gun.length-1&&el>gun[i][0])i++;const A0=gun[i-1],B0=gun[i],k=clamp((el-A0[0])/(B0[0]-A0[0]));U.uTop.value.set(A0[1]).lerp(c0.set(B0[1]),k);U.uHor.value.set(A0[2]).lerp(c0.set(B0[2]),k);c1.set(A0[3]).lerp(c0.set(B0[3]),k);
      const ge=el<-.05;gece=ge;yon.set(Math.cos(al)*.8*(ge?-1:1),ge?.5:Math.max(el,.03),.55).normalize();U.uSunC.value.copy(c1).multiplyScalar(ge?.25:1);sun.color.copy(c1);sun.intensity=lerp(A0[4],B0[4],k);stars.visible=true;stars.material.uniforms.uI.value=lerp(A0[5],B0[5],k);hemi.color.copy(U.uTop.value).lerp(c0.set('#fff'),.2);hemi.intensity=lerp(.45,1.1,clamp(el+.4));for(const M of mats)M.envMapIntensity=M.userData.e*lerp(.22,.65,clamp(el*2+.5));G.uA.value.set('#052a3c').multiplyScalar(lerp(.15,1,clamp(el*2+.5)));G.uB.value.set('#e8eef0').multiplyScalar(lerp(.1,1,clamp(el*2+.5)));
      kut(lerp(.75,-.65,smooth(q))+.02*Math.sin(t*.2),kx(q,[[0,.10],[.5,.24],[1,.06]]),kx(q,[[0,29],[.5,32],[1,26]])*m,0,.5,-.5,32);
      return'Uçuşun '+Math.round(sa)+'. saati, yerel saat '+String(Math.floor(g)).padStart(2,'0')+'.00'}],
    ['Denizaltı arama',{...DENIZ,y:-300,s:[.3,.5,-.7],t:'#3d5a7a',h:'#c4ccd2',sc:'#f2f0ea',i:3},(a,u,t,m,dt)=>{don(a,26,t);const P=a.g.position;P.set(0,Math.sin(t*.5)*.2,u*700-150);a.g.rotation.set(-.03,0,.05*Math.sin(t*.3),'YXZ');a.g.updateMatrixWorld();
      const o=a.n.SonoL,D=V(o.userData.p0.x,-1,.15*700-150+o.userData.p0.z),d=seg(u,.15,.55);o.visible=u<.15;sono.visible=u>=.15&&d<1;const S_=sono.position.set(D.x,D.y-299*(1-Math.pow(1-d,1.7)),D.z+18*d);sono.children[1].visible=d>.08;
      const h=Math.max(0,(u-.55)*42);pat(0,V(S_.x,-300,S_.z),seg(u,.55,.66),16,1);G.uHalka.value.set(S_.x,S_.z,u>.55?h:0);G.uDz.value=smooth(seg(u,.72,.92));
      const w=smooth(seg(u,.12,.3)),v=smooth(seg(u,.5,.7));const T=V(lerp(P.x,S_.x,w),lerp(P.y,S_.y,w),lerp(P.z,S_.z,w));if(v>0){T.y=lerp(T.y,-300,v);T.x+=20*v;T.z-=20*v}
      bak(T.x+lerp(lerp(24,-14,w),60,v)*m,T.y+lerp(lerp(6,8,w),150,v),T.z+lerp(lerp(-26,22,w),-160,v)*m,T.x,T.y,T.z,lerp(36,42,v));
      return u<.15?'Sonar şamandırası bırakılıyor':u<.55?'Paraşütle denize iniyor':u<.72?'Sonar suyun altını dinliyor':'Denizaltı izi bulundu (temsili)'}],
    ['Hedef tekne',{...DENIZ,s:[.6,.35,.6],t:'#1d4f8e',h:'#e7c6a0',sc:'#ffe2bc'},(a,u,t,m,dt)=>{don(a,26,t);const P=a.g.position;P.set(0,Math.sin(t*.5)*.2,u*400-180);a.g.rotation.set(-.03,0,.04*Math.sin(t*.3),'YXZ');a.g.updateMatrixWorld();
      const Tk=V(30,-260,520-u*60);tekne.visible=u<.57;tekne.position.copy(Tk);tekne.rotation.y=Math.PI;iz(1,V(Tk.x,-259.5,Tk.z+70),V(Tk.x,-259.6,Tk.z+12),'#eef3f5',1.6,5,.3*(u<.57?1:0));
      const o=a.n.Mam0L,p0=o.userData.p0,f=seg(u,.25,.56);const L=o.parent.localToWorld(V(p0.x,p0.y,p0.z));if(u>=.25)o.visible=false;
      const M=V(0,0,0);if(u>.25){const L0=V(p0.x*1,-.6,.25*400-180+p0.z);M.set(lerp(L0.x,Tk.x,f),lerp(L0.y,Tk.y+2,Math.pow(f,1.4)),lerp(L0.z,Tk.z,f));iz(0,L0,M,'#e7e3dc',1,2.2,.5*(1-smooth(seg(u,.75,1))));if(f<1){nokta.position.copy(M);nokta.intensity=60}}
      pat(0,Tk,seg(u,.56,.86),60);pat(1,V(Tk.x+6,-260,Tk.z-4),seg(u,.57,.9),55,1);api.parla=tep(u,.56,.6)*.5;
      const w=smooth(seg(u,.22,.4)),v=smooth(seg(u,.5,.62));const T=u<.25?P:M.y?M:Tk;
      if(u<.25)kut(2.3,.12,36*m,P.x,P.y,P.z,34);else{const k=smooth(seg(u,.25,.32)),c=pv.copy(M).lerp(Tk,.82);bak(lerp(P.x+30,Tk.x+90*m,k),lerp(P.y+10,Tk.y+28,k),lerp(P.z-40,Tk.z+80,k),lerp(P.x,c.x,k),lerp(P.y,c.y,k),lerp(P.z,c.z,k),lerp(34,46,k))}
      return u<.25?'Hedef tekne tespit edildi':u<.56?'Akıllı mühimmat yolda':'İsabet'}]]};


  // ---------------------------------------------------------------- yanından geçen bulutlar: hız ve derinlik hissi
  const BN=low?40:72,bgeo=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1));bgeo.instanceCount=BN;
  {const o=new Float32Array(BN*4),r=new Float32Array(BN),R=rng(31);for(let i=0;i<BN;i++){o[i*4]=(R()-.5)*1800;o[i*4+1]=-90+R()*230;o[i*4+2]=(R()-.5)*3600;o[i*4+3]=60+R()*130;r[i]=R()}
    bgeo.setAttribute('o',new THREE.InstancedBufferAttribute(o,4));bgeo.setAttribute('r',new THREE.InstancedBufferAttribute(r,1))}
  const BU={uSh:{value:V(0,0,0)},uL:{value:1},uSunC:U.uSunC,uHor:U.uHor,uTop:U.uTop,uT:U.uT};
  const bulut=new THREE.Mesh(bgeo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:BU,
    vertexShader:`attribute vec4 o;attribute float r;uniform vec3 uSh;varying vec2 v;varying float a,sd;
      void main(){vec3 c=o.xyz;c.x=mod(c.x-uSh.x+900.,1800.)-900.;c.z=mod(c.z-uSh.z+1800.,3600.)-1800.;c.y+=uSh.y;float s=o.w;
      vec4 m=modelViewMatrix*vec4(c,1.);m.xy+=position.xy*s*vec2(1.7,1.);v=uv;sd=r;float d=-m.z;
      a=smoothstep(s*.25,s*1.2,d)*smoothstep(1800.,1100.,abs(c.z))*smoothstep(900.,600.,abs(c.x))*smoothstep(s*.45+18.,s*.8+40.,length(c));gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying vec2 v;varying float a,sd;uniform vec3 uSunC,uHor,uTop;uniform float uL,uT;${N}
      void main(){vec2 q=v*2.-1.;float n=fb(q*1.6+sd*17.+vec2(uT*.01,0.))*.62+fb(q*4.2+sd*5.)*.38;float d=length(q*vec2(1.,1.25)-vec2(0.,.1));
      float al=smoothstep(1.,.3,d+(n-.5)*1.05)*a*.8;if(al<.01)discard;float lit=clamp(.45+q.y*.5+(n-.5)*.7,0.,1.);
      vec3 c=mix(uHor*.62+uTop*.1,uSunC*1.05+uTop*.06,lit)*uL;gl_FragColor=vec4(c,al);}`}));
  bulut.frustumCulled=false;bulut.renderOrder=1;bulut.visible=false;S.add(bulut);

  // ---------------------------------------------------------------- vitrin: karanlık hangar, parlak zemin, tavandaki ışık şeritlerinin yansıması
  const f16=makeJet({gear:true,tanks:false,bombs:false,flame:true});{const l=[];f16.traverse(o=>o.isLight&&l.push(o));l.forEach(o=>o.removeFromParent())}f16.visible=false;S.add(f16); // motor ışığı yok: ışık sayısı değişirse bütün sahne yeniden derlenir
  const BG=C('#333c39'),YU={uEye:{value:V(0,0,0)},uCx:{value:new THREE.Vector2()},uL:{value:1},uBg:{value:BG},uYan:{value:1}};
  const yer=new THREE.Mesh(new THREE.CircleGeometry(160,96).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:YU,
    vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
    fragmentShader:`varying vec3 w;uniform vec3 uEye,uBg;uniform vec2 uCx;uniform float uL,uYan;${N}
      void main(){vec2 p=w.xz,d=p-uCx;float r=length(d);vec3 v=normalize(uEye-w);
      float bx=p.x-floor(p.x/44.+.5)*44.,fw=.012+length(uEye-w)*.0011;
      // epoksi boyalı beton: hafif dalgalı ton, lastik izi ve yağ lekesi, 5,5 m'de bir derz
      vec3 b=vec3(.275,.285,.268)*(.8+.2*n2(p*.22))*(.94+.06*n2(p*3.1));
      b*=1.-.34*smoothstep(.6,.82,n2(p*.19+5.))*(.55+.45*n2(p*1.9));
      b*=1.-.22*smoothstep(.07,.0,abs(fract(bx*.09+n2(p*.05)*.6)-.5)-.44)*step(-20.,p.y)*smoothstep(.55,.75,n2(p*.08+2.));
      vec2 g=abs(fract(p/5.5)-.5)*5.5;b*=1.-.3*smoothstep(fw+.02,0.,min(g.x,g.y));
      // bağlama halkaları
      vec2 tq=(fract(p/11.+.5)-.5)*11.;float tl=length(tq);b*=1.-.6*smoothstep(.035+fw,0.,abs(tl-.14))-.4*smoothstep(.1,.0,tl);
      // sarı boya: park yerinin orta çizgisi, park yeri sınırı (çift çizgi), duvar dibinde sarı-siyah şerit
      vec3 Y=vec3(.66,.49,.06);float ln=smoothstep(.08+fw,.06,abs(bx))*step(-23.,p.y)*step(p.y,30.)*step(.22,fract(p.y/3.));
      float ed=min(abs(abs(bx)-21.45),abs(abs(bx)-20.95));ln=max(ln,smoothstep(.07+fw,.05,ed)*step(-24.5,p.y));
      ln=max(ln,smoothstep(.09+fw,.07,abs(p.y-16.))*step(abs(bx),3.));
      b=mix(b,Y,ln*.9);
      float hz=step(-26.6,p.y)*step(p.y,-25.);b=mix(b,mix(vec3(.025),Y,step(.5,fract((p.x-p.y)*.4))),hz*.95);
      b*=.5+.5*smoothstep(-27.,-20.,p.y);
      float pool=exp(-r*r/(2.*22.*22.))+.35*exp(-r*r/(2.*70.*70.));
      // tavan lambalarının yansıması: her park yerinde üç sıra, 14 m yükseklikte
      vec3 R=reflect(-v,vec3(0.,1.,0.));vec2 q=p+R.xz*(14./max(R.y,.06));q.x-=floor(q.x/44.+.5)*44.;float s=0.;
      for(int i=-1;i<=1;i++){float x=q.x-float(i)*9.;s+=smoothstep(1.4,.3,abs(x))*smoothstep(24.,20.,abs(q.y+2.));}
      float fr=.04+.5*pow(1.-max(v.y,0.),4.);float bl=.5+.5*n2(p*1.3);
      vec3 c=b*(.24+.82*pool)*uL+vec3(1.,.96,.9)*s*fr*bl*uL*uYan;
      gl_FragColor=vec4(mix(c,c*.35,smoothstep(60.,170.,r)),1.);}`}));
  yer.renderOrder=-8;yer.visible=false;S.add(yer);
  // tavan ışık şeritleri: yukarı bakınca görünür
  // hangar yapısı: her uçağa 44 m'lik bir park yeri; arkada beton kaide, sarı-siyah şerit, oluklu sac, gün ışığı pencereleri; çelik kolonlar ve kirişler, tavan lambaları
  const yapi=new THREE.Group();yapi.visible=false;S.add(yapi);{
    const BX=44,k0=-2,k1=11,W=(k1-k0)*BX,XC=(k0+k1)*BX/2,Z=-27,R9=rng(31),st=o=>new THREE.MeshStandardMaterial({roughness:.8,...o});
    const pl=(w,h,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);yapi.add(o);return o};
    const kt=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);yapi.add(o);return o};
    const sac=canvasTex(1024,512,(g,w,h)=>{for(let x=0;x<64;x++){const q=g.createLinearGradient(x*16,0,x*16+16,0);q.addColorStop(0,'#50585a');q.addColorStop(.35,'#8b9492');q.addColorStop(.6,'#7b8482');q.addColorStop(1,'#474e4f');g.fillStyle=q;g.fillRect(x*16,0,16,h)}
      for(let i=0;i<380;i++){g.fillStyle=`rgba(24,20,16,${.03+.07*R9()})`;g.fillRect(R9()*w,R9()*h,2+R9()*5,50+R9()*220)}for(let i=0;i<60;i++){g.fillStyle=`rgba(120,90,60,${.04+.05*R9()})`;g.fillRect(R9()*w,h*.75+R9()*h*.25,3+R9()*8,20+R9()*80)}},{repeat:true});sac.repeat.set(W/16,1);
    const kaide=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#5f7263';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=R9()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},.05)`;g.fillRect(R9()*w,R9()*h,1+R9()*6,1+R9()*6)}
      g.fillStyle='rgba(20,20,20,.35)';for(let x=0;x<w;x+=128)g.fillRect(x,0,2,h);for(let i=0;i<30;i++){g.fillStyle=`rgba(30,26,22,${.08+.1*R9()})`;g.fillRect(R9()*w,h*.6,10+R9()*60,h*.4)}},{repeat:true});kaide.repeat.set(W/12,1);
    const serit=canvasTex(256,32,(g,w,h)=>{g.fillStyle='#161616';g.fillRect(0,0,w,h);g.fillStyle='#d9a312';for(let x=-64;x<w+64;x+=64){g.beginPath();g.moveTo(x,h);g.lineTo(x+32,h);g.lineTo(x+64,0);g.lineTo(x+32,0);g.fill()}},{repeat:true});serit.repeat.set(W/4,1);
    const cam9=canvasTex(1024,128,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#cfd8e2');q.addColorStop(1,'#9fb0c2');g.fillStyle=q;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){g.fillStyle=`rgba(40,50,60,${.05+.2*R9()})`;g.fillRect(x+4,6,56,h-12)}g.fillStyle='#1d2126';for(let x=0;x<w;x+=64)g.fillRect(x,0,5,h);g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6);g.fillRect(0,h/2-2,w,4)},{repeat:true});cam9.repeat.set(W/16,1);
    pl(W,3,XC,1.5,Z+.02,st({map:kaide,roughness:.92}));pl(W,.5,XC,3.25,Z+.03,st({map:serit,roughness:.6}));
    pl(W,10.5,XC,8.75,Z,st({map:sac,bumpMap:sac,bumpScale:3,roughness:.55,metalness:.45}));
    pl(W,3.2,XC,15.6,Z,new THREE.MeshBasicMaterial({map:cam9,color:C('#ffffff').multiplyScalar(1.15)}));
    pl(W,3.2,XC,18.8,Z,new THREE.MeshBasicMaterial({color:'#444e4a'}));
    const cat=new THREE.Mesh(new THREE.PlaneGeometry(W,90),new THREE.MeshBasicMaterial({color:'#39423f'}));cat.rotation.x=Math.PI/2;cat.position.set(XC,20.4,Z+45);yapi.add(cat);
    const celik=st({color:'#48524f',roughness:.6,metalness:.6}),sari=st({color:'#d9a312',roughness:.5}),siyah=st({color:'#151515'}),kirmizi=st({color:'#a81b16',roughness:.45}),gri=st({color:'#6c7178',roughness:.5,metalness:.4});
    const lamba=new THREE.MeshBasicMaterial({color:C('#fff4e2').multiplyScalar(5)}),gov=st({color:'#1b1d21'});
    const no=n=>canvasTex(512,256,(g,w,h)=>{g.fillStyle='#e3ad12';g.font='900 200px Impact,"Arial Black",sans-serif';g.textBaseline='alphabetic';g.fillText(String(n).padStart(2,'0'),18,200);
      g.globalCompositeOperation='destination-out';for(const x of[70,150])g.fillRect(x,0,9,h);g.fillRect(0,96,w,7);g.globalCompositeOperation='source-over';
      g.fillStyle='rgba(225,222,214,.9)';g.font='700 34px Arial,sans-serif';g.fillText('PARK YERİ',250,120);g.fillText('YAKIT İKMALİ YASAK',250,165,255);g.fillStyle='rgba(225,222,214,.55)';g.font='700 24px Arial,sans-serif';g.fillText('UÇAK ÇEKİLİRKEN',250,205);g.fillText('KANAT GÖZCÜSÜ ZORUNLU',250,232,255)});
    for(let k=k0;k<=k1;k++){const x=k*BX-BX/2;
      kt(1,20.4,1,x,10.2,Z+.6,celik);kt(1.3,1.4,1.3,x,.7,Z+.75,sari);for(let i=0;i<4;i++)kt(1.32,.18,1.32,x,.2+i*.36,Z+.75,siyah);
      kt(.6,1,72,x,19.6,Z+36,celik);
      if(k>k0&&k<k1){const c=x+BX/2;
        for(const dx of[-9,0,9]){kt(1.1,.18,44,c+dx,14,-2,lamba);kt(1.3,.22,44.4,c+dx,14.2,-2,gov);for(const dz of[-18,14])kt(.03,6,.03,c+dx,17.2,dz,siyah)}
        for(const dz of[-14,-2,10])kt(BX,.35,.35,c,19.2,dz,celik);
        if(k>=0&&k<=8){const m=new THREE.MeshStandardMaterial({map:no(k+1),transparent:true,roughness:.7});pl(8,4,c-13,8.4,Z+.05,m)}
        for(const dx of[11,12.7])kt(1.5,1.05,.7,c+dx,.6,Z+1.35,kirmizi);kt(3.3,.06,.8,c+11.85,1.15,Z+1.35,gri);
        const sn=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.75,12),kirmizi);sn.position.set(c-17,.55,Z+1.1);yapi.add(sn);kt(.5,.05,.5,c-17,.12,Z+1.1,siyah)}}
    const grp=new Map();for(const o of yapi.children){o.updateMatrix();const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrix);for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);(grp.get(o.material)||grp.set(o.material,[]).get(o.material)).push(g)}
    yapi.clear();for(const[m,gs]of grp){const me=new THREE.Mesh(mergeGeometries(gs),m);me.frustumCulled=false;me.matrixAutoUpdate=false;yapi.add(me)}
  }
  const tavan=new THREE.Group();for(const x of[-7.5,0,7.5]){const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,.2,46),new THREE.MeshBasicMaterial({color:C('#fff1dc').multiplyScalar(6)}));m.position.set(x,18,0);tavan.add(m)}tavan.visible=false;S.add(tavan);

  const LISTE=['F16',...SIRA],SP=44,obj=k=>k==='F16'?f16:A[k]?.g,olc={};
  // vitrindeki duruş: takımlar açık, yerden yükseklik ve boy kutudan bulunur
  const durus=k=>{const g=obj(k);if(k!=='F16'){const a=A[k];sifirla(a);a.ail=a.flap=a.el=a.rud=0;takim(a,0);if(a.alev)yan(a,0,0);a.disc.forEach(d=>d.visible=false)}else{f16.burn(0,0)}g.position.set(0,0,0);g.rotation.set(0,0,0,'YXZ');g.updateMatrixWorld(true)};
  const olcu=k=>{if(olc[k])return olc[k];durus(k);const g=obj(k),b=new THREE.Box3();g.traverse(o=>{if(o.isMesh&&o.visible&&!o.material.uniforms)b.expandByObject(o,false)});
    const e=k==='F16'?[9.96,15.06]:A[k].r.userData.a,R=Math.max(e[0],e[1])*.5;return olc[k]={y:-b.min.y,R,c:V(0,(b.max.y+b.min.y)/2,(b.min.z+b.max.z)/2)}};
  let vk='';const _v=V(0,0,0),_w=V(0,0,0),_t=V(0,0,0);
  const vitKur=k=>{if(son==='vit'+k)return;son='vit'+k;vk=k;
    for(const n of[...SIRA,'ANADOLU'])if(A[n])A[n].g.visible=false;for(const n in ES)ES[n].g.visible=false;for(const o of[duman,takla,yel,dal,alan,koni,tekne,sono,bulut,...patlar,...izler])o.visible=false;
    dome.visible=zemin.visible=dag.visible=stars.visible=false;S.background=BG;yer.visible=yapi.visible=true;tavan.visible=false;f16.visible=false;api.mode=api.kilit=api.uzak=api.parla=0;genis=0;offX=offZ=0;
    golge.visible=true;golge.position.y=.015;golge.material.opacity=.7;sun.color.set('#fff1de');hemi.color.set('#9aa6b8');hemi.groundColor.set('#2a2622');dolgu.color.set('#e2e8f0');nokta.color.set('#ffd9a8');nokta.intensity=0;
    for(const m of mats)m.envMapIntensity=m.userData.e*1.05;if(k&&k!=='*'){const g=obj(k);if(g){durus(k);g.visible=true}}
    if(k==='*')for(const n of SIRA)if(A[n]){durus(n);A[n].g.visible=false}}; // başka sahneden dönen uçak hangarda yine park hâlinde dursun
  // hangar ışıkları: ana ışık, arkadan çizgi ışık, zemin
  const vitIsik=(T,a,b,c,r,m=T)=>{sun.intensity=2.8*a;dolgu.intensity=1.7*b;hemi.intensity=.32*Math.max(a,.15);YU.uL.value=c;YU.uYan.value=c;golgeAlan(sun,r);sun.target.position.copy(m);sun.position.copy(m).add(_v.set(9,20,15));dolgu.position.set(T.x-12,T.y+7,T.z-16);golge.position.x=T.x;golge.position.z=T.z;YU.uCx.value.set(T.x,T.z);yer.position.set(T.x,0,T.z);tavan.position.set(T.x,0,T.z);YU.uEye.value.copy(cam.position)};
  const yanSon=(x,t0)=>x<t0?0:x<t0+.03?1:x<t0+.06?.12:x<t0+.1?.9:x<t0+.13?.3:1; // floresan gibi titreyerek yanar
  const ciftKum=(a,t,k)=>{if(!a||!k)return;kum(a,.32*k*Math.sin(t*2.1),.35*k*(.5+.5*Math.sin(t*.8)),.26*k*Math.sin(t*1.6+1),.3*k*Math.sin(t*1.2+2))};
  const isiklar=t=>{const bl=(t%1.3<.07||(t+.22)%1.3<.06)?(gece?9:5):.15;for(const m of BEA)m.emissiveIntensity=bl;for(const m of FORM)m.emissiveIntensity=gece?1.8:.15};
  const kamera=(T,az,el,d,fov,sx,sy,asp)=>{cam.up.set(0,1,0);cam.position.set(T.x+Math.sin(az)*Math.cos(el)*d,Math.max(.45,T.y+Math.sin(el)*d),T.z+Math.cos(az)*Math.cos(el)*d);cam.lookAt(T);cam.fov=fov;cam.setViewOffset(asp,1,-sx*asp,sy,asp,1)};

  // uçak seçme ekranı: dokuz uçak hangarda yan yana, kamera seçilene kayar
  const spin={};
  api.secim=(pv,t,asp,dt)=>{vitKur('*');const ci=Math.round(pv),tel=asp<1;
    LISTE.forEach((k,i)=>{const g=obj(k);if(!g)return;const on=Math.abs(i-pv)<1.25&&(k==='F16'||!api.gizli);if(!on){g.visible=false;return}const o=olcu(k);g.visible=true;spin[k]=(spin[k]??0)+(i===ci?dt*.2:0);g.position.set(i*SP,o.y,0);g.rotation.set(0,.5+spin[k],0,'YXZ');
      if(k==='F16')f16.burn(0,t);else{const a=A[k];if(a.prop.length)pervane(a,0,dt);if(a.n.Goz)a.n.Goz.rotation.y=.5*Math.sin(t*.6+i)}});
    const i0=clamp(Math.floor(pv),0,LISTE.length-1),i1=Math.min(i0+1,LISTE.length-1),f=pv-i0,ra=k=>obj(k)?olcu(k):{R:7.5,c:V(0,0,0),y:2},A0=ra(LISTE[i0]),B0=ra(LISTE[i1]),R=lerp(A0.R,B0.R,f);
    _t.set(pv*SP,lerp(A0.c.y+A0.y,B0.c.y+B0.y,f)*.85,0);kamera(_t,.62+.06*Math.sin(t*.17),.12+.02*Math.sin(t*.23),R*(tel?3.3:2.05)+2,tel?40:30,tel?0:.13,tel?.2:.16,asp);
    vitIsik(_t,1,1,1,Math.min(26,R*1.12+Math.abs(pv-ci)*SP));isiklar(t);gece=0;return 0};

  // ---------------------------------------------------------------- uçağın kendi sitesi
  const HS={},hsKey={};
  // ilgi noktalarına bakan kamera: noktanın yönünden, alttakiler için alçaktan
  const noktalar=(k,liste)=>{if(HS[k])return HS[k];durus(k);const a=A[k],o=olcu(k),g=a.g;g.updateMatrixWorld(true);
    return HS[k]=liste.map(h=>{let L;if(Array.isArray(h[3]))L=V(...h[3]);else{const n=a.n[h[3]],b=new THREE.Box3();n.traverse(x=>{if(x.isMesh)b.expandByObject(x,false)});L=b.isEmpty()?n.getWorldPosition(V(0,0,0)):b.getCenter(V(0,0,0))}
      const d=L.clone().sub(o.c);let az=Math.atan2(d.x,d.z);if(Math.abs(d.x)<o.R*.3)az+=d.z>0?.75:-.75;const el=d.y<-.4?-.12:d.y>.4?.42:.16;return{L,az,el,T:o.c.clone().lerp(L,.5)}})};
  // kamera yolu: [p, [yön, yükseklik açısı, uzaklık (yarıçap katı), fov, sağa kayma, hedef x,y,z]]
  const yolu=(k,liste)=>{if(hsKey[k])return hsKey[k];const o=olcu(k),c=o.c,h=noktalar(k,liste);
    const G=TL.kart,K=[[G,[.55,.10,3.6,30,0,c.x,c.y,c.z]],[G+.45,[1.0,.14,3.4,30,.17,c.x,c.y,c.z]],[G+1.1,[-.4,.14,3.25,30,.17,c.x,c.y,c.z]],[G+1.6,[-1.0,.12,3.0,30,.15,c.x,c.y,c.z]]];
    let az=-1.0;const un=x=>{while(x-az>Math.PI)x-=Math.PI*2;while(x-az<-Math.PI)x+=Math.PI*2;az=x;return x};
    const M=TL.muh;K.push([M,[un(h[0].az),h[0].el,2.3,30,.15,...h[0].T.toArray()]]);
    h.forEach((q,i)=>{const z=un(q.az);K.push([M+.35+i*.7,[z,q.el,1.75,30,.15,...q.T.toArray()]],[M+.6+i*.7,[z+.08,q.el,1.7,30,.15,...q.T.toArray()]])});
    const s0=un(-1.55);K.push([TL.ozl+.25,[s0,.09,3.3,30,.2,c.x,c.y,c.z]],[TL.ozl+1.1,[s0+.15,.11,3.2,30,.2,c.x,c.y,c.z]],[TL.son+.25,[un(.6),.04,2.9,32,0,c.x,c.y*.9,c.z]],[TL.END,[un(.8),.08,2.8,32,0,c.x,c.y*.9,c.z]]);
    return hsKey[k]=K};
  let akt=-1;
  api.site=(k,p,t,asp,intro,liste)=>{const dt=clamp(t-lastT,0,.1),tel=asp<1;let b=1-smooth(seg(Math.abs(p-TL.gir),.01,.08));for(let i=0;i<=4;i++)b=Math.max(b,1-smooth(seg(Math.abs(p-(TL.g0+i*TL.gl)),.01,.08)));api.bulut=0;api.hs=-1;api.ofs=tel?0:.05;
    if(p<TL.gir){api.yer='giris';api.ofs=0;girI=intro;const fl=oyna(SIRA.indexOf(k),GIRIS[k],'gir'+k,clamp(p/TL.gir),t,asp,0);cam.setViewOffset(asp,1,0,tel?.08:0,asp,1);return fl}
    if(p>=TL.g0&&p<TL.g1){api.yer='gorev';const j=Math.min(3,Math.floor((p-TL.g0)/TL.gl)),u=(p-TL.g0)/TL.gl-j,fl=api.kare(SIRA.indexOf(k),(j+u)/4,t,asp);api.fade=api.uzak;return fl}
    lastT=t;api.yer='vitrin';api.fade=0;vitKur(k);const G0=TL.kart;const a=A[k],o=olcu(k),g=a.g,i=SIRA.indexOf(k);api.prep(i);
    const K=yolu(k,liste),q=keys(p,K),T=_t.set(q[5],q[6],q[7]);g.position.set(0,o.y,0);g.rotation.set(0,0,0,'YXZ');g.updateMatrixWorld(true);T.y+=o.y;
    // kamera yaklaşırken (2.3 -> 2.8) burun kalkar, motor güçlenir: buluta dalış
    const dal=0,sx=tel?0:q[4];kamera(T,q[0]+.02*Math.sin(t*.21),q[1]+.012*Math.sin(t*.27),q[2]*o.R*(tel?1.55:1),q[3]+(tel?12:0),sx,tel?(p<TL.muh?.14:.2):-.02,asp);
    if(dal>0){cam.position.y+=dal*o.R*.5;cam.fov+=dal*14}
    // ışıklar: girişte sırayla yanar
    vitIsik(T,1,1,1,o.R*1.12,zv.set(0,o.c.y+o.y,0));
    // girişte kontrol yüzeyleri test edilir, sonda motor çalışır
    const son_=smooth(seg(p,TL.son-.1,TL.son+.5)),test=p<TL.muh?smooth(seg(p,G0+.15,G0+.45))*(1-seg(p,G0+.9,G0+1.4)):son_;
    a.ail=a.flap=a.el=a.rud=0;kum(a,0,0,0,0);ciftKum(a,t,test);
    if(a.n.Canopy)kanopi(a,1-son_);
    if(a.alev){const pw=Math.max(son_*.3,dal*.9);yan(a,pw,t)}if(a.prop.length)pervane(a,Math.max(son_,dal),dt);
    if(a.n.Goz)a.n.Goz.rotation.y=.6*Math.sin(t*.5);const di=liste.findIndex(x=>x[3]==='DoorL');if(a.n.DoorL&&di>=0){const d=1-Math.abs(p-(TL.muh+.45+di*.7))/.55;kapak(a,smooth(clamp(d*1.8)))}
    // ilgi noktası
    if(p>=TL.muh-.1&&p<TL.ozl){api.hs=clamp(Math.round((p-TL.muh-.45)/.7),0,3)}
    isiklar(t);gece=0;return 0};
  api.nokta=(k,i,W,H)=>{const h=HS[k]?.[i];if(!h)return[-99,-99,false];const g=A[k].g;_v.copy(h.L);g.localToWorld(_v);const cl=_w.copy(cam.position);g.worldToLocal(cl);const o=olcu(k);
    const f=cl.sub(o.c).normalize().dot(_t.copy(h.L).sub(o.c).normalize())>-.1;_v.project(cam);return[(_v.x*.5+.5)*W,(-_v.y*.5+.5)*H,f]};

  // F0..F1 arası p'yi main.js yerel konuma çevirir: i uçak, q 0..1 ve uçak başına dört bölüm
  api.bolum=4;
  api.kare=(i,q,t,asp)=>{const k=SIRA[i],L=SAHNE[k],x=q*L.length,j=Math.min(L.length-1,Math.floor(x)),u=x-j;api.sah=`${j+1}/${L.length} · ${L[j][0]}`;return oyna(i,L[j],k+j,u,t,asp,1)};
  const oyna=(i,E,anah,u,t,asp,kes)=>{const dt=clamp(t-lastT,0,.1);lastT=t;const k=SIRA[i],a=A[k];api.prep(i);
    if(son!==anah){kur(k,E[1]);son=anah;api.mode=api.kilit=api.uzak=api.parla=0}
    api.hud=E[2](a,u,t,asp<1?1.75:1,dt);oto(a,dt);tekerDon(a.tk,offZ+a.g.position.z);
    const P=a.g.position;U.uT.value=t;U.uSun.value.copy(yon);G.uOff.value.set(offX,offZ);G.uEye.value.copy(cam.position);dome.position.copy(cam.position);stars.position.copy(cam.position);zemin.position.x=cam.position.x;zemin.position.z=cam.position.z;
    const ic=k==='TB2'&&alan.visible&&!a.g.visible;golgeAlan(sun,ic?15:Math.min(15,Math.max(...a.r.userData.a.slice(0,2))*.6+.5));sun.target.position.copy(ic?zv.set(0,0,0):P);sun.position.copy(sun.target.position).addScaledVector(yon,70);golge.position.x=P.x;golge.position.z=P.z;dag.position.x=cam.position.x;dag.position.z=cam.position.z;
    for(const p of patlar)if(p.visible)p.quaternion.copy(cam.quaternion);
    const bl=(t%1.3<.07||(t+.22)%1.3<.06)?(gece?9:5):.15;for(const m of BEA)m.emissiveIntensity=bl;for(const m of FORM)m.emissiveIntensity=gece?1.8:.15;
    // yazı paneline yer aç: uçak geniş ekranda sağa, telefonda yukarı kayar
    bulut.visible=!api.mode&&son!=='';BU.uSh.value.set(offX,Math.max(0,zemin.position.y+210),offZ);BU.uL.value=gece?.22:Math.min(1,sun.intensity/3.5);
    const tel=asp<1;cam.setViewOffset(asp,1,tel?0:-(api.ofs??.15)*asp*(1-.35*genis),tel?.17:-.02,asp,1);
    api.fade=kes?api.uzak:0;/* bölüm sınırında kararma yok, geçişi bulut perdesi örter */return api.parla||0};
  api.yenile=()=>{son=''};
  return api;
}
