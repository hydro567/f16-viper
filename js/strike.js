// Gökyüzü → bırakma → şehir → darbe → yarılan zemin
import * as THREE from 'three';
import {seg,smooth,keys,rng,canvasTex,glows,starList,lerp,out3,clamp} from './util.js';
import {makeJet} from './jet.js';

const edge=x=>{ // yarık çizgisi (kırıklı)
  const k=[0,3,-4,2,6,-3,1,5,-5,3,-2,4,0],s=19,u=x/s+6+60,i=Math.floor(u),f=u-i;return lerp(k[i%13],k[(i+1)%13],f)+.35*Math.sin(x*1.3)+.16*Math.sin(x*2.9);
};
export function strike(low){
  const S=new THREE.Scene();S.background=new THREE.Color('#040508');S.environmentIntensity=.22;
  const R=rng(77),uVis={value:0},uT={value:0},L=340;
  const stars=glows(starList(1100,3000,3,-1));S.add(stars);
  const halves=[new THREE.Group(),new THREE.Group()];S.add(...halves);
  // yol dokusu 680x680 m, 1 px ≈ .33 m yerine yakın bölge ayrı çizilir
  const RW=15; // yol yarı genişliği
  const tex=canvasTex(low?2048:4096,low?2048:4096,(g,w)=>{const k=w/260;g.scale(k,k);g.translate(130,130);
    g.fillStyle='#101216';g.fillRect(-130,-130,260,260);
    for(let i=0;i<5000;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'120,125,135'},.05)`;g.fillRect(R()*260-130,R()*260-130,R()*2,R()*2)}
    g.fillStyle='#191c22';for(const a of[-1,1])for(const b of[-1,1]){g.fillRect(a>0?RW:-130,b>0?RW:-130,130-RW,130-RW)}
    g.strokeStyle='rgba(150,155,165,.5)';g.lineWidth=.25;for(const a of[-1,1])for(const b of[-1,1])g.strokeRect(a>0?RW:-130,b>0?RW:-130,130-RW,130-RW);
    g.fillStyle='rgba(190,195,205,.55)';
    for(let d=RW+7;d<130;d+=6)for(const s of[-1,1])for(const o of[-7,7]){g.fillRect(s*d-1.3,o-.12,2.6,.24);g.fillRect(o-.12,s*d-1.3,.24,2.6)}
    g.fillStyle='rgba(225,175,60,.6)';for(const s of[-1,1])for(const o of[-.35,.35]){g.fillRect(s>0?RW+5:-130,o-.1,125-RW,.2);g.fillRect(o-.1,s>0?RW+5:-130,.2,125-RW)}
    g.fillStyle='rgba(200,204,212,.62)';for(let i=-RW+1.5;i<RW-1;i+=2)for(const s of[-1,1]){g.fillRect(i,s*(RW+2.5)-1.6,1,3.2);g.fillRect(s*(RW+2.5)-1.6,i,3.2,1)}
  });
  const gm=new THREE.ShaderMaterial({side:2,uniforms:{map:{value:tex},uVis,uHot:{value:0}},vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 w;uniform sampler2D map;uniform float uVis,uHot;void main(){vec2 u=w.xz/260.+.5;vec3 c=texture2D(map,vec2(u.x,1.-u.y)).rgb;float lamp=0.;vec2 q=abs(w.xz);vec2 c1=vec2(mod(q.x-18.,32.)-0.,0.);
      float d=min(abs(q.y-17.),abs(q.x-17.));lamp=exp(-d*.10);c*=vec3(.75,.85,1.1)*.8+vec3(1.,.62,.2)*lamp*1.3;float r=length(w.xz);c+=vec3(1.,.32,.06)*uHot*exp(-r*.035)*.7;c=mix(c,vec3(.05,.05,.055),smoothstep(120.,130.,max(q.x,q.y)));gl_FragColor=vec4(c*uVis*exp(-r*.004),1.);}`});
  const strata=canvasTex(2048,256,(g,w,h)=>{const C=['#5b5f69','#33363d','#8a6a4c','#c08a58','#7d4a32','#a8643e','#d9a873','#6e3d2a','#93553a','#3b2a26','#241b1c'];
    C.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,i*h/C.length+(i?7*Math.sin(x*.018+i)+5*Math.sin(x*.05+i*3):0));g.lineTo(w,h);g.fill()});
    for(let i=0;i<9000;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,220,180'},${.05+.12*R()})`;g.fillRect(R()*w,R()*h,1+R()*7,1+R()*2)}
    for(let i=0;i<260;i++){g.fillStyle=`rgba(20,14,12,${.2+.4*R()})`;g.beginPath();g.ellipse(R()*w,R()*h,2+R()*6,1+R()*3,R(),0,7);g.fill()}},{repeat:true});
  const wm=new THREE.ShaderMaterial({side:2,uniforms:{map:{value:strata},uHot:gm.uniforms.uHot,uT,uG:{value:0}},vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vU;uniform sampler2D map;uniform float uHot,uT,uG;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float d=vU.y;vec3 c=texture2D(map,vec2(vU.x,1.-d)).rgb;c*=mix(1.05,.28,d)*(.55+uHot*1.2);
      float v=abs(n(vU*vec2(150.,7.))-.5)+.35*abs(n(vU*vec2(330.,15.))-.5);float lava=smoothstep(.055,.0,v)*smoothstep(.5,.95,d)+1.6*smoothstep(.95,.98,d);
      c+=vec3(1.,.09,.035)*lava*(1.5+.35*sin(uT*2.+vU.x*70.));c+=vec3(1.,.3,.05)*uHot*smoothstep(.2,1.,d)*.5;gl_FragColor=vec4(c*uG,1.);}`});
  halves.forEach((H,hi)=>{
    const s=hi?1:-1,N=700,pos=[],idx=[],wp=[],wu=[],wi=[],D=8;
    for(let i=0;i<=N;i++){const x=lerp(-L,L,i/N),e=edge(x);pos.push(x,0,e,x,0,s*L);if(i<N){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
      for(let j=0;j<=D;j++){const d=j/D;wp.push(x,-d*26,e-s*d*(2.4+1.3*Math.sin(x*.16+j*.5)+.22*Math.sin(x*1.7+j)));wu.push(x/90,d);if(i<N&&j<D){const a=i*(D+1)+j,b=a+D+1;wi.push(a,b,a+1,a+1,b,b+1)}}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);H.add(new THREE.Mesh(g,gm));
    const w=new THREE.BufferGeometry();w.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));w.setAttribute('uv',new THREE.Float32BufferAttribute(wu,2));w.setIndex(wi);const wall=new THREE.Mesh(w,wm);H.add(wall);H.wall=wall;
  });
  // binalar
  const bm=new THREE.ShaderMaterial({uniforms:{uVis,uHot:gm.uniforms.uHot},vertexShader:`attribute float seed;varying vec3 w,n;varying float vS,vH;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normal;vS=seed;vH=(instanceMatrix*vec4(0.,.5,0.,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*p;}`,
    fragmentShader:`varying vec3 w,n;varying float vS,vH;uniform float uVis,uHot;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 c=vec3(.012,.014,.02);if(n.y<.5){float u=abs(n.x)>.5?w.z:w.x;vec2 g=vec2(u/1.9,w.y/3.2);vec2 f=fract(g),i=floor(g);float r=h(vec3(i,vS+n.x*3.+n.z*7.));
        float on=step(.30,r)*step(.10,h(vec3(i.y,vS,n.x)));float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.74);
        vec3 wc=mix(vec3(1.,.27,.025),vec3(1.,.46,.09),h(vec3(i.yx,vS)));if(w.y>3.4&&w.y<vH-1.5)c+=wc*m*on*(.35+.75*r);
        if(w.y<3.2){c+=vec3(1.,.80,.5)*step(.5,h(vec3(floor(u/8.),vS,n.x)))*step(.6,w.y)*1.3;}}
        else{c=vec3(.018,.02,.027);}
        float d=length(w.xz);c+=vec3(1.,.3,.06)*uHot*exp(-d*.03)*(n.y<.5?.5:.12);gl_FragColor=vec4(c*uVis,1.);}`});
  const list=[[],[]];const blk=(x0,z0,sx,sz)=>{let n=2;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(R()<.12&&i+j>0)continue;const w=20+R()*5,d=20+R()*5,h=(R()<.25?46:16)+R()*38;list[sz>0?1:0].push([sx*(x0+13+i*27),sz*(z0+13+j*27),w,d,h])}};
  for(let a=0;a<4;a++)for(let b=0;b<3;b++)for(const sx of[-1,1])for(const sz of[-1,1])blk(21+a*84,21+b*84,sx,sz);
  const bg=new THREE.BoxGeometry(1,1,1);bg.translate(0,.5,0);const m=new THREE.Matrix4();
  list.forEach((l,hi)=>{const g=bg.clone(),o=new THREE.InstancedMesh(g,bm,l.length);g.setAttribute('seed',new THREE.InstancedBufferAttribute(new Float32Array(l.map(()=>R()*50)),1));l.forEach((b,i)=>o.setMatrixAt(i,m.makeScale(b[2],b[4],b[3]).setPosition(b[0],0,b[1])));o.frustumCulled=false;halves[hi].add(o)});
  // sokak lambaları + araçlar
  const lampG=[[],[]],cars=[];
  for(let d=18;d<230;d+=26)for(const a of[-1,1])for(const b of[-1,1]){lampG[b>0?1:0].push({p:[a*d,8,b*17.5],s:6.2,c:'#ffc233',i:.95});if(d>20)lampG[b>0?1:0].push({p:[a*17.5,8,b*d],s:6.2,c:'#ffc233',i:.95})}
  const lampO=lampG.map((l,i)=>{const o=glows(l,{soft:1.5});halves[i].add(o);return o});
  for(let i=0;i<36;i++)cars.push({v:(6+R()*7),o:R()*400,l:R()<.5?1:-1,ax:R()<.6});
  const carO=[0,1].map(i=>{const o=glows(Array.from({length:cars.length*2},(_,j)=>({p:[0,-999,0],s:2.2,c:j%2?'#ff2a18':'#fff1d6',i:1.1})));halves[i].add(o);return o});

  // ışık + uçak + bomba
  S.add(new THREE.HemisphereLight('#6d8ac0','#1b1714',.35));const key=new THREE.DirectionalLight('#b8cdf5',3.2);key.position.set(3,9,5);S.add(key);const rim=new THREE.DirectionalLight('#e9dcc8',1.5);rim.position.set(9,-5,8);S.add(rim);
  const H0=620,jet=makeJet({gear:false,flame:true});S.add(jet);
  const nav=glows([{p:[4.8,0,-2.5],s:.6,c:'#ff2a1a',i:1.6},{p:[-4.8,0,-2.5],s:.6,c:'#22ff66',i:1.6},{p:[0,2.98,-6.2],s:.5,c:'#ffffff',i:1.2}]);jet.add(nav);
  const src=jet.n.JDAM_L,bomb=new THREE.Group(),inner=src.clone(true);inner.position.set(-3.02,.56,2.25);bomb.add(inner);S.add(bomb); // merkeze al
  const fin=new THREE.PointLight('#cfe0ff',18,14,2);S.add(fin);

  // darbe: ateş topu, halkalar, molozlar
  const fire=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,uniforms:{uA:{value:0},uT},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float uA,uT;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.1+3.;a*=.5;}return s;}
      void main(){float r=length(v);float q=b(v*2.6+b(v*3.+uA*2.)*1.6-uA);float d=smoothstep(1.,.05,r+q*.75-.15);float heat=d*(1.-uA*.75);vec3 c=mix(vec3(.5,.06,.01),vec3(1.,.45,.06),smoothstep(.15,.5,heat));c=mix(c,vec3(1.,.88,.6),smoothstep(.6,1.,heat));gl_FragColor=vec4(c*heat*2.*(1.-smoothstep(.55,1.,uA)),1.);}`}));
  fire.rotation.x=-Math.PI/2;fire.position.y=8;fire.renderOrder=8;S.add(fire);
  const ring=(c,w)=>{const o=new THREE.Mesh(new THREE.RingGeometry(1-w,1,128),new THREE.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));o.rotation.x=-Math.PI/2;o.position.y=30;o.renderOrder=9;S.add(o);return o};
  const r1=ring('#ffa52e',.07),r2=ring('#e8dcc2',.13);
  const DN=low?120:260,deb=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:'#7a5a40',roughness:.9,emissive:'#ff6a1a',emissiveIntensity:.5}),DN),dd=Array.from({length:DN},()=>({a:R()*6.28,v:14+R()*60,u:40+R()*105,s:.3+R()*1.3,r:R()*9,k:.4+R()}));deb.frustumCulled=false;S.add(deb);
  // bulut geçişi
  const cloud=canvasTex(512,512,(g,w)=>{for(let i=0;i<90;i++){const a=R()*6.28,q=R()*150,x=w/2+Math.cos(a)*q,y=w/2+Math.sin(a)*q*.7,r=30+R()*80,d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'rgba(150,170,205,.10)');d.addColorStop(1,'rgba(150,170,205,0)');g.fillStyle=d;g.fillRect(0,0,w,w)}});
  const clouds=Array.from({length:16},(_,i)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:cloud,transparent:true,depthWrite:false,opacity:.5,rotation:R()*6}));o.scale.setScalar(130+R()*130);o.position.set((R()-.5)*240,330+R()*130,(R()-.5)*200);S.add(o);return o});

  const cam=new THREE.PerspectiveCamera(42,1,.1,8000),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),o=new THREE.Object3D(),mm=new THREE.Matrix4(),up=new THREE.Vector3(0,1,0),v=new THREE.Vector3(),bp=new THREE.Vector3(),e=new THREE.Euler();
  q2.setFromEuler(e.set(-Math.PI/2,0,0)); // tam aşağı bakış, ekran üstü = -Z
  return{scene:S,camera:cam,update(p,t,asp){
    // p: 4.6 -> 9.9
    uT.value=t;
    const REL=5.45,HIT=7.75;
    const zj=lerp(-70,46,seg(p,4.55,REL))+620*Math.pow(seg(p,REL,6.7),1.5);
    jet.position.set(0,H0+Math.sin(t*.8)*.12+90*Math.pow(seg(p,REL,6.7),2),zj);jet.rotation.set(-.05-.3*seg(p,REL+.1,6.4),0,.10*Math.sin(t*.5)+.5*smooth(seg(p,REL+.1,6.2)),'YXZ');
    jet.burn(.25+.75*smooth(seg(p,REL+.05,REL+.4)),t);jet.show(p<6.8);
    // bomba
    const f=seg(p,REL,HIT),fall=Math.pow(f,1.25);
    jet.n.JDAM_L.visible=p<REL;bomb.visible=p>=REL&&p<HIT;fin.intensity=bomb.visible?18:0; // ışık sayısı değişirse tüm gölgelendiriciler yeniden derlenir, o yüzden sadece kısılıyor
   
    bp.set(lerp(3.02,0,smooth(seg(f,0,.3))),lerp(H0-.56,2,fall),lerp(43.75,0,smooth(seg(f,0,.55))));bomb.position.copy(bp);bomb.rotation.set(smooth(seg(f,0,.33))*Math.PI/2,0,0);bomb.rotateZ(f*9);bomb.updateMatrix();fin.position.set(1.5,1.5,-3).applyMatrix4(bomb.matrix);
    // kamera
    const m1=asp<1?1.7:1,follow=smooth(seg(p,REL-.05,REL+.55));
    const cx=lerp(13*m1,0,smooth(seg(p,REL,REL+.75))),camY=Math.max(bp.y+lerp(-7,13*m1,follow)*1,132*(asp<1?1.15:1));
    const pre=keys(p,[[4.55,[13,-6,26]],[REL,[12,-3.6,8]]]);
    const pos=p<REL?v.set(pre[0]*m1,H0+pre[1]*m1,zj+pre[2]):v.set(lerp(12*m1,0,smooth(seg(p,REL,6.1))),lerp(H0-3.6*m1,camY,smooth(seg(p,REL,6.05))),lerp(46+8,bp.z*.96,smooth(seg(p,REL,6.1))));
    cam.position.copy(pos);
    o.position.copy(pos);const tgt=p<REL?jet.position:bp;mm.lookAt(pos,p<REL?new THREE.Vector3(0,H0-.4,zj-.5):bp,up);q1.setFromRotationMatrix(mm);
    cam.quaternion.slerpQuaternions(q1,q2,smooth(seg(p,REL+.12,6.1)));
    // darbe
    const h=seg(p,HIT,HIT+.95),open=out3(seg(p,HIT+.1,HIT+.9));
    const shake=(1-h)*(h>0?1:0)*1.6;cam.position.x+=Math.sin(t*71)*shake;cam.position.z+=Math.sin(t*83+1)*shake;cam.rotation.z+=.02*Math.sin(t*.2);
    const G=(asp<1?49:low?42:33)*open;halves[0].position.z=-G;halves[1].position.z=G;halves.forEach(x=>x.wall.visible=open>0);
    uVis.value=smooth(seg(p,5.95,6.7))*lerp(1,.5,open);gm.uniforms.uHot.value=h>0?Math.pow(1-h,1.3)*2+.12:0;wm.uniforms.uG.value=smooth(seg(open,0,.3));
    lampO.forEach(x=>x.material.uniforms.uI.value=smooth(seg(p,6.1,6.9))*lerp(1,.0,seg(open,.1,.5)));
    carO.forEach((c,i)=>{const a=c.geometry.attributes.position;c.material.uniforms.uI.value=uVis.value*(1-seg(open,0,.3));cars.forEach((k,j)=>{const along=((k.o+t*k.v)%400-200)*k.l,lane=k.l*(k.ax?3.6:-3.6),vis=Math.abs(along)<200;
      for(let b=0;b<2;b++){const d=along+(b?-2.3:2.3)*k.l,x=k.ax?d:lane,z=k.ax?lane:d;a.setXYZ(j*2+b,x,vis&&(z>0)==(i==1)?.8:-999,z)}});a.needsUpdate=true});
    fire.visible=h>0&&h<1;fire.material.uniforms.uA.value=h;fire.scale.setScalar(30+95*out3(h));
    [[r1,0,62],[r2,.06,104]].forEach(([r,d,s])=>{const k=seg(h,d,.75+d);r.visible=k>0&&k<1;r.scale.setScalar(Math.max(.01,s*out3(k)));r.material.opacity=.75*(1-k)});
    deb.visible=h>0&&h<1;if(deb.visible){dd.forEach((d,i)=>{const T=h*1.5;o.position.set(Math.cos(d.a)*d.v*T,d.u*T-38*T*T,Math.sin(d.a)*d.v*T*.8);o.rotation.set(d.r+T*9*d.k,d.r*2+T*7,0);o.scale.set(d.s*1.5,d.s*.6,d.s).multiplyScalar(1-seg(h,.75,1));o.updateMatrix();deb.setMatrixAt(i,o.matrix)});deb.instanceMatrix.needsUpdate=true}
    clouds.forEach(c=>{c.material.opacity=.09*smooth(seg(p,5.6,6.0))*clamp(Math.abs(cam.position.y-c.position.y)/30)*clamp(p<7.2?1:0)});
    stars.material.uniforms.uI.value=1-smooth(seg(p,6,6.6));
    cam.fov=asp<1?56:42;return h>0&&h<.12?1-h/.12:0; // beyaz parlama
  }};
}
