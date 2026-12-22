// Havaalanı, pist ışıkları, paraşüt ve sicil.
import * as THREE from 'three';
import {PAD,PIST,NP,zemin} from './dunya.js';
/** havaalanı sabit yerde durur: nehrin 1750 m doğusu */
export const US={x:1980,z:300,yon:0,boy:1500,h:22};
export function usKur(ac,i=0){if(ac){PAD[i].set(US.x,US.z,870,US.h);PIST.set(US.x,US.z,US.yon,US.boy)}else PIST.set(0,1e7,0,US.boy)}
/** dünya noktasını pist eksenine çevirir: [yan, boyuna] */
export const pistte=p=>[p.x-US.x,p.z-US.z];
export function havaalani(sc,S){
  const g=new THREE.Group();g.visible=false;sc.add(g);const y=US.h,koy=(m,x,z,r=0)=>{m.position.set(US.x+x,y-.1,US.z+z);m.rotation.y=r;g.add(m)};
  for(const[z,r]of[[-70,-Math.PI/2],[10,-Math.PI/2],[90,-Math.PI/2]])koy(S.yapi('hangar'),285,z,r);koy(S.yapi('kule'),262,175);for(const[x,z,r]of[[205,165,1.2],[214,-95,.2],[262,150,2]])koy(S.yapi('kamyon'),x,z,r);koy(S.yapi('tank'),300,-140);koy(S.yapi('tank'),318,-140);
  const pm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.25});for(const z of[-60,-32,-4,24,52]){const m=new THREE.Mesh(S.UG.dost,pm);koy(m,215,z,-Math.PI/2);m.position.y=y+1.9}
  // ışıklar: kenar (beyaz), eşik (yeşil), son (kırmızı), taksi (mavi), yaklaşma
  const L=[],e=(x,z,r,q,b,s=1)=>L.push([x,z,r,q,b,s]),B=US.boy/2;for(let z=-B;z<=B;z+=50)for(const k of[-1,1])e(k*24.5,z,1.6,1.4,1);for(let x=-22;x<=22;x+=4.4){e(x,-B-2,.1,1.8,.5);e(x,B+2,2,.12,.08)}for(let z=-B+40;z<B-30;z+=45){e(110,z,.12,.35,2);e(130,z,.12,.35,2)}for(let i=1;i<9;i++)for(const x of[-4,0,4])e(x,-B-i*32,1.8,1.5,1);
  const G=new THREE.SphereGeometry(.34,6,5),im=new THREE.InstancedMesh(G,new THREE.MeshBasicMaterial({color:'#fff'}),L.length),m=new THREE.Matrix4(),c=new THREE.Color();L.forEach(([x,z,r,q,b],i)=>{im.setMatrixAt(i,m.makeTranslation(US.x+x,y+.35,US.z+z));im.setColorAt(i,c.setRGB(r,q,b))});im.frustumCulled=false;g.add(im);
  // hale: gece ve siste ışıkların çevresi parlar
  const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(L.flatMap(([x,z])=>[US.x+x,y+.6,US.z+z]),3));hg.setAttribute('color',new THREE.Float32BufferAttribute(L.flatMap(a=>a.slice(2,5)),3));
  const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uK:{value:0},uH:{value:800}},vertexShader:`attribute vec3 color;varying vec3 c;uniform float uH;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(5.*uH/max(-q.z,1.),4.5,60.);}`,fragmentShader:`varying vec3 c;uniform float uK;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.)*uK*2.4,1.);}`});const h=new THREE.Points(hg,hm);h.frustumCulled=false;h.renderOrder=3;g.add(h);
  // PAPI: süzülme açısına göre dört kırmızı/beyaz ışık
  const pp=[0,1,2,3].map(i=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.9,8,6),new THREE.MeshBasicMaterial({color:'#fff'}));koy(m,-38-i*9,-B+210);m.position.y=y+1;return m});
  return{g,ac(b,i){g.visible=b;usKur(b,i)},guncelle(p,gece,uH){if(!g.visible)return;hm.uniforms.uK.value=gece;hm.uniforms.uH.value=uH;const d=Math.hypot(p.x-US.x,p.z-(US.z-B+210)),a=Math.atan2(p.y-y,d)*57.3;pp.forEach((m,i)=>a>3.9-i*.45?m.material.color.setRGB(2.6,2.5,2.3):m.material.color.setRGB(2.8,.10,.06))}}}
export function parasut(sc){
  const g=new THREE.Group(),n=16,p=[],c=[],ix=[];for(let j=0;j<=8;j++)for(let i=0;i<=n*2;i++){const a=i/(n*2)*6.2832,b=j/8*1.35,r=3.6*Math.sin(b)*(1+.035*Math.cos(a*n));p.push(r*Math.cos(a),7+3.1*Math.cos(b)-.7,r*Math.sin(a));const k=(Math.floor(i/4)%2)?[.75,.10,.07]:[.85,.82,.74];c.push(...k)}
  const w=n*2+1;for(let j=0;j<8;j++)for(let i=0;i<n*2;i++){const q=j*w+i;ix.push(q,q+1,q+w,q+1,q+w+1,q+w)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('color',new THREE.Float32BufferAttribute(c,3));G.setIndex(ix);G.computeVertexNormals();
  g.add(new THREE.Mesh(G,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.9})));const l=[];for(let i=0;i<n;i++){const a=i/n*6.2832;l.push(3.52*Math.cos(a),7,3.52*Math.sin(a),.15*Math.cos(a),1.2,.1*Math.sin(a))}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(l,3));g.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:'#c9c4b6'})));
  const M=(q,k)=>new THREE.MeshStandardMaterial({color:q,roughness:k||.8}),E=(geo,mt,x,y,z,rx=0,rz=0)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x,y,z);m.rotation.set(rx,0,rz);g.add(m)},ye=M('#4d5a3a'),kc=M('#e8e6df',.35);
  E(new THREE.CapsuleGeometry(.24,.5,4,10),ye,0,.45,0);E(new THREE.SphereGeometry(.2,14,10),kc,0,1.08,0);E(new THREE.SphereGeometry(.155,12,8),M('#0c0e10',.15),0,1.06,.085);for(const k of[-1,1]){E(new THREE.CapsuleGeometry(.09,.55,3,8),ye,k*.13,-.25,.12,-.35);E(new THREE.CapsuleGeometry(.075,.5,3,8),ye,k*.27,.95,0,0,k*.25)}
  g.visible=false;sc.add(g);return g}
// ---------- sicil
const RT=[[0,'Aday pilot'],[4,'Teğmen'],[12,'Üsteğmen'],[28,'Yüzbaşı'],[55,'Binbaşı'],[95,'Yarbay'],[150,'Albay'],[240,'Tuğgeneral']];
export const rutbe=s=>{const p=s.av+s.yer/3+s.inis*2;let r=RT[0][1];for(const[a,b]of RT)if(p>=a)r=b;return r};
