// Tekerler: her lastik kendi aksında döner, jant lastiğin yan yüzünden az dışarıdadır (aynı düzlemde olursa titrer)
import * as THREE from 'three';import {canvasTex} from './util.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),X=V(1,0,0);let mat,geo;
const jant=()=>{if(mat)return;
  mat=new THREE.MeshStandardMaterial({name:'Jant',roughness:.45,metalness:.25,map:canvasTex(128,128,(g,w)=>{const c=w/2,d=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
    g.fillStyle='#8f9498';g.fillRect(0,0,w,w);d(c,c,c,'#5d6266');d(c,c,c*.9,'#a4a9ad');for(let i=0;i<5;i++){const a=i/5*Math.PI*2;d(c+Math.cos(a)*c*.58,c+Math.sin(a)*c*.58,c*.19,'#1d2022')}
    d(c,c,c*.3,'#6b7074');d(c,c,c*.22,'#b9bdc0')})});
  geo=new THREE.CylinderGeometry(1,1,1,28,1);geo.rotateZ(Math.PI/2);
  // yan yüzde deliklerin görünmemesi için silindirin gövdesi dokunun düz yerinden okunur
  const p=geo.attributes.normal,u=geo.attributes.uv;for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))<.5)u.setXY(i,.5,.04)};
export const kutu=(o)=>{o.geometry.boundingBox??o.geometry.computeBoundingBox();o.updateMatrix();return o.geometry.boundingBox.clone().applyMatrix4(o.matrix)};
/** düğümleri ortak bir eksen noktasına toplar */
export const topla=(ad,ust,c,liste)=>{const g=new THREE.Group();g.name=ad;g.position.copy(c);ust.add(g);for(const o of liste){g.add(o);o.position.sub(c)}return g};
/** modeldeki bütün lastikleri aksa bağlar; es: aynı teker üstünde dönecek hazır jant, yoksa yenisi takılır */
export function tekerKur(root,es){jant();const L=[];root.traverse(o=>{if(o.isMesh&&o.material.name==='Tire')L.push(o)});
  L.forEach((o,i)=>{const b=kutu(o),c=b.getCenter(V(0,0,0)),s=b.getSize(V(0,0,0)),r=s.y/2,h=es?.(o),g=topla('Teker'+i,o.parent,c,h?[o,h]:[o]);g.userData.r=r;
    if(!h){const m=new THREE.Mesh(geo,mat);m.name='Jant'+i;m.scale.set(s.x+.024,r*.6,r*.6);m.castShadow=false;m.receiveShadow=true;g.add(m)}})}
/** gidilen yola göre döndürür; hız gözü yanıltıp ters dönüyor gibi göstermesin diye yavaşlatılmıştır */
export const tekerDon=(liste,yol)=>{for(const g of liste)g.quaternion.setFromAxisAngle(X,yol*.13/g.userData.r%(Math.PI*2))};
