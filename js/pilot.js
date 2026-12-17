// Ayrıntılı pilot ve kokpit önü: modeldeki basit kask/tulum yerine kask, vizör, oksijen maskesi,
// hortum, can yeleği, kemerler, kollar, fırlatma koltuğu başlığı, gösterge paneli ve HUD camı.
import * as THREE from 'three';

let M=null;
const ekran=(cizim)=>{const c=document.createElement('canvas');c.width=256;c.height=208;const g=c.getContext('2d');cizim(g,256,208);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
function malzeme(){
  if(M)return M;
  const S=(color,roughness,metalness=0,ek={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...ek});
  // çok işlevli ekranlar: biri ufuk ve hız/irtifa, diğeri harita ve hedef
  const ufuk=ekran((g,w,h)=>{g.fillStyle='#050807';g.fillRect(0,0,w,h);g.fillStyle='#1d3a63';g.fillRect(14,14,w-28,(h-28)/2);g.fillStyle='#5a3a1c';g.fillRect(14,h/2,w-28,(h-28)/2);
    g.strokeStyle='#e8f2ff';g.lineWidth=2;g.beginPath();g.moveTo(14,h/2);g.lineTo(w-14,h/2);g.stroke();for(let i=-3;i<=3;i++){if(!i)continue;const y=h/2-i*18;g.beginPath();g.moveTo(w/2-22,y);g.lineTo(w/2+22,y);g.stroke()}
    g.strokeStyle='#ffd23a';g.lineWidth=4;g.beginPath();g.moveTo(w/2-46,h/2);g.lineTo(w/2-14,h/2);g.lineTo(w/2,h/2+10);g.lineTo(w/2+14,h/2);g.lineTo(w/2+46,h/2);g.stroke();
    g.fillStyle='#0b0f0d';g.fillRect(14,40,36,h-80);g.fillRect(w-50,40,36,h-80);g.fillStyle='#7dff9a';g.font='bold 13px monospace';g.fillText('420',17,h/2+5);g.fillText('9.8',w-47,h/2+5);
    g.strokeStyle='#3c4a44';g.lineWidth=3;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#9aa6a0';for(let i=0;i<5;i++){g.fillRect(28+i*44,0,16,5);g.fillRect(28+i*44,h-5,16,5)}});
  const harita=ekran((g,w,h)=>{g.fillStyle='#030605';g.fillRect(0,0,w,h);g.strokeStyle='#2fb35a';g.lineWidth=1.5;for(const r of[30,60,90]){g.beginPath();g.arc(w/2,h-30,r,Math.PI*1.12,Math.PI*1.88);g.stroke()}
    g.strokeStyle='#1d5f35';for(let i=0;i<9;i++){g.beginPath();g.moveTo(20+i*27,20);g.lineTo(10+i*29,h-20);g.stroke()}g.fillStyle='#ff4d3a';g.beginPath();g.moveTo(150,70);g.lineTo(158,84);g.lineTo(142,84);g.fill();
    g.fillStyle='#ffd23a';g.beginPath();g.moveTo(w/2,h-40);g.lineTo(w/2+8,h-24);g.lineTo(w/2-8,h-24);g.fill();g.fillStyle='#7dff9a';g.font='bold 12px monospace';g.fillText('HDG 274',12,20);g.fillText('RNG 40',w-70,20);
    g.strokeStyle='#3c4a44';g.lineWidth=3;g.strokeRect(6,6,w-12,h-12)});
  const hud=ekran((g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#7dffa0';g.fillStyle='#7dffa0';g.lineWidth=2.5;g.beginPath();g.arc(w/2,h/2,10,0,7);g.stroke();
    for(let i=-2;i<=2;i++){const y=h/2+i*34;g.beginPath();g.moveTo(w/2-70,y);g.lineTo(w/2-24,y);g.moveTo(w/2+24,y);g.lineTo(w/2+70,y);g.stroke()}g.font='bold 15px monospace';g.fillText('420',8,h/2+5);g.fillText('9800',w-50,h/2+5);g.fillText('274',w/2-14,18)});
  M={
    kask:S('#d8dbd6',.3,.05),vizor:S('#3a2c12',.06,.95,{envMapIntensity:1.8}),maske:S('#26282a',.55),hortum:S('#2f3330',.6),boyun:S('#4f5538',.9),
    tulum:S('#4d5439',.92),yelek:S('#3e4330',.85),kemer:S('#1d1e1b',.7),eldiven:S('#2c2721',.75),koltuk:S('#24272b',.6,.2),sari:S('#e8b51e',.45),
    panel:S('#1b1d20',.55,.15),siper:S('#121315',.75),
    ufuk:new THREE.MeshBasicMaterial({map:ufuk,toneMapped:false}),harita:new THREE.MeshBasicMaterial({map:harita,toneMapped:false}),
    hud:new THREE.MeshBasicMaterial({map:hud,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}),
    cam:new THREE.MeshStandardMaterial({color:'#9fd8b0',transparent:true,opacity:.12,roughness:.05,metalness:.2,depthWrite:false,side:THREE.DoubleSide})};
  return M;
}
const kap=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14);
function uzuv(g,m,a,b,r){const d=b.clone().sub(a),o=new THREE.Mesh(kap(r,Math.max(.01,d.length()-r*2)),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());g.add(o);return o}

// kask merkezini (0,0,0) alan, burnu +z yönünde bir pilot; kask yarıçapı 0.135 m
function pilot(m){
  const g=new THREE.Group(),V=(x,y,z)=>new THREE.Vector3(x,y,z),ekle=(geo,mt,x,y,z)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);g.add(o);return o};
  ekle(new THREE.SphereGeometry(.135,32,24),m.kask,0,0,0).scale.set(1,1.04,1.1);
  ekle(new THREE.TorusGeometry(.13,.012,8,32,Math.PI*1.2),m.kask,0,.005,.01).rotation.set(Math.PI/2+.25,0,Math.PI*.4);
  ekle(new THREE.SphereGeometry(.143,32,16,Math.PI/2-1.05,2.1,.95,.68),m.vizor,0,.0,.005).scale.set(1,1.04,1.1);
  const mk=ekle(new THREE.CylinderGeometry(.04,.062,.085,18),m.maske,0,-.08,.125);mk.rotation.x=Math.PI/2-.35;
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,-.1,.16),V(.05,-.2,.16),V(.1,-.33,.1),V(.12,-.42,.06)]),20,.016,8),m.hortum));
  ekle(new THREE.CylinderGeometry(.06,.07,.12,14),m.boyun,0,-.17,-.01);
  ekle(kap(.16,.2),m.tulum,0,-.43,-.04).scale.set(1.12,1,.62);
  ekle(kap(.165,.12),m.yelek,0,-.39,-.02).scale.set(1.16,.95,.68);
  for(const x of[-.085,.085]){const k=ekle(new THREE.BoxGeometry(.045,.42,.02),m.kemer,x,-.4,.1);k.rotation.z=x>0?-.12:.12}
  ekle(new THREE.BoxGeometry(.3,.04,.03),m.kemer,0,-.55,.09);ekle(new THREE.CylinderGeometry(.035,.035,.02,16),m.koltuk,0,-.55,.11).rotation.x=Math.PI/2;
  for(const s of[-1,1]){const om=V(.2*s,-.3,-.03),dir=V(.25*s,-.52,.14),el=V(.13*s,-.6,.32);uzuv(g,m.tulum,om,dir,.047);uzuv(g,m.tulum,dir,el,.042);ekle(new THREE.SphereGeometry(.045,12,10),m.eldiven,el.x,el.y,el.z+.02)}
  // fırlatma koltuğu başlığı ve sarı-siyah tutamak
  ekle(new THREE.BoxGeometry(.32,.34,.12),m.koltuk,0,-.05,-.22);
  const t=ekle(new THREE.TorusGeometry(.06,.012,8,20,Math.PI),m.sari,0,.13,-.2);t.rotation.x=-.3;
  ekle(new THREE.BoxGeometry(.38,.5,.1),m.koltuk,0,-.48,-.26);
  return g;
}
// pilotun önündeki gösterge paneli, siperlik ve HUD camı
function panel(m){
  const g=new THREE.Group(),ekle=(geo,mt,x,y,z)=>{const o=new THREE.Mesh(geo,mt);o.position.set(x,y,z);g.add(o);return o};
  ekle(new THREE.BoxGeometry(.64,.26,.06),m.panel,0,0,0);
  ekle(new THREE.PlaneGeometry(.17,.138),m.ufuk,-.15,-.01,-.031).rotation.y=Math.PI;
  ekle(new THREE.PlaneGeometry(.17,.138),m.harita,.15,-.01,-.031).rotation.y=Math.PI;
  for(let i=0;i<6;i++)ekle(new THREE.CylinderGeometry(.008,.008,.012,8),i%2?m.sari:m.kemer,-.05+i*.02,-.1,-.035).rotation.x=Math.PI/2;
  ekle(new THREE.BoxGeometry(.7,.035,.2),m.siper,0,.145,.06);
  const h=ekle(new THREE.PlaneGeometry(.13,.11),m.hud,0,.24,.03);h.rotation.set(-.25,Math.PI,0);
  const c=ekle(new THREE.PlaneGeometry(.15,.13),m.cam,0,.24,.031);c.rotation.set(-.25,Math.PI,0);
  g.rotation.x=.28;return g;
}
// uçağın kendi kask/tulum/vizör parçalarını gizleyip her kaskın yerine ayrıntılı pilot koyar
export function pilotla(r){
  const m=malzeme(),pts=[],gizle=[];r.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(r.matrixWorld).invert(),M4=new THREE.Matrix4(),v=new THREE.Vector3();
  r.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;if(n==='Helmet'||n==='Suit'||n==='Visor')gizle.push(o);if(n!=='Helmet')return;M4.multiplyMatrices(inv,o.matrixWorld);const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++)pts.push(v.fromBufferAttribute(a,i).applyMatrix4(M4).clone())});
  if(!pts.length)return 0;
  pts.sort((a,b)=>a.z-b.z);const kume=[[pts[0]]];for(let i=1;i<pts.length;i++){if(pts[i].z-pts[i-1].z>.3)kume.push([]);kume.at(-1).push(pts[i])}
  for(const o of gizle)o.visible=false;
  for(const k of kume){const b=new THREE.Box3().setFromPoints(k),c=b.getCenter(new THREE.Vector3()),s=(b.max.x-b.min.x)/2/.135;
    const p=pilot(m);p.position.copy(c);p.scale.setScalar(s);r.add(p);
    const q=panel(m);q.position.copy(c).add(new THREE.Vector3(0,-.33,.5).multiplyScalar(s));q.scale.setScalar(s);r.add(q);
    for(const g of[p,q])g.traverse(o=>{if(o.isMesh){o.castShadow=o.material!==m.hud&&o.material!==m.cam;o.receiveShadow=true}})}
  return kume.length;
}
