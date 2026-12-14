// Türk uçakları: sekiz ayrı model, sekiz ayrı sahne. Tek gök kubbe ve tek zemin gölgelendiricisi her uçakta başka ayarlanır.
import * as THREE from 'three';
import {GLTFLoader} from '../vendor/examples/jsm/loaders/GLTFLoader.js';
import {ac} from './kucuk.js';
import {flameMat,moonStar,roundel} from './jet.js';
import {clamp,lerp,seg,smooth,keys,rng,glows,starList,canvasTex} from './util.js';

export const SIRA=['KAAN','HURJET','HURKUS','KIZILELMA','AKINCI','TB2','ANKA3','AKSUNGUR'];
const V=(x,y,z)=>new THREE.Vector3(x,y,z),C=c=>new THREE.Color(c);

// ---------------------------------------------------------------- gövde boyası (metre cinsinden çizilir)
// hat: üstten görünen panel çizgileri [x, s], iki yana aynalanır. yan: [s, z, yazı, boy(m), renk]
const BOYA={
  KAAN:{c:'#69737b',c2:'#535c64',hat:[[[2.4,9.6],[4.6,12.1],[6.8,14.4]],[[2.5,15.6],[6.6,14.75]],[[4.4,16.1],[4.5,15.1]],[[.75,8.6],[.95,9],[.75,9.4],[.95,9.8],[.75,10.2]],[[.5,7.6],[1.5,9.2],[1.6,13.6],[.8,17.8]],[[2.1,18.6],[4.2,20]]],enine:[1.9,3.2,7.6,11,14.2,16.6],fin:[16.7,2.2],fs:.95,yan:[[8.6,-.1,'KAAN',.62,'#cfd6da'],[16.6,1.25,'TUSAŞ',.34,'#2a3035']],ro:[4.7,14,.62],zik:1},
  HURJET:{c:'#b9bfc3',c2:'#8d969c',serit:['#b3182b',-.02,.10],hat:[[[1.3,6.4],[4.4,8.7]],[[1.2,9],[4.3,9.2]],[[2.8,9.1],[2.8,9.9]],[[.8,11.2],[2.2,12.6]]],enine:[1.5,2.4,6.6,7.8,9.2,10.6,11.8],fin:[11.7,2.0],fs:.9,yan:[[8.2,-.42,'HÜRJET',.42,'#20262b'],[11.6,1.25,'TUSAŞ',.28,'#20262b']],ro:[3.1,8.5,.42]},
  HURKUS:{c:'#dcdedd',c2:'#c3c7c8',serit:['#b3182b',-.12,.16],burun:['#b3182b',1.05],hat:[[[.8,4.5],[4.7,4.75]],[[.8,5.45],[4.6,5.1]],[[2.7,5.35],[2.7,5.85]],[[.2,10.1],[2,10.2]]],enine:[1.1,1.9,2.6,6.5,7.6,8.8],fin:[10.1,1.6],fs:.7,yan:[[6.9,-.34,'HÜRKUŞ',.30,'#20262b']],ro:[3.6,4.75,.36]},
  KIZILELMA:{c:'#565d63',c2:'#444a50',hat:[[[1.9,8],[4.8,11.9]],[[1.6,12.2],[4.7,12.35]],[[3.2,9.6],[3.2,12.2]],[[.5,6],[1,7.4],[1,12]],[[.6,4],[.8,4.3],[.6,4.6],[.8,4.9],[.6,5.2]]],enine:[1.6,3,5.6,7.4,9.8,11.6],fin:[12.1,1.65],fs:.72,yan:[[7.6,.12,'KIZILELMA',.36,'#d9dee0']],elma:[5.1,.12,.26],ro:[3.2,11,.42],zik:1},
  AKINCI:{c:'#c9ced1',c2:'#aab2b7',hat:[[[1,4.9],[9.6,4.95]],[[3.2,4.95],[3.2,5.4]],[[6,4.9],[6,5.3]],[[8,4.9],[8,5.2]],[[4.4,4.3],[4.4,5.3]],[[.5,10.4],[2,11.5]]],enine:[.7,1.6,3.2,4.6,6,7.4,8.8,10],fin:[11.1,1.75],fs:.62,yan:[[6.7,.22,'BAYRAKTAR AKINCI',.30,'#20262b']],ro:[5.2,4.7,.34]},
  TB2:{c:'#cdd2d4',c2:'#b2b9bd',hat:[[[.7,2.85],[5.7,2.85]],[[2.2,2.85],[2.2,3.05]],[[4,2.85],[4,3]],[[3,2.3],[3,3]]],enine:[.5,1.2,1.9,2.7,3.3],fin:[6.05,.62],fs:.28,yan:[[2.0,.06,'BAYRAKTAR TB2',.17,'#20262b']],ro:[4.6,2.72,.17]},
  ANKA3:{c:'#4c545b',c2:'#3d444a',hat:[[[.3,.9],[6,5.4]],[[2.5,3.7],[6,5.95]],[[4,3.9],[3.9,5.2]],[[1.2,1.8],[1.2,5.6]],[[.8,2.1],[1,2.4],[.8,2.7],[1,3],[.8,3.3]]],enine:[1.2],fin:null,yan:[],ro:[3.9,4.1,.36],zik:1},
  AKSUNGUR:{c:'#d5d8d8',c2:'#b9bfc1',hat:[[[.6,5.2],[11.7,4.98]],[[4,5.2],[4,5.6]],[[7,5.1],[7,5.45]],[[9.6,5.05],[9.6,5.3]],[[5.5,4.5],[5.5,5.5]]],enine:[.8,1.7,2.9,4,5.2,6.6],fin:[11.75,1.6],fs:.6,yan:[[2.75,-.06,'AKSUNGUR',.30,'#20262b'],[11.7,1.02,'TUSAŞ',.2,'#20262b']],ro:[7.6,4.95,.3]}};

