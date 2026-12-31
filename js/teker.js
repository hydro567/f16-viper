// Tekerler: her lastik kendi aksında döner, jant lastiğin yan yüzünden az dışarıdadır (aynı düzlemde olursa titrer)
import * as THREE from 'three';import {canvasTex} from './util.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),X=V(1,0,0);let mat,geo,lmap,lbump;
const jant=()=>{if(mat)return;
  const D=512,ciz=(kab)=>canvasTex(D,D,(g,w)=>{const c=w/2,d=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r*c,0,7);g.fill()},hl=(r,n,q,f,o=0)=>{for(let i=0;i<n;i++){const a=(i+o)/n*Math.PI*2;d(c+Math.cos(a)*c*r,c+Math.sin(a)*c*r,q,f)}};
    if(kab){g.fillStyle='#808080';g.fillRect(0,0,w,w);d(c,c,1,'#c0c0c0');d(c,c,.93,'#707070');d(c,c,.84,'#8a8a8a');hl(.62,8,.125,'#101010');d(c,c,.42,'#a8a8a8');hl(.33,10,.03,'#f0f0f0');d(c,c,.2,'#e0e0e0');d(c,c,.13,'#909090');return}
    const q=g.createRadialGradient(c,c,0,c,c,c);q.addColorStop(0,'#a3a7a8');q.addColorStop(.7,'#8d9193');q.addColorStop(.86,'#6e7274');q.addColorStop(.93,'#9a9ea0');q.addColorStop(1,'#73777a');g.fillStyle='#83888b';g.fillRect(0,0,w,w);d(c,c,1,q);
    hl(.62,8,.14,'#54585a');hl(.62,8,.12,'#0c0d0e');hl(.88,16,.016,'#3c3f41');d(c,c,.42,'#7e8385');hl(.33,10,.032,'#c5c9ca');hl(.33,10,.014,'#4a4d4f');d(c,c,.21,'#5f6365');d(c,c,.17,'#b5b9ba');d(c,c,.05,'#55585a');
    for(let i=0;i<260;i++){const a=i*2.4,r=(i%97)/97;g.fillStyle=`rgba(18,14,10,${.03+.12*((i*37%50)/50)})`;g.beginPath();g.arc(c+Math.cos(a)*c*r,c+Math.sin(a)*c*r,4+i%17,0,7);g.fill()}});
  mat=new THREE.MeshStandardMaterial({name:'Jant',roughness:.48,metalness:.35,map:ciz(0),bumpMap:ciz(1),bumpScale:2});
  geo=new THREE.CylinderGeometry(1,1,1,28,1);geo.rotateZ(Math.PI/2);
  // yan yüzde deliklerin görünmemesi için silindirin gövdesi dokunun düz yerinden okunur
  const p=geo.attributes.normal,u=geo.attributes.uv;for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))<.5)u.setXY(i,.5,.04)};
