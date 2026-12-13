// Gece pisti: taksi, kalkış koşusu, havalanma
import * as THREE from 'three';
import {seg,smooth,keys,rng,canvasTex,glows,starList,lerp,out3} from './util.js';
import {makeJet} from './jet.js';

export function runway(low){
  const S=new THREE.Scene();S.background=new THREE.Color('#05070d');S.fog=new THREE.FogExp2('#080b13',.0021);S.environmentIntensity=.1;
  const R=rng(4),HW=23,WD=new THREE.Group();WD.scale.z=-1;S.add(WD); // dünya z'de aynalı: uçak ekranda sağa gider
  // beton pist dokusu: 46 m x 60 m
  const conc=canvasTex(low?1536:2304,low?2048:3072,(g,w,h)=>{
    const Z=w/1536;g.scale(Z,Z);w/=Z;h/=Z;g.fillStyle='#8b8b88';g.fillRect(0,0,w,h);
    for(let i=0;i<22000;i++){const v=R()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${.02+.04*R()})`;const r=.5+R()*R()*9;g.fillRect(R()*w,R()*h,r,r)}
    for(let y=0;y<10;y++)for(let x=0;x<8;x++){g.fillStyle=`rgba(${R()<.5?'20,20,24':'230,230,225'},${.02+.06*R()})`;g.fillRect(x*w/8,y*h/10,w/8,h/10)}
    g.strokeStyle='rgba(25,25,28,.7)';g.lineWidth=2.5;for(let x=1;x<8;x++){g.beginPath();g.moveTo(x*w/8,0);g.lineTo(x*w/8,h);g.stroke()}for(let y=0;y<10;y++){g.beginPath();g.moveTo(0,y*h/10);g.lineTo(w,y*h/10);g.stroke()}
    for(let i=0;i<26;i++){let x=R()*w,y=R()*h,a=R()*6.28;g.strokeStyle='rgba(15,15,17,.8)';g.lineWidth=1+R()*2;g.beginPath();g.moveTo(x,y);for(let k=0;k<22;k++){a+=(R()-.5)*1.1;x+=Math.cos(a)*13;y+=Math.sin(a)*13;g.lineTo(x,y)}g.stroke()}
    for(let i=0;i<70;i++){const x=w/2+(R()-.5)*w*.3,q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(10,10,12,.0)');q.addColorStop(.5,`rgba(10,10,12,${.1*R()})`);q.addColorStop(1,'rgba(10,10,12,0)');g.fillStyle=q;g.fillRect(x,0,4+R()*16,h)}
    g.fillStyle='rgba(232,232,226,.92)';g.fillRect(w*.035,0,w*.022,h);g.fillRect(w*.943,0,w*.022,h);g.fillRect(w/2-10,0,20,h*.55);
  },{repeat:true});conc.repeat.set(1,40);
  const grass=canvasTex(1024,1024,(g,w,h)=>{g.fillStyle='#3b3d3a';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=R()*90|0;g.fillStyle=`rgba(${v},${v+4},${v},.35)`;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*6)}},{repeat:true});grass.repeat.set(90,130);
  const plane=(w,l,mat,x,y,z=700)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;WD.add(m);return m};
  const std=o=>new THREE.MeshStandardMaterial(o);
  plane(1800,2600,std({map:grass,roughness:1}),0,-.06);
  plane(HW*2,2400,std({map:conc,bumpMap:conc,bumpScale:1.5,roughness:.72}),0,0);
  const apron=conc.clone();apron.repeat.set(3,10);plane(120,620,std({map:apron,roughness:.8,color:'#a9a9a9'}),-118,-.03,60);
  const con2=std({map:grass,color:'#8f9294',roughness:1});plane(9,2400,con2,HW+4.5,-.02);plane(9,2400,con2,-HW-4.5,-.02);
  // eşik çizgileri
  const white=std({color:'#d9d9d4',roughness:.7});for(let i=0;i<12;i++){const x=(i<6?-20+i*3:5+(i-6)*3);plane(1.7,34,white,x,.015,330)}

  // ışıklar
  const G=[];for(let z=-480;z<1500;z+=30)for(const x of[-HW-1.4,HW+1.4]){G.push({p:[x,.42,z],s:z>900?2.2:1.5,c:z>900?'#ffb13d':'#fff0cf',i:1.4})}
  for(let x=-21;x<=21;x+=3)G.push({p:[x,.5,1500],s:5,c:'#ff2d1f',i:2});
  for(let z=-480;z<1500;z+=45)G.push({p:[-60,.4,z],s:1,c:'#3f74ff',i:1.6});
  const fix=new THREE.InstancedMesh(new THREE.CylinderGeometry(.1,.16,.36,8),std({color:'#222'}),140);const M4=new THREE.Matrix4();let fi=0;
  for(let z=-480;z<1500&&fi<140;z+=30)for(const x of[-HW-1.4,HW+1.4])fix.setMatrixAt(fi++,M4.makeTranslation(x,.18,z));fix.count=fi;WD.add(fix);
  const dark=std({color:'#14171b',roughness:.75,metalness:.3}),roof=std({color:'#22262c',roughness:.6,metalness:.5});
  const box=(w,h,d,x,y,z,m=dark)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);WD.add(o);return o};
  // projektör direkleri
  for(const z of[-150,-85,-20,45,110,190,270]){box(.35,19,.35,-64,9.5,z);box(3,.5,.6,-64,19,z);for(const k of[-1,1])G.push({p:[-63.6,19,z+k*.9],s:8,c:'#ffb54d',i:1.5})}
  // hangarlar
  const win=canvasTex(512,64,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let y=0;y<3;y++)for(let x=0;x<32;x++)if(R()<.72){g.fillStyle=R()<.8?'#ffae45':'#ffe2ac';g.globalAlpha=.4+.6*R();g.fillRect(x*16+3,y*21+5,10,11)}});
  for(const[z,w]of[[-120,46],[-60,46],[10,54],[86,46]]){box(34,8,w,-132,4,z);const a=new THREE.Mesh(new THREE.CylinderGeometry(17.2,17.2,w+1,28,1,false,0,Math.PI),roof);a.rotation.set(Math.PI/2,0,Math.PI/2,'YXZ');a.rotation.set(-Math.PI/2,0,0);a.geometry.rotateY(-Math.PI/2);a.scale.z=.42;a.position.set(-132,8,z);WD.add(a);
    G.push({p:[-114.6,7,z],s:5,c:'#ffd9a0',i:1})}
  const off=box(16,11,78,-128,5.5,178);off.material=[0,1,2,3,4,5].map(i=>i==0?new THREE.MeshBasicMaterial({map:win}):dark);
  for(const z of[250,266,290]){const t=new THREE.Mesh(new THREE.CylinderGeometry(5,5,12,20),std({color:'#8b97a8',roughness:.5}));t.position.set(-110,6,z);WD.add(t);G.push({p:[-104,11,z],s:2,c:'#cfe0ff',i:1})}
  // kule
  const tw=new THREE.Group();const add=(g,m,y)=>{const o=new THREE.Mesh(g,m);o.position.y=y;tw.add(o)};
  add(new THREE.CylinderGeometry(2.6,3.4,27,12),dark,13.5);add(new THREE.CylinderGeometry(5.2,3.4,2,12),roof,28);add(new THREE.CylinderGeometry(5.6,4.9,3.4,12),new THREE.MeshBasicMaterial({color:'#5a4526'}),30.6);add(new THREE.CylinderGeometry(5.9,5.9,.6,12),roof,32.6);add(new THREE.CylinderGeometry(.1,.1,7,6),dark,36);tw.position.set(-100,0,134);WD.add(tw);
  G.push({p:[-100,39.6,134],s:7,c:'#ff2a1a',i:1.6},{p:[-95,30.6,134],s:9,c:'#ffd08a',i:.7});
  // radar kafesi
  const lat=new THREE.LineBasicMaterial({color:'#7d8ea8'}),lp=[];for(let i=0;i<9;i++){const a=3.2*(1-i/11),b=3.2*(1-(i+1)/11),y=i*3.4,c=[[-1,-1],[1,-1],[1,1],[-1,1]];c.forEach((q,j)=>{const n=c[(j+1)%4];lp.push(q[0]*a,y,q[1]*a,q[0]*b,y+3.4,q[1]*b,q[0]*a,y,q[1]*a,n[0]*b,y+3.4,n[1]*b,q[0]*a,y,q[1]*a,n[0]*a,y,n[1]*a)})}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));const mast=new THREE.LineSegments(lg,lat);mast.position.set(-88,0,420);WD.add(mast);G.push({p:[-88,32,420],s:9,c:'#ff3524',i:1.6});
  // uzak tepeler
  for(let k=0;k<2;k++){const sh=new THREE.Shape();sh.moveTo(-1600,-5);for(let x=-1600;x<=1600;x+=40)sh.lineTo(x,14+k*16+22*Math.abs(Math.sin(x*.004+k*2))+9*Math.sin(x*.013+k)+R()*5);sh.lineTo(1600,-5);const g=new THREE.ShapeGeometry(sh),m=new THREE.MeshBasicMaterial({color:k?'#0b101a':'#070a11',fog:false,side:2});for(const[x,z,ry]of[[-620-k*60,400,Math.PI/2],[0,1900+k*80,Math.PI]]){const o=new THREE.Mesh(g,m);o.position.set(x,0,z);o.rotation.y=ry;WD.add(o)}}
  const lights=glows(G,{fog:.0016});WD.add(lights);
  const stars=glows(starList(900,2600,7,.02));S.add(stars);

  // aydınlatma
  S.add(new THREE.HemisphereLight('#5b76a8','#0b0c10',.5));
  const moon=new THREE.DirectionalLight('#9db8ea',1.15);moon.castShadow=true;moon.shadow.mapSize.set(low?1024:2048,low?1024:2048);Object.assign(moon.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:120});moon.shadow.bias=-.0006;moon.shadow.normalBias=.04;S.add(moon,moon.target);
  const pools=[];for(let i=0;i<3;i++){const l=new THREE.SpotLight('#ffd9a6',3000,150,.82,.95,1.6);S.add(l,l.target);pools.push(l)}
  const jet=makeJet({flame:true});S.add(jet);
  const ll=new THREE.SpotLight('#ffe2b0',260,90,.30,.8,1.5);ll.position.set(0,-1.3,2.4);ll.target.position.set(0,-3.2,26);jet.add(ll,ll.target);
  const lg2=glows([{p:[0,-1.45,2.25],s:1.5,c:'#ffe6bd',i:1.8},{p:[4.8,0,-2.5],s:.45,c:'#ff2a1a',i:1.4},{p:[-4.8,0,-2.5],s:.45,c:'#22ff66',i:1.4},{p:[0,2.98,-6.2],s:.4,c:'#ffffff',i:1}]);jet.add(lg2);
  const fill=new THREE.DirectionalLight('#ffdcae',.55);fill.position.set(30,14,10);S.add(fill);
  const cam=new THREE.PerspectiveCamera(34,1,.1,6000),look=new THREE.Vector3();

  return{scene:S,camera:cam,update(p,t,asp){
    // p: 1 -> 4.6
    const z=p<2?lerp(-230,0,out3(seg(p,.8,2.05))):keys(p,[[2,0],[2.9,9]])+900*Math.pow(seg(p,2.85,4.5),2.5);
    const lift=seg(p,3.55,4.5),y=1.92+150*Math.pow(lift,2.3),pitch=smooth(seg(p,3.4,3.75))*.2+smooth(seg(p,3.75,4.3))*.2;
    jet.position.set(0,y-Math.sin(pitch)*1.2*(1-lift),-z);jet.rotation.set(-pitch,Math.PI,0,'YXZ');
    const burn=smooth(seg(p,2.85,3.1));jet.burn(burn,t);
        jet.n.Gear.scale.y=1-smooth(seg(p,3.95,4.25));jet.n.Gear.visible=p<4.25;
    const sh=burn*(1-lift)*.05,n=(a)=>Math.sin(t*a)*Math.sin(t*a*1.7+1);
    const c=keys(p,[[.8,[31,3.2,22]],[2.0,[17.5,2.7,13.5]],[2.9,[15.5,2.2,17]],[3.35,[13,2.0,26]],[3.9,[17,3,250]],[4.5,[24,16,520]]]);
    const wide=asp<1?1.45:1;cam.position.set(c[0]*wide+n(31)*sh,c[1]+n(37)*sh,-c[2]);
    const side=asp<1?0:1; // masaüstünde uçak sağda, kart solda dursun
    const tx=keys(p,[[.8,-4],[2,3.2*side],[2.9,3*side],[3.4,0]]),tz=keys(p,[[.8,-16],[2,-4.6*side],[2.9,-3.6*side],[3.3,0]]);
    look.set(tx*.2,y-.1+keys(p,[[2,asp<1?-1.6:.35],[3.2,.6],[4.2,0]]),-z-tz);
    cam.lookAt(look);cam.fov=(asp<1?50:34)+keys(p,[[2.9,0],[3.6,9],[4.5,4]]);
    moon.position.set(26,38,-z+22);moon.target.position.set(0,0,-z);
    pools.forEach((l,i)=>{const bz=(Math.round(z/65)+i-1)*65;l.position.set(-60,21,-bz);l.target.position.set(-4,0,-bz-4);l.intensity=3000*(1-seg(Math.abs(bz-z),50,98))*(1-seg(z,280,420))});
  }};
}
