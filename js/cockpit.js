// F-16 kokpit içi: Blender modeli (blender/cockpit.py), canlı MFD ekranları, hareketli çubuk ve gaz kolu
import * as THREE from 'three';
import {GLTFLoader} from '../vendor/examples/jsm/loaders/GLTFLoader.js';
import {ac} from './kucuk.js';
import {clamp,canvasTex} from './util.js';

// HUD camının kenar çizgisi (cockpit.py ile aynı ölçüler)
const HT=-28*Math.PI/180,HW=.145,HH=.15,OUT=[];
for(let k=0;k<8;k++){const a=Math.PI/2*k/7;OUT.push([HW-.045+.045*Math.cos(a),HH-.045+.045*Math.sin(a)])}
const ring=[...OUT,...OUT.slice().reverse().map(([x,z])=>[-x,z]),[-HW+.02,-HH],[HW-.02,-HH]].map(([x,z])=>new THREE.Vector3(x,-.012+z*Math.cos(HT),.60+z*Math.sin(HT)));

export function cockpit(scene,env,path,low){
  const G=new THREE.Group();G.visible=false;scene.add(G);const v=new THREE.Vector3();
  const Z=low?.625:1,mk=(w,h)=>{const t=canvasTex(w*Z|0,h*Z|0,()=>{});t.image.getContext('2d').scale(Z,Z);t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return{t,g:t.image.getContext('2d'),w,h}};
  const L=mk(512,512),R=mk(512,512),D=mk(512,108);let N={},tick=1,turn=-1,ready=false;
  const load=new GLTFLoader().loadAsync('assets/cockpit.glb').then(q=>{ac(q.scene);
    q.scene.traverse(o=>{if(o.name)N[o.name]??=o;if(!o.isMesh)return;const m=o.material,n=m.name;m.envMap=env;m.envMapIntensity=.35;o.frustumCulled=false;
      const scr={C_MfdL:L,C_MfdR:R,C_Ded:D}[n];if(scr){o.material=new THREE.MeshBasicMaterial({map:scr.t,side:2});o.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2));')}}
      if(n==='C_Glass'||n==='C_GlassEdge'){m.depthWrite=false;m.side=2;o.renderOrder=6;m.envMapIntensity=.5;m.roughness=n==='C_Glass'?.12:.55}});
    G.add(q.scene);ready=true;
  }).catch(e=>console.error('Kokpit yüklenemedi',e));
  // kanopi camı: çerçeveyle aynı eğriden çıkan tek parça kabarcık; yansıma, güneş parlaması, ince çizikler
  const SL=[[-.4,.46,-.17,.40],[0,.47,-.17,.40],[.35,.455,-.185,.36],[.65,.42,-.205,.265],[.95,.345,-.235,.12],[1.25,.235,-.28,-.08],[1.5,.10,-.33,-.30]];
  const sl=f=>{let i=0;while(i<5&&SL[i+1][0]<f)i++;const t=(f-SL[i][0])/(SL[i+1][0]-SL[i][0]);return[1,2,3].map(j=>{const a=SL[Math.max(0,i-1)][j],b=SL[i][j],c=SL[i+1][j],d=SL[Math.min(6,i+2)][j];return j<3?b+(c-b)*t:.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)})};
  const gp=[],gi=[],A=56,B=56;for(let i=0;i<=A;i++){const f=-.4+1.9*i/A,[x,u,top]=sl(f),y0=u+.036;for(let j=0;j<=B;j++){const a=(j/B-.5)*Math.PI;gp.push((x+.006)*Math.sin(a)*(1+.05*Math.cos(a)),y0+(top-y0)*Math.cos(a),f);if(i<A&&j<B){const q=i*(B+1)+j;gi.push(q,q+1,q+B+1,q+1,q+B+2,q+B+1)}}}
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(gp,3));gg.setIndex(gi);gg.computeVertexNormals();
  const SUNW=new THREE.Vector3(-.42,.2,.88).normalize(),qi=new THREE.Quaternion(),gu={sun:{value:new THREE.Vector3()},up:{value:new THREE.Vector3()}};
  const bub=new THREE.Mesh(gg,new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:gu,
    vertexShader:`varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 p,n;uniform vec3 sun,up;float h(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){vec3 V=normalize(p),N=normalize(n);if(dot(N,V)>0.)N=-N;float c=max(dot(-V,N),0.),F=.035+.965*pow(1.-c,5.);vec3 R=reflect(V,N);
      float a=atan(p.x,p.y+.2),z=p.z; // a: camın çevresindeki açı
      vec3 sk=mix(vec3(.85,.52,.30),vec3(.20,.19,.34),smoothstep(-.1,.7,dot(R,up)));sk+=vec3(2.4,1.5,.8)*pow(max(dot(R,sun),0.),40.);
      vec3 r=sk*F*.85;
      // kokpit içinin camdaki yansıması: aydınlık konsol bantları ve ekranların ışığı
      float b1=exp(-pow((abs(a)-1.02+z*.20)*7.,2.)),b2=exp(-pow((abs(a)-1.22+z*.16)*24.,2.)),b3=exp(-pow((abs(a)-.70+z*.22)*18.,2.));float ed=smoothstep(-.35,.1,z)*smoothstep(1.45,.7,z);
      r+=vec3(.95,.70,.50)*(b1*.050+b2*.075+b3*.030)*ed*(.75+.5*ns(vec2(z*3.,a*2.)));
      r+=vec3(.25,1.,.5)*.05*exp(-pow((a-.86)*9.,2.)-pow((z-.62)*7.,2.))+vec3(.3,.8,1.)*.05*exp(-pow((a+.86)*9.,2.)-pow((z-.62)*7.,2.));
      // güneşe bakınca parlayan ince çizikler ve toz
      float s=max(dot(V,sun),0.),g=pow(s,14.);vec3 sx=normalize(cross(sun,vec3(0.,1.,0.)+.001)),sy=cross(sx,sun);vec2 q=vec2(dot(V,sx),dot(V,sy));float an=atan(q.y,q.x),rr=length(q);
      float sc=smoothstep(.80,1.,ns(vec2(an*26.+ns(q*9.)*5.,rr*210.)))*ns(q*14.);r+=vec3(1.,.74,.46)*(sc*.24*g+pow(s,60.)*.10+g*.035);
      vec2 d=vec2(a*190.,z*260.);float du=step(.994,h(floor(d)))*smoothstep(.38,.10,length(fract(d)-.5));r+=vec3(1.,.82,.6)*du*(.012+.16*g);
      // camın tabanında kalınlık ve conta gölgesi
      float y0=smoothstep(1.42,1.54,abs(a));r+=vec3(.5,.42,.30)*y0*.05;
      float al=clamp(.07+.30*F+.10*smoothstep(.9,.2,abs(a))+y0*.12,0.,.6); // altın film: üstte biraz daha koyu
      gl_FragColor=vec4(r+vec3(.055,.038,.016)*al,al);}`}));
  bub.frustumCulled=false;bub.renderOrder=5;G.add(bub);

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
    const z0=Math.floor((F.pos.z-900)/60)*60;for(const[off,col,w]of[[0,'#1d4f86',F.gen||20],[F.kiyi||95,'#2f7d52',3],[-(F.kiyi||95),'#2f7d52',3]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<52;i++){const z=z0+i*60;g[i?'lineTo':'moveTo'](...tr(path(z)+off,z))}g.stroke()}
    g.lineWidth=3;F.gates.forEach((q,i)=>{const[x,y]=tr(q.x,q.z);g.strokeStyle=g.fillStyle=i===s.next?AM:q.st>0?GR:q.st<0?'#ff4a33':'#dfe8ea';if(i===s.next){g.setLineDash([9,8]);line(g,ox,oy,x,y);g.setLineDash([])}g.beginPath();g.arc(x,y,9,0,7);i<s.next?g.fill():g.stroke();g.fillText(i+1,x+24,y)});g.restore();
    g.strokeStyle=CY;g.lineWidth=4;line(g,ox,oy-22,ox,oy+20);line(g,ox-18,oy,ox+18,oy);line(g,ox-9,oy+17,ox+9,oy+17);R.t.needsUpdate=true;
  }
  function ded(F){const g=begin(D,GR),s=F.st;if(F.ded){g.font='700 36px "JetBrains Mono",monospace';const d=F.ded;g.textAlign='left';g.fillText(d[0],18,32);g.fillText(d[1],18,78);g.textAlign='right';g.fillText(d[2],494,32);g.fillText(d[3],494,78);D.t.needsUpdate=true;return}g.font='700 36px "JetBrains Mono",monospace';g.textAlign='left';g.fillText(`KAPI ${String(Math.min(s.next+1,F.n)).padStart(2,'0')}/${F.n}`,18,32);g.fillText('SÜRE '+s.time.toFixed(1).replace('.',','),18,78);g.textAlign='right';g.fillText((s.spd/340).toFixed(2).replace('.',',')+' M',494,32);g.fillText(s.hit+' TAMAM',494,78);D.t.needsUpdate=true}

  return{G,load,get ready(){return ready},
    update(F,t,dt){const s=F.st;qi.copy(G.quaternion).invert();gu.sun.value.copy(F.gunes||SUNW).applyQuaternion(qi);gu.up.value.set(0,1,0).applyQuaternion(qi);if(turn<0){radar(F,t);map(F);ded(F);turn=0}else if((tick+=dt)>(low?.07:.035)){tick=0;[()=>radar(F,t),()=>map(F),()=>ded(F)][turn=(turn+1)%3]()} // her seferinde tek ekran
      
      if(N.Stick)N.Stick.rotation.set(-s.sy*.13,0,s.sx*.13);if(N.Throttle)N.Throttle.position.z=(N.Throttle.userData.z??=N.Throttle.position.z)-.02+s.thr*.04+(s.ab?.02:0)},
    glass(cam,w,h){return ring.map(p=>{v.copy(p).applyMatrix4(G.matrixWorld).project(cam);return[(v.x+1)*w/2,(1-v.y)*h/2]})}};
}
