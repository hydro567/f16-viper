// Bakım hangarı: güneş ışığı, parlak zemin, sarı vinç
import * as THREE from 'three';
import {keys,rng,canvasTex,lerp} from './util.js';
import {makeJet} from './jet.js';
export function hangar(low){
  const S=new THREE.Scene();S.background=new THREE.Color('#1b2029');const R=rng(9);
  const std=o=>new THREE.MeshStandardMaterial(o),room=new THREE.Group();S.add(room);
  const box=(w,h,d,x,y,z,m,sh=true,g=room)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;g.add(o);return o};
  const cyl=(r0,r1,h,x,y,z,m,g=room,n=20)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,n),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
  const yellow=std({color:'#e2a90c',roughness:.42,metalness:.2}),steel=std({color:'#343c49',roughness:.55,metalness:.55}),blk=std({color:'#16181b',roughness:.7}),red=std({color:'#c01f1c',roughness:.35}),white=std({color:'#d9d9d4',roughness:.5}),orange=std({color:'#e4561a',roughness:.6}),grey=std({color:'#7b828b',roughness:.5,metalness:.4});
  // oluklu sac duvar
  const cor=canvasTex(1024,512,(g,w,h)=>{
    for(let x=0;x<64;x++){const q=g.createLinearGradient(x*16,0,x*16+16,0);q.addColorStop(0,'#5d6675');q.addColorStop(.3,'#aab2be');q.addColorStop(.6,'#98a1ae');q.addColorStop(1,'#4d5563');g.fillStyle=q;g.fillRect(x*16,0,16,h)}
    for(let i=0;i<500;i++){g.fillStyle=`rgba(30,30,35,${.02+.05*R()})`;g.fillRect(R()*w,R()*h,2+R()*8,30+R()*160)}
    g.fillStyle='rgba(20,24,30,.5)';g.fillRect(0,h*.5,w,3)},{repeat:true});cor.repeat.set(7,2);
  const wall=std({map:cor,bumpMap:cor,bumpScale:4,roughness:.5,metalness:.35});
  box(110,20,.4,0,10,-17,wall,false);box(.4,20,60,40,10,10,wall,false);
  for(let x=-44;x<=40;x+=8.2){box(.5,20,.7,x,10,-16.4,steel);box(.9,.5,1,x,.25,-16.3,yellow,false)}
  for(const y of[5.2,13.6])box(110,.28,.3,0,y,-16.5,y<6?yellow:steel,false);
  box(110,.16,.2,0,5.7,-16.5,yellow,false);
  // tavan kafesi + köprü vinç
  for(let x=-40;x<=40;x+=8.2)box(.3,.4,60,x,18.5,8,steel,false);
  for(let z=-14;z<30;z+=6)box(110,.25,.25,0,17.8,z,steel,false);
  const crane=new THREE.Group();crane.name='crane';room.add(crane);
  box(60,1,.6,8,11.6,-8,yellow,true,crane);box(60,1,.6,8,11.6,-5.4,yellow,true,crane);box(3,1.1,3.4,15,12.3,-6.7,blk,true,crane);box(.7,.9,30,28,12.5,2,yellow,true,crane);
  cyl(.04,.04,3.4,15,9.9,-6.7,blk,crane,6);cyl(.22,.14,.6,15,8,-6.7,yellow,crane);
  for(let x=-24;x<30;x+=9)box(5.4,.12,.5,x,16.6,-3,new THREE.MeshBasicMaterial({color:'#fff3d8'}),false);
  // duvar yazısı
  const sign=canvasTex(2048,512,(g,w)=>{g.textBaseline='middle';g.fillStyle='rgba(226,230,236,.80)';g.font='700 170px Arial,sans-serif';g.fillText('5. ANA JET ÜSSÜ · MERZİFON',20,170,w-40);g.fillStyle='rgba(226,169,12,.85)';g.font='700 92px Arial,sans-serif';g.fillText('BAKIM HANGARI 04  ·  GİRİŞ İZNE TABİDİR',24,350,w-60)});
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(30,7.5),std({map:sign,transparent:true,roughness:.7}));sg.position.set(-9,9.6,-15.98);room.add(sg);
  // zemin: yarı saydam, altında aynalanmış kopya = yansıma
  const floorT=canvasTex(2048,2048,(g,w,h)=>{g.fillStyle='#8d8a82';g.fillRect(0,0,w,h);
    for(let i=0;i<9000;i++){const v=R()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},.03)`;g.fillRect(R()*w,R()*h,2+R()*12,2+R()*12)}
    g.strokeStyle='rgba(40,38,35,.6)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke()}
    for(let i=0;i<40;i++){g.strokeStyle=`rgba(20,18,16,${.05+.1*R()})`;g.lineWidth=5+R()*8;g.beginPath();const a=R()*6;g.arc(R()*w,R()*h,60+R()*260,a,a+1);g.stroke()}});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(90,60),std({map:floorT,roughness:.3,metalness:.08,transparent:true,opacity:.8}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,12);floor.receiveShadow=true;floor.renderOrder=-1;S.add(floor);
  const strip=(w,d,x,z,m)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,.012,z);o.receiveShadow=true;S.add(o)};
  const yl=std({color:'#d9a310',roughness:.45});strip(60,.14,4,-8.5,yl);strip(60,.14,4,9.5,yl);strip(40,.12,4,0,yl);strip(1.6,1.1,-7.4,4.6,std({color:'#8d1f1d',roughness:.6}));
  // ekipman
  const props=new THREE.Group();S.add(props);const pb=(...a)=>box(...a,true,props);
  const wheels=(g,xs,zs,r)=>{for(const a of xs)for(const b of zs)cyl(r,r,.22,a,r,b,blk,g).rotation.x=Math.PI/2};
  const cart=new THREE.Group();cart.position.set(11.8,0,6);cart.rotation.y=2.5;props.add(cart); // yer güç ünitesi
  box(2.5,1,1.4,0,.95,0,yellow,true,cart);box(1.1,.35,1.2,-.5,1.6,0,yellow,true,cart);box(.8,.5,.02,.5,1.05,.71,blk,true,cart);for(let i=0;i<4;i++)box(.06,.35,.02,-.9+i*.16,1,.71,blk,true,cart);
  wheels(cart,[-.85,.85],[-.62,.62],.28);cyl(.04,.04,1.6,1.9,.55,0,blk,cart,8).rotation.z=1.2;
  const chest=(x,z,c)=>{pb(1.5,1.05,.7,x,.68,z,c);for(let i=0;i<4;i++)pb(1.4,.02,.02,x,.35+i*.22,z+.36,blk);pb(1.6,.06,.8,x,1.23,z,grey)};chest(-2.5,-13.6,red);chest(-.6,-13.6,red);chest(8.4,-14,yellow);
  const tug=new THREE.Group();tug.position.set(2.6,0,-11.8);props.add(tug);box(3.4,.7,1.7,0,.75,0,white,true,tug);box(1.3,.7,1.5,-.5,1.4,0,white,true,tug);box(1.32,.45,1.35,-.5,1.45,0,blk,true,tug);wheels(tug,[-1.1,1.1],[-.8,.8],.36);
  for(const x of[13.5,-6,20]){cyl(.2,.2,.9,x,.6,-15.4,red,props);cyl(.06,.06,.3,x,1.2,-15.4,blk,props,8)}
  for(const[x,z]of[[-9.2,8.2],[-6.4,-5.5],[10.2,9.2],[-10.6,-2.5]]){cyl(.03,.2,.62,x,.35,z,orange,props);cyl(.115,.15,.13,x,.38,z,white,props);pb(.5,.05,.5,x,.025,z,orange)}
  const lad=new THREE.Group();lad.position.set(17.2,0,-6.5);props.add(lad);for(const a of[-.8,.8])for(const b of[-.7,.7])cyl(.05,.05,3.2,a,1.6,b,yellow,lad,8);
  box(1.8,.1,1.6,0,2.3,0,grey,true,lad);for(const y of[2.8,3.2])for(const b of[-.7,.7])cyl(.04,.04,1.6,0,y,b,yellow,lad,8).rotation.z=Math.PI/2;for(let i=0;i<7;i++)box(.5,.06,1.2,-1-i*.2,2.1-i*.32,0,yellow,true,lad);
  const cv=new THREE.CatmullRomCurve3([[10.8,.9,5.6],[9.6,.1,5.2],[7.6,.05,4.6],[5.6,.05,3],[3.4,.06,1.8],[2.6,.7,.7]].map(a=>new THREE.Vector3(...a)));
  const cab=new THREE.Mesh(new THREE.TubeGeometry(cv,60,.045,8),blk);cab.castShadow=true;props.add(cab);
  const jet=makeJet();jet.position.set(1.8,1.92,0);jet.rotation.y=Math.PI/2;S.add(jet);
  for(const x of[.62,-.12])for(const z of[-1.18,1.18])pb(.16,.14,.35,x,.07,z,yellow); // takoz
  // yansıma kopyası
  const flat=g=>{g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});return g};
  const mir=new THREE.Group();mir.scale.y=-1;mir.add(flat(jet.clone(true)));if(!low)mir.add(flat(room.clone(true)),flat(props.clone(true)));S.add(mir);const crane2=mir.getObjectByName('crane');

  S.add(new THREE.HemisphereLight('#a9bedd','#4b4236',.55));
  const sun=new THREE.DirectionalLight('#ffdfa6',4.6);sun.position.set(17,21,17);sun.target.position.set(1,0,-1);sun.castShadow=true;const q=low?1024:4096;sun.shadow.mapSize.set(q,q);
  Object.assign(sun.shadow.camera,{left:-30,right:30,top:22,bottom:-22,near:1,far:75});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(sun,sun.target);
  // kapı kenarı ve direkleri: güneş sadece aralıktan girsin
  const gob=(w,h,x)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({side:2,colorWrite:false,depthWrite:false}));o.castShadow=true;o.position.copy(sun.position).lerp(sun.target.position,.22);o.lookAt(sun.position);o.translateX(x);S.add(o)};
  gob(30,60,-23.5);gob(1.1,60,2.2);gob(1.1,60,13);
  const fill=new THREE.PointLight('#9fc0ff',60,50,1.5);fill.position.set(-10,7,10);S.add(fill);
  let ready=false;const cam=new THREE.PerspectiveCamera(36,1,.1,200),L=new THREE.Vector3();
  const twin={};mir.children[0].traverse(o=>{if(o.name)twin[o.name]??=o});
  return{scene:S,camera:cam,setLoad(k,on){jet.n[k].visible=twin[k].visible=on;sun.shadow.needsUpdate=true},update(p,t,asp){ // 9.95 -> 12
    const m=asp<1,c=keys(p,m?[[9.8,[17,5,27.5]],[12.1,[12.4,3.7,25]]]:[[9.8,[4.2,3,17.5]],[12.1,[.6,2.3,14.5]]]);
    cam.position.set(c[0]+Math.sin(t*.3)*.08,c[1]+Math.sin(t*.23)*.05,c[2]);
    const l=keys(p,m?[[9.8,[2,-1.5,0]],[12.1,[1.6,-1.2,0]]]:[[9.8,[-2.2,2.4,-2]],[12.1,[-2,2.2,-2]]]);cam.lookAt(L.set(...l));cam.fov=m?50:40;
    if(!ready){ready=true;sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true}
    crane.position.x=lerp(3,-3,(p-9.8)/2.2);if(crane2)crane2.position.x=crane.position.x;
  }};
}
