// Jet lülesi: üst üste binen yapraklar, ısıdan renk değiştiren metal, seramik iç yüz, art yakıcı halkaları
import * as THREE from 'three';import {canvasTex,rng,lerp,smooth,clamp} from './util.js';
const N=18;let dis,ic,ark;
const mlz=()=>{if(dis)return;const R=rng(41);
  dis=new THREE.MeshStandardMaterial({name:'Lule',metalness:.82,roughness:.42,side:THREE.DoubleSide,map:canvasTex(1024,512,(g,w,h)=>{ // u çevre, v önden arkaya
    const q=g.createLinearGradient(0,0,0,h);for(const[t,c]of[[0,'#5a5855'],[.13,'#625f5b'],[.26,'#77716a'],[.42,'#8d7a5e'],[.56,'#7c5d4a'],[.68,'#5c5268'],[.80,'#4c5566'],[.92,'#3a3836'],[1,'#201e1d']])q.addColorStop(t,c);g.fillStyle=q;g.fillRect(0,0,w,h);
    for(let i=0;i<N;i++){const x=i/N*w,b=w/N,a=(R()-.5)*.22;g.fillStyle=a>0?`rgba(255,240,215,${a})`:`rgba(0,0,0,${-a*1.4})`;g.fillRect(x+b*.14,0,b*.86,h);g.fillStyle='rgba(12,10,9,.62)';g.fillRect(x,h*.14,b*.13,h);
      for(const y of[.16,.40,.70]){g.fillStyle='rgba(15,13,12,.5)';g.fillRect(x+b*.14,h*y,b*.86,3);g.fillStyle='rgba(225,215,200,.35)';for(let j=0;j<5;j++)g.fillRect(x+b*(.24+j*.15),h*y+8,3,3)}}
    for(let i=0;i<900;i++){const x=R()*w,y=R()*h;g.fillStyle=R()<.6?`rgba(10,8,7,${R()*.16})`:`rgba(235,225,205,${R()*.09})`;g.fillRect(x,y,1+R()*2,14+R()*90)}
    g.fillStyle='rgba(15,14,14,.75)';g.fillRect(0,h*.125,w,6)})});
  ic=new THREE.MeshStandardMaterial({name:'LuleIc',metalness:.15,roughness:.85,side:THREE.DoubleSide,map:canvasTex(1024,512,(g,w,h)=>{
    const q=g.createLinearGradient(0,0,0,h);for(const[t,c]of[[0,'#2c2927'],[.2,'#77706a'],[.42,'#a19a90'],[.6,'#8a837a'],[1,'#3d3a37']])q.addColorStop(t,c);g.fillStyle=q;g.fillRect(0,0,w,h);
    for(let i=0;i<N;i++){const x=i/N*w;g.fillStyle='rgba(10,9,8,.6)';g.fillRect(x,0,w/N*.1,h*.52)}for(let y=.56;y<1;y+=.055){g.fillStyle='rgba(8,7,7,.5)';g.fillRect(0,h*y,w,4)}
    for(let i=0;i<1100;i++){g.fillStyle=`rgba(12,10,9,${R()*.2})`;g.fillRect(R()*w,R()*h,1+R()*4,20+R()*90)}})});
  ark=new THREE.MeshStandardMaterial({name:'LuleArka',metalness:.6,roughness:.55,color:'#4a4643',side:THREE.DoubleSide})};
