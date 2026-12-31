// Blender'dan çıkan F-16 modelini yükler, gövde kaplamasını (panel çizgileri, boya, işaretler) canvas'ta çizer.
import {ac} from './kucuk.js';import {golgele} from './yuzey.js';
import * as THREE from 'three';
import {GLTFLoader} from '../vendor/examples/jsm/loaders/GLTFLoader.js';
import {rng,lerp,seg,smooth} from './util.js';import {tekerKur,tekerDon,topla,kutu} from './teker.js';

// Atlas: 4000x5200, 200 px = 1 m. Blender/f16.py içindeki atlas() ile aynı düzen.
const AW=4000,AH=5200;
const top=(x,s)=>[(5-x)*200,(s+1)*200], bot=(x,s)=>[2000+(5+x)*200,(s+1)*200];
const left=(s,z)=>[(s+1)*200,3200+(3.6-z)*200], right=(s,z)=>[(15-s)*200,4200+(3.6-z)*200];

export function moonStar(g,x,y,r,fg='#fff',bg='#b8081e'){ // ay yıldız
  g.fillStyle=fg;g.beginPath();g.arc(x-r*.35,y,r,0,7);g.fill();g.fillStyle=bg;g.beginPath();g.arc(x-r*.1,y,r*.8,0,7);g.fill();
  g.fillStyle=fg;g.beginPath();for(let i=0;i<5;i++){const a=Math.PI+i*4*Math.PI/5;g.lineTo(x+r*.82+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5)}g.fill();
}
export function roundel(g,[x,y],r){for(const[k,c]of[[1,'#a81022'],[.68,'#e9e6e0'],[.36,'#a81022']]){g.fillStyle=c;g.beginPath();g.arc(x,y,r*k,0,7);g.fill()}}

