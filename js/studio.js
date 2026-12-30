// Siyah stüdyo: giriş uçuşu, üstten teknik görünüm, kapanış geçişi
import * as THREE from 'three';
import {seg,smooth,keys,out3,lerp,canvasTex,rng} from './util.js';
import {makeJet} from './jet.js';
export const SPOTS=[[2.6,.1,-1.2],[0,1.15,3.1],[0,-.95,2.9],[0,.3,-6.4]];
export function studio(){
  const S=new THREE.Scene();S.background=new THREE.Color('#1d2221');const R=rng(5);
  const jet=makeJet({gear:false,flame:true}),piv=new THREE.Group();piv.add(jet);S.add(piv);
  const k=new THREE.DirectionalLight('#fff0d8',2.1),r=new THREE.DirectionalLight('#ffc88c',1.5),b=new THREE.DirectionalLight('#86a5d8',.9);S.add(k,r,b);
  k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:70});k.shadow.normalBias=.03;k.shadow.radius=3.4;k.shadow.bias=-.0004;
  // zemin (üstten bakış) ve duvar (yandan bakış)
  const bt=canvasTex(2048,2048,(g,w,h)=>{g.fillStyle='#666d69';g.fillRect(0,0,w,h);
    for(let i=0;i<9000;i++){const c=R()<.5?0:255;g.fillStyle=`rgba(${c},${c},${c},.028)`;g.fillRect(R()*w,R()*h,1+R()*4,1+R()*4)}
    for(let i=0;i<46;i++){const x=R()*w,y=R()*h,r=30+R()*150,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(30,32,28,${.05+.1*R()})`);q.addColorStop(1,'rgba(30,32,28,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
    g.fillStyle='rgba(38,40,36,.55)';for(let i=0;i<8;i++){g.fillRect(i*w/8,0,3,h);g.fillRect(0,i*h/8,w,3)}
    g.fillStyle='#d9a514';g.fillRect(0,h*.5-7,w,14);for(const y of[.27,.73]){g.fillRect(0,h*y-5,w,10);g.fillRect(0,h*y+11,w,10)}
    for(let i=0;i<2600;i++){g.fillStyle=`rgba(102,109,105,${.3+.5*R()})`;const y=[.5,.27,.73][i%3]*h;g.fillRect(R()*w,y-12+R()*36,1+R()*2,1+R()*2)}});
  const sc=canvasTex(1024,512,(g,w,h)=>{for(let x=0;x<32;x++){const q=g.createLinearGradient(x*32,0,x*32+32,0);q.addColorStop(0,'#59625f');q.addColorStop(.35,'#929b97');q.addColorStop(.6,'#828b87');q.addColorStop(1,'#4c5452');g.fillStyle=q;g.fillRect(x*32,0,32,h)}
    for(let i=0;i<300;i++){g.fillStyle=`rgba(24,26,22,${.02+.05*R()})`;g.fillRect(R()*w,R()*h,2+R()*6,40+R()*200)}},{repeat:true});sc.repeat.set(5,1);
  const zem=new THREE.Mesh(new THREE.PlaneGeometry(110,110),new THREE.MeshStandardMaterial({map:bt,color:'#a0aebb',roughness:.9}));zem.rotation.x=-Math.PI/2;zem.position.y=-7;zem.receiveShadow=true;S.add(zem);
  const duv=new THREE.Mesh(new THREE.PlaneGeometry(150,60),new THREE.MeshStandardMaterial({map:sc,bumpMap:sc,bumpScale:3,roughness:.6}));duv.position.z=-12;duv.material.color.set('#8d9693');S.add(duv);
  // duvar dibi: astar yeşili kuşak ve sarı siyah şerit
  const sr=canvasTex(256,32,(g,w,h)=>{g.fillStyle='#161816';g.fillRect(0,0,w,h);g.fillStyle='#e0aa12';for(let x=-64;x<w+64;x+=64){g.beginPath();g.moveTo(x,h);g.lineTo(x+32,h);g.lineTo(x+64,0);g.lineTo(x+32,0);g.fill()}},{repeat:true});sr.repeat.set(26,1);
  const kus=(h,y,m)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(150,h),new THREE.MeshStandardMaterial({roughness:.8,...m}));o.position.set(0,y,.05);duv.add(o)};kus(12,-12.6,{color:'#3f5245'});kus(.75,-6.3,{map:sr});
  const cam=new THREE.PerspectiveCamera(30,1,.1,600),v=new THREE.Vector3();
  const load=o=>{jet.n.Tanks.visible=jet.n.Bombs.visible=o};
  return{scene:S,camera:cam,jet,
    intro(T,asp){zem.visible=duv.visible=false; // T 0..1: kameraya doğru gelip üstünden geçer
      k.position.set(8,14,18);r.position.set(-14,3,-8);b.position.set(-8,-6,10);load(true);
      piv.position.set(lerp(-5,1.6,smooth(T)),lerp(4,1.9,T)+Math.sin(T*5)*.6,lerp(-210,36,Math.pow(T,.82)*.55+Math.pow(T,4)*.45));
      piv.rotation.set(.03,0,lerp(-.34,.16,smooth(T)));jet.rotation.set(0,0,0);jet.burn(.5,T*3);
      cam.position.set(0,0,30);cam.lookAt(0,.8,0);cam.fov=asp<1?44:30;
    },
    update(p,t,asp){
      const m=asp<1;load(false);zem.visible=p<15;duv.visible=p>=15;
      if(p<15){ // mühendislik 12 -> 15: burun sağda, her bölümde başka bir yüzü döner
        k.position.set(6,20,-9);r.position.set(-16,7,7);b.position.set(4,-10,9);
        const sec=keys(p-12,[[.55,0],[.9,1],[1.3,1],[1.65,2],[2.05,2],[2.4,3]]);
        const roll=keys(sec,[[0,0],[1,-.5],[2,-2.35],[3,-.35]]),yaw=keys(sec,[[0,0],[1,.12],[2,.18],[3,-.5]]);
        piv.rotation.set(0,Math.PI/2+yaw,0);piv.position.set(0,0,0);jet.rotation.set(0,0,roll+.02*Math.sin(t*.6));jet.burn(smooth(seg(sec,2.4,3))*.9,t);
        const d=keys(sec,[[0,34],[1,29],[2,29],[3,31]])*(m?1.75:1),inn=1-out3(seg(p,11.9,12.45)),ox=m?0:-4.6,oz=m?5.4:0;
        cam.up.set(0,0,-1);cam.position.set(ox,d+inn*26,oz);cam.lookAt(ox,0,oz);cam.up.set(0,1,0);cam.fov=m?38:30;
      }else{ // özellikler: yandan sağa süzülür
        k.position.set(5,16,12);r.position.set(-12,5,-10);b.position.set(0,-8,8);
        const q=smooth(seg(p,15,16.1));piv.rotation.set(0,Math.PI/2,0);jet.rotation.set(0,0,-.06+.04*Math.sin(t*.5));jet.burn(.55,t);
        piv.position.set(lerp(-24,m?2:9.2,q)+Math.sin(t*.4)*.12,(m?6.6:5.4)+Math.sin(t*.7)*.08,0);const go=seg(p,16.9,17.9);jet.burn(.55+.45*smooth(seg(go,0,.4)),t);piv.position.x+=70*go*go*go;piv.position.y+=5*go*go;jet.rotation.x=-.25*smooth(go);
        cam.position.set(0,.4,m?52:32);cam.lookAt(0,m?0:.2,0);cam.fov=30;
      }
    },
    facing(i){if(i===3)return true;v.set(0,i===2?-1:1,0).transformDirection(jet.matrixWorld);return v.y>.25},
    project(i,w,h){v.set(...SPOTS[i]);jet.localToWorld(v);v.project(cam);return[(v.x*.5+.5)*w,(-v.y*.5+.5)*h]}
  };
}
