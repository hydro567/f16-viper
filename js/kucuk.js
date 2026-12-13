// tools/kucult.py ile sıkıştırılmış modeli normal sayılara geri açar
import * as THREE from 'three';
export function ac(scene){
  const seen=new Set();scene.traverse(o=>{if(!o.isMesh||seen.has(o.geometry))return;const g=o.geometry,x=g.userData;seen.add(g);if(!x.s)return;
    const f=(n,fn)=>{const a=g.attributes[n];if(!a)return;const s=a.array,k=a.itemSize,r=new Float32Array(s.length);for(let i=0;i<s.length;i++)r[i]=fn(s[i],i%k);g.setAttribute(n,new THREE.BufferAttribute(r,k))};
    f('position',v=>v*x.s);f('normal',v=>v/127);if(x.uv)f('uv',(v,c)=>x.uv[c]+v/65535*x.uv[2+c]);g.boundingSphere=g.boundingBox=null;g.computeBoundingSphere()});
}