function paint(g,bump,sk){
  const R=rng(16),poly=(m,pts)=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...m(...p)));g.closePath()};
  const line=(m,pts,w=2.2,a=.55)=>{g.strokeStyle=bump?`rgba(0,0,0,${Math.min(1,a*1.6)})`:`rgba(18,22,26,${a})`;w*=.6;a*=.8;g.lineWidth=bump?w*1.5:w;g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...m(...p)));g.stroke();
    // perçinler
    g.fillStyle=bump?'rgba(255,255,255,.5)':'rgba(20,24,28,.30)';
    for(let i=1;i<pts.length;i++){const a0=m(...pts[i-1]),b0=m(...pts[i]),dx=b0[0]-a0[0],dy=b0[1]-a0[1],L=Math.hypot(dx,dy);if(L<60)continue;for(let d=8;d<L;d+=13){const x=a0[0]+dx*d/L-dy/L*7,y=a0[1]+dy*d/L+dx/L*7;g.fillRect(x-.7,y-.7,1.5,1.5)}}};
  const rect=(m,a0,b0,a1,b1,w,al)=>line(m,[[a0,b0],[a1,b0],[a1,b1],[a0,b1],[a0,b0]],w,al);
  const all=[top,bot],sides=[left,right],both=f=>{f(1);f(-1)};
  if(bump){g.fillStyle='#808080';g.fillRect(0,0,AW,AH)}
  else{
    const [LIGHT,MID,DARK]=sk?.f16||['#8e989f','#737d85','#4f585f'];
    g.fillStyle=MID;g.fillRect(0,0,2000,3200);g.fillStyle=LIGHT;g.fillRect(2000,0,2000,3200);
    g.fillStyle=MID;g.fillRect(0,3200,AW,2000);
    // üst yüzey: koyu "gunship gray" bölge
    g.fillStyle=DARK;poly(top,[[0,4.9],[.8,5.4],[1.3,6.6],[4.9,9.6],[4.9,11.3],[1.3,11.5],[1.1,12.0],[-1.1,12.0],[-1.3,11.5],[-4.9,11.3],[-4.9,9.6],[-1.3,6.6],[-.8,5.4]]);g.fill();
    for(const m of sides){g.fillStyle=DARK;poly(m,[[4.6,3.6],[4.9,.30],[6,.16],[12.2,.12],[12.6,.8],[11,1.1],[10.4,3.6]]);g.fill();
      g.fillStyle=LIGHT;poly(m,[[-1,-.30],[2,-.34],[6,-.5],[10,-.42],[14.6,-.3],[14.6,-3],[-1,-3]]);g.fill()}
    // radom
    g.fillStyle='rgba(70,76,82,.55)';for(const m of all){poly(m,[[-1,-1],[1,-1],[1,1.95],[-1,1.95]]);g.fill()}for(const m of sides){poly(m,[[-1,1],[1.95,1],[1.95,-1.2],[-1,-1.2]]);g.fill()}
    if(sk?.desen){g.save();g.scale(200,200);sk.desen(g,AW/200,AH/200,rng(77));g.restore()}
    // boya dalgalanması
    for(let i=0;i<2600;i++){const x=R()*AW,y=R()*AH,r=20+R()*120;const q=g.createRadialGradient(x,y,0,x,y,r),c=R()<.5?'255,255,255':'0,0,0';q.addColorStop(0,`rgba(${c},${.012+.03*R()})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
    // akış yönünde kir izleri
    for(let i=0;i<900;i++){const inTop=R()<.7,x=R()*AW,y=inTop?R()*3000:3200+R()*2000,L=40+R()*260,a=.03+.07*R();const q=inTop?g.createLinearGradient(0,y,0,y+L):g.createLinearGradient(x,0,x+(y<4200?L:-L),0);q.addColorStop(0,`rgba(20,20,20,${a})`);q.addColorStop(1,'rgba(20,20,20,0)');g.fillStyle=q;inTop?g.fillRect(x,y,2+R()*9,L):g.fillRect(y<4200?x:x-L,y,L,2+R()*6)}
    for(const m of all){const[a,b]=m(0,12.1);const q=g.createLinearGradient(0,b,0,b+420);q.addColorStop(0,'rgba(25,22,20,0)');q.addColorStop(1,'rgba(25,22,20,.55)');g.fillStyle=q;g.fillRect(a-230,b,460,460)}
  }
  // ---- panel çizgileri
  const LE=x=>10.12-(4.72-x)*.839,TE=x=>11.12+(4.72-x)*.015;
  for(const m of all)both(k=>{
    line(m,[[k*1.15,LE(1.15)+.5],[k*4.7,LE(4.7)+.16]],3.4,.8);                       // hücum kenarı flabı
    line(m,[[k*1.3,TE(1.3)-.78],[k*3.55,TE(3.55)-.46],[k*3.55,TE(3.55)]],3.6,.85);line(m,[[k*1.3,TE(1.3)-.78],[k*1.3,TE(1.3)]],3.6,.85); // flaperon
    for(const x of[1.9,2.5,3.1,3.75,4.35])line(m,[[k*x,LE(x)+.3],[k*x,TE(x)-.6]],1.8,.4);
    for(const t of[.36,.56])line(m,[[k*1.2,LE(1.2)+3.9*t],[k*4.65,LE(4.65)+1*t]],1.8,.38);
    rect(m,k*2.05,9.3,k*2.4,9.75,2,.45);rect(m,k*2.65,9.9,k*3.0,10.2,2,.45);
    line(m,[[k*1.12,12.7],[k*2.7,13.75]],1.8,.4);line(m,[[k*1.1,13.6],[k*2.72,14.05]],1.8,.4);line(m,[[k*1.9,12.75],[k*1.9,14.2]],1.6,.35);
    line(m,[[k*.62,4.4],[k*.8,7.2],[k*.88,11.6]],2,.5);line(m,[[k*.45,11.9],[k*1.05,11.9]],2.6,.6);line(m,[[k*.52,12.6],[k*1.05,12.6],[k*1.05,14]],3,.7);
  });
  for(const s of[1.95,2.6,5.4,6.2,7.1,8.0,8.9,9.8,10.7,11.6,12.5,13.15]){const w=s<3?.55:.9;for(const m of all)line(m,[[-w,s],[w,s]],s==1.95?3.4:2.1,s==1.95?.8:.5);for(const m of sides)line(m,[[s,1.0],[s,-1.4]],s==1.95?3.4:2.1,s==1.95?.8:.5)}
  for(const k of[-.28,.28]){line(top,[[k,6.1],[k,12.4]],2,.45);line(bot,[[k,5.2],[k,12.8]],2,.45)}
  for(const[a,b,c,d]of[[-.2,6.5,.2,7.0],[-.2,7.4,.2,7.85],[.36,8.2,.7,8.6],[-.7,9,-.36,9.5],[.36,10,.66,10.5],[-.66,10.9,-.34,11.3]])rect(top,a,b,c,d,2,.5);
  for(const[a,b,c,d]of[[-.24,6.3,.24,7.2],[.34,10.1,.7,10.8],[-.7,10.1,-.34,10.8],[-.2,11.2,.2,12]])rect(bot,a,b,c,d,2,.5);
  rect(top,-.11,8.9,.11,9.35,3,.8);                                                                     // yakıt ikmal yuvası
  for(const m of sides){
    line(m,[[2,.02],[5.6,.02]],2,.45);line(m,[[2,-.3],[4.6,-.38]],2,.4);line(m,[[6,-.55],[12.5,-.35]],2,.4);
    for(const[a,b,c,d]of[[2.15,-.05,2.7,-.28],[2.85,-.06,3.4,-.3],[3.6,0,4.2,-.34],[6.3,.3,6.9,.55],[7.6,-.2,8.3,-.55],[10.2,-.1,10.8,-.45],[11,.2,11.5,.45],[5.6,-.85,6.5,-1.15],[7.0,-.8,7.8,-1.0]])rect(m,a,b,c,d,2,.5);
    line(m,[[12.15,1.0],[13.0,2.98]],3.6,.85);line(m,[[10.5,1.2],[13.4,1.2]],2,.5);line(m,[[11.35,2.1],[13.5,2.1]],1.8,.4);line(m,[[12.1,2.72],[13.6,2.72]],2.4,.55);line(m,[[10.6,1.15],[12.6,2.95]],1.8,.4);
  }
  if(bump)return;
  // ---- işaretler
  const text=(m,a,b,t,px,c='#1d2226',al='center',rot=0)=>{g.save();g.translate(...m(a,b));g.rotate(rot);g.fillStyle=c;g.font=`700 ${px}px "Arial Narrow",Arial,sans-serif`;g.textAlign=al;g.textBaseline='middle';g.fillText(t,0,0);g.restore()};
  for(const m of sides){
    const[a,b]=m(12.62,2.42),w=170,h=112;g.save();g.translate(a,b);g.fillStyle='#b5081c';g.fillRect(-w/2,-h/2,w,h);moonStar(g,-8,0,30,'#fff','#b5081c');g.restore(); // kuyruk bayrağı
    text(m,12.05,1.62,'93-0669',62,'#23292e');text(m,11.75,1.36,'TÜRK HAVA KUVVETLERİ',24,'#23292e');
    roundel(g,m(8.6,-.28),52);text(m,6.1,-.98,'669',64,'#2a3035');
    text(m,3.1,.20,'KURTARMA ▸',20,'#d8b13a');text(m,6.6,-.62,'DİKKAT · HAVA ALIĞI',17,'#a52a2a');
    g.fillStyle='#a3262c';const[c,d]=m(5.62,-1.4);g.fillRect(c-5,d,10,130);
  }
  roundel(g,top(3.35,10.15),88);roundel(g,top(-3.35,10.15),88);roundel(g,bot(3.35,10.15),88);roundel(g,bot(-3.35,10.15),88);
  g.strokeStyle='rgba(220,215,200,.5)';g.lineWidth=4;g.strokeRect(top(.16,0)[0],top(0,8.82)[1],64,122);
  text(top,2.2,9.15,'BASMAYIN',18,'#23292e');text(top,-2.2,9.15,'BASMAYIN',18,'#23292e');
}

function atlas(scale,bump,sk){
  const c=document.createElement('canvas');c.width=AW*scale;c.height=AH*scale;const g=c.getContext('2d');g.scale(scale,scale);paint(g,bump,sk);
  const t=new THREE.CanvasTexture(c);t.flipY=false;t.anisotropy=8;if(!bump)t.colorSpace=THREE.SRGBColorSpace;return t;
}

let proto,ilkMap,simdi;
export function f16Kapla(low,sk){let b;proto.traverse(o=>{if(o.isMesh&&o.material.name==='Body')b=o.material});ilkMap??=b.map;const x=sk?atlas(low?.4:.6,false,sk):ilkMap;b.map=x;b.roughness=sk?.pr??.60;b.metalness=sk?.mt??0;if(simdi&&simdi!==ilkMap)simdi.dispose();simdi=x}
export const f16Kaynak=()=>proto;
export async function loadJet(low,onProgress){
  const gltf=await new GLTFLoader().loadAsync('assets/f16.glb?v=e31a0001',e=>e.total&&onProgress?.(e.loaded/e.total));
  proto=gltf.scene;ac(proto);
  const map=atlas(low?.5:.75,false),bumpMap=atlas(.5,true);
  const seen=new Set();
  proto.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;const m=o.material;if(seen.has(m))return;seen.add(m);
    if(m.name==='Body'){m.color.setScalar(.78);m.map=map;m.bumpMap=bumpMap;m.bumpScale=.9;m.roughness=.60;m.metalness=0}if(!/Glass|Nav|Burner/.test(m.name))golgele(m);
    if(/Store|Gear/.test(m.name))m.color.multiplyScalar(.7);if(m.name==='Glass'){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);outgoingLight+=vec3(.10,.065,.02)*(1.-fr)*.35;diffuseColor.a=clamp(mix(.34,.93,fr)+dot(outgoingLight,vec3(.22)),0.,.97);\n#include <opaque_fragment>`)};m.transparent=true;m.depthWrite=false;m.side=THREE.DoubleSide;m.envMapIntensity=2.2}
    if(m.name==='Nozzle'||m.name==='NozzleIn')m.side=THREE.DoubleSide});
  proto.traverse(o=>{if(o.isMesh&&o.material.name==='Glass'){o.castShadow=false;o.renderOrder=3}});
  // iniş takımı: teker ve jantı aksta, bacaklar gövdeye bağlandıkları noktada, kapaklar menteşede toplanır
  const G=proto.getObjectByName('Gear'),m=[...G.children],al=(re,s)=>m.filter(o=>re.test(o.name)&&(!s||Math.sign(kutu(o).getCenter(new THREE.Vector3()).x)===s));
  const ust=(ad,l,f)=>{const b=new THREE.Box3();l.forEach(o=>b.union(kutu(o)));return topla(ad,G,f(b),l)};
  const bn=al(/^(Strut|Wheel|Oleo)N|^LandingLight/);for(const s of[1,-1]){const st=al(/^StrutM/,s),w=al(/^WheelM/,s),b=kutu(st[0]);topla(s>0?'BacakL':'BacakR',G,new THREE.Vector3(s>0?b.min.x:b.max.x,b.max.y,(b.min.z+b.max.z)/2),[...st,...w]);ust(s>0?'KapakL':'KapakR',al(/^DoorM/,s),b=>new THREE.Vector3((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2))}
  {const b=kutu(al(/^StrutN/)[0]);topla('BacakN',G,new THREE.Vector3(0,b.max.y,(b.min.z+b.max.z)/2),bn);ust('KapakN',al(/^DoorN/),b=>new THREE.Vector3((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2))}
  tekerKur(G,o=>o.parent.children.find(h=>/_hub/.test(h.name)));
}

export const flameMat=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uP:{value:0}},
  vertexShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){vU=uv;vec3 p=position;p.y*=.35+uP*.9+.03*sin(uT*47.);vec4 m=modelViewMatrix*vec4(p,1.);vN=normalMatrix*normal;vV=-m.xyz;gl_Position=projectionMatrix*m;}`,
  fragmentShader:`varying vec2 vU;varying vec3 vN,vV;uniform float uP,uT;void main(){float l=clamp(1.-vU.y,0.,.9999);float f=pow(clamp(abs(dot(normalize(vN),normalize(vV))),.0001,1.),1.6);
    float dia=pow(.5+.5*cos(l*38.-.8),3.);vec3 c=mix(vec3(1.,.74,.42),vec3(1.,.46,.14),smoothstep(.0,.35,l));c=mix(c,vec3(1.,.26,.06),smoothstep(.35,1.,l));c=mix(c,vec3(1.,.86,.62),dia*(1.-l)*.8);c+=vec3(.05,.12,.42)*(1.-f)*smoothstep(.3,.0,l);
    float a=f*pow(1.-l,1.5)*(.55+dia*2.6*(1.-l))*uP*(.92+.08*sin(uT*90.+l*20.));gl_FragColor=vec4(max(c*a*1.7,0.),1.);}`});

/** Sahneye konacak bir F-16 kopyası */
export function makeJet({gear=true,tanks=true,bombs=true,flame=false}={}){
  const root=proto.clone(true),n={};root.traverse(o=>{if(o.name)n[o.name]??=o});
  n.Gear.visible=gear;n.Tanks.visible=tanks;n.Bombs.visible=bombs;
  const jet=new THREE.Group();jet.add(root);jet.n=n;
  const tk=[];n.Gear.traverse(o=>{if(/^Teker/.test(o.name))tk.push(o)});jet.don=y=>tekerDon(tk,y);
  const P=['BacakN','BacakL','BacakR','KapakN','KapakL','KapakR'].map(k=>[k,n[k],n[k].position.y]);
  // v 0 açık, 1 toplu: burun tekeri geriye, ana tekerler öne ve içe toplanır, kapaklar kapanır
  jet.takim=v=>{const k=smooth(seg(v,.3,.95));n.Gear.visible=v<.98;for(const[ad,o,y]of P){if(ad[0]==='K'){o.scale.y=1-.94*smooth(seg(v,.45,.95));continue}const bn=ad==='BacakN';o.rotation.x=(bn?1.5:-1.35)*v;o.position.y=y+k*(bn?.3:.3);o.scale.set(lerp(1,bn?.8:.15,k),lerp(1,bn?.75:.6,k),lerp(1,.35,k))}};
  if(flame){
    const burner=n.Burner.material.clone();n.Burner.material=burner;burner.emissive.set('#ff5a14');
    const mk=(r0,r1,L)=>{const g=new THREE.CylinderGeometry(r0,r1,L,32,24,true);g.translate(0,-L/2,0);return g};
    const a=new THREE.Mesh(mk(.40,.10,6.5),flameMat()),b=new THREE.Mesh(mk(.26,.03,4.2),a.material);
    for(const m of[a,b]){m.rotation.x=Math.PI/2;m.position.z=-6.7;m.renderOrder=5;jet.add(m)}
    const light=new THREE.PointLight('#ff8a3c',0,60,1.7);light.position.set(0,.3,-9.5);jet.add(light);
    jet.burn=(p,t)=>{a.material.uniforms.uP.value=p;a.material.uniforms.uT.value=t;a.visible=b.visible=p>.01;burner.emissiveIntensity=.4+p*5;light.intensity=p*95*(1+.06*Math.sin(t*60))};
    jet.burn(0,0);
  }
  // uçağı gizlerken ışığı sahnede bırak: ışık sayısı değişirse her şey yeniden derlenir
  jet.show=b=>{for(const c of jet.children)if(c.isLight){if(!b)c.intensity=0}else c.visible=b&&(!c.material?.uniforms?.uP||c.material.uniforms.uP.value>.01)};
  return jet;
}