export const kutu=(o)=>{o.geometry.boundingBox??o.geometry.computeBoundingBox();o.updateMatrix();return o.geometry.boundingBox.clone().applyMatrix4(o.matrix)};
/** düğümleri ortak bir eksen noktasına toplar */
export const topla=(ad,ust,c,liste)=>{const g=new THREE.Group();g.name=ad;g.position.copy(c);ust.add(g);for(const o of liste){g.add(o);o.position.sub(c)}return g};
// lastik: sırtta dört oluk, yanakta yazı ve halkalar
const lastik=o=>{if(!lmap){const f=b=>canvasTex(2048,256,(g,w,h)=>{g.fillStyle=b?'#808080':'#57544f';g.fillRect(0,0,w,h);if(!b){for(let i=0;i<700;i++){const x=(i*733)%w,y=(i*97)%h;g.fillStyle=`rgba(${i%3?'20,18,16':'150,140,122'},${.05+(i%7)*.018})`;g.fillRect(x,y,20+(i*31)%120,2+i%5)}g.fillStyle='rgba(160,150,132,.20)';g.fillRect(0,h*.36,w,h*.28)}
      for(const y of[.395,.465,.535,.605]){g.fillStyle=b?'#101010':'#161514';g.fillRect(0,h*y-3,w,6)}for(const y of[.07,.27,.73,.93]){g.fillStyle=b?'#b0b0b0':'#6d6963';g.fillRect(0,h*y-1.5,w,3)}
      g.fillStyle=b?'#d8d8d8':'#8b867d';g.font='700 26px Arial';for(const[y,r]of[[.17,0],[.83,Math.PI]])for(const x of[.12,.62]){g.save();g.translate(w*x,h*y);g.rotate(r);g.fillText('AIRCRAFT  24 PR  TUBELESS',0,9);g.restore()}},{srgb:!b,repeat:true});lmap=f(0);lbump=f(1)}
  const g=o.geometry,p=g.attributes.position;g.computeBoundingBox();const c=g.boundingBox.getCenter(V(0,0,0)),s=g.boundingBox.getSize(V(0,0,0)),R=s.y/2,w=s.x/2;let n=g.index?g.toNonIndexed():g;const q=n.attributes.position,u=new Float32Array(q.count*2);
  for(let i=0;i<q.count;i+=3){const a=[0,1,2].map(j=>Math.atan2(q.getY(i+j)-c.y,q.getZ(i+j)-c.z)/6.28318),mx=Math.max(...a);for(let j=0;j<3;j++){let t=a[j];if(mx-t>.5)t+=1;const x=(q.getX(i+j)-c.x)/w,r=Math.hypot(q.getY(i+j)-c.y,q.getZ(i+j)-c.z)/R,k=Math.min(1,Math.max(0,(1-r)/.42));u[(i+j)*2]=t;u[(i+j)*2+1]=.5+Math.sign(x)*(Math.abs(x)*.17+k*.33)}}
  n.setAttribute('uv',new THREE.BufferAttribute(u,2));o.geometry=n;const m=o.material;if(!m.map){m.map=lmap;m.bumpMap=lbump;m.bumpScale=2.5;m.color.set('#6a6a6a');m.roughness=.88;m.needsUpdate=true}};
let hor,disk;
// fren diski ve dikme boyunca inen hidrolik hortum
const donanim=(g,r,w,tb)=>{hor??=new THREE.MeshStandardMaterial({name:'Hortum',color:'#0f1011',roughness:.55});disk??=new THREE.MeshStandardMaterial({name:'Fren',color:'#3b3d3f',roughness:.4,metalness:.7});
  const c=g.position,k=Math.sign(c.x),ana=Math.abs(c.x)>.05,P=g.parent;if(!/^Gear/.test(P.name))return;
  if(ana){const d=new THREE.Mesh(new THREE.CylinderGeometry(r*.5,r*.5,w*.35,24),disk);d.rotation.z=Math.PI/2;d.position.set(-k*w*.42,0,0);g.add(d)}
  // hortum lastiğin üstünden başlar, dikmeye yapışık çıkar
  const L=-c.y,u=(r+.06)/L;if(Math.hypot(c.x,c.z)<.35&&L>r+.3&&!tb){const q=[[u,.075],[u+(1-u)*.3,.095],[u+(1-u)*.6,.085],[1,.06]].map(([t,z])=>V(c.x*(1-t)+(ana?-k:1)*.035,c.y*(1-t),c.z*(1-t)+z)),h=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),14,.009,6),hor);h.name='Hortum';h.receiveShadow=true;P.add(h)}
};
/** modeldeki bütün lastikleri aksa bağlar; es: aynı teker üstünde dönecek hazır jant, yoksa yenisi takılır */
export function tekerKur(root,es,tam){jant();const L=[];root.traverse(o=>{if(o.isMesh&&o.material.name==='Tire')L.push(o)});
  L.forEach((o,i)=>{lastik(o);const b=kutu(o),c=b.getCenter(V(0,0,0)),s=b.getSize(V(0,0,0)),r=s.y/2,h=es?.(o),g=topla('Teker'+i,o.parent,c,h?[o,h]:[o]);g.userData.r=r;
    if(!h){const m=new THREE.Mesh(geo,mat);m.name='Jant'+i;m.scale.set(s.x+.024,r*.6,r*.6);m.castShadow=false;m.receiveShadow=true;g.add(m)}if(tam)donanim(g,r,s.x,root.name==='TB2')})}
/** gidilen yola göre döndürür; hız gözü yanıltıp ters dönüyor gibi göstermesin diye yavaşlatılmıştır */
export const tekerDon=(liste,yol)=>{for(const g of liste)g.quaternion.setFromAxisAngle(X,yol*.13/g.userData.r%(Math.PI*2))};