const sar=(pr,rad,su)=>{const n=pr.length,p=[],uv=[],ix=[],m=su.length;for(let i=0;i<n;i++)for(let j=0;j<=N*m;j++){const y=j%m,t=((j/m|0)+su[y][0])/N,a=t*Math.PI*2,r=rad(pr[i],y,j);p.push(Math.cos(a)*r,Math.sin(a)*r,pr[i][0]);uv.push(t,1-pr[i][2])}
  const c=N*m+1;for(let i=0;i<n-1;i++)for(let j=0;j<c-1;j++){const a=i*c+j;ix.push(a,a+c,a+1,a+1,a+c,a+c+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  // dikiş yerinde ışık kırılmasın
  const o=g.attributes.normal;for(let i=0;i<n;i++){const a=i*c,b=a+c-1,x=o.getX(a)+o.getX(b),y=o.getY(a)+o.getY(b),z=o.getZ(a)+o.getZ(b),L=Math.hypot(x,y,z)||1;for(const e of[a,b])o.setXYZ(e,x/L,y/L,z/L)}return g};
/** modeldeki düz boru lülelerin yerine yapraklı lüle koyar */
export function egzozla(root){mlz();const L=[];root.traverse(o=>{if(o.isMesh&&o.material.name==='Nozzle'&&/^Nozzle/.test(o.name))L.push(o)});
  for(const o of L){const t=o.geometry.attributes.position,X=[...Array(t.count).keys()].map(i=>t.getX(i)),iki=Math.min(...X.map(Math.abs))>.05&&Math.min(...X)<0&&Math.max(...X)>0;for(const yan of iki?[1,-1]:[0]){const D=[];for(let i=0;i<t.count;i++)if(!yan||X[i]*yan>0)D.push(X[i],t.getY(i),t.getZ(i));const a=new THREE.Float32BufferAttribute(D,3);let z0=-1e9,z1=1e9;for(let i=0;i<a.count;i++){z0=Math.max(z0,a.getZ(i));z1=Math.min(z1,a.getZ(i))}
    const uc=(z,s)=>{let n=0,x=0,y=0,X=1e9,Y=-1e9;for(let i=0;i<a.count;i++)if(Math.abs(a.getZ(i)-z)<.12){x+=a.getX(i);y+=a.getY(i);n++;X=Math.min(X,a.getX(i));Y=Math.max(Y,a.getX(i))}return{x:x/n,y:y/n,r:(Y-X)/2}},A=uc(z0),B=uc(z1),l=(z0-z1)*(root.name==='ANKA3'?.55:1),rr=t=>t<.14?A.r*1.012:lerp(A.r,B.r,smooth(clamp((t-.14)/.86))*.75+.25*clamp((t-.14)/.86));
    // [z, t, v]; yaprak kesiti: dar conta içeride, geniş yaprak dışarıda
    const dp=[0,.05,.13,.145,.2,.32,.45,.58,.7,.82,.92,1].map(t=>[-t*l,t,t]),su=[[0,0],[.07,0],[.12,1],[.32,1.12],[.56,1.18],[.8,1.12],[.97,1]];
    const g=new THREE.Group();g.name=o.name+'Lule';g.position.set((A.x+B.x)/2,(A.y+B.y)/2,z0);
    const d=new THREE.Mesh(sar(dp,(p,y)=>rr(p[1])+(p[1]>.14?su[y][1]*.016*A.r/.45-.012:0),su),dis);
    const ip=[[-l,0],[-l*.8,.2],[-l*.55,.42],[-l*.35,.52],[-l*.05,.75],[l*.35,1]],ir=[B.r*.965,B.r*.93,B.r*.86,B.r*.80,A.r*.84,A.r*.84];
    const e=new THREE.Mesh(sar(ip.map((p,i)=>[p[0],i,p[1]]),(p,y)=>ir[p[1]]-(p[1]<3?su[y][1]*.008:0),su),ic);
    const hal=[];for(const q of[.3,.56,.78])hal.push(new THREE.TorusGeometry(A.r*.84*q,.016,6,36));const f=new THREE.Group();for(const x of hal)f.add(new THREE.Mesh(x,ark));
    for(let i=0;i<10;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(A.r*.72,.02,.05),ark),t=i/10*Math.PI*2;s.position.set(Math.cos(t)*A.r*.46,Math.sin(t)*A.r*.46,0);s.rotation.z=t;f.add(s)}
    const kn=new THREE.Mesh(new THREE.ConeGeometry(A.r*.24,A.r*.5,20),ark);kn.rotation.x=-Math.PI/2;f.add(kn);f.position.z=-l*.02;
    g.add(d,e,f);g.traverse(x=>{if(x.isMesh)x.castShadow=x.receiveShadow=true});for(const x of f.children)x.castShadow=false;
    o.parent.add(g);if(yan>0)continue;o.geometry=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([g.position.x,g.position.y,z0-l*.5],3));o.visible=false;
    const i=o.parent.children.find(x=>x.name===o.name.replace('Nozzle','NozzleIn'));if(i)i.visible=false}}
}
/** kabin camı: düz bakınca berrak, yandan bakınca çevreyi yansıtır; altin: F-16'nın hafif altın kaplaması */
export function camla(m,altin){m.transparent=true;m.depthWrite=false;m.side=THREE.DoubleSide;m.roughness=.04;m.metalness=0;m.color.set(altin?'#15120b':'#0d1112');m.envMapIntensity=2;m.userData.e=2;m.customProgramCacheKey=()=>'cam2'+(altin?1:0);
  m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),3.2);outgoingLight+=vec3(${altin?'.050,.034,.012':'.006,.009,.010'})*(1.-fr);diffuseColor.a=clamp(mix(${altin?'.20':'.13'},.86,fr)+dot(outgoingLight,vec3(.26)),0.,.95);\n#include <opaque_fragment>`)};m.needsUpdate=true}
