// F-16 kokpit içi: Blender modeli (blender/cockpit.py), canlı MFD ekranları, hareketli çubuk ve gaz kolu
import * as THREE from 'three';
import {GLTFLoader} from '../vendor/examples/jsm/loaders/GLTFLoader.js';
import {clamp,canvasTex} from './util.js';

// HUD camının kenar çizgisi (cockpit.py ile aynı ölçüler)
const HT=-28*Math.PI/180,HW=.145,HH=.15,OUT=[];
for(let k=0;k<8;k++){const a=Math.PI/2*k/7;OUT.push([HW-.045+.045*Math.cos(a),HH-.045+.045*Math.sin(a)])}
const ring=[...OUT,...OUT.slice().reverse().map(([x,z])=>[-x,z]),[-HW+.02,-HH],[HW-.02,-HH]].map(([x,z])=>new THREE.Vector3(x,-.012+z*Math.cos(HT),.60+z*Math.sin(HT)));

export function cockpit(scene,env,path){
  const G=new THREE.Group();G.visible=false;scene.add(G);const v=new THREE.Vector3();
  const mk=(w,h)=>{const t=canvasTex(w,h,()=>{});t.flipY=false;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return{t,g:t.image.getContext('2d'),w,h}};
  const L=mk(512,512),R=mk(512,512),D=mk(512,108);let N={},tick=1,ready=false;
  const load=new GLTFLoader().loadAsync('assets/cockpit.glb').then(q=>{
    q.scene.traverse(o=>{if(o.name)N[o.name]??=o;if(!o.isMesh)return;const m=o.material,n=m.name;m.envMap=env;m.envMapIntensity=.35;o.frustumCulled=false;
      const scr={C_MfdL:L,C_MfdR:R,C_Ded:D}[n];if(scr)o.material=new THREE.MeshBasicMaterial({map:scr.t,side:2});
      if(n==='C_Glass'||n==='C_GlassEdge'){m.depthWrite=false;m.side=2;o.renderOrder=6;m.envMapIntensity=.5}});
    G.add(q.scene);ready=true;
  }).catch(e=>console.error('Kokpit yüklenemedi',e));
  // kanopi camındaki hafif yansıma
  const bub=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 p;void main(){float a=atan(p.x,p.y+.15);float s=exp(-pow((a-.95+p.z*.25)*9.,2.))*.10+exp(-pow((a-1.12+p.z*.25)*26.,2.))*.10+exp(-pow((a+1.05-p.z*.2)*12.,2.))*.06;s*=smoothstep(-.1,.35,p.y)*smoothstep(1.,.6,p.z);gl_FragColor=vec4(vec3(1.,.80,.62)*s,1.);}`}));
  bub.scale.set(.5,.52,1.7);bub.position.y=-.18;bub.renderOrder=5;G.add(bub);

  const begin=(s,c)=>{const g=s.g;g.globalAlpha=1;g.fillStyle='#020504';g.fillRect(0,0,s.w,s.h);g.strokeStyle=g.fillStyle=c;g.lineWidth=3;g.font='700 25px "JetBrains Mono",monospace';g.textBaseline='middle';g.textAlign='center';return g};
  const line=(g,...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()};
  const GR='#5dff8c',CY='#62e6ff',AM='#ffb53d';
  function radar(F,t){ // sol ekran: önündeki kapıları gösteren radar
    const g=begin(L,GR),s=F.st;g.fillText('CRM',92,26);g.fillText('RWS',175,26);g.fillText('NORM',265,26);g.fillText('OVRD',355,26);g.fillText('CNTL',440,26);g.fillText('SWAP',75,488);g.fillText('FCR',170,488);g.fillText('HSD',345,488);g.fillText('DCLT',440,488);
    g.textAlign='left';g.fillText('2,5',16,110);g.fillText('KM',16,138);g.fillText('A',16,230);g.fillText('4B',16,290);
    const X=70,Y=62,W=384,H=384;g.globalAlpha=.4;g.strokeRect(X,Y,W,H);for(let i=1;i<4;i++){line(g,X+W*i/4,Y+H-14,X+W*i/4,Y+H);line(g,X,Y+H*i/4,X+14,Y+H*i/4)}g.globalAlpha=1;
    const sw=X+W/2+W/2*Math.sin(t*1.9);g.globalAlpha=.75;line(g,sw,Y,sw,Y+H);g.globalAlpha=1;
    g.save();g.translate(X+W/2,Y+H/2);g.rotate(-s.roll);g.translate(0,clamp(s.pitch*57.3*4,-120,120));line(g,-105,14,-105,0,-32,0);line(g,32,0,105,0,105,14);g.restore();
    F.gates.forEach((q,i)=>{if(i<s.next)return;const dx=q.x-F.pos.x,dz=q.z-F.pos.z,d=Math.hypot(dx,dz);let a=Math.atan2(dx,dz)-s.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));if(d>2500||Math.abs(a)>1.05)return;const x=X+W/2-a/1.05*W/2,y=Y+H-d/2500*H;
      if(i===s.next){g.strokeStyle=g.fillStyle=AM;g.beginPath();g.arc(x,y,15,0,7);g.stroke();line(g,x,y-15,x,y-34);g.textAlign='center';g.fillText(Math.round(q.y/10),x,y+32);g.strokeStyle=g.fillStyle=GR}g.fillRect(x-7,y-7,14,14)});
    L.t.needsUpdate=true;
  }
  function map(F){ // sağ ekran: vadinin kuşbakışı haritası
    const g=begin(R,CY),s=F.st,S=.155,ox=256,oy=330;g.fillText('DEP',92,26);g.fillText('DCPL',180,26);g.fillText('NORM',285,26);g.fillText('CNTL',430,26);g.fillText('SWAP',75,488);g.fillText('FCR',170,488);g.fillText('HSD',345,488);g.fillText('DCLT',440,488);
    g.save();g.beginPath();g.rect(0,46,512,420);g.clip();g.globalAlpha=.35;for(const r of[95,190,285]){g.beginPath();g.arc(ox,oy,r,0,7);g.stroke()}g.globalAlpha=1;
    const c=Math.cos(s.yaw),n=Math.sin(s.yaw),tr=(x,z)=>{const dx=x-F.pos.x,dz=z-F.pos.z;return[ox-(dx*c-dz*n)*S,oy-(dx*n+dz*c)*S]};
    const z0=Math.floor((F.pos.z-900)/60)*60;for(const[off,col,w]of[[0,'#1d4f86',20],[95,'#2f7d52',3],[-95,'#2f7d52',3]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<52;i++){const z=z0+i*60;g[i?'lineTo':'moveTo'](...tr(path(z)+off,z))}g.stroke()}
    g.lineWidth=3;F.gates.forEach((q,i)=>{const[x,y]=tr(q.x,q.z);g.strokeStyle=g.fillStyle=i===s.next?AM:q.st>0?GR:q.st<0?'#ff4a33':'#dfe8ea';if(i===s.next){g.setLineDash([9,8]);line(g,ox,oy,x,y);g.setLineDash([])}g.beginPath();g.arc(x,y,9,0,7);i<s.next?g.fill():g.stroke();g.fillText(i+1,x+24,y)});g.restore();
    g.strokeStyle=CY;g.lineWidth=4;line(g,ox,oy-22,ox,oy+20);line(g,ox-18,oy,ox+18,oy);line(g,ox-9,oy+17,ox+9,oy+17);R.t.needsUpdate=true;
  }
  function ded(F){const g=begin(D,GR),s=F.st;g.font='700 36px "JetBrains Mono",monospace';g.textAlign='left';g.fillText(`KAPI ${String(Math.min(s.next+1,F.n)).padStart(2,'0')}/${F.n}`,18,32);g.fillText('SÜRE '+s.time.toFixed(1).replace('.',','),18,78);g.textAlign='right';g.fillText((s.spd/340).toFixed(2).replace('.',',')+' M',494,32);g.fillText(s.hit+' TAMAM',494,78);D.t.needsUpdate=true}

  return{G,load,get ready(){return ready},
    update(F,t,dt){const s=F.st;if((tick+=dt)>1/15){tick=0;radar(F,t);map(F);ded(F)}
      if(N.Stick)N.Stick.rotation.set(-s.sy*.13,0,s.sx*.13);if(N.Throttle)N.Throttle.position.z=(N.Throttle.userData.z??=N.Throttle.position.z)-.02+s.thr*.04+(s.ab?.02:0)},
    glass(cam,w,h){return ring.map(p=>{v.copy(p).applyMatrix4(G.matrixWorld).project(cam);return[(v.x+1)*w/2,(1-v.y)*h/2]})}};
}