function boya(name,[S,L,H,zt],w){
  const b=BOYA[name],W=Math.max(S,L)+1,Hc=L+1+2*H,k=w/W,R=rng(name.length*31+name.charCodeAt(0));
  return canvasTex(w,Math.round(Hc*k),g=>{
    g.scale(k,k);const top=(x,s)=>[S/2+.5-x,s+.5],left=(s,z)=>[s+.5,L+1+zt-z],right=(s,z)=>[L+.5-s,L+1+H+zt-z];
    g.fillStyle=b.c;g.fillRect(0,0,W,Hc);
    const line=(m,pts,wd=.018,a=.5)=>{g.strokeStyle=`rgba(16,20,24,${a})`;g.lineWidth=Math.max(wd,1.15/k);g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...m(...p)));g.stroke()};
    // panel ton farkları, boya dalgası, akış yönünde kir
    for(let i=0;i<150;i++){const x=R()*W,y=R()*(L+1),a=.02+.05*R();g.fillStyle=R()<.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;g.fillRect(x,y,.3+R()*1.2,.3+R()*1)}
    for(let i=0;i<900;i++){const x=R()*W,y=R()*Hc,r=.1+R()*.8,q=g.createRadialGradient(x,y,0,x,y,r),c=R()<.5?'255,255,255':'0,0,0';q.addColorStop(0,`rgba(${c},${.015+.035*R()})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
    for(let i=0;i<420;i++){const t=R()<.6,x=R()*W,y=t?R()*L:L+1+R()*2*H,l=.2+R()*1.3,a=.04+.10*R(),d=t?0:(y<L+1+H?l:-l),q=g.createLinearGradient(x,y,x+d,t?y+l:y);q.addColorStop(0,`rgba(24,22,20,${a})`);q.addColorStop(1,'rgba(24,22,20,0)');g.fillStyle=q;t?g.fillRect(x,y,.012+R()*.04,l):g.fillRect(Math.min(x,x+d),y,l,.012+R()*.035)}
    // üst sırt koyu ton
    const q=g.createLinearGradient(S/2-.9,0,S/2+1.9,0);q.addColorStop(0,b.c2+'00');q.addColorStop(.5,b.c2);q.addColorStop(1,b.c2+'00');g.fillStyle=q;g.fillRect(S/2-.9,1.5,2.8,L);
    if(b.burun){g.fillStyle=b.burun[0];g.fillRect(0,0,W,.5+b.burun[1]);for(const m of[left,right]){const a=m(-1,zt),c=m(b.burun[1],zt-H);g.fillRect(Math.min(a[0],c[0]),a[1],Math.abs(a[0]-c[0]),H)}}
    if(b.serit)for(const m of[left,right]){g.fillStyle=b.serit[0];g.beginPath();[[.2,b.serit[1]],[L*.6,b.serit[1]+b.serit[2]],[L,b.serit[1]+1.1],[L,b.serit[1]+.85],[L*.6,b.serit[1]-b.serit[2]*.8],[.2,b.serit[1]-b.serit[2]*.7]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...m(...p)));g.fill()}
    for(const h of b.hat)for(const s of[1,-1])line(top,h.map(([x,y])=>[x*s,y]),.022,.55);
    for(const s of b.enine){const w2=b.zik?.14:0,a=[];for(let x=-.8;x<=.8;x+=.2)a.push([x,s+(Math.round(x*5)&1?w2:0)]);line(top,a);for(const m of[left,right]){const c=[];for(let z=-1.1;z<=.8;z+=.2)c.push([s+(Math.round(z*5)&1?w2*.7:0),z]);line(m,c,.018,.42)}}
    for(let i=0;i<16;i++){const x=(R()-.5)*S*.75,s=L*(.25+.6*R()),a=.12+R()*.2;line(top,[[x,s],[x+a,s],[x+a,s+a*1.3],[x,s+a*1.3],[x,s]],.012,.3)}
    // işaretler
    for(const m of[left,right]){
      if(b.fin){const[a,c]=m(...b.fin),w2=b.fs,h=w2*.66;g.save();g.translate(a,c);g.fillStyle='#c8102e';g.fillRect(-w2/2,-h/2,w2,h);moonStar(g,-w2*.05,0,w2*.18,'#fff','#c8102e');g.restore()}
      for(const[s,z,t,px,c]of b.yan){g.save();g.translate(...m(s,z));g.fillStyle=c;g.font=`700 100px "Arial Narrow",Arial,sans-serif`;g.scale(px/100,px/100);g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,0);g.restore()}
      if(b.elma){const[a,c]=m(b.elma[0],b.elma[1]),r=b.elma[2];g.fillStyle='#c8202e';g.beginPath();g.arc(a-r*.28,c,r*.62,0,7);g.arc(a+r*.28,c,r*.62,0,7);g.fill();g.strokeStyle='#c8202e';g.lineWidth=r*.16;g.beginPath();g.moveTo(a,c-r*.4);g.lineTo(a+r*.18,c-r*1.05);g.stroke()}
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
  const G={...U,uK:{value:0},uOff:{value:new THREE.Vector2()},uA:{value:C('#000')},uB:{value:C('#fff')},uEye:{value:V(0,0,0)},uFog:{value:.0004},uPist:{value:0},uGemi:{value:0},uAtis:{value:0},uKrater:{value:0}};
  const gg=new THREE.CircleGeometry(18000,64);gg.rotateX(-Math.PI/2);
  const zemin=new THREE.Mesh(gg,new THREE.ShaderMaterial({uniforms:G,vertexShader:`varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
    fragmentShader:`varying vec3 w;uniform vec2 uOff;uniform vec3 uA,uB,uEye;uniform float uK,uFog,uPist,uGemi,uAtis,uKrater;${N}${SKY}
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
    c=mix(c,sky(normalize(vec3(-v.x,.015,-v.z))),1.-exp(-D*uFog));gl_FragColor=vec4(c,1.);}`}));zemin.frustumCulled=false;zemin.renderOrder=-8;S.add(zemin);
  // ufuktaki dağlar
  const dag=new THREE.Group();S.add(dag);[[5200,520,.62,0],[3600,330,.40,40]].forEach(([r,h,f,o])=>{const n=360,p=[],ix=[],R=rng(9+o),ph=Array.from({length:7},()=>R()*6.28);for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;let y=0;for(let j=0;j<7;j++)y+=Math.sin(a*(3+j*j*1.0|0)+ph[j])/(1+j*.8);const q=h*(.45+.24*y);p.push(Math.cos(a)*r,-60,Math.sin(a)*r,Math.cos(a)*r,Math.max(10,q),Math.sin(a)*r);if(i<n)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({side:2,uniforms:{...U,uA:G.uA,f:{value:f}},vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 w;uniform vec3 uA;uniform float f;${N}${SKY}void main(){vec2 q=vec2(atan(w.z,w.x)*60.,w.y*.02);vec3 c=uA*(.5+.6*fb(q*vec2(1.,1.6)));c=mix(c,sky(normalize(vec3(w.x,w.y*.4,w.z))),f+.25*smoothstep(160.,0.,w.y));gl_FragColor=vec4(c,1.);}`}));m.renderOrder=-7;dag.add(m)});
  // ışıklar: sayı hep aynı kalır (değişirse gölgelendiriciler yeniden derlenir)
  const sun=new THREE.DirectionalLight('#fff',3),hemi=new THREE.HemisphereLight('#9ab','#543',.6),dolgu=new THREE.DirectionalLight('#9bd',.6),nokta=new THREE.PointLight('#ff8a3c',0,70,1.7);S.add(sun,sun.target,hemi,dolgu,nokta);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:160});sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;
  const golge=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.55}));golge.rotation.x=-Math.PI/2;golge.receiveShadow=true;S.add(golge);

  // ---------------------------------------------------------------- modeller
  const A={},mats=new Set(),api={scene:S,camera:cam,ready:false,fade:0,mode:0,hud:'',kilit:0,uzak:0};let root,TEX={};
  const temiz=s=>s.replace(/\.?\d{3}$/,'');
  api.load=new GLTFLoader().loadAsync('assets/filo.glb').then(gl=>{root=gl.scene;ac(root);
    root.traverse(o=>{if(!o.isMesh)return;const m=o.material;o.castShadow=o.receiveShadow=true;mats.add(m);if(m.userData.e===undefined)m.userData.e=1;
      if(m.name==='Glass'){o.castShadow=false;o.renderOrder=3;m.transparent=true;m.opacity=.45;m.depthWrite=false;m.side=THREE.DoubleSide;m.userData.e=2.4}
      if(m.name==='Disc'){o.castShadow=o.receiveShadow=false;o.renderOrder=4;m.transparent=true;m.depthWrite=false;m.side=THREE.DoubleSide;m.opacity=.13}
      if(/^Nozzle/.test(m.name))m.side=THREE.DoubleSide;if(m.name==='Dark'||m.name==='Cockpit'||m.name==='Tub')m.side=THREE.DoubleSide});
    [...root.children].forEach(r=>{const a={g:new THREE.Group(),n:{},prop:[],r};r.traverse(o=>{const k=temiz(o.name);a.n[k]??=o;if(/^Prop[LR]?$/.test(k))a.prop.push(o)});a.g.add(r);a.g.visible=false;S.add(a.g);A[r.name]=a;
      const dk=[];r.traverse(o=>/Disc/.test(o.name)&&dk.push(o));a.disc=dk;
      r.traverse(o=>{if(o.isMesh&&/^Nav/.test(o.material.name))o.castShadow=false})});
    // seyir ışıkları ve alevler
    const alev=(a,list,r,L)=>{a.fm=flameMat();a.alev=[];for(const[x,y,z]of list)for(const[k,l]of[[1,1],[.62,.66]]){const g=new THREE.CylinderGeometry(r*k,r*.22*k,L*l,28,20,true);g.translate(0,-L*l/2,0);const m=new THREE.Mesh(g,a.fm);m.rotation.x=Math.PI/2;m.position.set(x,y,z);m.renderOrder=5;a.g.add(m);a.alev.push(m)}};
    alev(A.KAAN,[[.74,-.05,-9.1],[-.74,-.05,-9.1]],.44,7);alev(A.HURJET,[[0,0,-6.1]],.35,5);alev(A.KIZILELMA,[[0,.02,-6.4]],.38,5.5);
    gemiYazi();api.ready=true;return api});
  api.prep=i=>{const k=SIRA[i],a=A[k];if(a.tex)return;a.tex=boya(k,a.r.userData.a,low?1024:2048);a.tex.flipY=false;a.r.traverse(o=>{if(o.isMesh&&/^Body/.test(o.material.name)){o.material.map=a.tex;o.material.color.set('#fff');o.material.roughness=.5;o.material.metalness=.22;o.material.needsUpdate=true}})};
  function gemiYazi(){const d=canvasTex(512,low?2048:3696,(g,w,h)=>{const k=w/32,R=rng(3);g.scale(k,h/231);g.fillStyle='#33373b';g.fillRect(0,0,32,231);for(let i=0;i<2600;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'170,175,180'},${.03+.06*R()})`;g.fillRect(R()*32,R()*231,.2+R()*2,.2+R()*3)}
      g.fillStyle='rgba(235,235,225,.85)';g.fillRect(1.2,0,.18,231);g.fillRect(17,44,.18,180);for(let s=2;s<215;s+=6)g.fillRect(8-.15,s,.3,3.6);g.strokeStyle='rgba(235,235,225,.8)';g.lineWidth=.22;for(const s of[66,92,118,144,170,196]){g.beginPath();g.ellipse(8,s,4.2,4.2,0,0,7);g.stroke();g.font='700 3px Arial';g.fillText(String((s-40)/26|0),11.6,s+5)}
      g.save();g.translate(22.5,18);g.rotate(Math.PI);g.font='700 7px "Arial Narrow",Arial';g.textAlign='center';g.fillText('L400',0,0);g.restore()});d.flipY=false;
    A.ANADOLU.r.traverse(o=>{if(o.isMesh&&o.material.name==='ShipDeck'){o.material.map=d;o.material.color.set('#fff');o.material.needsUpdate=true}});A.ANADOLU.g.position.y=20}

  // ---------------------------------------------------------------- sahneye özel parçalar
  // HÜRJET dumanı: kapalı sekiz çizen yol üzerinde sabit parçacıklar, uçağın geçtiği yerde belirip dağılır
  const yol=(a,o)=>o.set(58*Math.cos(a),26*Math.sin(2*a),9*Math.sin(a)),yolT=(a,o)=>o.set(-58*Math.sin(a),52*Math.cos(2*a),9*Math.cos(a)).normalize();
  const tv=V(0,0,0),nv=V(0,0,0),zv=V(0,0,0),pv=V(0,0,0),mx=new THREE.Matrix4(),wv=V(0,0,0);
  const cerceve=a=>{yolT(a,tv);const c=Math.cos(a);nv.set(-tv.y,tv.x,0).multiplyScalar(c*1.6).add(zv.set(0,0,Math.pow(Math.abs(Math.sin(a)),2)*.95+.05)).addScaledVector(tv,-nv.dot(tv)).normalize();wv.crossVectors(nv,tv).normalize();return mx.makeBasis(wv,nv,tv)};
  const DN=low?700:1500,dp=[],dc=[],da=[],dr=rng(4);for(let j=0;j<3;j++)for(let i=0;i<DN;i++){const a=i/DN*Math.PI*2;cerceve(a);yol(a,pv).addScaledVector(wv,[2.6,0,-2.6][j]).addScaledVector(tv,-7);dp.push(pv.x+(dr()-.5)*.5,pv.y+(dr()-.5)*.5,pv.z+(dr()-.5)*.5);dc.push(...(j===1?[.93,.94,.96]:[.80,.035,.06]));da.push(a,dr())}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));dg.setAttribute('color',new THREE.Float32BufferAttribute(dc,3));dg.setAttribute('a',new THREE.Float32BufferAttribute(da,2));
  const dm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uA:{value:0},uH:{value:800},uG:{value:1}},vertexShader:`attribute vec3 color;attribute vec2 a;varying vec4 c;uniform float uA,uH;void main(){float g=mod(uA-a.x,6.2832)/6.2832;vec3 q=position+vec3(0.,-g*2.,0.)+(a.y-.5)*g*vec3(3.,2.,3.);vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec4(color*(.82+.3*a.y),smoothstep(0.,.006,g)*pow(1.-smoothstep(.25,.86,g),1.3)*.55);gl_PointSize=clamp((.75+g*7.)*uH/-m.z,1.,300.);}`,
    fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,r)*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*gl_PointCoord.y),a);}`});
  const duman=new THREE.Points(dg,dm);duman.frustumCulled=false;duman.renderOrder=2;S.add(duman);
  // AKINCI radar yelpazesi
  const yel=new THREE.Mesh(new THREE.CircleGeometry(60,60,Math.PI/2-.95,1.9),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{uT:U.uT,uI:{value:1}},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){float r=length(p),a=atan(p.x,p.y);float sw=.82*sin(uT*1.1);float dir=sign(cos(uT*1.1));float d=(sw-a)*dir;float b=smoothstep(.5,0.,d)*step(0.,d)+smoothstep(.03,.0,abs(d))*.9;float g=smoothstep(.35,.0,abs(fract(r/10.)-.5)*10.-.0)*.5;g+=smoothstep(.012,.0,abs(fract(a/.316+.5)-.5)*.316)*.35;float f=smoothstep(60.,25.,r)*smoothstep(2.,7.,r)*smoothstep(.95,.85,abs(a));float al=clamp((b*.9+g*.5+.08)*f*uI,0.,.92);gl_FragColor=vec4(mix(vec3(0.,.16,.42),vec3(.25,.95,1.2),clamp(b*1.1,0.,1.)),al);}`}));yel.rotation.x=Math.PI/2;S.add(yel);
  // ANKA-3 radar dalgaları: gelen mavi, yana saçılan turuncu
  const dal=new THREE.Mesh(new THREE.PlaneGeometry(260,260),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{uT:U.uT,uI:{value:0}},vertexShader:`varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float uT,uI;void main(){vec2 s=vec2(0.,95.);float r=length(p-s);float w=pow(.5+.5*sin(r*.95-uT*5.),14.);float ar=abs(atan(p.x,s.y-p.y));float i=w*smoothstep(.62,.3,ar)*smoothstep(150.,70.,r)*smoothstep(4.,12.,r);float sh=smoothstep(7.,5.,abs(p.x)+p.y*.0)*step(p.y,-2.);i*=1.-sh*.85;
      float q=length(p);float a=abs(atan(p.x,p.y));float yan=smoothstep(.16,.02,abs(a-1.15))+smoothstep(.12,.02,abs(a-2.2))*.6;float o=pow(.5+.5*sin(q*1.25-uT*6.),10.)*yan*smoothstep(62.,12.,q)*smoothstep(5.,8.,q);gl_FragColor=vec4((vec3(.10,.55,1.)*i*.85+vec3(1.,.45,.08)*o)*uI,1.);}`}));dal.rotation.x=-Math.PI/2;dal.position.y=-1.1;S.add(dal);
  // TB2 atış alanı: boş konteyner hedef, çalılar, patlama
  const alan=new THREE.Group();S.add(alan);const hm=new THREE.MeshStandardMaterial({color:'#b9bcb8',roughness:.8,emissive:'#8a8a86',emissiveIntensity:.8}),hedef=new THREE.Group();alan.add(hedef);
  [[6,2.6,2.5,0,1.3,0],[6,2.6,2.5,.6,3.9,.2],[2.5,2.4,6,6.4,1.2,1.5]].forEach(b=>{const m=new THREE.Mesh(new THREE.BoxGeometry(b[0],b[1],b[2]),hm);m.position.set(b[3],b[4],b[5]);m.castShadow=m.receiveShadow=true;hedef.add(m)});
  const cr=rng(12),cali=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#3b4426',roughness:1}),low?160:320);for(let i=0;i<cali.count;i++){const a=cr()*6.28,r=66+cr()*150,s=.7+cr()*1.9;cali.setMatrixAt(i,mx.makeScale(s*1.2,s,s*1.2).setPosition(Math.cos(a)*r,s*.5,Math.sin(a)*r))}cali.castShadow=true;cali.frustumCulled=false;alan.add(cali);
  const top=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float k;${N}void main(){float r=length(v),f=fb(v*2.2+vec2(0.,-k*2.))*1.6;float d=smoothstep(1.,.35,r+f*.55-.25);float heat=smoothstep(.75,.0,k+r*.6);vec3 c=mix(vec3(.16,.14,.13),vec3(1.8,1.2,.7),heat);gl_FragColor=vec4(c,d*(1.-smoothstep(.55,1.,k)));}`}));top.renderOrder=6;alan.add(top);

  // ---------------------------------------------------------------- sekiz sahne
  // ayar: gök rengi (üst, ufuk), güneş yönü/rengi/gücü, zemin türü (0 yok, 1 deniz, 2 bulut, 3 kara) ve iki rengi, yüksekliği, sis, yıldız, ortam yansıması
  const AYAR={
    KAAN:{t:'#12275c',h:'#d08a68',s:[.80,.13,.50],sc:'#ffc394',i:4.2,z:2,a:'#2a3566',b:'#f3ab8c',y:-420,f:.00009,st:.5,e:.95,hm:1.5,cir:.3},
    HURJET:{t:'#0f4c9e',h:'#8fc0e6',s:[.45,.62,.64],sc:'#fff4dc',i:4,z:3,a:'#4d5b2d',b:'#a89a5e',y:-320,f:.00022,st:0,e:.8,hm:1.3,cir:.55,dag:1},
    HURKUS:{t:'#3d6ca8',h:'#f3c08a',s:[.80,.20,.42],sc:'#ffd29a',i:4.2,z:3,a:'#39451f',b:'#8d8a4a',y:0,f:.0003,st:0,e:.6,hm:.9,cir:.6,pist:1,dag:1},
    KIZILELMA:{t:'#2a4a78',h:'#e8a878',s:[.74,.22,.50],sc:'#ffc896',i:4.6,z:1,a:'#04222f',b:'#e9ddd0',y:0,f:.00022,st:0,e:.9,hm:1.4,cir:.7,gemi:1},
    AKINCI:{t:'#061a44',h:'#7fb2de',s:[.55,.45,-.55],sc:'#fff2dc',i:4.2,z:2,a:'#5f7da6',b:'#f4f3ee',y:-900,f:.00009,st:.25,e:.7,hm:1.1,cir:0},
    TB2:{t:'#4a7fb5',h:'#d8c9a8',s:[-.5,.5,.5],sc:'#ffeac4',i:3.8,z:3,a:'#5a5a30',b:'#b59f68',y:-700,f:.00022,st:0,e:.7,hm:1.2,cir:.5},
    ANKA3:{t:'#03060d',h:'#16263d',s:[.5,.55,-.6],sc:'#8fb0e8',i:2.8,z:2,a:'#04070f',b:'#1c2a42',y:-500,f:.00018,st:1,e:.6,hm:.9,cir:0},
    AKSUNGUR:{t:'#205a9c',h:'#b8d4e6',s:[0,1,0],sc:'#fff',i:3,z:1,a:'#052a3c',b:'#e8eef0',y:-260,f:.0002,st:0,e:.6,hm:1,cir:.5}};
  const gun=[[-.35,'#02040c','#0a1426','#7f9fd8',.9,1],[-.08,'#0b1636','#3a2c48','#ff8a5a',1,.7],[.04,'#24407a','#f08a4e','#ff9a58',2.6,.15],[.22,'#2f68ac','#f0c79a','#ffd9a8',3.8,0],[.6,'#1a56a6','#a9cde8','#fff4e2',4.2,0]];
  let son='',offX=0,offZ=0,lastT=0;const c0=C(),c1=C(),yon=V(0,0,0);
  const kur=k=>{const a=AYAR[k];U.uTop.value.set(a.t);U.uHor.value.set(a.h);U.uSunC.value.set(a.sc);sun.color.set(a.sc);sun.intensity=a.i;yon.set(...a.s).normalize();U.uCir.value=a.cir;G.uK.value=a.z;G.uA.value.set(a.a);G.uB.value.set(a.b);G.uFog.value=a.f;zemin.position.y=a.y;stars.material.uniforms.uI.value=a.st;stars.visible=a.st>0;hemi.intensity=a.hm;hemi.color.set(a.t).lerp(C('#fff'),.35);hemi.groundColor.set(a.b).multiplyScalar(.55);dolgu.intensity=.55;dolgu.position.set(-a.s[0],.35,-a.s[2]);dolgu.color.set(a.h);G.uPist.value=a.pist||0;G.uGemi.value=a.gemi||0;G.uAtis.value=0;G.uKrater.value=0;dag.visible=!!a.dag;dag.position.y=a.y;golge.visible=!!a.pist;
    for(const n of[...SIRA,'ANADOLU'])A[n].g.visible=n===k||(n==='ANADOLU'&&!!a.gemi);duman.visible=k==='HURJET';yel.visible=k==='AKINCI';dal.visible=k==='ANKA3';alan.visible=false;nokta.intensity=0;for(const m of mats)m.envMapIntensity=m.userData.e*a.e;offX=offZ=0};
  const yan=(a,p,t)=>{const u=a.fm.uniforms;u.uP.value=p;u.uT.value=t;a.alev.forEach(m=>m.visible=p>.01);for(const k of['Burner','BurnerL'])if(a.n[k]){a.n[k].material.emissive.set('#ff5a14');a.n[k].material.emissiveIntensity=.3+p*5}};
  const don=(a,hiz,t)=>{a.prop.forEach((o,i)=>o.rotation.z=(i?-1:1)*t*hiz);a.disc.forEach(d=>d.visible=hiz>8)};
  const kapak=(a,k)=>{a.n.DoorL.rotation.z=k*1.75;a.n.DoorR.rotation.z=-k*1.75};
  const bak=(x,y,z,tx,ty,tz,fov)=>{cam.up.set(0,1,0);cam.position.set(x,y,z);cam.lookAt(tx,ty,tz);cam.fov=fov};
  const kut=(yaw,pit,d,tx=0,ty=0,tz=0,fov=32)=>bak(tx+Math.sin(yaw)*Math.cos(pit)*d,ty+Math.sin(pit)*d,tz+Math.cos(yaw)*Math.cos(pit)*d,tx,ty,tz,fov);

  const SAHNE={
    // gün batımında bulut üstü: ters döner, gövde içi yuvasını açar, füzeyi bırakır, art yakıcıyla uzaklaşır
    KAAN(a,q,t,m,dt){offZ+=dt*260;const r=keys(q,[[.22,0],[.42,2.25],[.72,2.25],[.86,0]]),ac_=smooth(seg(q,.38,.48))*(1-smooth(seg(q,.70,.78))),git=Math.pow(seg(q,.84,1),2.2);
      a.g.position.set(0,Math.sin(t*.7)*.15,git*190);a.g.rotation.set(-.04-.16*smooth(seg(q,.84,.95)),0,r+Math.sin(t*.5)*.04,'YXZ');kapak(a,ac_);
      const f=seg(q,.52,.70);[['Gok',0],['Gok2',.18]].forEach(([n,g],i)=>{const o=a.n[n];o.userData.y??=o.position.y;o.userData.z??=o.position.z;const k=clamp((f-g)/(1-g));o.position.y=o.userData.y-3.2*smooth(seg(k,0,.35))-k*1.5;o.position.z=o.userData.z+Math.pow(seg(k,.28,1),2)*130});
      yan(a,.28+.72*smooth(seg(q,.80,.9)),t);nokta.position.set(0,0,-13+git*190);nokta.intensity=40+120*seg(q,.8,.9);
      kut(keys(q,[[0,.62],[.4,1.15],[.7,.75],[.9,3.1],[1,3.5]])+Math.sin(t*.15)*.03,keys(q,[[0,.16],[.4,.12],[.72,.2],[1,.22]]),keys(q,[[0,30],[.45,25],[.7,27],[1,34]])*m,0,0,0,32);
      return q<.38?'Azami hız Mach 1,8':q<.74?'Gövde içi silah yuvası '+(ac_>.5?'açık':'kapanıyor'):'Art yakıcı devrede'},
    // mavi gökte kırmızı beyaz dumanla sekiz çizer
    HURJET(a,q,t,m,dt){offZ+=dt*20;const u=t*.62+q*5+.4;cerceve(u);a.g.quaternion.setFromRotationMatrix(mx);yol(u,a.g.position);dm.uniforms.uA.value=u%(Math.PI*2)+Math.PI*2;dm.uniforms.uH.value=innerHeight*(cam.userData.pr||1)*.5/Math.tan(cam.fov*Math.PI/360);yan(a,.35,t);nokta.position.copy(a.g.position).addScaledVector(tv,-8);nokta.intensity=12;
      const z=smooth(seg(q,.30,.62))*(1-.12*smooth(seg(q,.8,1))),P=a.g.position;const d=lerp(34,m>1?265:168,z);bak(lerp(P.x+10,0,z)+Math.sin(t*.1)*2,lerp(P.y-5,-22,z),lerp(P.z+d,d,z),lerp(P.x,0,z),lerp(P.y,2,z),lerp(P.z,0,z),lerp(34,42,z));
      return z<.5?'Azami hız Mach 1,4':'Kırmızı beyaz dumanla sekiz figürü'},
    // pistte motor çalıştırır, hızlanır, kalkar, takımlarını toplar
    HURKUS(a,q,t,m,dt){const kos=seg(q,.24,.56),hiz=smooth(seg(q,.05,.2)),v=62*Math.pow(kos,1.2);offZ+=dt*v+Math.max(0,q-(a.q??q))*900*kos;a.q=q;const h=Math.pow(seg(q,.56,1),1.5)*46,burun=smooth(seg(q,.50,.6))*(.17-.05*seg(q,.8,1));
      a.g.position.set(0,1.78+h+(kos>0&&h<.01?Math.sin(t*31)*.008:0),0);a.g.rotation.set(-burun,0,.03*Math.sin(t*.8)*seg(h,2,20)-.22*smooth(seg(q,.82,1)),'YXZ');if(h<.4)a.g.position.y+=Math.sin(burun)*.35;
      const g=smooth(seg(q,.68,.84));a.n.GearN0.rotation.x=-g*1.6;for(const k of['GearM0','GearM1'])a.n[k].rotation.z=(k==='GearM0'?1:-1)*-g*1.5;for(const k of['GearN0','GearM0','GearM1'])a.n[k].visible=g<.98;
      a.aci=(a.aci||0)+dt*hiz*34;a.prop[0].rotation.z=a.aci;a.disc[0].visible=hiz>.35;a.disc[0].material.opacity=.13*hiz;golge.position.y=.02;
      kut(keys(q,[[0,.42],[.24,.75],[.56,1.35],[1,2.35]]),keys(q,[[0,.05],[.5,.06],[.75,.0],[1,-.02]])+.0,keys(q,[[0,11.5],[.3,16],[.56,17],[1,21]])*m,0,1.5+h*.985,0,36);cam.position.y=Math.max(cam.position.y,.75);
      return q<.24?(hiz<.95?'Motor çalışıyor':'Kalkışa hazır'):h<.3?'Hız '+Math.round(v*3.6)+' km/sa':'İrtifa '+Math.round(h)+' m'},
    // TCG Anadolu'nun kısa pistinden rampayla havalanır (temsili)
    KIZILELMA(a,q,t,m,dt){const k=seg(q,.14,.56),s=152*(1-Math.pow(k,1.9)),uc=seg(q,.56,1);let z=-s,y=20+1.95,e=0;const rz=s+1;if(rz<44){const o=1-rz/44;y+=5.2*o*o;e=Math.atan(10.4*o/44)}
      if(uc>0){z=uc*210+uc*uc*260;y+=uc*48-11*Math.sin(Math.min(1,uc*3)*Math.PI)*.12;e=lerp(.235,.12,smooth(uc))}
      a.g.position.set(8,y,z);a.g.rotation.set(-e,0,-.35*smooth(seg(uc,.35,.8)),'YXZ');offZ=0;G.uGemi.value=1;const g=smooth(seg(uc,.12,.42));a.n.GearN0.rotation.x=-g*1.6;a.n.GearM0.rotation.x=a.n.GearM1.rotation.x=-g*1.6;for(const n of['GearN0','GearM0','GearM1'])a.n[n].visible=g<.98;kapak(a,0);
      const b=.12+.88*smooth(seg(q,.08,.2));yan(a,b,t);nokta.position.set(8,y+.4,z-9.5);nokta.intensity=b*80;
      if(q<.36){const u=smooth(seg(q,0,.36));bak(8+lerp(13,-5,u)*m,y+lerp(1.4,3.4,u)*m,z+lerp(17,-21,u)*m,8,y+.3,z+lerp(0,9,u),38)}
      else{const u=smooth(seg(q,.36,.62)),w=smooth(seg(q,.55,.70));const ax=lerp(8-5*m,44,u),ay=lerp(y+3.4*m,31,u),az=lerp(z-21*m,34,u);const d=1+.45*seg(q,.8,1);bak(lerp(ax,8+19*m*d,w),lerp(ay,y+4,w),lerp(az,z+17*m*d,w),8,lerp(y,y+.3,w),z+lerp(9*(1-u),0,w),lerp(38,36,u))}
      return uc>0?'Uçuş güvertesinden ayrıldı':k>0?'Kalkış koşusu, '+Math.round(s)+' m kaldı':'TCG Anadolu güvertesi (temsili)'},
    // stratosferin dibinde süzülür, burnundaki radar ileriyi tarar, irtifa sayacı tırmanır
    AKINCI(a,q,t,m,dt){offZ+=dt*70;don(a,26,t);a.g.position.set(0,Math.sin(t*.5)*.25,0);a.g.rotation.set(-.035,0,.10*Math.sin(t*.22)+keys(q,[[.3,0],[.5,-.16],[.75,0]]),'YXZ');a.n.Goz.rotation.y=1.3*Math.sin(t*.5);yel.position.set(0,.1,5.2);yel.material.uniforms.uI.value=smooth(seg(q,.36,.5));
      kut(keys(q,[[0,.55],[.4,-.35],[.7,-.75],[1,-2.4]])+.03*Math.sin(t*.2),keys(q,[[0,-.06],[.35,.28],[.62,.62],[1,.16]]),keys(q,[[0,22],[.4,25],[.65,40],[1,26]])*m,0,.4,keys(q,[[.3,0],[.62,9],[1,0]]),32);
      return'İrtifa '+Math.round(lerp(9000,13752,smooth(seg(q,.05,.8)))).toLocaleString('tr-TR')+' m'+(q>.8?' (rekor)':'')},
    // önce uçağın dışı, sonra kendi kamerasının gözünden atış alanı
    TB2(a,q,t,m,dt){const ic=q>.40&&q<.86;api.mode=ic?3:0;api.kilit=ic?.35+.65*smooth(seg(q,.46,.54)):0;a.g.visible=!ic;alan.visible=ic;api.uzak=Math.max(1-Math.abs(q-.40)/.025,1-Math.abs(q-.86)/.025,0);zemin.position.y=ic?0:-700;G.uAtis.value=ic?1:0;G.uFog.value=ic?.00012:.00022;
      for(const k of['GearN0'])a.n[k].visible=true;
      if(!ic){offZ+=dt*36;G.uOff.value.set(offX,offZ);don(a,30,t);a.g.position.set(0,Math.sin(t*.6)*.12,0);a.g.rotation.set(-.03,0,-.12+.05*Math.sin(t*.4),'YXZ');a.n.Goz.rotation.y=.4*Math.sin(t*.7);
        if(q<.5)kut(keys(q,[[0,1.0],[.25,.2],[.40,.12]]),keys(q,[[0,.22],[.25,-.08],[.40,-.16]]),keys(q,[[0,13.5],[.25,9],[.36,3.4],[.40,1.0]])*(q<.34?m:1),0,keys(q,[[0,.1],[.3,-.1],[.38,-.46]]),keys(q,[[0,0],[.28,.6],[.38,1.95]]),34);
        else kut(2.6+.2*seg(q,.86,1),.2,12.5*m,0,.1,0,34);return'Havada kalış rekoru 27 sa 3 dk'}
      offX=offZ=0;const h=.06*t+q*1.2,f=seg(q,.64,.84),im=f>0;kut(h,.62,430,0,1.5,0,lerp(13,7,smooth(seg(q,.42,.56)))*(m>1?1.5:1));cam.position.x+=Math.sin(t*2.3)*.25;cam.position.y+=Math.sin(t*3.1)*.2;hedef.visible=!im;G.uKrater.value=smooth(seg(f,0,.25));top.visible=im&&f<1;top.material.uniforms.k.value=f;const sc=lerp(14,62,Math.sqrt(f));top.scale.set(sc,sc,1);top.position.set(0,sc*.36,0);top.quaternion.copy(cam.quaternion);api.parla=im?Math.max(0,1-f/.09):0;
      return im?'İsabet':q>.54?'Lazerle işaretlendi':'Hedef aranıyor'},
    // gece: yerdeki radarın dalgaları gövdeye çarpıp yana saçılır
    ANKA3(a,q,t,m,dt){offZ+=dt*120;a.g.position.set(0,Math.sin(t*.6)*.1,0);a.g.rotation.set(-.02,0,.07*Math.sin(t*.35),'YXZ');kapak(a,0);dal.material.uniforms.uI.value=smooth(seg(q,.22,.38))*(1-smooth(seg(q,.86,.97)));
      kut(keys(q,[[0,2.55],[.28,1.5],[.6,.62],[1,.15]]),keys(q,[[0,.2],[.3,.34],[.6,.72],[.85,.6],[1,.12]]),keys(q,[[0,15],[.3,20],[.6,31],[.85,28],[1,14]])*m,0,0,keys(q,[[.3,0],[.6,7],[.85,5],[1,0]]),34);
      return q<.25?'Kuyruksuz gövde':q<.9?'Radar dalgaları yana saçılıyor':'Uçan kanat'},
    // 50 saatlik uçuş hızlandırılmış: güneş iki kez doğup batar
    AKSUNGUR(a,q,t,m,dt){offZ+=dt*55;don(a,26,t);const sa=clamp(q*1.12-.05)*50,g=(sa+8)%24,al=(g-6)/12*Math.PI,el=Math.sin(al)*.95;a.g.position.set(0,Math.sin(t*.5)*.2,0);a.g.rotation.set(-.03,0,.08*Math.sin(t*.25),'YXZ');a.n.Goz.rotation.y=Math.sin(t*.4);
      let i=1;while(i<gun.length-1&&el>gun[i][0])i++;const A0=gun[i-1],B0=gun[i],k=clamp((el-A0[0])/(B0[0]-A0[0]));U.uTop.value.set(A0[1]).lerp(c0.set(B0[1]),k);U.uHor.value.set(A0[2]).lerp(c0.set(B0[2]),k);c1.set(A0[3]).lerp(c0.set(B0[3]),k);
      const gece=el<-.05;yon.set(Math.cos(al)*.8*(gece?-1:1),gece?.5:Math.max(el,.03),.55).normalize();U.uSunC.value.copy(c1).multiplyScalar(gece?.25:1);sun.color.copy(c1);sun.intensity=lerp(A0[4],B0[4],k);stars.visible=true;stars.material.uniforms.uI.value=lerp(A0[5],B0[5],k);hemi.color.copy(U.uTop.value).lerp(c0.set('#fff'),.2);hemi.intensity=lerp(.45,1.1,clamp(el+.4));for(const M of mats)M.envMapIntensity=M.userData.e*lerp(.22,.65,clamp(el*2+.5));G.uA.value.set('#052a3c').multiplyScalar(lerp(.15,1,clamp(el*2+.5)));G.uB.value.set('#e8eef0').multiplyScalar(lerp(.1,1,clamp(el*2+.5)));
      kut(lerp(.75,-.65,smooth(q))+.02*Math.sin(t*.2),keys(q,[[0,.10],[.5,.24],[1,.06]]),keys(q,[[0,29],[.5,32],[1,26]])*m,0,.5,-.5,32);
      return'Uçuşun '+Math.round(sa)+'. saati, yerel saat '+String(Math.floor(g)).padStart(2,'0')+'.00'}
  };
  // F0..F1 arası p'yi main.js yerel konuma çevirir: i uçak, q 0..1
  api.kare=(i,q,t,asp)=>{const dt=clamp(t-lastT,0,.1);lastT=t;const k=SIRA[i],a=A[k];api.prep(i);if(son!==k){kur(k);son=k;api.mode=api.kilit=api.uzak=api.parla=0}
    api.hud=SAHNE[k](a,q,t,asp<1?1.75:1,dt);const P=a.g.position;U.uT.value=t;U.uSun.value.copy(yon);G.uOff.value.set(offX,offZ);G.uEye.value.copy(cam.position);dome.position.copy(cam.position);stars.position.copy(cam.position);zemin.position.x=cam.position.x;zemin.position.z=cam.position.z;
    const ic=k==='TB2'&&alan.visible;sun.target.position.copy(ic?zv.set(0,0,0):P);sun.position.copy(sun.target.position).addScaledVector(yon,70);golge.position.x=P.x;golge.position.z=P.z;dag.position.x=cam.position.x;dag.position.z=cam.position.z;
    // yazı paneline yer aç: uçak geniş ekranda sağa, telefonda yukarı kayar
    const tel=asp<1,e=k==='HURJET'?smooth(seg(q,.3,.62)):0;cam.setViewOffset(asp,1,tel?0:-.15*asp*(1-.35*e),tel?.17:-.02,asp,1);
    api.fade=Math.max(1-smooth(seg(q,0,.06)),smooth(seg(q,.94,1)),api.uzak);return api.parla||0};
  return api;
}
